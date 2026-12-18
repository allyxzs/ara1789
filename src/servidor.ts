// Local HTTP API + page. 127.0.0.1 only, stdlib only.
import { createServer, type Server } from "node:http";
import { compute, demoInput, type Input } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORTA_PADRAO = 17890;
export const VERSAO = "1.0.0";
function json(res: import("node:http").ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "content-length": Buffer.byteLength(text) });
  res.end(text);
}
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "content-length": Buffer.byteLength(PAGE) });
      res.end(PAGE);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1789", porta: PORTA_PADRAO });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, compute(demoInput()));
    } else if (req.method === "POST" && url.pathname === "/api/plan") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, compute(JSON.parse(body || "{}") as Input)); }
        catch (e) { json(res, 400, { error: e instanceof Error ? e.message : String(e) }); }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}
export function servir(porta = PORTA_PADRAO): Server {
  const server = criarServidor();
  server.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 1789 Fantasy League Planner at http://127.0.0.1:${porta}/ (Ctrl+C to stop)`);
  });
  return server;
}
