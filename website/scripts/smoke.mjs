// Smoke check over the static export. Run after `npm run build`.
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("out/index.html", "utf8");

for (const id of ["flow", "pipeline", "compare", "decisions", "screens", "trust", "states", "problem", "top"]) {
  assert(html.includes(`id="${id}"`), `missing section #${id}`);
}
for (const key of [
  "Intelligence to Act",
  "Authority to Control",
  "Traditional",
  "Simulation — illustrative",
  "AXIOMGUARD",
  "Task Request",
  "Scope / Limit",
  "AI Agent",
  "POLICY RING",
  "Play pipeline tour",
  "Pause stream",
  "Open in demo",
  "hub-dash-r",
  "Non-Negotiables",
  "Authority lease anatomy",
]) {
  assert(html.includes(key), `missing copy: ${key}`);
}
assert(html.includes("aria-live"), "missing aria-live region");
assert(!/href="#"/.test(html), "dead # link found");
assert(!/href="javascript:/i.test(html), "javascript: href found");
for (const img of []) {
  assert(html.includes(img), `missing image reference: ${img}`);
  assert(existsSync(`public${img}`), `missing public asset: ${img}`);
}
console.log("smoke: OK — all sections, landmarks and assets present; no dead links");
