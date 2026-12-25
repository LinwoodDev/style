import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { compile } from "sass";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));

test("the Starlight theme includes the shared components without the website reset", () => {
  const { css } = compile(path("../styles/linwood-style.scss"), {
    loadPaths: [path("../node_modules")],
  });
  for (const selector of [".ls-project-grid", ".ls-project-card", ".ls-status", ".ls-feature", ".ls-footer"]) {
    assert.ok(css.includes(selector + " {"), selector);
  }
  assert.doesNotMatch(css, /^body\s*\{/m);
  assert.doesNotMatch(css, /^\.navbar\s*\{/m);
});

test("optional styles preserve the project's accent and theme variables", () => {
  for (const sheet of ["language-suggestion", "landing"]) {
    const { css } = compile(path(`../styles/${sheet}.scss`), {
      loadPaths: [path("../node_modules")],
    });
    assert.doesNotMatch(css, /--ls-(?:primary|background)[\w-]*\s*:/, sheet);
  }
});
