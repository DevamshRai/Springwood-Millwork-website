import assert from "node:assert/strict";
import test from "node:test";
import { projectTypes, validateEstimate } from "./estimate-validation.ts";

const valid = {
  name: " Example Person ",
  email: " example@example.com ",
  municipality: " Toronto ",
  projectType: projectTypes[0],
  details: "  Cabinetry for a test room.  ",
  phone: "",
};

test("accepts a complete estimate with optional phone omitted", () => {
  assert.deepEqual(validateEstimate(valid), {});
  assert.deepEqual(validateEstimate({ ...valid, phone: "+1 416 555 0100" }), {});
});

test("rejects blank required values and an unrecognized project type", () => {
  const errors = validateEstimate({
    name: " ",
    email: "",
    municipality: "\t",
    projectType: "Unknown",
    details: "\n",
    phone: " ",
  });
  assert.deepEqual(Object.keys(errors), ["name", "email", "municipality", "projectType", "details"]);
});

test("rejects malformed email addresses", () => {
  for (const email of ["example", "example@", "@example.com", "a b@example.com", "a@example..com"]) {
    assert.deepEqual(Object.keys(validateEstimate({ ...valid, email })), ["email"], email);
  }
});
