import assert from "node:assert/strict";
import test from "node:test";
import { fieldLimits, projectTypes, validateEstimate } from "./estimate-validation.ts";

const valid = {
  name: " Example Person ",
  email: " example@example.com ",
  company: "Homeowner",
  projectName: "Kitchen cabinets",
  municipality: "",
  timeline: "",
  projectType: projectTypes[0],
  details: "  Cabinetry for a test room.  ",
  phone: "",
};

test("accepts a complete estimate with optional fields omitted", () => {
  assert.deepEqual(validateEstimate(valid), {});
  assert.deepEqual(validateEstimate({ ...valid, phone: "+1 416 555 0100" }), {});
});

test("rejects blank required values and an unrecognized project type", () => {
  const errors = validateEstimate({
    name: " ",
    email: "",
    company: " ",
    projectName: "\t",
    municipality: "",
    timeline: "",
    projectType: "Unknown",
    details: "\n",
    phone: " ",
  });
  assert.deepEqual(Object.keys(errors), ["name", "email", "company", "projectName", "projectType", "details"]);
});

test("rejects malformed email addresses", () => {
  for (const email of ["example", "example@", "@example.com", "a b@example.com", "a@example..com"]) {
    assert.deepEqual(Object.keys(validateEstimate({ ...valid, email })), ["email"], email);
  }
});

test("bounds every field and preserves submitted values", () => {
  for (const [key, limit] of Object.entries(fieldLimits)) {
    const values = { ...valid, [key]: "x".repeat(limit + 1) };
    assert.equal(validateEstimate(values)[key], `Use ${limit} characters or fewer.`);
    assert.equal(values[key].length, limit + 1);
  }
});
