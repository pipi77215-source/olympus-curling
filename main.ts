// Olympus Curling — Node entry (no deps). Serves index.html.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const html = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.html"), "utf8");
export const gameHtml = html;
const port = Number(process.env.PORT || 3000);
createServer((req, res) => { res.writeHead(200, {"content-type":"text/html; charset=utf-8"}); res.end(html); })
  .listen(port, () => console.log(`Olympus Curling at http://localhost:${port}`));
