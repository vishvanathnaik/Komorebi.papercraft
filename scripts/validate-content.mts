// Validates every product file against the schema. Run: npm run validate:content
import fs from "node:fs";
import path from "node:path";
import { productSchema } from "../src/lib/catalog/schema.ts";

const dir = path.join(process.cwd(), "content", "products");
let errors = 0;
const ids = new Set<string>();
const slugs = new Set<string>();
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith("_"))) {
  const res = productSchema.safeParse(JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
  if (!res.success) {
    errors++;
    console.error(`✗ ${file}`);
    for (const i of res.error.issues) console.error(`    ${i.path.join(".")}: ${i.message}`);
    continue;
  }
  const p = res.data;
  if (ids.has(p.id)) { errors++; console.error(`✗ ${file}: duplicate id ${p.id}`); }
  if (slugs.has(p.slug)) { errors++; console.error(`✗ ${file}: duplicate slug ${p.slug}`); }
  ids.add(p.id); slugs.add(p.slug);
  const warn: string[] = [];
  if (p.sample) warn.push("sample product (remove or replace before launch)");
  if (!p.verified) warn.push("not verified by founder");
  if (p.images.some((i) => !i.src)) warn.push("photo placeholder(s)");
  if (p.purchaseMode === "cart" && p.variants.some((v) => v.priceCents === null)) warn.push("cart product without price");
  console.log(`✓ ${file}${warn.length ? `  ⚠ ${warn.join("; ")}` : ""}`);
}
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith("_"))) {
  const p = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  for (const r of p.related ?? []) if (!ids.has(r)) { errors++; console.error(`✗ ${f}: related id "${r}" does not exist`); }
}
if (errors) { console.error(`\n${errors} problem(s) found.`); process.exit(1); }
console.log(`\nAll ${ids.size} products valid.`);
