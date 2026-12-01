import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { launchQaBrowser, waitForPageReady } from "./browser.mjs";

const origin = process.argv[2] ?? "http://127.0.0.1:4173/";
const contact = new URL("/contact", origin).href;
const directory = fileURLToPath(new URL("./", import.meta.url));
const screenshotPrefix = process.env.QA_SCREENSHOT_PREFIX ?? "phase-2-contact-";
const captureScreenshots = !process.argv.includes("--no-screenshots");
const useLiveMap = process.argv.includes("--live-map");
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

function field(page, name) {
  return page.locator(`#estimate-${name}`);
}

async function fillSample(page, { email = "springwood-qa@example.invalid", phone = "" } = {}) {
  await field(page, "name").fill("Springwood QA Sample");
  await field(page, "email").fill(email);
  await field(page, "company").fill("Homeowner");
  await field(page, "projectName").fill("Kitchen cabinets");
  const projectType = field(page, "projectType");
  const options = await projectType.locator("option").evaluateAll((elements) =>
    elements.filter((option) => option.value && !option.disabled).map((option) => option.value),
  );
  assert.ok(options.length > 0, "expected a selectable project type");
  await projectType.selectOption(options[0]);
  await field(page, "details").fill("Synthetic estimate test for a kitchen cabinet project.");
  if (phone) await field(page, "phone").fill(phone);
}

async function snapshotStorage(page) {
  const browserStorage = await page.evaluate(() => ({
    local: { ...localStorage },
    session: { ...sessionStorage },
  }));
  return { ...browserStorage, cookies: await page.context().cookies() };
}

async function watchRequests(page) {
  const requests = [];
  await page.route("**/*", async (route) => {
    requests.push(`${route.request().method()} ${route.request().url()}`);
    await route.abort();
  });
  return requests;
}

async function stubMap(page) {
  await page.context().route("https://www.openstreetmap.org/export/embed.html?*", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }),
  );
}

try {
  for (const width of [320, 390, 1440]) {
    const page = await newPage({ viewport: { width, height: width === 1440 ? 1000 : 844 } });
    if (!useLiveMap) await stubMap(page);
    const issues = [];
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") issues.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) issues.push(`${response.status()} ${response.url()}`);
    });

    await check(`${width}px direct contact load, semantics, labels and reflow`, async () => {
      const response = await page.goto(contact, { waitUntil: "domcontentloaded" });
      await waitForPageReady(page);
      assert.equal(response.status(), 200);
      await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
      assert.equal(await page.getByRole("main").count(), 1);
      for (const name of ["name", "company", "email", "phone", "projectName", "municipality", "projectType", "timeline", "details"]) {
        assert.ok(await field(page, name).evaluate((input) => [...input.labels].some((label) => label.textContent.trim())), `missing label for ${name}`);
      }
      const map = page.getByTitle("Street map of Toronto, Ontario");
      assert.equal(new URL(await map.getAttribute("src")).hostname, "www.openstreetmap.org");
      await map.scrollIntoViewIfNeeded();
      await page.frameLocator(".contact-map").getByRole("link", { name: /openstreetmap/i }).first().waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true);
      assert.deepEqual(issues, []);
      if (captureScreenshots && width !== 320) {
        await page.screenshot({ path: `${directory}/${screenshotPrefix}${width}.png`, fullPage: true });
      }
    });

    if (width !== 320) {
      const submit = page.locator('.estimate-form button[type="submit"]');
      await submit.scrollIntoViewIfNeeded();
      const before = await snapshotStorage(page);
      const requests = await watchRequests(page);

      await check(`${width}px rejects blank, whitespace-only and malformed input, then accepts corrected sample`, async () => {
        await submit.press("Enter");
        const name = field(page, "name");
        await page.locator("#estimate-name-error").waitFor();
        assert.equal(await name.getAttribute("aria-invalid"), "true");
        assert.equal(await name.getAttribute("aria-describedby"), "estimate-name-error");
        assert.equal(await name.evaluate((input) => document.activeElement === input), true);

        await name.fill("   ");
        await submit.click();
        await page.locator("#estimate-name-error").waitFor();
        assert.equal(await name.getAttribute("aria-invalid"), "true");

        await fillSample(page, {
          email: "invalid-email",
          phone: width === 1440 ? "416-555-0100" : "",
        });
        await submit.click();
        const email = field(page, "email");
        await page.locator("#estimate-email-error").waitFor();
        assert.equal(await email.getAttribute("aria-invalid"), "true");
        assert.equal(await email.getAttribute("aria-describedby"), "estimate-email-error");
        assert.equal(await name.inputValue(), "Springwood QA Sample");
        await email.fill("springwood-qa@example.invalid");
        await submit.click();
        const success = page.getByRole("status").filter({ hasText: /Estimate details passed the preview check/i });
        await success.waitFor();
        assert.match(await success.innerText(), /preview|sample|local/i);
        assert.equal(await submit.isEnabled(), false);
        assert.equal(await success.count(), 1);
        assert.equal(page.url(), contact);
        assert.deepEqual(await snapshotStorage(page), before);
        assert.deepEqual(requests, []);
        if (captureScreenshots) {
          await page.screenshot({ path: `${directory}/${screenshotPrefix}${width}-success.png`, fullPage: true });
        }
      });

      await check(`${width}px reload resets local preview and home link works`, async () => {
        await page.unroute("**/*");
        await page.reload({ waitUntil: "domcontentloaded" });
        await waitForPageReady(page);
        assert.equal(await field(page, "name").inputValue(), "");
        assert.equal(await field(page, "details").inputValue(), "");
        assert.equal(await page.getByRole("status").filter({ hasText: /preview|sample|success|saved|sent/i }).count(), 0);
        await page.getByRole("link", { name: "Back to homepage" }).click();
        assert.equal(new URL(page.url()).pathname, "/");
        assert.deepEqual(issues, []);
      });
    }
    await closePage(page);
  }

  await check("contact remains readable with JavaScript disabled and cannot submit", async () => {
    const page = await newPage({ javaScriptEnabled: false });
    if (!useLiveMap) await stubMap(page);
    await page.goto(contact, { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);
    await page.getByRole("heading", { level: 1, name: "Request an estimate" }).waitFor();
    assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");
    const submit = page.locator('.estimate-form button[type="submit"]');
    const requests = await watchRequests(page);
    assert.equal(await submit.isEnabled(), false);
    assert.equal(await field(page, "name").isEnabled(), false);
    await page.getByText("Enable JavaScript to use the estimate form.").waitFor();
    assert.equal(page.url(), contact);
    assert.deepEqual(requests, []);
    await closePage(page);
  });
} finally {
  await automation.close();
}

if (failures.length) process.exitCode = 1;
