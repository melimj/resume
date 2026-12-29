// 이 PC에서만 보는 미리보기 서버: node serve.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
const root = resolve("docs");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp" };
createServer(async (req, res) => {
  try {
    let p = join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (p !== root && !p.startsWith(root + sep)) throw 0;
    if (!extname(p)) p = join(p, "index.html");
    const body = await readFile(p);
    res.writeHead(200, { "content-type": (types[extname(p)] ?? "application/octet-stream") + "; charset=utf-8", "cache-control": "no-store" }).end(body);
  } catch { res.writeHead(404).end("Not found"); }
}).listen(4173, "127.0.0.1");
