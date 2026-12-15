// One-off measurement helper for the /listing review pairs and the back link.
import { chromium } from "playwright";

const BASE = process.env.BASE || "http://127.0.0.1:5173";
const mode = process.argv[2] || "before";

const PAIRS = [
  { section: "review-pair-1", people: [{ name: "Mei", tag: "Cleanliness" }, { name: "Daniel", tag: "Check-in" }] },
  { section: "review-pair-2", people: [{ name: "Sofia", tag: "Location" }, { name: "Aiko", tag: "Value" }] },
  { section: "review-pair-3", people: [{ name: "Tom", tag: "Communication" }] },
];

const n = (v) => Math.round(v * 10) / 10;
const box = async (loc) => {
  const b = await loc.boundingBox();
  return b ? { x: n(b.x), y: n(b.y), w: n(b.width), h: n(b.height), bottom: n(b.y + b.height) } : null;
};

const measure = async (page, pair, p) => {
  const section = page.locator(`[data-section="${pair.section}"]`);
  const tb = await box(section.locator('[data-testid="ds-tag"]', { hasText: p.tag }));
  const rb = await box(section.locator('[data-testid="ds-review"]', { hasText: p.name }));
  return {
    section: pair.section,
    person: p.name,
    tag: tb,
    review: rb ? { x: rb.x, y: rb.y, w: rb.w, h: rb.h } : null,
    reviewLeftMinusTagLeft: tb && rb ? n(rb.x - tb.x) : null,
    tagBottomToReviewTop: tb && rb ? n(rb.y - tb.bottom) : null,
  };
};

const scenario = async (page, dimension) => {
  await page.goto(`${BASE}/listing`);
  await page.waitForSelector('[data-section="review-pair-1"] [data-testid="ds-review"]');
  await page.locator('[data-section="reviews-filters"] [data-testid="ds-tile"]', { hasText: dimension }).first().click();
  await page.waitForTimeout(200);
  const rows = [];
  for (const pair of PAIRS) for (const p of pair.people) {
    const row = await measure(page, pair, p);
    if (row.tag || row.review) rows.push(row);
  }
  return { dimension, visible: rows };
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1024 } });

if (mode === "before" || mode === "after") {
  await page.goto(`${BASE}/listing`);
  await page.waitForSelector('[data-section="review-pair-1"] [data-testid="ds-review"]');
  const rows = [];
  for (const pair of PAIRS) for (const p of pair.people) rows.push(await measure(page, pair, p));
  console.log(`PAIRS_DEFAULT_${mode}:`, JSON.stringify(rows, null, 1));
}

if (mode === "before") {
  console.log(`FILTER_BEFORE_Cleanliness:`, JSON.stringify(await scenario(page, "Cleanliness"), null, 1));
  console.log(`FILTER_BEFORE_CheckIn:`, JSON.stringify(await scenario(page, "Check-in"), null, 1));
}

if (mode === "after") {
  for (const d of ["Cleanliness", "Check-in", "Location", "Value", "Communication", "Accuracy"]) {
    console.log(`FILTER_AFTER_${d.replace("-", "")}:`, JSON.stringify(await scenario(page, d), null, 1));
  }

  await page.goto(`${BASE}/listing`);
  await page.waitForSelector('[data-section="back-home"] a');
  const header = await box(page.locator('[data-section="header"]'));
  const photos = await box(page.locator('[data-section="photo-grid"]'));
  const backSection = await box(page.locator('[data-section="back-home"]'));
  const backLink = await box(page.locator('[data-section="back-home"] a'));
  const rootBox = await box(page.locator(".page-ListingDetail"));
  console.log("BACKLINK_POSITION:", JSON.stringify({ header, backSection, backLink, photos, rootX: rootBox.x, gapHeaderToLink: n(backLink.y - header.bottom), gapLinkToPhotos: n(photos.y - backLink.bottom), linkLeftMinusRootContentLeft: n(backLink.x - (rootBox.x + 80)) }, null, 1));

  // Click-through: back link lands on Home.
  await page.locator('[data-section="back-home"] a').click();
  await page.waitForURL(`${BASE}/`);
  await page.waitForSelector('[data-section="hero-copy"]');
  console.log("BACKLINK_CLICK: url=" + new URL(page.url()).pathname + " heroVisible=" + (await page.locator('[data-section="hero-copy"]').isVisible()));

  // Round trip with state: sign in on Home, save a heart, go to /listing via card 1, come back.
  await page.goto(`${BASE}/`);
  await page.waitForSelector('[data-section="stay-list"] [data-testid="ds-card"]');
  await page.locator('button[aria-label="Account"]').first().click();
  await page.waitForTimeout(150);
  const hostAfterSignIn = await page.locator(".ds-navigation__host").first().textContent();
  const card2 = page.locator('[data-section="stay-list"] [data-testid="ds-card"]').nth(1);
  await card2.locator(".ds-card__heart-toggle").click();
  await page.waitForTimeout(150);
  const heartBefore = await card2.locator(".ds-card__heart-toggle").getAttribute("aria-pressed");
  await page.locator('[data-section="stay-list"] a[href="/listing"]').first().click();
  await page.waitForURL(`${BASE}/listing`);
  await page.waitForSelector('[data-section="back-home"] a');
  await page.locator('[data-section="back-home"] a').click();
  await page.waitForURL(`${BASE}/`);
  await page.waitForSelector('[data-section="stay-list"] [data-testid="ds-card"]');
  const hostAfterReturn = await page.locator(".ds-navigation__host").first().textContent();
  const heartAfter = await page.locator('[data-section="stay-list"] [data-testid="ds-card"]').nth(1).locator(".ds-card__heart-toggle").getAttribute("aria-pressed");
  console.log("ROUNDTRIP:", JSON.stringify({ hostAfterSignIn, heartBefore, url: new URL(page.url()).pathname, hostAfterReturn, heartAfter }));
}

await browser.close();
