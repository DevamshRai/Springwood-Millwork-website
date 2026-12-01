import { chromium } from '@playwright/test';
import { launchQaBrowser, waitForPageReady } from './browser.mjs';
import { mkdir, writeFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://127.0.0.1:4198/';
const output = fileURLToPath(new URL('./phase4/', import.meta.url));
await mkdir(output, { recursive: true });
const automation = await launchQaBrowser(chromium, { channel: process.env.QA_CHROME_CHANNEL || 'msedge' });
const { browser } = automation;
const runs = [];
console.log(`ENV ${JSON.stringify({ origin, browser: browser.version(), node: process.version })}`);
const conditions = { cache: 'new browser context per run plus CDP cacheDisabled', cpuSlowdown: 4, latencyMs: 150, downloadBytesPerSecond: 200000, uploadBytesPerSecond: 93750, reducedMotion: 'reduce' };
try {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
    for (let run = 1; run <= 3; run++) {
      const page = await context.newPage();
      const observedInteractions = [];
      await page.exposeFunction("__qaRecordEvent", entry => observedInteractions.push(entry));
      await context.clearCookies();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.clearBrowserCache');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: conditions.latencyMs, downloadThroughput: conditions.downloadBytesPerSecond, uploadThroughput: conditions.uploadBytesPerSecond });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: conditions.cpuSlowdown });
      await page.route('**/*', route => new URL(route.request().url()).origin === new URL(origin).origin ? route.continue() : route.abort());
      await page.addInitScript(() => {
        window.qaMetrics = { lcp: [], shifts: [], events: [] };
        new PerformanceObserver(list => window.qaMetrics.lcp.push(...list.getEntries().map(entry => ({ startTime: entry.startTime, size: entry.size, element: entry.element?.tagName, text: entry.element?.textContent?.slice(0, 80) })))).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(list => window.qaMetrics.shifts.push(...list.getEntries().filter(entry => !entry.hadRecentInput).map(entry => ({ time: entry.startTime, value: entry.value })))).observe({ type: 'layout-shift', buffered: true });
        new PerformanceObserver(list => { const entries = list.getEntries().filter(entry => entry.interactionId).map(entry => ({ path: location.pathname, name: entry.name, duration: entry.duration, interactionId: entry.interactionId })); window.qaMetrics.events.push(...entries); entries.forEach(entry => window.__qaRecordEvent(entry)); }).observe({ type: 'event', durationThreshold: 16, buffered: true });
      });
      const response = await page.goto(origin, { waitUntil: 'load' });
      assert.equal(response.status(), 200); await waitForPageReady(page);
      await page.waitForFunction(() => document.querySelector('.home-hero--still'));
      await page.waitForTimeout(1000); // Fixed observation window after load, documented lab protocol.
      if (viewport.width <= 800) { await page.locator('.mobile-menu summary').press('Enter'); await page.locator('.mobile-menu summary').press('Enter'); }
      else { await page.locator('.desktop-nav a').first().focus(); await page.keyboard.press('Tab'); }
      await page.waitForTimeout(250);
      const data = await page.evaluate(() => {
        const shifts = window.qaMetrics.shifts; let max = 0, value = 0, start = 0, last = 0;
        for (const shift of shifts) { if (shift.time - last > 1000 || shift.time - start > 5000) { value = 0; start = shift.time; } value += shift.value; max = Math.max(max, value); last = shift.time; }
        return { ...window.qaMetrics, cls: max, navigation: performance.getEntriesByType('navigation')[0].toJSON(), resources: performance.getEntriesByType('resource').map(entry => ({ name: new URL(entry.name).pathname, initiatorType: entry.initiatorType, transferSize: entry.transferSize, encodedBodySize: entry.encodedBodySize, decodedBodySize: entry.decodedBodySize, duration: entry.duration })) };
      });
      assert.ok(data.lcp.length > 0, "LCP observer must provide a measured entry");
      await page.locator(".home-hero").getByRole("link", { name: "Request an estimate" }).press("Enter");
      await page.waitForURL(new URL("/contact", origin).href); await waitForPageReady(page);
      await page.waitForFunction(() => document.querySelector(".estimate-form fieldset")?.disabled === false);
      await page.locator("#estimate-name").fill("Synthetic lab interaction"); await page.locator(".estimate-form button").press("Enter");
      await page.locator("#estimate-company-error").waitFor(); await page.waitForTimeout(250);
      runs.push({ viewport, run, ...data, observedInteractions, interactionFlow: "phone menu toggle or desktop Tab; hero CTA keyboard activation; Contact typing and invalid submit", lcpMs: data.lcp.at(-1)?.startTime ?? null, transferBytes: data.resources.reduce((sum, entry) => sum + entry.transferSize, data.navigation.transferSize) });
      console.log(JSON.stringify({ viewport, run, lcpMs: runs.at(-1).lcpMs, cls: data.cls, transferBytes: runs.at(-1).transferBytes, measuredEventDurationsMs: observedInteractions.map(entry => entry.duration) }));
      await page.close();
    }
  }
  const assets = [];
  async function walk(directory) { for (const entry of await readdir(directory, { withFileTypes: true })) { const path = join(directory, entry.name); if (entry.isDirectory()) await walk(path); else assets.push({ path: path.replaceAll('\\', '/'), bytes: (await stat(path)).size }); } }
  await walk('build/client');
  const artifact = { timestamp: new Date().toISOString(), origin, browser: browser.version(), node: process.version, conditions: { ...conditions, cache: 'new page, clearBrowserCache and cacheDisabled every run; shared context per viewport without service workers' }, caveat: 'Local throttled lab observations; event timing durations are measured interactions, not field INP. Reduced motion intentionally avoids illustrative animation. No real portfolio photography exists.', runs, staticAssets: assets };
  await writeFile(join(output, 'performance.json'), JSON.stringify(artifact, null, 2));
} finally { await automation.close(); }
