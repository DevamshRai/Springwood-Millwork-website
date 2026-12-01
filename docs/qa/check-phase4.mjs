import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium, firefox, webkit } from "@playwright/test";
import { launchQaBrowser, waitForPageReady } from "./browser.mjs";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Production acceptance only: start the lead's static preview before this runner.
const origin = process.argv[2] ?? "http://127.0.0.1:4198/";
const output = fileURLToPath(new URL("./phase4/", import.meta.url));
const capture = !process.argv.includes("--no-screenshots");
const engine = process.env.QA_BROWSER ?? "chromium";
const automation = await launchQaBrowser(({ chromium, firefox, webkit })[engine],
  engine === "chromium" ? { channel: process.env.QA_CHROME_CHANNEL || "msedge" } : {},
);
const { browser } = automation;
await mkdir(output, { recursive: true });
const results = [];
const contexts = new Map();
const pageModes = new WeakMap();
const routes = ["/", "/services", "/projects", "/about", "/our-process", "/contact"];
const errors = ["/404", "/projects/unapproved", "/not-a-page"];
const navRoutes = [["Projects", "/projects"], ["Services", "/services"], ["About", "/about"], ["Our process", "/our-process"]];
console.log(`ENV ${JSON.stringify({ origin, engine, version: browser.version(), node: process.version, pid: process.pid })}`);

async function fillSample(page, email = "synthetic-phase4@example.invalid") {
  for (const [name, value] of Object.entries({ name: "Synthetic Phase 4", company: "Synthetic homeowner", email, projectName: "Synthetic QA project", details: "Synthetic browser fixture only. No actual inquiry." })) await page.locator(`#estimate-${name}`).fill(value);
  const select = page.locator('#estimate-projectType');
  const value = await select.locator('option').nth(1).getAttribute('value') ?? await select.locator('option').nth(1).innerText();
  await select.selectOption(value);
}
async function check(label, callback) {
  if (process.env.QA_ONLY && !label.includes(process.env.QA_ONLY)) return;
  try {
    await callback();
    results.push({ label, passed: true });
    console.log(`PASS ${label}`);
  } catch (error) {
    results.push({ label, passed: false, error: error.message });
    console.error(`FAIL ${label}: ${error.message}`);
  }
}

async function newPage(options = {}) {
  const javaScriptEnabled = options.javaScriptEnabled ?? true;
  if (!contexts.has(javaScriptEnabled)) contexts.set(javaScriptEnabled, await browser.newContext({ reducedMotion: "reduce", javaScriptEnabled }));
  const page = await contexts.get(javaScriptEnabled).newPage();
  pageModes.set(page, javaScriptEnabled);
  await page.setViewportSize(options.viewport ?? { width: 1280, height: 720 });
  page.setDefaultTimeout(7000);
  page.setDefaultNavigationTimeout(30_000);
  await page.route("**/*", route => new URL(route.request().url()).origin === new URL(origin).origin ? route.continue() : route.fulfill({
    contentType: "text/html", body: '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }));
  return page;
}

async function open(page, path, status = 200) {
  const response = await page.goto(new URL(path, origin).href, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  assert.equal(response.status(), status, `${path} HTTP status`);
  await page.getByRole("heading", { level: 1 }).waitFor();
  if (path === "/contact" && pageModes.get(page)) {
    await page.waitForFunction(() => document.querySelector(".estimate-form fieldset")?.disabled === false);
  }
}

async function closePage(page) {
  let timer;
  try {
    await Promise.race([
      page.close(),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("QA page teardown timed out")), 10_000); }),
    ]);
  } finally { clearTimeout(timer); }
}

async function assertShell(page, width) {
  for (const role of ["main", "banner", "contentinfo"]) assert.equal(await page.getByRole(role).count(), 1, role);
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  assert.equal(await page.locator("html").getAttribute("lang"), "en-CA");
  assert.equal(await page.locator(".mobile-menu").isVisible(), width <= 800);
  assert.equal(await page.locator(".desktop-nav").isVisible(), width > 800);
  const layout = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
    images: [...document.images].filter(image => !image.complete || !image.naturalWidth).map(image => image.src),
    fragments: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash),
  }));
  assert.ok(layout.scrollWidth <= layout.width, `${layout.scrollWidth} exceeds ${layout.width}`);
  assert.deepEqual(layout.images, []);
  assert.deepEqual(layout.fragments, []);
}

async function visibleFocus(page) {
  const state = await page.evaluate(() => {
    const element = document.activeElement;
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const x = Math.min(innerWidth - 1, Math.max(0, rect.x + rect.width / 2));
    const y = Math.min(innerHeight - 1, Math.max(0, rect.y + rect.height / 2));
    const hit = document.elementFromPoint(x, y);
    return {
      name: element.textContent.trim(), y: rect.y, bottom: rect.bottom,
      visible: rect.width > 0 && rect.height > 0 && rect.y >= 0 && rect.bottom <= innerHeight + 1,
      unobscured: hit === element || element.contains(hit), outline: style.outlineStyle,
      outlineWidth: parseFloat(style.outlineWidth),
    };
  });
  assert.ok(state.visible && state.unobscured, `focus hidden: ${JSON.stringify(state)}`);
  assert.ok(state.outline !== "none" && state.outlineWidth >= 2, `focus ring: ${JSON.stringify(state)}`);
}

try {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of [...routes, ...errors]) {
    await check(`${path} static HTTP, metadata and readable no-JavaScript content`, async () => {
      const page = await newPage({ javaScriptEnabled: false });
      try {
        await open(page, path, errors.includes(path) ? 404 : 200);
        assert.match(await page.title(), /Springwood Millwork/);
        const description = await page.locator('meta[name="description"]').getAttribute("content");
        assert.ok(description?.length > 30);
        assert.equal(await page.locator('link[rel="canonical"]').count(), 0, "defaultlocal no guessed canonical");
        assert.equal(await page.locator('meta[name="robots"]').count(), 1, "one robots directive");
        assert.match(await page.locator('meta[name="robots"]').first().getAttribute("content"), /noindex/);
        if (routes.includes(path)) {
          assert.ok(!titles.has(await page.title()), "duplicate fixed-route title");
          assert.ok(!descriptions.has(description), "duplicate fixed-route description");
          titles.add(await page.title()); descriptions.add(description);
          if (navRoutes.some(([, target]) => target === path)) {
            assert.equal(await page.locator(`.desktop-nav a[href="${path}"]`).getAttribute("aria-current"), "page");
          }
        }
        assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
        if (errors.includes(path)) {
          assert.equal(await page.locator("script").count(), 0, "production404 must remain scriptless");
          assert.ok(await page.getByRole("banner").isVisible());
          assert.ok(await page.getByRole("main").getByRole("link").count() >= 2);
          assert.doesNotMatch(await page.locator("body").innerText(), /Unexpected Application Error|stack trace|at ErrorBoundary/);
        }
      } finally { await closePage(page); }
    });
  }

  for (const viewport of [
    { width: 320, height: 844 }, { width: 375, height: 812 }, { width: 390, height: 844 }, { width: 700, height: 390 },
    { width: 768, height: 1024 }, { width: 800, height: 844 }, { width: 801, height: 844 },
    { width: 1024, height: 768 }, { width: 1440, height: 900 },
  ]) {
    for (const path of [...routes, ...errors]) {
      const size = `${viewport.width}x${viewport.height}`;
      await check(`${path} ${size} shell, reflow, assets and browser errors`, async () => {
        const page = await newPage({ viewport });
        const issues = [];
        page.on("pageerror", error => issues.push(error.message));
        page.on("console", message => {
          // Chrome logs document 404s: expected HTTP evidence, not a JS failure.
          if (message.type() === "error" && !message.text().includes("404 (Not Found)")) issues.push(message.text());
        });
        page.on("response", response => {
          if (response.status() >= 400 && response.request().resourceType() !== "document") issues.push(`${response.status()} ${response.url()}`);
        });
        try {
          await open(page, path, errors.includes(path) ? 404 : 200);
          await assertShell(page, viewport.width);
          if (path === "/contact") {
            const name = await page.locator("#estimate-name").boundingBox();
            const company = await page.locator("#estimate-company").boundingBox();
            assert.ok(name && company);
            if (viewport.width <= 800) {
              assert.ok(Math.abs(name.x - company.x) < 1 && company.y > name.y, "fields must stack through800px");
            } else {
              assert.ok(company.x > name.x && Math.abs(name.y - company.y) < 1, "fields must share two columns above800px");
            }
          }
          if (path === "/projects") {
            assert.match(await page.getByRole("main").innerText(), /no projects published|not available|when approved/i);
            assert.equal(await page.getByRole("main").locator('a[href^="/projects/"]').count(), 0);
            assert.equal(await page.getByRole("main").locator("img").count(), 0);
          }
          if (capture && [390, 1440].includes(viewport.width)) {
            const name = path === "/" ? "home" : path === "/projects/unapproved" ? "project-unavailable-no-approved-record" : path.slice(1).replaceAll("/", "-");
            await page.screenshot({ path: `${output}${name}-${size}.png`, fullPage: true, animations: "disabled" });
          }
          assert.deepEqual(issues, []);
        } finally { await closePage(page); }
      });
    }
  }

  await check("1440 header/footer standalone navigation, current page, refresh and back/forward", async () => {
    const page = await newPage({ viewport: { width: 1440, height: 900 } });
    try {
      await open(page, "/");
      for (const [name, path] of navRoutes) {
        await page.locator(".desktop-nav").getByRole("link", { name, exact: true }).click();
        await page.waitForURL(new URL(path, origin).href);
        assert.equal(await page.locator(`.desktop-nav a[href="${path}"]`).getAttribute("aria-current"), "page");
        assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
        assert.equal(await page.getByRole("banner").getByRole("link", { name: /Request an estimate/ }).first().getAttribute("href"), "/contact");
        await page.reload({ waitUntil: "domcontentloaded" });
        await waitForPageReady(page);
        assert.equal(new URL(page.url()).pathname, path);
      }
      for (const [name, path] of navRoutes) {
        await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name, exact: true }).click();
        await page.waitForURL(new URL(path, origin).href);
      }
      await page.getByRole("contentinfo").getByRole("link", { name: "Contact" }).click();
      await page.waitForURL(new URL("/contact", origin).href);
      await page.goBack(); assert.equal(new URL(page.url()).pathname, "/our-process");
      await page.goForward(); assert.equal(new URL(page.url()).pathname, "/contact");
    } finally { await closePage(page); }
  });

  for (const path of routes) {
    await check(`${path} 700x390 keyboard skip/menu focus exit, reverse and Escape`, async () => {
      const page = await newPage({ viewport: { width: 700, height: 390 } });
      try {
        await open(page, path);
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Skip to content");
        await visibleFocus(page);
        await page.keyboard.press("Enter");
        assert.equal(await page.evaluate(() => document.activeElement.id), "main");
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        await trigger.focus(); await trigger.press("Enter");
        assert.notEqual(await menu.getAttribute("open"), null);
        const linkCount = await menu.getByRole("link").count();
        for (let index = 0; index < linkCount; index++) {
          await page.keyboard.press("Tab");
          assert.equal(await page.evaluate(() => Boolean(document.activeElement.closest(".mobile-menu"))), true);
          await visibleFocus(page);
        }
        if (capture && path === "/services") await page.screenshot({ path: `${output}services-menu-700x390.png` });
        await page.keyboard.press("Tab");
        assert.equal(await menu.getAttribute("open"), null, "menu must close when focus leaves");
        await visibleFocus(page);
        await page.keyboard.press("Shift+Tab");
        assert.equal(await trigger.evaluate(element => element === document.activeElement), true);
        await trigger.press("Space"); await page.keyboard.press("Tab"); await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("open"), null);
        assert.equal(await trigger.evaluate(element => element === document.activeElement), true);
        await trigger.press("Enter");
        await menu.getByRole("link", { name: "Services", exact: true }).press("Enter");
        await page.waitForURL(new URL("/services", origin).href);
        assert.equal(await menu.getAttribute("open"), null);
        assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
      } finally { await closePage(page); }
    });
  }

  await check("200% text enlargement at 320px retains readable route content and controls", async () => {
    const page = await newPage({ viewport: { width: 320, height: 844 } });
    try {
      for (const path of routes) {
        await open(page, path);
        await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
        await assertShell(page, 320);
        assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
        const trigger = page.locator(".mobile-menu summary");
        const box = await trigger.boundingBox();
        assert.ok(box.x >= 0 && box.x + box.width <= 320, `${path} enlarged Menu must remain withinviewport`);
      }
      if (capture) await page.screenshot({ path: `${output}contact-320x844-text200-after.png`, fullPage: true, animations: "disabled" });
    } finally { await closePage(page); }
  });

  await check("scriptless404 native disclosure, keyboard focus and recovery work at700x390", async () => {
    const page = await newPage({ viewport: { width: 700, height: 390 }, javaScriptEnabled: false });
    try {
      await open(page, "/not-a-page", 404);
      const menu = page.locator(".mobile-menu");
      await menu.locator("summary").focus();
      await page.keyboard.press("Enter");
      assert.notEqual(await menu.getAttribute("open"), null);
      for (let index = 0; index < await menu.getByRole("link").count(); index++) {
        await page.keyboard.press("Tab");
        await visibleFocus(page);
      }
      await page.keyboard.press("Tab");
      await visibleFocus(page);
      await page.getByRole("main").getByRole("link", { name: /Explore our services/ }).press("Enter");
      await page.waitForURL(new URL("/services", origin).href);
      assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
    } finally { await closePage(page); }
  });

  await check("interior text and action contrast meet sampled WCAG AA thresholds", async () => {
    const page = await newPage({ viewport: { width: 1440, height: 900 } });
    try {
      for (const path of routes.filter(path => path !== "/")) {
        await open(page, path);
        const failures = await page.locator("main h1, main h2, main h3, main p, main a, main label, main button, footer p, footer a").evaluateAll(elements => {
          const luminance = color => {
            const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => value / 255);
            const linear = rgb.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
            return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
          };
          return elements.filter(element => element.getBoundingClientRect().width && element.textContent.trim()).map(element => {
            const style = getComputedStyle(element);
            let parent = element;
            let background;
            while (parent) {
              const color = getComputedStyle(parent).backgroundColor;
              if (color !== "rgba(0, 0, 0, 0)" && color !== "transparent") { background = color; break; }
              parent = parent.parentElement;
            }
            background ??= "rgb(255, 255, 255)";
            const front = luminance(style.color), back = luminance(background);
            const ratio = (Math.max(front, back) + .05) / (Math.min(front, back) + .05);
            const size = parseFloat(style.fontSize);
            const minimum = size >= 24 || size >= 18.66 && parseInt(style.fontWeight) >= 700 ? 3 : 4.5;
            return { text: element.textContent.trim().slice(0, 60), ratio, minimum };
          }).filter(result => result.ratio < result.minimum);
        });
        assert.deepEqual(failures, [], `${path}: ${JSON.stringify(failures)}`);
      }
    } finally { await closePage(page); }
  });

  await check("isolated synthetic project fixture renders the positive detail template", async () => {
    const server = await createServer({
      configFile: false, cacheDir: join(tmpdir(), "springwood-phase4-qa-vite"),
      optimizeDeps: { noDiscovery: true, include: [] },
      server: { middlewareMode: true }, appType: "custom",
    });
    try {
      const { ProjectDetailContent } = await server.ssrLoadModule("/app/routes/project-detail.tsx");
      const { approvedProjects } = await server.ssrLoadModule("/app/content/projects.ts");
      assert.equal(approvedProjects.length, 0, "fixture must never enter public collection");
      const fixture = {
        slug: "qa-synthetic-only", approved: true, title: "QA synthetic template fixture",
        category: "Synthetic test scope", summary: "Synthetic test description; this is not a Springwood project.",
        description: ["Isolated rendering checks only. No public project record is created."],
        image: { src: "/qa-synthetic-cover.svg", width: 800, height: 600, alt: "Synthetic cover for template verification" },
        gallery: [{ src: "/qa-synthetic-gallery.svg", width: 800, height: 600, alt: "Synthetic gallery for template verification" }],
      };
      const markup = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(ProjectDetailContent, { project: fixture })));
      assert.match(markup, /QA synthetic template fixture/);
      assert.match(markup, /Synthetic test scope/);
      assert.match(markup, /Synthetic cover for template verification/);
      assert.match(markup, /Synthetic gallery for template verification/);
      assert.doesNotMatch(markup, /<dt>Location<\/dt>/);
      const page = await newPage({ viewport: { width: 390, height: 844 } });
      try {
        await page.setContent(markup);
        assert.equal(await page.getByRole("heading", { level: 1 }).innerText(), fixture.title);
        assert.equal(await page.getByRole("main").locator("img").count(), 2);
        assert.equal(await page.getByRole("link", { name: /Back to projects/ }).getAttribute("href"), "/projects");
        assert.ok(await page.getByRole("main").getByRole("link", { name: /Request an estimate/ }).count() > 0);
      } finally { await closePage(page); }
      assert.equal(approvedProjects.length, 0);
    } finally { await server.close(); }
  });
  await check("default local form validation, loading, success, edit reset, no POST or persistence", async () => {
    const page = await newPage({ viewport: { width: 375, height: 812 } });
    try {
      await open(page, "/contact");
      assert.equal((await page.getByRole("main").innerText()).match(/Local simulation/g)?.length, 1, "one local simulation notice");
      const posts = [];
      page.on("request", request => { if (request.method() === "POST") posts.push(request.url()); });
      const storage = () => page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage }, cookie: document.cookie }));
      const before = await storage();
      const submit = page.locator('button[type="submit"]');
      await submit.click();
      await page.locator('#estimate-name-error').waitFor();
      assert.equal(await page.locator('#estimate-name').evaluate(el => el === document.activeElement), true);
      await visibleFocus(page);
      const companyDescriptions = (await page.locator('#estimate-company').getAttribute('aria-describedby')).split(/\s+/); assert.ok(companyDescriptions.includes('estimate-company-helper') && companyDescriptions.includes('estimate-company-error'));
      for (const name of ['name','company','email','phone','projectName','municipality','projectType','timeline','details']) assert.ok(await page.locator('#estimate-' + name).evaluate(el => el.labels.length > 0));
      await fillSample(page, "bad-address"); await submit.click();
      await page.locator('#estimate-email-error').waitFor();
      assert.equal(await page.locator('#estimate-email').getAttribute('aria-describedby'), 'estimate-email-error');
      await page.locator('#estimate-email').fill('synthetic-phase4@example.invalid');
      await submit.click();
      await page.getByRole('status').filter({ hasText: /Simulating submission/ }).waitFor();
      assert.notEqual(await page.locator('fieldset').getAttribute('disabled'), null);
      await page.getByRole('status').filter({ hasText: /passed the preview/ }).waitFor();
      assert.equal(await submit.innerText(), 'Simulation complete'); assert.equal(await submit.isEnabled(), false);
      await page.screenshot({ path: join(output, 'contact-local-success-375.png'), fullPage: true });
      await page.locator('#estimate-name').fill('Synthetic revised');
      assert.equal(await page.getByRole('status').innerText(), '');
      assert.deepEqual(posts, []); assert.deepEqual(await storage(), before);
      const tree = await page.locator('form.estimate-form').ariaSnapshot();
      await writeFile(join(output, 'form-accessibility-tree.txt'), tree);
      await page.reload(); await waitForPageReady(page);
      assert.equal(await page.locator('#estimate-name').inputValue(), '');
      const projectType = page.locator("#estimate-projectType"); await projectType.focus(); await projectType.press("ArrowDown"); assert.notEqual(await projectType.inputValue(), "", "native select responds to keyboard");
    } finally { await closePage(page); }
  });

  await check("no-JavaScript local visitor form disables every data control and submit", async () => {
    const page = await newPage({ javaScriptEnabled: false });
    try {
      await open(page, '/contact');
      assert.notEqual(await page.locator('.estimate-form fieldset').getAttribute('disabled'), null);
      assert.equal(await page.locator('.estimate-form button').isEnabled(), false);
      assert.equal(await page.locator('.estimate-form input[name="form-name"]').isEnabled(), false);
      assert.match(await page.locator('.estimate-form').innerText(), /Enable JavaScript/);
    } finally { await closePage(page); }
  });

  await check("isolated staging form synthetic HTTP failure/retry/success, duplicate lock and honeypot", async () => {
    const contactHtml = await readFile("build/client/contact/index.html", "utf8");
    const stylePaths = [...contactHtml.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(match => match[1]);
    const fixtureCss = (await Promise.all(stylePaths.map(path => readFile(join("build/client", path), "utf8")))).join("\n").replaceAll("/assets/", `${origin.replace(/\/$/, "")}/assets/`);
    const fixtureEntry = `import React from 'react';
      import {createRoot} from 'react-dom/client';
      import {EstimateForm} from '/app/features/inquiry/estimate-form.tsx';
      import {createInquiryTransport} from '/app/features/inquiry/estimate-transport.ts';
      const submitInquiry = createInquiryTransport('staging', {request: (_url, init) => fetch('/__qa-submit', init)});
      createRoot(document.getElementById('root')).render(React.createElement(EstimateForm,{mode:'staging', submitInquiry}));`;
    const server = await createServer({
      configFile: false, cacheDir: join(tmpdir(), 'springwood-phase4-form-fixture'),
      optimizeDeps: { noDiscovery: true, include: ['react', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'] }, server: { host: '127.0.0.1', port: 5296, strictPort: true },
      plugins: [{ name: 'qa-isolated-fixture', resolveId(id) { if (id === '/__qa-entry.jsx') return '\0qa-entry'; }, load(id) { if (id === '\0qa-entry') return fixtureEntry; }, configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/__qa-styles.css') { res.setHeader('Content-Type', 'text/css'); res.end(fixtureCss); return; }
          if (req.url === '/__qa-fixture') { res.setHeader('Content-Type', 'text/html'); res.end('<html lang="en"><head><title>Synthetic isolated QA fixture</title><link rel="stylesheet" href="/__qa-styles.css"></head><body class="springwood-site springwood-contact"><main class="container" style="padding:24px"><h1>Synthetic form fixture</h1><div id="root" class="contact-inquiry"></div></main><script type="module" src="/__qa-entry.jsx"></script></body></html>'); return; }
          next();
        });
      } }],
    });
    await server.listen();
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage(); page.setDefaultTimeout(10000);
    page.on("pageerror", error => console.error("FIXTURE_PAGEERROR", error.message)); page.on("console", message => { if (message.type() === "error") console.error("FIXTURE_CONSOLE", message.text()); });
    let attempt = 0; let releaseRequest;
    const payloads = [];
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://127.0.0.1:5296' && url.origin !== new URL(origin).origin) return route.abort();
      if (url.pathname !== '/__qa-submit') return route.continue();
      payloads.push(route.request().postData()); attempt++;
      await new Promise(resolve => { releaseRequest = resolve; });
      await route.fulfill({ status: attempt === 1 ? 503 : 200, body: attempt === 1 ? 'synthetic failure' : 'synthetic acceptance' });
    });
    try {
      await page.goto('http://127.0.0.1:5296/__qa-fixture');
      await page.locator('.estimate-form fieldset').waitFor();
      await page.waitForFunction(() => document.querySelector('fieldset')?.disabled === false);
      await fillSample(page);
      const submit = page.locator('button[type="submit"]');
      await submit.click(); await page.getByRole('status').filter({ hasText: /Submitting your inquiry/ }).waitFor();
      assert.equal(await page.locator('fieldset').getAttribute('aria-busy'), 'true');
      assert.equal(await submit.isEnabled(), false);
      await page.locator('form').evaluate(el => { el.requestSubmit(); el.requestSubmit(); });
      await page.waitForFunction(() => document.querySelector('fieldset').disabled);
      assert.equal(attempt, 1);
      await page.screenshot({ path: join(output, 'fixture-pending-390.png'), fullPage: true });
      await page.setViewportSize({ width: 1440, height: 900 }); await page.screenshot({ path: join(output, 'fixture-pending-1440.png'), fullPage: true }); await page.setViewportSize({ width: 390, height: 844 });
      await writeFile(join(output, 'fixture-pending-accessibility.txt'), await page.locator('form').ariaSnapshot());
      releaseRequest();
      await page.getByRole('alert').filter({ hasText: /Unable to confirm/ }).waitFor();
      assert.equal(await page.getByRole('alert').evaluate(el => el === document.activeElement), true);
      assert.equal(await page.locator('#estimate-name').inputValue(), 'Synthetic Phase 4');
      await page.screenshot({ path: join(output, 'fixture-failure-390.png'), fullPage: true });
      await page.setViewportSize({ width: 1440, height: 900 }); await page.screenshot({ path: join(output, 'fixture-failure-1440.png'), fullPage: true }); await page.setViewportSize({ width: 390, height: 844 });
      await writeFile(join(output, 'fixture-failure-accessibility.txt'), await page.locator('form').ariaSnapshot());
      await submit.click(); await page.getByRole('status').filter({ hasText: /Submitting/ }).waitFor();
      assert.equal(attempt, 2); releaseRequest();
      await page.getByRole('status').filter({ hasText: /was accepted/ }).waitFor();
      assert.equal(await submit.innerText(), 'Inquiry accepted'); assert.equal(await submit.isEnabled(), false); await page.locator('form').evaluate(el => el.requestSubmit()); assert.equal(attempt, 2);
      assert.equal(new URLSearchParams(payloads[1]).get('form-name'), 'springwood-estimate');
      assert.equal(new URLSearchParams(payloads[1]).get('email'), 'synthetic-phase4@example.invalid');
      assert.equal(new URLSearchParams(payloads[1]).get('bot-field'), '');
      await page.screenshot({ path: join(output, 'fixture-retry-success-390.png'), fullPage: true });
      await page.setViewportSize({ width: 1440, height: 900 }); await page.screenshot({ path: join(output, 'fixture-retry-success-1440.png'), fullPage: true }); await page.setViewportSize({ width: 390, height: 844 });
      await writeFile(join(output, 'fixture-success-accessibility.txt'), await page.locator('form').ariaSnapshot());
      await page.locator('#estimate-name').fill('Edited synthetic');
      assert.equal(await page.getByRole('status').innerText(), '');
      await page.locator('#estimate-bot-field').evaluate(el => { const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(el, 'synthetic bot'); el.dispatchEvent(new Event('input',{bubbles:true})); });
      await submit.click(); await page.getByRole('alert').filter({ hasText: /Unable to confirm/ }).waitFor();
      assert.equal(attempt, 2, 'honeypot must not send');
      await writeFile(join(output, 'fixture-transport.json'), JSON.stringify({ attempts: attempt, payloads }, null, 2));
      const ssr = await server.ssrLoadModule('/app/features/inquiry/estimate-form.tsx');
      for (const mode of ['local', 'staging', 'production']) {
        const html = renderToStaticMarkup(createElement(ssr.EstimateForm, { mode }));
        assert.match(html, /<fieldset disabled=""/);
        assert.match(html, /Enable JavaScript/);
      }
    } finally { await page.close(); await server.close(); }
  });
  await check("local release SEO files and inert exact-field static inquiry definition", async () => {
    const context = await browser.newContext();
    const page = await context.newPage();
    try {
      const robots = await context.request.get(new URL('/robots.txt', origin).href);
      assert.equal(robots.status(), 200); assert.match(await robots.text(), /Disallow:\s*\//);
      const sitemap = await context.request.get(new URL('/sitemap.xml', origin).href);
      assert.equal(sitemap.status(), 200); assert.doesNotMatch(await sitemap.text(), /<loc>/);
      const formDefinition = await context.request.get(new URL('/form-definition.html', origin).href);
      assert.equal(formDefinition.status(), 200);
      const html = await formDefinition.text();
      assert.doesNotMatch(html, /data-netlify=/);
      await page.setContent(html);
      assert.equal(await page.locator('form[name="springwood-estimate"]').isVisible(), false);
      assert.equal(await page.locator('button,input[type="submit"]').count(), 0);
      const names = await page.locator('input,textarea,select').evaluateAll(elements => elements.map(element => element.name).sort());
      assert.deepEqual(names, ['form-name','bot-field','name','company','email','phone','projectName','municipality','projectType','timeline','details'].sort());
      await writeFile(join(output, 'local-release-static-check.txt'), 'robots Disallow /; sitemap empty; static definition hidden and inert; exact 11 transport field names PASS\n');
    } finally { await page.close(); }
  });
} finally {
  await writeFile(join(output, process.env.QA_ONLY ? `results-${process.env.QA_ONLY.replace(/[^a-z0-9]/gi, "-")}.json` : "results.json"), JSON.stringify({ origin, browser: browser.version(), node: process.version, results }, null, 2));
  console.log(`TOTAL ${results.filter(result => result.passed).length} passed / ${results.filter(result => !result.passed).length} failed`);
  await automation.close();
}
if (results.some(result => !result.passed)) process.exitCode = 1;
