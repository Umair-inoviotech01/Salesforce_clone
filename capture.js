// Usage:
//   node capture.js            -> ~3 sample pages for every template (skips legacy-parked)
//   node capture.js home       -> only the "home" template
//   node capture.js webinar 5  -> 5 sample pages of the "webinar" template
//
// Setup (once):
//   npm init -y
//   npm install playwright csv-parse
//   npx playwright install chromium

const { chromium } = require("playwright");
const { parse } = require("csv-parse/sync");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ONLY = process.argv[2] || null;
const PER = Number(process.argv[3] || 3);
const OUT = "captured";
const SHARED = path.join(OUT, "_shared"); // every asset is stored once here and reused by all pages
const WIDTHS = [1440, 768, 390];
const ASSET_TYPES = ["stylesheet", "script", "font", "image", "media"];
const MAX_ASSET_BYTES = 50 * 1024 * 1024;

function readRows(file) {
  if (!fs.existsSync(file)) return [];
  return parse(fs.readFileSync(file), { columns: true, skip_empty_lines: true, bom: true });
}

const rows = [...readRows("urls.csv"), ...readRows("forms.csv")];
if (!rows.length) {
  console.log("No rows found. Run this in the folder with urls.csv.");
  process.exit(1);
}
if (!("template" in rows[0])) {
  console.log("urls.csv has no 'template' column. Columns found:", Object.keys(rows[0]).join(", "));
  process.exit(1);
}

// Pick up to PER pages per template, from different folders where possible.
function pickSamples() {
  const byTemplate = {};
  for (const r of rows) (byTemplate[r.template] ||= []).push(r);
  const picks = [];
  for (const [template, list] of Object.entries(byTemplate)) {
    if (ONLY ? template !== ONLY : template === "legacy-parked") continue;
    const usedGroups = new Set();
    const chosen = [];
    for (const r of list) {
      if (chosen.length >= PER) break;
      if (!usedGroups.has(r.group)) {
        usedGroups.add(r.group);
        chosen.push(r);
      }
    }
    for (const r of list) {
      if (chosen.length >= PER) break;
      if (!chosen.includes(r)) chosen.push(r);
    }
    chosen.forEach((r) => picks.push({ template, url: r.url }));
  }
  return picks;
}

const slugOf = (url) => {
  const p = new URL(url).pathname.replace(/^\/|\/$/g, "").replace(/[^a-zA-Z0-9]+/g, "_");
  return p || "home";
};

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = 600;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if (y >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 250);
    });
  });
}

async function capture(browser, { template, url }) {
  const dir = path.join(OUT, template, slugOf(url));
  if (fs.existsSync(path.join(dir, "fingerprint.json"))) {
    console.log("skip (already captured):", url);
    return;
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(SHARED, { recursive: true });

  const context = await browser.newContext({
    viewport: { width: WIDTHS[0], height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  });
  const page = await context.newPage();

  const assetMap = {};
  const skipped = [];
  page.on("response", async (res) => {
    try {
      const type = res.request().resourceType();
      if (!ASSET_TYPES.includes(type) || res.status() !== 200) return;
      const body = await res.body();
      if (body.length > MAX_ASSET_BYTES) {
        skipped.push({ url: res.url(), bytes: body.length });
        return;
      }
      const ext = path.extname(new URL(res.url()).pathname).slice(0, 8) || "";
      const name = crypto.createHash("md5").update(res.url()).digest("hex") + ext;
      const target = path.join(SHARED, name);
      if (!fs.existsSync(target)) fs.writeFileSync(target, body); // already saved by another page? reuse it
      assetMap[res.url()] = { file: "_shared/" + name, type };
    } catch (e) {
      /* response body not available; ignore */
    }
  });

  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    try {
      await page.getByRole("button", { name: /accept/i }).first().click({ timeout: 2500 });
    } catch (e) {
      /* no cookie banner */
    }
    await autoScroll(page);
    await page.waitForTimeout(1500);

    fs.writeFileSync(path.join(dir, "page.html"), await page.content());

    const fingerprint = await page.evaluate(() => ({
      title: document.title,
      h1: (document.querySelector("h1") || {}).innerText || null,
      sections: document.querySelectorAll("section").length,
      h2: document.querySelectorAll("h2").length,
      videos: document.querySelectorAll("video, iframe[src*='youtube'], iframe[src*='vimeo'], iframe[src*='wistia']").length,
      images: document.querySelectorAll("img").length,
      forms: document.querySelectorAll("form").length,
      links: document.querySelectorAll("a[href]").length,
      height: document.documentElement.scrollHeight,
    }));
    fingerprint.url = url;
    fingerprint.template = template;

    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(dir, `screenshot-${w}.png`), fullPage: true });
    }

    fs.writeFileSync(path.join(dir, "assets-map.json"), JSON.stringify(assetMap, null, 2));
    if (skipped.length) fs.writeFileSync(path.join(dir, "skipped-large-files.json"), JSON.stringify(skipped, null, 2));
    fs.writeFileSync(path.join(dir, "fingerprint.json"), JSON.stringify(fingerprint, null, 2));
    console.log("captured:", url, `(${Object.keys(assetMap).length} assets)`);
  } catch (e) {
    console.log("FAILED:", url, "-", e.message);
    fs.writeFileSync(path.join(dir, "error.txt"), String(e.message));
  } finally {
    await context.close();
  }
}

(async () => {
  const picks = pickSamples();
  if (!picks.length) {
    console.log("No pages matched. Template names available:", [...new Set(rows.map((r) => r.template))].join(", "));
    process.exit(1);
  }
  console.log(`Capturing ${picks.length} pages...`);
  const browser = await chromium.launch();
  for (const p of picks) {
    await capture(browser, p);
    await new Promise((r) => setTimeout(r, 1500)); // be polite, avoid being blocked
  }
  await browser.close();
  console.log("Done. See the 'captured' folder.");
})();