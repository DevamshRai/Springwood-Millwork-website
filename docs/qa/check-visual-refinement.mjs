import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://127.0.0.1:5174/";
const output = fileURLToPath(new URL("./", import.meta.url));
const browser = await chromium.launch({ channel: process.env.QA_CHROME_CHANNEL || "chrome" });
const failures = [];

async function check(label, callback) {
  try {
    await callback();
    console.log(`PASS ${label}`);
  } catch (error) {
    failures.push(label);
    console.error(`FAIL ${label}: ${error.message}`);
  }
}

async function open(page, path) {
  const response = await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
}

function observeErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText;
    if (failure === "net::ERR_ABORTED" && new URL(request.url()).pathname === "/favicon.svg") return;
    errors.push(`${failure} ${request.url()}`);
  });
  return errors;
}

async function assertLayout(page, width) {
  assert.equal(await page.getByRole("main").count(), 1);
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  assert.equal(await page.getByRole("banner").count(), 1);
  assert.equal(await page.getByRole("contentinfo").count(), 1);
  assert.equal(await page.locator(".mobile-menu").isVisible(), width <= 800);
  assert.equal(await page.locator(".desktop-nav").isVisible(), width > 800);
  const layout = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    bodyWidth: document.body.scrollWidth,
    title: document.title,
  }));
  assert.ok(layout.documentWidth <= layout.viewportWidth, `document width ${layout.documentWidth}px exceeds ${layout.viewportWidth}px viewport`);
  assert.ok(layout.bodyWidth <= layout.viewportWidth, `body width ${layout.bodyWidth}px exceeds ${layout.viewportWidth}px viewport`);
  assert.match(layout.title, /Springwood Millwork/);
}

async function assertSkipLink(page) {
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  assert.equal(await skip.evaluate((element) => document.activeElement === element), true);
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "main");
}

async function checkLinks(page, homeTargets) {
  const links = await page.locator("a[href]").evaluateAll((anchors) => anchors.map((anchor) => ({
    pathname: anchor.pathname,
    hash: anchor.hash,
    origin: anchor.origin,
  })));
  for (const link of links) {
    if (link.origin === "https://www.openstreetmap.org") {
      assert.match(link.hash, /^#map=/);
      continue;
    }
    assert.equal(link.origin, new URL(base).origin);
    assert.ok(["/", "/contact"].includes(link.pathname), `unexpected local link to ${link.pathname}`);
    if (!link.hash) continue;
    const id = decodeURIComponent(link.hash.slice(1));
    const exists = link.pathname === "/" ? homeTargets.includes(id) : id === "main";
    assert.ok(exists, `missing target for ${link.pathname}${link.hash}`);
  }
}

async function decodeImages(page) {
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    const dimensions = await image.evaluate(async (element) => {
      await element.decode();
      return {
        width: element.naturalWidth,
        height: element.naturalHeight,
        reserved: element.hasAttribute("width") && element.hasAttribute("height"),
        hasAlt: element.hasAttribute("alt"),
      };
    });
    assert.ok(dimensions.width && dimensions.height && dimensions.reserved && dimensions.hasAlt);
  }
}

async function capture(page, route, width, height) {
  await page.evaluate(() => {
    document.activeElement?.blur();
    window.scrollTo(0, 0);
  });
  if (route === "home") {
    await page.locator('header[data-scroll-state="top"]').waitFor();
  }
  const prefix = `${output}/refinement-${route}-${width}x${height}`;
  await page.screenshot({ path: `${prefix}-viewport.png`, animations: "disabled" });
  await page.screenshot({ path: `${prefix}-full.png`, fullPage: true, animations: "disabled" });
}

async function sharedBrand(page) {
  return page.evaluate(() => {
    const wordmark = getComputedStyle(document.querySelector("header .wordmark span"));
    const site = getComputedStyle(document.querySelector(".springwood-site"));
    const footer = getComputedStyle(document.querySelector("footer"));
    return {
      family: wordmark.fontFamily,
      size: wordmark.fontSize,
      weight: wordmark.fontWeight,
      pageBackground: site.backgroundColor,
      footerBackground: footer.backgroundColor,
      action: site.getPropertyValue("--brand-accent").trim(),
    };
  });
}

try {
  for (const width of [320, 390, 640, 768, 800, 801, 1024, 1440]) {
    const height = width === 1440 ? 900 : 844;
    const captureWidth = width === 390 || width === 1440;
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    page.setDefaultTimeout(8000);
    const errors = observeErrors(page);
    let homeTargets = [];
    let homeBrand;

    await check(`${width}px Home layout, shared landmarks and assets`, async () => {
      await open(page, "/");
      await assertLayout(page, width);
      homeBrand = await sharedBrand(page);
      assert.match(homeBrand.family, /DM Sans/i);
      assert.equal(homeBrand.action, "#744122");
      homeTargets = await page.locator("[id]").evaluateAll((elements) => elements.map((element) => element.id));
      await checkLinks(page, homeTargets);
      assert.equal(await page.locator(".home-service-grid > li").count(), 5);
      assert.equal(await page.locator("#projects img, #projects a").count(), 0);
      assert.match(await page.locator("#projects").innerText(), /pending approval/i);
      if (captureWidth) {
        await assertSkipLink(page);
        await decodeImages(page);
        await capture(page, "home", width, height);
      }
      assert.deepEqual(errors, []);
    });

    await check(`${width}px Contact layout, shared landmarks and links`, async () => {
      await open(page, "/contact");
      await assertLayout(page, width);
      assert.deepEqual(await sharedBrand(page), homeBrand);
      await checkLinks(page, homeTargets);
      await page.getByRole("heading", { name: "Request an estimate", level: 1 }).waitFor();
      assert.equal(await page.locator('header a[aria-current="page"]').count(), 2);
      if (captureWidth) {
        await assertSkipLink(page);
        await decodeImages(page);
        await capture(page, "contact", width, height);
      }
      assert.deepEqual(errors, []);
    });

    if (captureWidth) {
      await check(`${width}px shared header and footer reach homepage anchors and estimate route`, async () => {
        await open(page, "/contact");
        const header = page.getByRole("banner");
        if (width <= 800) {
          const summary = header.locator("summary");
          await summary.focus();
          await summary.press("Enter");
          await page.keyboard.press("Tab");
          await page.keyboard.press("Escape");
          assert.equal(await summary.evaluate((element) => document.activeElement === element), true);
          assert.equal(await header.locator("details").getAttribute("open"), null);
          await summary.press("Enter");
        }
        await header.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects" }).click();
        await page.waitForLoadState("networkidle");
        assert.equal(new URL(page.url()).pathname, "/");
        assert.equal(new URL(page.url()).hash, "#projects");
        assert.equal(await page.evaluate(() => document.activeElement.id), "projects");
        await page.getByRole("contentinfo").getByRole("link", { name: "Contact" }).click();
        await page.waitForLoadState("networkidle");
        assert.equal(new URL(page.url()).pathname, "/contact");
        await page.getByRole("contentinfo").getByRole("link", { name: "Our process" }).click();
        await page.waitForLoadState("networkidle");
        assert.equal(new URL(page.url()).hash, "#process");
        assert.equal(await page.evaluate(() => document.activeElement.id), "process");
        assert.deepEqual(errors, []);
      });
    }

    await page.close();
  }
} finally {
  await browser.close();
}

if (failures.length) process.exitCode = 1;
