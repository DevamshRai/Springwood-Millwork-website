import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createInquiryTransport, encodeInquiry, inquiryFields } from "./estimate-transport.ts";

const valid = {
  name: " Synthetic Person ", company: "Homeowner", email: "sample@example.com",
  phone: "", projectName: "Synthetic & local test", municipality: "",
  projectType: "Custom cabinetry", timeline: "", details: "Synthetic scope + no real inquiry.",
};

test("encoding contains only the nine agreed fields and Netlify metadata", () => {
  const encoded = encodeInquiry({ ...valid, unsolicited: "excluded" }, "");
  assert.deepEqual([...encoded.keys()], ["form-name", "bot-field", ...inquiryFields]);
  assert.equal(encoded.get("name"), "Synthetic Person");
  assert.equal(encoded.get("projectName"), valid.projectName);
  assert.equal(encoded.get("form-name"), "springwood-estimate");
  const html = readFileSync(new URL("./static-form.html", import.meta.url), "utf8");
  for (const field of encoded.keys()) assert.ok(html.includes(`name="${field}"`), field);
  assert.match(html, /data-netlify="true"/);
  assert.match(html, /netlify-honeypot="bot-field"/);
  assert.match(html, /hidden/);
});

test("local simulation resolves asynchronously without invoking transport", async () => {
  let calls = 0;
  const send = createInquiryTransport("local", { request: async () => { calls++; throw new Error(); }, simulationMs: 5 });
  let completed = false;
  const pending = send(valid, "").then(() => { completed = true; });
  assert.equal(completed, false);
  await pending;
  assert.equal(calls, 0);
});

test("invalid fields and filled honeypot never reach the endpoint", async () => {
  let calls = 0;
  const send = createInquiryTransport("production", { request: async () => { calls++; return new Response(); } });
  await assert.rejects(send({ ...valid, email: "invalid" }, ""));
  await assert.rejects(send(valid, "synthetic-bot"));
  assert.equal(calls, 0);
});

for (const mode of ["staging", "production"]) {
  test(`${mode} sends URL-encoded same-origin POST with abort support`, async () => {
    let calls = 0;
    const send = createInquiryTransport(mode, { request: async (url, options) => {
      calls++;
      assert.equal(url, "/");
      assert.equal(options.method, "POST");
      assert.equal(options.credentials, "same-origin");
      assert.equal(options.redirect, undefined, "use standard fetch redirect handling, matching documented Netlify AJAX submission");
      assert.equal(options.headers["Content-Type"], "application/x-www-form-urlencoded");
      assert.ok(options.signal instanceof AbortSignal);
      assert.equal(new URLSearchParams(options.body).get("details"), valid.details);
      return new Response("", { status: 200 });
    } });
    await send(valid, "");
    assert.equal(calls, 1);
  });
}

test("HTTP and network failures have generic errors and support manual retry", async () => {
  for (const failure of [() => new Response("private diagnostics", { status: 503 }), () => { throw new Error("private diagnostics"); }]) {
    let calls = 0;
    const send = createInquiryTransport("staging", { request: async () => ++calls === 1 ? failure() : new Response() });
    await assert.rejects(send(valid, ""), (error) => {
      assert.match(error.message, /Your details are still here/);
      assert.doesNotMatch(error.message, /private diagnostics/);
      return true;
    });
    assert.equal(calls, 1, "no automatic retry");
    await send(valid, "");
    assert.equal(calls, 2);
    assert.equal(valid.name, " Synthetic Person ", "input object is preserved");
  }
});

test("concurrent submission is rejected before a second request and unlocks after completion", async () => {
  let resolveRequest;
  let calls = 0;
  const send = createInquiryTransport("staging", { request: () => {
    calls++;
    return new Promise((resolve) => { resolveRequest = resolve; });
  } });
  const pending = send(valid, "");
  await assert.rejects(send(valid, ""), /already in progress/);
  assert.equal(calls, 1);
  resolveRequest(new Response());
  await pending;
  const retry = send(valid, "");
  assert.equal(calls, 2);
  resolveRequest(new Response());
  await retry;
});

test("timeout aborts a stalled request, remains bounded, and unlocks retry", async () => {
  let signal;
  let calls = 0;
  const send = createInquiryTransport("staging", { timeoutMs: 5, request: (_url, options) => {
    calls++;
    signal = options.signal;
    return calls === 1 ? new Promise(() => {}) : Promise.resolve(new Response());
  } });
  await assert.rejects(send(valid, ""), /Unable to confirm submission/);
  assert.equal(signal.aborted, true);
  await send(valid, "");
  assert.equal(calls, 2);
});
