import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolveReleaseConfig } from "./config/release.ts";
import { canonicalUrl, createRobotsTxt, createSeoMeta, createSitemapXml, publicRoutePaths, serializeJsonLd, verifiedBusinessData } from "./seo.ts";

const page = { title: "Example page", description: "Example description", path: "/services" };
const production = resolveReleaseConfig({ VITE_RELEASE_ENV: "production", VITE_SITE_ORIGIN: "https://example.test", VITE_INDEXING_APPROVED: "true" });
const find = (meta, key, value) => meta.find((entry) => entry[key] === value);

test("local metadata has one noindex directive and no invented URL or image", () => {
  const meta = createSeoMeta(page, resolveReleaseConfig({}));
  assert.equal(meta.filter((entry) => entry.name === "robots").length, 1);
  assert.equal(find(meta, "name", "robots").content, "noindex");
  assert.equal(find(meta, "rel", "canonical"), undefined);
  assert.equal(find(meta, "property", "og:url"), undefined);
  assert.equal(find(meta, "property", "og:image"), undefined);
  assert.equal(find(meta, "name", "twitter:card").content, "summary");
  assert.equal(find(meta, "property", "og:title").content, page.title);
  assert.equal(find(meta, "name", "twitter:description").content, page.description);
  assert.equal(find(meta, "property", "og:site_name").content, "Springwood Millwork");
  assert.equal(find(meta, "property", "og:locale").content, "en_CA");
});

test("only approved production enables indexing; staging remains noindex", () => {
  assert.equal(find(createSeoMeta(page, production), "name", "robots").content, "index, follow");
  for (const environment of ["local", "staging", "production"]) {
    const config = resolveReleaseConfig({ VITE_RELEASE_ENV: environment, VITE_SITE_ORIGIN: "https://example.test" });
    assert.equal(find(createSeoMeta(page, config), "name", "robots").content, "noindex");
  }
  const staging = resolveReleaseConfig({ VITE_RELEASE_ENV: "staging", VITE_SITE_ORIGIN: "https://example.test", VITE_INDEXING_APPROVED: "true" });
  assert.equal(find(createSeoMeta(page, staging), "name", "robots").content, "noindex");
  assert.equal(createRobotsTxt(staging), "User-agent: *\nDisallow: /\n");
  assert.doesNotMatch(createSitemapXml(publicRoutePaths, staging), /<url>/);
});

test("canonicals normalize route slashes and configured image gets absolute social URLs", () => {
  assert.equal(canonicalUrl("/", production), "https://example.test/");
  assert.equal(canonicalUrl("/services/", production), "https://example.test/services");
  for (const path of ["//other.test", "/../private", "/a?x=1", "/a#fragment", "/a\\b"]) assert.throws(() => canonicalUrl(path, production));
  assert.throws(() => canonicalUrl("/", { ...production, origin: "http://example.test" }));
  const meta = createSeoMeta(page, { ...production, socialImage: "/approved-social.webp" });
  assert.equal(find(meta, "rel", "canonical").href, "https://example.test/services");
  assert.equal(find(meta, "property", "og:url").content, "https://example.test/services");
  assert.equal(find(meta, "property", "og:image").content, "https://example.test/approved-social.webp");
  assert.equal(find(meta, "name", "twitter:image").content, "https://example.test/approved-social.webp");
  assert.equal(find(meta, "name", "twitter:card").content, "summary_large_image");
});

test("unavailable pages always omit canonical and remain noindex in production", () => {
  const meta = createSeoMeta({ ...page, unavailable: true }, production);
  assert.equal(find(meta, "name", "robots").content, "noindex");
  assert.equal(find(meta, "rel", "canonical"), undefined);
  assert.equal(find(meta, "property", "og:url"), undefined);
});

test("robots and sitemap stay closed locally and use only supplied public routes in production", () => {
  assert.equal(createRobotsTxt(resolveReleaseConfig({})), "User-agent: *\nDisallow: /\n");
  assert.doesNotMatch(createSitemapXml(publicRoutePaths, resolveReleaseConfig({})), /<url>/);
  assert.match(createRobotsTxt(production), /Sitemap: https:\/\/example.test\/sitemap.xml/);
  const sitemap = createSitemapXml([...publicRoutePaths, "/projects/approved-example", "/404", "/services"], production);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, 7);
  assert.match(sitemap, /https:\/\/example.test\/projects\/approved-example/);
  assert.doesNotMatch(sitemap, /\/404/);
  const escaped = createSitemapXml(['/projects/a"><injected>'], production);
  assert.doesNotMatch(escaped, /<injected>/);
  assert.match(escaped, /&quot;&gt;&lt;injected&gt;/);
});

test("business data contains only verified identity and geography and escapes script-breaking characters", () => {
  const data = verifiedBusinessData(resolveReleaseConfig({}));
  assert.deepEqual(Object.keys(data).sort(), ["@context", "@type", "address", "areaServed", "name"].sort());
  assert.equal(data.address.addressLocality, "Toronto");
  assert.equal(data.address.addressRegion, "Ontario");
  assert.equal(data.address.addressCountry, "CA");
  assert.equal(data.areaServed.name, "Greater Toronto Area");
  assert.equal(verifiedBusinessData(production).url, "https://example.test/");
  const unsafe = { text: "</script>\u2028\u2029" };
  const serialized = serializeJsonLd(unsafe);
  assert.doesNotMatch(serialized, /[<\u2028\u2029]/);
  assert.deepEqual(JSON.parse(serialized), unsafe);
});

test("route modules all use the helper and retain unique title/description sources", () => {
  const routes = ["home", "services", "projects", "about", "our-process", "contact", "not-found", "project-detail"];
  const titles = [];
  const descriptions = [];
  for (const route of routes) {
    const source = readFileSync(new URL(`./routes/${route}.tsx`, import.meta.url), "utf8");
    assert.match(source, /return createSeoMeta\(/);
    titles.push(source.match(/title: "([^"]+)"/)[1]);
    descriptions.push(source.match(/description: "([^"]+)"/)[1]);
    if (["not-found", "project-detail"].includes(route)) assert.match(source, /unavailable: true/);
  }
  assert.equal(new Set(titles).size, routes.length);
  assert.equal(new Set(descriptions).size, routes.length);
});
