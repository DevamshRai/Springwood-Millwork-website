import assert from "node:assert/strict";
import test from "node:test";
import { selectApprovedProjects, approvedProjects } from "./projects.ts";

// Synthetic records stay in tests and never enter the public collection.
const fixture = {
  slug: "synthetic-fixture",
  approved: true,
  title: "Synthetic test record",
  summary: "Fixture for publication checks only.",
  category: "Custom cabinetry",
  description: ["Synthetic description."],
  image: { src: "/test-only.webp", width: 800, height: 600, alt: "Synthetic test image" },
  gallery: [],
};

test("the public collection contains no invented portfolio records", () => {
  assert.deepEqual(approvedProjects, []);
});

test("only approved records become linked projects", () => {
  const projects = selectApprovedProjects([fixture, { ...fixture, approved: false, slug: "unpublished" }]);
  assert.deepEqual(projects.map(({ href }) => href), ["/projects/synthetic-fixture"]);
});

test("rejects duplicate and invalid approved slugs", () => {
  assert.throws(() => selectApprovedProjects([fixture, fixture]), /duplicate/);
  assert.throws(() => selectApprovedProjects([{ ...fixture, slug: "../private" }]), /Invalid/);
});

test("rejects incomplete copy and undescribed or unreserved photographs", () => {
  assert.throws(() => selectApprovedProjects([{ ...fixture, summary: " " }]), /summary/);
  assert.throws(() => selectApprovedProjects([{ ...fixture, image: { ...fixture.image, alt: "" } }]), /images/);
  assert.throws(() => selectApprovedProjects([{ ...fixture, image: { ...fixture.image, width: 0 } }]), /images/);
});
