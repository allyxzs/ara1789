// CLI: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { compute, demoInput, type Input, type Report } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
function printReport(r: Report): void {
  console.log("ARA 1789 Fantasy League Planner");
  for (const [k, v] of Object.entries(r)) console.log(`  ${k}: ${v}`);
}
export function main(argv: string[]): number {
  const args = [...argv];
  const li = args.indexOf("--lang");
  if (li >= 0) {
    if (!["en", "pt", "es"].includes(args[li + 1] ?? "")) { console.error("error: --lang must be en|pt|es"); return 2; }
    args.splice(li, 2);
  }
  const [cmd, ...rest] = args;
  try {
    if (cmd === "--version" || cmd === "version") console.log(`ara1789 ${VERSAO}`);
    else if (cmd === "demo") printReport(compute(demoInput()));
    else if (cmd === "plan") {
      if (!rest[0]) { console.error("usage: ara1789 plan <file.json>"); return 2; }
      printReport(compute(JSON.parse(readFileSync(rest[0], "utf-8")) as Input));
    } else if (cmd === "grafico") {
      if (rest[0]) { writeFileSync(rest[0], graficoSvg()); console.log(`wrote ${rest[0]}`); }
      else process.stdout.write(graficoSvg());
    } else if (cmd === "serve") servir(PORTA_PADRAO);
    else if (cmd === undefined || cmd === "help" || cmd === "--help") {
      console.log("usage: ara1789 <demo|plan <file.json>|grafico [out.svg]|serve|--version> [--lang en|pt|es]");
    } else { console.error(`unknown command: ${cmd}`); return 2; }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
