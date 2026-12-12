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
const { isValidZipFormat, getZipArea, zipError, SERVICE_ZIPS } = area;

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

const allZips = Object.values(SERVICE_ZIPS).flat();

test("valid formats", () => {
  for (const zip of ["32789", "00000"]) assert.equal(isValidZipFormat(zip), true, zip);
});
test("invalid formats", () => {
  for (const zip of ["", "3278", "327890", "32789-1234", "3278a", " 32789"]) {
    assert.equal(isValidZipFormat(zip), false, JSON.stringify(zip));
    assert.equal(zipError(zip), area.ZIP_FORMAT_MESSAGE);
  }
});
test("served ZIPs", () => {
  for (const [zip, city] of [["34741", "Kissimmee"], ["34769", "St. Cloud"], ["33896", "Davenport"], ["32789", "Winter Park"]]) {
    assert.deepEqual(getZipArea(zip), { served: true, city }, zip);
    assert.equal(zipError(zip), null, zip);
  }
});
test("out-of-area ZIPs are blocked", () => {
  // Lake Mary, Oviedo, Altamonte Springs, New York
  for (const zip of ["32746", "32765", "32701", "10001"]) {
    assert.deepEqual(getZipArea(zip), { served: false }, zip);
    assert.equal(zipError(zip), area.ZIP_OUT_MESSAGE, zip);
  }
});
test("no ZIP listed twice", () => {
  assert.deepEqual(allZips.filter((z, i) => allZips.indexOf(z) !== i), []);
  assert.equal(allZips.every(isValidZipFormat), true);
});
test("list sizes match the source data", () => {
  assert.equal(SERVICE_ZIPS.Orlando.length, 32);
  assert.equal(allZips.length, 54);
});
test("service-area sentence names every area and none of the dropped ones", () => {
  for (const name of [...area.CORE_AREAS, ...area.EXTENDED_AREAS]) assert.ok(area.SERVICE_AREA_LINE.includes(name), name);
  for (const name of ["Lake Mary", "Oviedo", "Altamonte"]) assert.ok(!area.SERVICE_AREA_LINE.includes(name), name);
});
test("extra-bathroom fee: Standard only, whole bathrooms beyond 2", () => {
  const max = (service, baths) => pricing.estimateFor(service, "1501 to 2000 sq ft", baths).max;
  assert.deepEqual([2, 2.5, 3, 3.5, 4].map((n) => max("standard", n) - max("standard", 2)), [0, 0, 25, 25, 50]);
  for (const service of ["deep", "moveInOut", "airbnb"]) assert.equal(max(service, 4), max(service, 2), service);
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
