import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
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
const output = fileURLToPath(new URL("./phase3/", import.meta.url));
const capture = !process.argv.includes("--no-screenshots");
const engine = process.env.QA_BROWSER ?? "chromium";
const automation = await launchQaBrowser(({ chromium, firefox, webkit })[engine],
  engine === "chromium" ? { channel: process.env.QA_CHROME_CHANNEL || "chrome" } : {},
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

async function check(label, callback) {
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
  await page.route("https://www.openstreetmap.org/export/embed.html?*", route => route.fulfill({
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
    { width: 320, height: 844 }, { width: 390, height: 844 }, { width: 700, height: 390 },
    { width: 768, height: 1024 }, { width: 800, height: 844 }, { width: 801, height: 844 },
    { width: 1440, height: 900 },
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
      configFile: false, cacheDir: join(tmpdir(), "springwood-phase3-qa-vite"),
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
} finally {
  console.log(`TOTAL ${results.filter(result => result.passed).length} passed / ${results.filter(result => !result.passed).length} failed`);
  await automation.close();
}
if (results.some(result => !result.passed)) process.exitCode = 1;
