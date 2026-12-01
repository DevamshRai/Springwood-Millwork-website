import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { launchQaBrowser, waitForPageReady } from "./browser.mjs";

const origin = process.argv[2] ?? "http://127.0.0.1:4173/";
const output = fileURLToPath(new URL("./", import.meta.url));
const screenshotPrefix = process.env.QA_SCREENSHOT_PREFIX ?? "correction-";
const captureScreenshots = !process.argv.includes("--no-screenshots");
const automation = await launchQaBrowser(chromium, { channel: process.env.QA_CHROME_CHANNEL || "chrome" });
const { browser } = automation;
const failures = [];
const contexts = new Map();
console.log(`ENV ${process.version} browser ${browser.version()} PID ${process.pid}`);

async function newPage(options = {}) {
  const { viewport, ...contextOptions } = options;
  const key = JSON.stringify(contextOptions);
  if (!contexts.has(key)) contexts.set(key, await browser.newContext(contextOptions));
  const page = await contexts.get(key).newPage();
  page.setDefaultNavigationTimeout(30_000);
  if (viewport) await page.setViewportSize(viewport);
  return page;
}

async function closePage(page) {
  let timer;
  try {
    await Promise.race([page.close(), new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("QA page teardown timed out")), 10_000); })]);
  } finally { clearTimeout(timer); }
}

async function check(label, callback) {
  try {
    await callback();
    console.log(`PASS ${label}`);
  } catch (error) {
    failures.push(label);
    console.error(`FAIL ${label}: ${error.message}`);
  }
}

async function openHome(page) {
  const response = await page.goto(origin, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  assert.equal(response.status(), 200);
  await page.getByRole("heading", { level: 1 }).waitFor();
  // Observe the existing media-query effect before interacting with native controls.
  // Loading the document alone does not finish the development client's async imports.
  const reducedMotion = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (reducedMotion) await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.getByRole("button", { name: "Pause slideshow" }).waitFor();
  if (reducedMotion) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.getByRole("button", { name: "Play slideshow" }).waitFor();
  }
}

function observeErrors(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText;
    // Chrome may cancel its previous icon request when an anchor opens a new document.
    // The desktop check verifies the icon response separately.
    if (failure === "net::ERR_ABORTED" && new URL(request.url()).pathname === "/favicon.svg") return;
    errors.push(`${failure} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

function carousel(page) {
  const hero = page.locator(".home-hero--demo");
  return {
    hero,
    counter: hero.locator(".home-slide-count"),
    image: hero.locator(".home-hero-media img.is-active"),
    next: hero.getByRole("button", { name: "Next slide" }),
    previous: hero.getByRole("button", { name: "Previous slide" }),
    pause: hero.getByRole("button", { name: "Pause slideshow" }),
    play: hero.getByRole("button", { name: "Play slideshow" }),
  };
}

async function assertSlide(carouselState, number) {
  const page = carouselState.counter.page();
  await page.waitForFunction((expected) => {
    const current = document.querySelector('.home-slide-count [aria-hidden="true"]')?.textContent.match(/\d+/)?.[0];
    return Number(current) === expected;
  }, number, { timeout: 4000 });
  const [current, total] = (await carouselState.counter.locator('[aria-hidden="true"]').textContent()).match(/\d+/g).map(Number);
  assert.equal(total, 3);
  assert.equal(current, number);
  assert.equal(await carouselState.image.count(), 1);
  await carouselState.image.evaluate((image) => image.decode());
  assert.ok(await carouselState.image.evaluate((image) => image.naturalWidth > 0));
  return carouselState.image.getAttribute("src");
}

try {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    const size = `${viewport.width}x${viewport.height}`;
    const page = await newPage({ viewport, reducedMotion: "reduce" });
    await page.route("https://www.openstreetmap.org/export/embed.html?*", route => route.fulfill({ contentType: "text/html", body: '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }));
    page.setDefaultTimeout(8000);
    const errors = observeErrors(page);

    await check(`${size} captures first hero slide and page without overflow or asset errors`, async () => {
      await openHome(page);
      await assertSlide(carousel(page), 1);
      const measurements = await page.evaluate(() => {
        const heading = document.querySelector("h1").getBoundingClientRect();
        const hero = document.querySelector(".home-hero--demo").getBoundingClientRect();
        const header = document.querySelector("header").getBoundingClientRect();
        return {
          documentWidth: document.documentElement.scrollWidth,
          hero: { width: hero.width, height: hero.height, top: hero.top },
          header: { height: header.height, top: header.top },
          heading: { x: heading.x, y: heading.y, right: heading.right, bottom: heading.bottom },
          sections: [...document.querySelectorAll("main > section")].map((section) => section.id || section.className),
          brokenImages: [...document.images].filter((image) => image.complete && !image.naturalWidth).map((image) => image.src),
        };
      });
      assert.ok(measurements.documentWidth <= viewport.width, "unexpected horizontal overflow");
      assert.equal(measurements.hero.width, viewport.width, "hero must run edge to edge");
      assert.equal(measurements.hero.top, 0, "hero must sit behind the overlaid header");
      assert.ok(measurements.hero.height >= viewport.height * 0.9, "hero must occupy most of the initial viewport");
      assert.ok(measurements.heading.x >= 0 && measurements.heading.right <= viewport.width, "hero heading outside viewport width");
      assert.deepEqual(measurements.brokenImages, []);
      console.log(`MEASURE ${size} ${JSON.stringify(measurements)}`);
      if (captureScreenshots) {
        await page.screenshot({ path: `${output}/${screenshotPrefix}${size}-viewport.png`, animations: "disabled" });
        await page.screenshot({ path: `${output}/${screenshotPrefix}${size}-full.png`, fullPage: true, animations: "disabled" });
      }
      assert.deepEqual(errors, []);
    });

    await check(`${size} heading hierarchy, landmarks, keyboard skip and estimate navigation`, async () => {
      assert.equal(await page.getByRole("main").count(), 1);
      assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
      assert.equal(await page.locator(".mobile-menu").isVisible(), viewport.width <= 800);
      assert.equal(await page.locator(".desktop-nav").isVisible(), viewport.width > 800);
      await page.keyboard.press("Tab");
      const skip = page.getByRole("link", { name: "Skip to content" });
      assert.equal(await skip.evaluate((element) => document.activeElement === element), true);
      await page.keyboard.press("Enter");
      assert.equal(await page.evaluate(() => document.activeElement.id), "main");
      await carousel(page).hero.getByRole("link", { name: /estimate/i }).click();
      assert.equal(new URL(page.url()).pathname, "/contact");
      await page.getByRole("heading", { name: "Request an estimate", level: 1 }).waitFor();
      await page.waitForLoadState("load");
      await page.waitForFunction(() => document.querySelector(".estimate-form fieldset")?.disabled === false);
      assert.deepEqual(errors, []);
    });

    if (viewport.width === 1440) {
      await check("desktop header hides on downward scroll and reappears on a cream surface", async () => {
        await openHome(page);
        const favicon = await page.request.get(new URL("/favicon.svg", origin).href);
        assert.equal(favicon.status(), 200);
        assert.match(favicon.headers()["content-type"], /image\/svg\+xml/);
        const header = page.getByRole("banner");
        assert.equal(await header.getAttribute("data-scroll-state"), "top");
        assert.equal(await header.evaluate((element) => getComputedStyle(element).backgroundColor), "rgba(0, 0, 0, 0)");
        await page.evaluate(() => window.scrollTo(0, 1000));
        await page.locator('header[data-scroll-state="hidden"]').waitFor();
        assert.ok((await header.boundingBox()).y < 0);
        await page.evaluate(() => window.scrollTo(0, 750));
        await page.locator('header[data-scroll-state="shown"]').waitFor();
        assert.equal((await header.boundingBox()).y, 0);
        assert.notEqual(await header.evaluate((element) => getComputedStyle(element).backgroundColor), "rgba(0, 0, 0, 0)");
      });
    }

    if (viewport.width === 390) {
      await check("mobile menu is accessible by keyboard and estimate link works by pointer", async () => {
        await openHome(page);
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        await trigger.focus();
        await trigger.press("Enter");
        assert.equal(await menu.getAttribute("open"), "");
        await page.keyboard.press("Tab");
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("open"), null);
        assert.equal(await trigger.evaluate((element) => document.activeElement === element), true);
        await trigger.click();
        if (captureScreenshots) {
          await page.screenshot({ path: `${output}/${screenshotPrefix}390x844-menu.png`, animations: "disabled" });
        }
        await menu.getByRole("link", { name: /estimate/i }).click();
        assert.equal(new URL(page.url()).pathname, "/contact");
        await page.getByRole("heading", { name: "Request an estimate", level: 1 }).waitFor();
        await page.waitForLoadState("load");
      await page.waitForFunction(() => document.querySelector(".estimate-form fieldset")?.disabled === false);
        assert.deepEqual(errors, []);
      });
    }
    await closePage(page);
  }

  await check("three slides autoplay, wrap, pause by explicit control and restart", async () => {
    const page = await newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    const errors = observeErrors(page);
    await page.clock.install();
    await openHome(page);
    const controls = carousel(page);
    const first = await assertSlide(controls, 1);
    await page.clock.fastForward(6600);
    const second = await assertSlide(controls, 2);
    await page.clock.fastForward(6600);
    const third = await assertSlide(controls, 3);
    assert.equal(new Set([first, second, third]).size, 3);
    await page.clock.fastForward(6600);
    assert.equal(await assertSlide(controls, 1), first);
    await controls.pause.click();
    await page.mouse.move(5, 5);
    await page.clock.fastForward(13200);
    await assertSlide(controls, 1);
    await controls.play.click();
    await page.clock.fastForward(6600);
    await assertSlide(controls, 2);
    assert.deepEqual(errors, []);
    await closePage(page);
  });

  await check("keyboard controls change slides, wrap backwards and pause automatic rotation", async () => {
    const page = await newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    await page.clock.install();
    await openHome(page);
    const controls = carousel(page);
    await controls.previous.focus();
    await page.clock.fastForward(6600);
    await assertSlide(controls, 1);
    await controls.previous.press("Enter");
    await assertSlide(controls, 3);
    await controls.next.press("Space");
    await assertSlide(controls, 1);
    await page.getByRole("heading", { level: 1 }).click();
    await page.mouse.move(0, 899);
    await page.clock.fastForward(13200);
    await assertSlide(controls, 1);
    assert.equal(await controls.play.count(), 1);
    await closePage(page);
  });

  await check("hover pauses automatic rotation and leaving the hero resumes it", async () => {
    const page = await newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    await page.clock.install();
    await openHome(page);
    const controls = carousel(page);
    await controls.hero.hover();
    await page.clock.fastForward(6600);
    await assertSlide(controls, 1);
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.mouse.move(10, 850);
    await page.clock.fastForward(6600);
    await assertSlide(controls, 2);
    await closePage(page);
  });

  await check("reduced motion starts paused and allows manual navigation", async () => {
    const page = await newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    await page.clock.install();
    await openHome(page);
    const controls = carousel(page);
    await page.clock.fastForward(13200);
    await assertSlide(controls, 1);
    assert.equal(await controls.play.count(), 1);
    await controls.next.click();
    await assertSlide(controls, 2);
    await closePage(page);
  });
} finally {
  await automation.close();
}

if (failures.length) process.exitCode = 1;
