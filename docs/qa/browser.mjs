// Keep cleanup scoped to the automation browser we own, including on Windows
// installations whose native graceful browser shutdown does not finish promptly.
export async function launchQaBrowser(browserType, options = {}) {
  const server = await browserType.launchServer(options);
  let browser;
  try {
    browser = await browserType.connect(server.wsEndpoint(), { timeout: 30_000 });
  } catch (error) {
    await server.kill();
    throw error;
  }
  return {
    browser,
    async close() {
      let disconnectTimer;
      const guard = setTimeout(() => { console.error("FAIL owned browser cleanup timed out"); process.exit(1); }, 20_000);
      guard.unref();
      try {
        await Promise.race([
          browser.close(),
          new Promise(resolve => { disconnectTimer = setTimeout(resolve, 5000); }),
        ]);
        await server.kill();
        console.log("PASS owned browser process cleanup");
      } finally {
        clearTimeout(disconnectTimer);
        clearTimeout(guard);
      }
    },
  };
}

export async function waitForPageReady(page) {
  await page.waitForLoadState("load", { timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready);
}
