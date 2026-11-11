import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const origin = process.argv[2] ?? "http://127.0.0.1:4173";
const channel = process.env.QA_CHROME_CHANNEL || "chrome";
const directory = fileURLToPath(new URL("./", import.meta.url));
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel });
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

try {
  for (const width of [320, 390, 640, 768, 801, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: width === 1440 ? 1000 : 844 } });
    const issues = [];
    page.on("console", (message) => {
      if (message.type() === "error") issues.push(`${message.text()} ${message.location().url}`.trim());
    });
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("response", (response) => { if (response.status() >= 400) issues.push(`${response.status()} ${response.url()}`); });
    page.on("requestfailed", (request) => issues.push(`${request.failure()?.errorText} ${request.url()}`));

    await check(`${width}px renders without overflow or broken assets`, async () => {
      const response = await page.goto(origin, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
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
      await page.screenshot({ path: `${directory}/home-${width}.png`, fullPage: true });
      await page.screenshot({ path: `${directory}/home-${width}-viewport.png` });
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

      await check(`${width}px hero estimate link reaches the draft contact section`, async () => {
        await page.locator(".hero").getByRole("link", { name: "Request an estimate" }).click();
        assert.equal(new URL(page.url()).hash, "#estimate");
        assert.ok(await page.locator("#estimate").getByRole("heading", { name: "Request an estimate" }).isVisible());
      });
    }

    if (width === 390) {
      await check("390px mobile menu opens by keyboard and Escape restores focus", async () => {
        await page.goto(origin);
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        assert.equal(await page.getByRole("navigation", { name: "Main navigation" }).count(), 0);
        await trigger.focus();
        await page.keyboard.press("Enter");
        assert.equal(await menu.getAttribute("open"), "");
        await page.keyboard.press("Tab");
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), "Services");
        await page.keyboard.press("Escape");
        assert.equal(await menu.getAttribute("open"), null);
        assert.equal(await trigger.evaluate((element) => element === document.activeElement), true);
      });

      await check("390px keyboard menu selection closes the menu and keeps focus in context", async () => {
        const menu = page.locator(".mobile-menu");
        const trigger = menu.locator("summary");
        await trigger.focus();
        await page.keyboard.press("Enter");
        await page.keyboard.press("Tab");
        await page.keyboard.press("Enter");
        assert.equal(new URL(page.url()).hash, "#services");
        assert.equal(await menu.getAttribute("open"), null);
        const active = await page.evaluate(() => ({ tag: document.activeElement.tagName, inDestination: Boolean(document.activeElement.closest("#services")) }));
        assert.ok(active.inDestination, `focus is ${active.tag} after selecting Services`);
      });
    }

    if (width === 1440) {
      await check("desktop navigation and footer links reach the expected sections", async () => {
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        for (const [name, hash] of [["Services", "#services"], ["Projects", "#projects"], ["About", "#about"], ["Our process", "#process"]]) {
          await nav.getByRole("link", { name }).click();
          assert.equal(new URL(page.url()).hash, hash);
        }
        await page.getByRole("contentinfo").getByRole("link", { name: "Contact (draft)" }).click();
        assert.equal(new URL(page.url()).hash, "#estimate");
      });

      await check("approved Instrument font faces are loaded", async () => {
        const families = await page.evaluate(() => [...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family.replaceAll('"', "")));
        assert.ok(families.includes("Instrument Serif") && families.includes("Instrument Sans Variable"), `loaded font faces: ${families.join(", ") || "none"}`);
      });
    }
    await page.close();
  }

  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await check("pre-rendered heading, anchor and preview noindex are present with JavaScript disabled", async () => {
    await staticPage.goto(origin);
    assert.ok(await staticPage.getByRole("heading", { level: 1 }).isVisible());
    assert.equal(await staticPage.locator('meta[name="robots"]').getAttribute("content"), "noindex");
    await staticPage.locator(".hero").getByRole("link", { name: "Request an estimate" }).click();
    assert.equal(new URL(staticPage.url()).hash, "#estimate");
  });
} finally {
  await browser.close();
}

if (failures.length) process.exitCode = 1;
