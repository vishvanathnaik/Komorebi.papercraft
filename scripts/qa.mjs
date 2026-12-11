// End-to-end QA: link crawl, console errors, axe accessibility, key flows, screenshots.
// Usage: start the site (npm run build && npm start), then: node scripts/qa.mjs [baseUrl]
import { chromium, devices } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const BASE = process.argv[2] || "http://localhost:3000";
const OUT = "qa-report";
fs.mkdirSync(`${OUT}/screens`, { recursive: true });
const exe = fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined;
const browser = await chromium.launch({ executablePath: exe });
const results = { pages: [], brokenLinks: [], consoleErrors: [], axe: [], flows: [] };

// 1) Crawl
const ctx = await browser.newContext();
const page = await ctx.newPage();
page.setDefaultTimeout(15000);
page.on("console", (m) => m.type() === "error" && !page.url().includes("does-not-exist") && results.consoleErrors.push({ url: page.url(), text: m.text() }));
const seen = new Set();
const queue = ["/de", "/en"];
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
  const status = res?.status() ?? 0;
  const title = await page.title();
  const h1 = await page.locator("h1").count();
  const desc = await page.locator('meta[name="description"]').getAttribute("content").catch(() => null);
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href").catch(() => null);
  const hreflang = await page.locator('link[rel="alternate"][hreflang]').count();
  const robots = await page.locator('meta[name="robots"]').getAttribute("content").catch(() => null);
  const lang = await page.locator("html").getAttribute("lang");
  const jsonld = await page.locator('script[type="application/ld+json"]').allTextContents();
  for (const j of jsonld) { try { JSON.parse(j); } catch { results.consoleErrors.push({ url: path, text: "invalid JSON-LD" }); } }
  results.pages.push({ path, status, title, h1, desc: !!desc, canonical, hreflang, robots, lang, jsonld: jsonld.length });
  if (status >= 400 && !path.includes("nope")) results.brokenLinks.push({ path, status });
  const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  for (const v of axe.violations) results.axe.push({ path, id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(" ") });
  const links = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const h of links) {
    if (!h || !h.startsWith("/") || h.startsWith("/api/")) continue;
    const clean = h.split("#")[0].split("?")[0];
    if (!seen.has(clean) && !queue.includes(clean)) queue.push(clean);
  }
}

// 2) Flows
const flow = async (name, fn) => { try { await fn(); results.flows.push({ name, ok: true }); } catch (e) { results.flows.push({ name, ok: false, error: String(e).slice(0, 300) }); } };
await flow("shop filter + search + sort", async () => {
  await page.goto(`${BASE}/de/shop`);
  await page.fill("#shop-search", "skizzen");
  await page.waitForTimeout(400);
  const n = await page.locator("main ul li article").count();
  if (n < 1) throw new Error("search returned nothing");
  await page.fill("#shop-search", "");
  await page.selectOption("#shop-sort", "priceAsc");
  await page.check("text=Nur verfügbare anzeigen");
  await page.waitForURL(/available=1/, { timeout: 5000 });
});
await flow("add to cart → drawer → checkout disabled → enquiry", async () => {
  await page.goto(`${BASE}/de/products/lichtung-notizbuch-a5`);
  await page.click("button:has-text('In den Warenkorb')");
  await page.waitForSelector("dialog[open] >> text=Zwischensumme");
  await page.screenshot({ path: `${OUT}/screens/cart-drawer.png` });
  await page.click("dialog[open] >> text=Zur Kasse");
  await page.waitForURL(/checkout/);
  const disabled = await page.locator("aside button[disabled]").count();
  if (!disabled) throw new Error("checkout button not disabled in demo");
  if (!(await page.locator("text=noch nicht aktiviert").count())) throw new Error("no demo notice");
  await page.screenshot({ path: `${OUT}/screens/checkout-demo.png`, fullPage: true });
  await page.click("text=Auswahl als Anfrage senden");
  await page.waitForURL(/custom-orders\?from=cart/);
  if (!(await page.locator("text=Lichtung").count())) throw new Error("cart summary missing in enquiry");
});
await flow("custom order validation + demo submit", async () => {
  await page.goto(`${BASE}/de/custom-orders?ref=adventsmarkt-2026`);
  await page.click("button:has-text('Anfrage senden')");
  await page.waitForSelector("[role=alert]");
  await page.check("input[name=bookType][value=guestbook]");
  await page.fill("#fld-intendedUse", "Gästebuch für unsere Hochzeit im Juni");
  await page.fill("#fld-name", "Test Person");
  await page.fill("#fld-email", "test@example.com");
  await page.check("input[name=privacy]");
  await page.click("button:has-text('Anfrage senden')");
  await page.waitForSelector("text=Vorschau: Anfrage geprüft");
  const pre = await page.locator("pre").first().textContent();
  if (!pre.includes("adventsmarkt-2026")) throw new Error("market source not carried into enquiry");
  await page.screenshot({ path: `${OUT}/screens/enquiry-success.png`, fullPage: true });
});
await flow("language switch keeps page", async () => {
  await page.goto(`${BASE}/de/the-craft`);
  await page.click("header a[hreflang=en]");
  await page.waitForURL(/\/en\/the-craft/);
});
await flow("root redirect (German browser → /de, English browser → /en)", async () => {
  const de = await browser.newContext({ locale: "de-DE", extraHTTPHeaders: { "Accept-Language": "de-DE,de;q=0.9,en;q=0.8" } });
  const r1 = await (await de.newPage()).goto(`${BASE}/`);
  if (!r1.url().endsWith("/de")) throw new Error("de browser → " + r1.url());
  const en = await browser.newContext({ extraHTTPHeaders: { "Accept-Language": "en-GB,en;q=0.9" } });
  const r2 = await (await en.newPage()).goto(`${BASE}/`);
  if (!r2.url().endsWith("/en")) throw new Error("en browser → " + r2.url());
  await de.close(); await en.close();
});
await flow("404", async () => {
  const r = await page.goto(`${BASE}/de/does-not-exist`);
  if (r.status() !== 404) throw new Error("status " + r.status());
});
await flow("keyboard: skip link", async () => {
  await page.goto(`${BASE}/de`);
  await page.keyboard.press("Tab");
  const txt = await page.evaluate(() => document.activeElement?.textContent);
  if (!txt?.includes("Zum Inhalt")) throw new Error("first tab stop: " + txt);
});

// 3) Screenshots
const shots = ["/de", "/de/shop", "/de/products/koptisch-gebundenes-buch", "/de/custom-orders", "/de/the-craft", "/de/our-story", "/de/hallo", "/de/hallo/print", "/de/markets", "/en", "/de/impressum"];
for (const [label, opts] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["mobile", devices["iPhone 13"]]]) {
  const c = await browser.newContext({ ...opts, ...(label === "mobile" ? { deviceScaleFactor: 1 } : {}) });
  const p = await c.newPage();
  p.setDefaultTimeout(15000);
  for (const s of shots) {
    await p.goto(BASE + s, { waitUntil: "networkidle" });
    await p.screenshot({ path: `${OUT}/screens/${label}${s.replace(/\//g, "_")}.png`, fullPage: true });
  }
  // horizontal overflow check on mobile
  if (label === "mobile") for (const s of [...seen].filter((x) => !x.includes("/journal/") && !x.includes("/products/") || x.includes("koptisch"))) {
    await p.goto(BASE + s);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 1) results.flows.push({ name: `no horizontal scroll ${s}`, ok: false, error: `${over}px overflow` });
  }
  await c.close();
}

await browser.close();
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 2));
const bad = results.flows.filter((f) => !f.ok);
console.log(`Pages: ${results.pages.length}, broken: ${results.brokenLinks.length}, console errors: ${results.consoleErrors.length}, axe violations: ${results.axe.length}, failed flows: ${bad.length}`);
console.log(JSON.stringify({ broken: results.brokenLinks, console: results.consoleErrors.slice(0, 10), axe: results.axe.slice(0, 25), failed: bad }, null, 1));
