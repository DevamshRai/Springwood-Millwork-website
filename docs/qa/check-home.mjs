import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { launchQaBrowser, waitForPageReady } from "./browser.mjs";

const origin = process.argv[2] ?? "http://127.0.0.1:4173";
const channel = process.env.QA_CHROME_CHANNEL || "chrome";
const directory = fileURLToPath(new URL("./", import.meta.url));
await mkdir(directory, { recursive: true });
const automation = await launchQaBrowser(chromium, { channel });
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
const captureScreenshots = !process.argv.includes("--no-screenshots");

async function check(label, callback) {
  try {
    await callback();
    console.log(`PASS ${label}`);
  } catch (error) {
    failures.push(label);
    console.error(`FAIL ${label}: ${error.message}`);
  }
}

try {
  for (const width of [320, 375, 376, 390, 640, 641, 768, 800, 801, 1024, 1440]) {
    const page = await newPage({ viewport: { width, height: width === 1440 ? 1000 : 844 } });
    await page.route("https://www.openstreetmap.org/export/embed.html?*", route => route.fulfill({ contentType: "text/html", body: '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }));
    const issues = [];
    page.on("console", (message) => {
      if (message.type() === "error") issues.push(`${message.text()} ${message.location().url}`.trim());
    });
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("response", (response) => { if (response.status() >= 400) issues.push(`${response.status()} ${response.url()}`); });
    page.on("requestfailed", (request) => {
      const failure = request.failure()?.errorText;
      if (failure === "net::ERR_ABORTED" && new URL(request.url()).pathname === "/favicon.svg") return;
      issues.push(`${failure} ${request.url()}`);
    });

    await check(`${width}px renders without overflow or broken assets`, async () => {
      const response = await page.goto(origin, { waitUntil: "domcontentloaded" });
      await waitForPageReady(page);
      assert.equal(response.status(), 200);
      const layout = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        width: document.documentElement.clientWidth,
        brokenImages: [...document.images].filter((image) => !image.complete || !image.naturalWidth).map((image) => image.src),
      }));
      assert.deepEqual(layout.brokenImages, []);
      assert.ok(layout.scrollWidth <= layout.width, `${layout.scrollWidth}px content exceeds ${layout.width}px viewport`);
      assert.deepEqual(issues, []);
    });

    if (width === 390 || width === 1440) {
      if (captureScreenshots) await page.screenshot({ path: `${directory}/phase-2-home-${width}.png`, fullPage: true });
      if (captureScreenshots) await page.screenshot({ path: `${directory}/phase-2-home-${width}-viewport.png` });
      await check(`${width}px semantic shell and links`, async () => {
        assert.equal(await page.locator("html").getAttribute("lang"), "en-CA");
        assert.equal(await page.getByRole("main").count(), 1);
        assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
        assert.match(await page.title(), /Springwood Millwork/);
        assert.ok(await page.locator('meta[name="description"]').getAttribute("content"));
        const deadFragments = await page.locator('a[href^="#"]').evaluateAll((links) => links.map((link) => link.hash.slice(1)).filter((id) => !document.getElementById(id)));
        assert.deepEqual(deadFragments, []);
      });

      await check(`${width}px keyboard skip link moves focus to main`, async () => {
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Skip to content");
        const skip = await page.getByRole("link", { name: "Skip to content" }).boundingBox();
        assert.ok(skip && skip.y >= 0 && skip.y < 60, "focused skip link should appear at the top of the viewport");
        await page.keyboard.press("Enter");
        assert.equal(await page.evaluate(() => document.activeElement.id), "main");
      });

      await check(`${width}px hero estimate link opens the contact route`, async () => {
        await page.locator(".home-hero").getByRole("link", { name: "Request an estimate" }).click();
        assert.equal(new URL(page.url()).pathname, "/contact");
        await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
        await page.goBack();
        await page.locator(".home-hero").getByRole("heading", { level: 1 }).waitFor();
      });
    }

    if (width === 390) {
      await check("390px mobile menu opens by keyboard and Escape restores focus", async () => {
        await page.goto(origin);
        await waitForPageReady(page);
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        assert.equal(await page.getByRole("navigation", { name: "Main navigation" }).count(), 0);
        await trigger.focus();
        await page.keyboard.press("Enter");
        assert.equal(await menu.getAttribute("open"), "");
        if (captureScreenshots) await page.screenshot({ path: `${directory}/phase-2-home-390-menu.png` });
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Projects");
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("open"), null);
        assert.equal(await trigger.evaluate((element) => element === document.activeElement), true);
      });

      await check("390px mobile menu estimate link opens the contact route", async () => {
        const menu = page.locator(".mobile-menu");
        await menu.locator("summary").click();
        await menu.getByRole("link", { name: "Request an estimate" }).click();
        await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
        assert.equal(new URL(page.url()).pathname, "/contact");
      });

      await check("390px keyboard menu selection closes the menu and opens Projects", async () => {
        await page.goto(origin);
        await waitForPageReady(page);
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        await trigger.focus();
        await page.keyboard.press("Enter");
        await page.keyboard.press("Tab");
        await page.keyboard.press("Enter");
        await page.waitForURL("**/projects");
        assert.equal(new URL(page.url()).pathname, "/projects");
        assert.equal(await menu.getAttribute("open"), null);
        assert.ok(await page.getByRole("heading", { level: 1 }).isVisible());
      });
    }

    if (width === 1440) {
      await check("desktop navigation and footer links reach standalone routes", async () => {
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        for (const [name, path] of [["Services", "/services"], ["Projects", "/projects"], ["About", "/about"], ["Our process", "/our-process"]]) {
          const link = nav.getByRole("link", { name });
          await link.focus();
          await link.press("Enter");
          await page.waitForURL(`**${path}`);
          assert.equal(new URL(page.url()).pathname, path);
        }
        await page.getByRole("contentinfo").locator('a[href="/contact"]').click();
        assert.equal(new URL(page.url()).pathname, "/contact");
        await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
        await page.goBack();
        const headerEstimate = page.getByRole("banner").getByRole("link", { name: "Request an estimate" });
        await headerEstimate.focus();
        await headerEstimate.press("Enter");
        await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
        assert.equal(new URL(page.url()).pathname, "/contact");
        await page.goBack();
        await page.goto(origin, { waitUntil: "domcontentloaded" });
        await waitForPageReady(page);
      });

      await check("DM Sans is loaded", async () => {
        const families = await page.evaluate(() => [...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family.replaceAll('"', "")));
        assert.ok(families.includes("DM Sans Variable"), `loaded font faces: ${families.join(", ") || "none"}`);
      });

      await check("homepage text contrast meets sampled WCAG thresholds", async () => {
        const samples = [
          { foreground: ".home-hero h1", background: ".home-hero", minimum: 3 },
          { foreground: ".home-hero a", background: ".home-hero a", minimum: 4.5 },
          { foreground: "#services li p", background: "#services", minimum: 4.5 },
          { foreground: "#projects p", background: "#projects", minimum: 4.5 },
          { foreground: "footer p", background: "footer", minimum: 4.5 },
        ];
        const results = await page.evaluate((pairs) => {
          function luminance(color) {
            const channels = color.match(/[\d.]+/g).slice(0, 3).map((channel) => Number(channel) / 255);
            const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
            return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
          }

          return pairs.map(({ foreground, background, minimum }) => {
            const foregroundColor = luminance(getComputedStyle(document.querySelector(foreground)).color);
            const backgroundColor = luminance(getComputedStyle(document.querySelector(background)).backgroundColor);
            const ratio = (Math.max(foregroundColor, backgroundColor) + 0.05) / (Math.min(foregroundColor, backgroundColor) + 0.05);
            return { foreground, ratio, minimum };
          });
        }, samples);
        for (const { foreground, ratio, minimum } of results) {
          assert.ok(ratio >= minimum, `${foreground} contrast ${ratio.toFixed(2)}:1 below ${minimum}:1`);
        }
      });
    }
    await closePage(page);
  }

  const staticPage = await newPage({ javaScriptEnabled: false });
  await staticPage.route("https://www.openstreetmap.org/export/embed.html?*", route => route.fulfill({ contentType: "text/html", body: '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }));
  await check("pre-rendered heading, anchor and preview noindex are present with JavaScript disabled", async () => {
    await staticPage.goto(origin);
    await waitForPageReady(staticPage);
    assert.ok(await staticPage.getByRole("heading", { level: 1 }).isVisible());
    assert.equal(await staticPage.locator('meta[name="robots"]').getAttribute("content"), "noindex");
    await staticPage.locator(".home-hero").getByRole("link", { name: "Request an estimate" }).click();
    assert.equal(new URL(staticPage.url()).pathname, "/contact");
    assert.ok(await staticPage.getByRole("heading", { level: 1, name: "Request an estimate" }).isVisible());
    assert.equal(await staticPage.locator('meta[name="robots"]').getAttribute("content"), "noindex");
  });
} finally {
  await automation.close();
}

if (failures.length) process.exitCode = 1;
