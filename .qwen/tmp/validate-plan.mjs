import { readPagePlan, pageCss } from "../../scripts/lib/page-plan.mjs";
const root = process.cwd();
const plan = readPagePlan(root, "docs/plans/pages/AirbnbBoutiqueStays.md", { approved: false });
console.log("revision:", plan.metadata.revision, "| status:", plan.metadata.status);
const page = plan.spec.pages.find((p) => p.name === "ListingDetail");
console.log("sections:", page.sections.map((s) => s.id).join(","));
for (const id of ["review-pair-1", "review-pair-2", "review-pair-3"]) {
  console.log(id, "order:", page.sections.find((s) => s.id === id).items.map((i) => i.id).join(","));
}
const css = pageCss(root, page);
console.log("CSS generated OK,", css.length, "chars");
console.log("---");
console.log(css.split("\n").filter((l) => /back-home|__header |__header\b|photo-grid|review-pair/.test(l)).join("\n"));
console.log("plan has CR:", plan.content.includes("\r"));
console.log("digest would be:", (await import("node:crypto")).createHash("sha256").update(plan.content).digest("hex"));
