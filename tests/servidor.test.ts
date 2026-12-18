import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health, demo, plan, 404", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1789", porta: 17890 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.net_points, 76);
    const plan = await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ budget: 100, spent: 90, captain_points: 10, team_points: 50, transfers: 1, free_transfers: 1 }),
    });
    assert.equal(plan.status, 200);
    assert.equal(((await plan.json()) as any).net_points, 60);
    assert.equal((await fetch(`http://127.0.0.1:${port}/nope`)).status, 404);
  } finally {
    server.close();
  }
});
