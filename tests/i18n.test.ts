import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, PAGE } from "../src/pagina.ts";
test("same i18n keys in en/pt/es", () => {
  assert.deepEqual(Object.keys(I18N.en).sort(), Object.keys(I18N.pt).sort());
  assert.deepEqual(Object.keys(I18N.en).sort(), Object.keys(I18N.es).sort());
});
test("selector + localStorage, English default", () => {
  for (const token of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1789-lang", '|| "en"']) {
    assert.ok(PAGE.includes(token), token);
  }
});
test("readmes link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(text.includes(other));
  }
});
