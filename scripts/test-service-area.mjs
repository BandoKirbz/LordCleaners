// Usage: node scripts/test-service-area.mjs   (Node 23.6+, which runs TypeScript directly)
// Checks ZIP handling, plus the square-footage values the quote form sends.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

const root = new URL("../", import.meta.url);

// Resolve the "@/..." alias and extensionless TypeScript imports.
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), root)
      : specifier.startsWith(".")
        ? new URL(specifier, context.parentURL)
        : null;
    if (base && existsSync(new URL(`${base.href}.ts`))) return next(`${base.href}.ts`, context);
    return next(specifier, context);
  },
});

const area = await import("../lib/serviceArea.ts");
const pricing = await import("../lib/pricing.ts");
const { isValidZipFormat, getZipArea, zipMessage, FULL_SERVICE_AREAS, AIRBNB_ONLY_AREAS } = area;

let failed = 0;
function test(name, fn) {
  try {
    fn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed++;
    console.log(`FAIL  ${name}\n      ${error.message}`);
  }
}

const { standard, deep, airbnb } = pricing.SERVICE_NAMES;
const fullZips = Object.values(FULL_SERVICE_AREAS).flat();
const airbnbZips = Object.values(AIRBNB_ONLY_AREAS).flat();

test("valid formats", () => {
  for (const zip of ["32789", "00000"]) assert.equal(isValidZipFormat(zip), true, zip);
});
test("invalid formats", () => {
  for (const zip of ["", "3278", "327890", "32789-1234", "3278a", " 32789"]) {
    assert.equal(isValidZipFormat(zip), false, JSON.stringify(zip));
    assert.equal(zipMessage(zip, standard).blocks, true);
  }
});
test("full-service ZIP 32789", () => {
  assert.deepEqual(getZipArea("32789"), { status: "full", city: "Winter Park" });
  assert.equal(zipMessage("32789", standard), null);
  assert.equal(zipMessage("32789", airbnb), null);
});
test("Airbnb-only ZIP 34741", () => {
  assert.deepEqual(getZipArea("34741"), { status: "airbnb-only", city: "Kissimmee" });
  assert.equal(zipMessage("34741", airbnb), null);
  assert.equal(zipMessage("34741", ""), null);
  for (const service of [standard, deep, "Not Sure - Help Me Choose"]) {
    assert.equal(zipMessage("34741", service).blocks, false, service);
  }
});
test("out-of-area ZIP 10001 blocks", () => {
  assert.deepEqual(getZipArea("10001"), { status: "out" });
  assert.deepEqual(zipMessage("10001", airbnb), { message: area.ZIP_OUT_MESSAGE, blocks: true });
});
test("no ZIP listed twice", () => {
  const all = [...fullZips, ...airbnbZips];
  assert.deepEqual(all.filter((z, i) => all.indexOf(z) !== i), []);
  assert.equal(all.every(isValidZipFormat), true);
});
test("list sizes match the source data", () => {
  assert.equal(FULL_SERVICE_AREAS.Orlando.length, 32);
  assert.equal(fullZips.length, 42);
  assert.equal(airbnbZips.length, 13);
});
test("service-area sentence names every city and neighborhood", () => {
  const names = [...Object.keys(FULL_SERVICE_AREAS), ...Object.keys(AIRBNB_ONLY_AREAS), ...area.ORLANDO_NEIGHBORHOODS];
  for (const name of names) assert.ok(area.SERVICE_AREA_LINE.includes(name), name);
});
test("every square-footage form value still estimates", () => {
  for (const option of pricing.SQFT_FORM_OPTIONS) {
    for (const service of Object.keys(pricing.SERVICE_NAMES)) {
      assert.ok(pricing.estimateFor(service, option, 1), `${service} ${option}`);
    }
  }
  assert.deepEqual(pricing.estimateFor("standard", "0 to 750 sq ft", 1), { min: 115, max: 135 });
});

console.log(failed ? `\n${failed} FAILED` : "\nAll passed");
process.exit(failed ? 1 : 0);
