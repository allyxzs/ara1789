import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compute, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo values", () => {
  assert.deepEqual(compute(demoInput()), {"remaining": 3.5, "spent_pct": 96.5, "captain_effective": 24, "hit_cost": 4, "net_points": 76});
});
test("validation", () => {
  assert.throws(() => compute({ ...demoInput(), spent: 101 }));
  assert.throws(() => compute({ ...demoInput(), budget: 0 }));
});
test("grafico matches asset", () => {
  assert.equal(readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8"), graficoSvg());
});
