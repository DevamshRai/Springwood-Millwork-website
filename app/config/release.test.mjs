import assert from "node:assert/strict";
import test from "node:test";
import { resolveReleaseConfig } from "./release.ts";

test("defaults to local simulation and no indexing", () => {
  assert.deepEqual(resolveReleaseConfig({}), { environment: "local", origin: null, indexingEnabled: false, inquiryMode: "local", socialImage: null });
  assert.equal(resolveReleaseConfig({ VITE_ENABLE_INQUIRIES: "true" }).inquiryMode, "local");
  assert.equal(resolveReleaseConfig({ VITE_RELEASE_ENV: "" }).environment, "local");
});

test("staging stays noindex even if indexing approval is accidentally set", () => {
  const config = resolveReleaseConfig({ VITE_RELEASE_ENV: "staging", VITE_SITE_ORIGIN: "https://staging.example.test/", VITE_INDEXING_APPROVED: "true" });
  assert.equal(config.indexingEnabled, false);
  assert.equal(config.inquiryMode, "local");
});

test("production indexing requires both explicit approval and a confirmed origin", () => {
  assert.equal(resolveReleaseConfig({ VITE_RELEASE_ENV: "production", VITE_SITE_ORIGIN: "https://example.test" }).indexingEnabled, false);
  assert.throws(() => resolveReleaseConfig({ VITE_RELEASE_ENV: "production", VITE_INDEXING_APPROVED: "true" }), /origin/i);
  assert.equal(resolveReleaseConfig({ VITE_RELEASE_ENV: "production", VITE_SITE_ORIGIN: "https://example.test", VITE_INDEXING_APPROVED: "true" }).indexingEnabled, true);
});

test("rejects unsafe origins, unsupported social assets and nonlocal demo photographs", () => {
  for (const origin of ["http://example.test", "https://example.test/path", "https://user:secret@example.test", "https://example.test/?x=y"]) {
    assert.throws(() => resolveReleaseConfig({ VITE_SITE_ORIGIN: origin }));
  }
  for (const image of ["//elsewhere.test/image.png", "/__demo/kitchen.png", "/../private.png", "/share.svg"]) {
    assert.throws(() => resolveReleaseConfig({ VITE_SOCIAL_IMAGE: image }));
  }
  assert.throws(() => resolveReleaseConfig({ VITE_RELEASE_ENV: "staging", VITE_HOME_DEMO: "1" }), /photography/);
});
