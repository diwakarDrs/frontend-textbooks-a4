import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const load = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("standalone skill declares framework-independent default", async () => {
  const skill = await load("../SKILL.md");
  const manifest = await load("../manifest.yaml");
  assert.match(skill, /standalone/i);
  assert.match(skill, /HTML-first/i);
  assert.match(skill, /vanilla JavaScript/i);
  assert.match(manifest, /standalone: true/);
  assert.match(manifest, /dependencies: \[\]/);
});

test("all animated content has a static-first fallback", async () => {
  const skill = await load("../SKILL.md");
  const example = await load("../examples/landing-page-motion.html");
  assert.match(skill, /Keep copy, proof, metrics, and important UI visible without animation/i);
  assert.match(example, /\[data-reveal\] \{ opacity:1; transform:none; \}/);
  assert.match(example, /IntersectionObserver/);
});

test("reduced motion and print are covered", async () => {
  const skill = await load("../SKILL.md");
  const example = await load("../examples/landing-page-motion.html");
  assert.match(skill, /prefers-reduced-motion/i);
  assert.match(skill, /@media print/);
  assert.match(example, /prefers-reduced-motion:reduce/);
  assert.match(example, /@media print/);
  assert.match(example, /opacity:1 !important/);
});

test("optional integrations do not become mandatory dependencies", async () => {
  const skill = await load("../SKILL.md");
  const manifest = await load("../manifest.yaml");
  assert.match(skill, /Do not add React, Framer Motion, Lottie, Remotion, or MCP dependencies/i);
  assert.match(skill, /Optional integrations/);
  assert.match(manifest, /optional_integrations:/);
  assert.match(manifest, /dependencies: \[\]/);
});
