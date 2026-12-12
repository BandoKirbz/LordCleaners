/**
 * SINGLE SOURCE OF TRUTH for every price and discount on the site.
 * Website table, service cards, service-detail modal, quote estimator, quote email
 * and chatbot all read from here. Change a number here and it changes everywhere.
 */

export type ServiceId = "standard" | "deep" | "moveInOut" | "airbnb";

export interface PriceRange {
  min: number;
  max: number;
}

export interface SqftTier {
  id: string;
  /** Label shown on the website table / modal. */
  label: string;
  /** Exact option values used by the quote form's square-footage <select>. */
  formOptions: readonly string[];
  /** Published price (range when min !== max). null = custom quote. */
  standard: PriceRange | null;
  deep: PriceRange | null;
  moveInOut: PriceRange | null;
  airbnb: PriceRange | null;
  mostCommon?: boolean;
}

// ---- Add-ons / rules -------------------------------------------------------
export const DEEP_ADDON = 120; // Deep = Standard + $120
export const MOVE_IN_OUT_ADDON = 140; // Move In/Out = Standard + $140
export const AIRBNB_ADDONS = { linens: 30, supplyRestock: 20 } as const;
export const EXTRA_BATHROOM = { fee: 25, includedBathrooms: 2 } as const; // Standard only
/** Quote estimator: width of the range shown for single-price tiers (not Airbnb). */
export const ESTIMATE_SPREAD = 20;

// ---- Discounts (percent) ---------------------------------------------------
export const DISCOUNTS = {
  firstClean: 15,
  weekly: 20,
  biweekly: 18,
  monthly: 15,
} as const;
export const RECURRING_MIN = Math.min(DISCOUNTS.weekly, DISCOUNTS.biweekly, DISCOUNTS.monthly);
export const RECURRING_MAX = Math.max(DISCOUNTS.weekly, DISCOUNTS.biweekly, DISCOUNTS.monthly);

// ---- Fees that are NOT on the main price table -----------------------------
// TODO: these are not on the main pricing table. Confirm with the owner and either
// publish them in the table/FAQ or remove them.
export const OTHER_FEES = {
  heavyCondition: 50,
  oven: 30,
  fridge: 25,
  deepLinenChange: 25,
  cancellation: 40,
} as const;

// ---- Square-footage tiers (canonical table) --------------------------------
const r = (min: number, max = min): PriceRange => ({ min, max });
const withAddon = (base: PriceRange, add: number): PriceRange => ({ min: base.min + add, max: base.max + add });

function tier(
  id: string, label: string, formOptions: string[], standard: PriceRange | null, airbnb: PriceRange | null, mostCommon = false,
): SqftTier {
  return {
    id, label, formOptions, standard, airbnb, mostCommon,
    deep: standard && withAddon(standard, DEEP_ADDON),
    moveInOut: standard && withAddon(standard, MOVE_IN_OUT_ADDON),
  };
}

export const SQFT_TIERS: readonly SqftTier[] = [
  tier("t1", "Up to 750 sq ft", ["0 to 750 sq ft"], r(115), r(85)),
  tier("t2", "751 to 1,000 sq ft", ["751 to 1000 sq ft"], r(135), r(105)),
  tier("t3", "1,001 to 1,500 sq ft", ["1001 to 1250 sq ft", "1251 to 1500 sq ft"], r(155, 175), r(130), true),
  tier("t4", "1,501 to 2,000 sq ft", ["1501 to 2000 sq ft"], r(200), r(160)),
  tier("t5", "2,001 to 2,500 sq ft", ["2001 to 2500 sq ft"], r(240), r(185)),
  tier("t6", "2,501 to 3,000 sq ft", ["2501 to 3000 sq ft"], r(280), r(215)),
  tier("t7", "Over 3,000 sq ft", ["Over 3000 sq ft"], null, null),
];

/**
 * Internal ballpark shown ONLY in the quote estimator for "Over 3000 sq ft"
 * (preserved from the previous estimator; the public table says Custom Quote).
 */
export const OVER_3000_ESTIMATE: Record<ServiceId, PriceRange> = {
  standard: r(280, 380),
  deep: r(400, 500),
  moveInOut: r(420, 520),
  airbnb: r(215, 250),
};

export const SERVICE_NAMES: Record<ServiceId, string> = {
  standard: "Standard Cleaning",
  deep: "Deep Cleaning",
  moveInOut: "Move In/Out Cleaning",
  airbnb: "Airbnb / Short-Term Rental Turnover",
};

// ---- Helpers ---------------------------------------------------------------
export const formatPrice = (n: number) => `$${n}`;
export const formatRange = (range: PriceRange | null) =>
  !range ? "Custom Quote" : range.min === range.max ? formatPrice(range.min) : `${formatPrice(range.min)}-${range.max}`;

export const priceFor = (t: SqftTier, service: ServiceId) => t[service];
export const tierPriceText = (t: SqftTier, service: ServiceId) => formatRange(priceFor(t, service));
export const pricedTiers = SQFT_TIERS.filter((t) => t.standard);

/** Lowest published price for a service ("From $X*"). */
export const lowestPrice = (service: ServiceId) => SQFT_TIERS[0][service]!.min;
export const lowestPriceText = (service: ServiceId) => formatPrice(lowestPrice(service));

export function tierForFormOption(option: string): SqftTier | undefined {
  return SQFT_TIERS.find((t) => t.formOptions.includes(option));
}

/** All form <option> values in order, for the quote form's select. */
export const SQFT_FORM_OPTIONS = SQFT_TIERS.flatMap((t) => t.formOptions);

/** What people read for a form value. The value itself ("0 to 750 sq ft") stays as the API contract. */
export const sqftOptionLabel = (option: string) => (option === "0 to 750 sq ft" ? "Up to 750 sq ft" : option);

/**
 * Estimate range for the quote form. Published range if the tier has one, otherwise
 * price..price+$20 (Airbnb is exact). Over 3000 sq ft uses OVER_3000_ESTIMATE.
 * Standard gets +$25 per bathroom beyond 2. Returns null when inputs are missing.
 */
export function estimateFor(service: ServiceId, sqftOption: string, bathrooms: number): PriceRange | null {
  const t = tierForFormOption(sqftOption);
  if (!t) return null;
  let range: PriceRange;
  const published = t[service];
  if (!published) range = OVER_3000_ESTIMATE[service];
  else if (published.min !== published.max || service === "airbnb") range = published;
  else range = { min: published.min, max: published.max + ESTIMATE_SPREAD };

  if (service === "standard" && bathrooms > EXTRA_BATHROOM.includedBathrooms) {
    const extra = Math.floor(bathrooms - EXTRA_BATHROOM.includedBathrooms) * EXTRA_BATHROOM.fee;
    range = { min: range.min + extra, max: range.max + extra };
  }
  return range;
}

/** Plain-text breakdown used in the quote email. */
export function breakdownText(service: ServiceId, sqftOption: string, estimateText: string): string {
  const head = "\n\nPRICING BREAKDOWN:\n";
  switch (service) {
    case "deep":
      return `${head}- Base Standard Cleaning: Based on ${sqftOptionLabel(sqftOption)}\n- Deep Cleaning Add-on: +${formatPrice(DEEP_ADDON)}\n- Estimated Total: ${estimateText}`;
    case "moveInOut":
      return `${head}- Base Standard Cleaning: Based on ${sqftOptionLabel(sqftOption)}\n- Move In/Out Add-on: +${formatPrice(MOVE_IN_OUT_ADDON)}\n- Estimated Total: ${estimateText}`;
    case "airbnb":
      return `${head}- Airbnb Turnover Rate: ${estimateText} (based on ${sqftOptionLabel(sqftOption)})\n- Note: Add-ons available (Linen: +${formatPrice(AIRBNB_ADDONS.linens)}, Supply restock: +${formatPrice(AIRBNB_ADDONS.supplyRestock)})`;
    default:
      return `${head}- Standard Cleaning Rate: ${estimateText} (based on ${sqftOptionLabel(sqftOption)})`;
  }
}

export function serviceIdFromName(name: string): ServiceId | null {
  return (Object.keys(SERVICE_NAMES) as ServiceId[]).find((k) => SERVICE_NAMES[k] === name) ?? null;
}

// ---- Chatbot / FAQ text ----------------------------------------------------
/** "• Up to 750 sq ft: $115" bullet list for a service. */
export const tierBullets = (service: ServiceId) =>
  pricedTiers.map((t) => `• ${t.label.replace(" sq ft", " sqft")}: ${tierPriceText(t, service)}`).join("\n");

/** One-sentence list: "Up to 750 sq ft is $115, 751 to 1,000 sq ft is $135, ..." */
export const tierSentence = (service: ServiceId) =>
  pricedTiers.map((t) => `${t.label.replace(" sq ft", " sqft")} is ${tierPriceText(t, service)}`).join(", ");

/** Mirrors estimateFor(): Standard only, counted in whole bathrooms beyond the included ones. */
export const extraBathroomNote = `Standard cleaning includes ${EXTRA_BATHROOM.includedBathrooms} bathrooms; each full bathroom beyond ${EXTRA_BATHROOM.includedBathrooms} adds ${formatPrice(EXTRA_BATHROOM.fee)} (half baths aren't counted). Deep, Move In/Out and Airbnb prices don't add this fee.`;

/** Chatbot-style answer to "how much does cleaning cost?". */
export function standardPriceText(): string {
  return `Our standard cleaning starts at ${lowestPriceText("standard")} for homes up to 750 sqft. Prices by size: ${tierSentence("standard")}. Homes over 3,000 sqft get a custom quote. ${extraBathroomNote}`;
}

export function deepPriceText(): string {
  return `Deep Cleaning is our Standard price + ${formatPrice(DEEP_ADDON)}, starting at ${lowestPriceText("deep")}: ${tierSentence("deep")}.`;
}

export function airbnbPriceText(): string {
  return `**Pricing:**\n${tierBullets("airbnb")}\n• Over 3,000 sqft: Custom Quote\n\n**Add-ons:**\n• Linen change: +${formatPrice(AIRBNB_ADDONS.linens)}\n• Supply restock: +${formatPrice(AIRBNB_ADDONS.supplyRestock)}`;
}

export const recurringDiscountText = `${RECURRING_MIN}-${RECURRING_MAX}%`;
export const recurringBreakdownText = `Weekly service saves ${DISCOUNTS.weekly}%, bi-weekly saves ${DISCOUNTS.biweekly}%, and monthly saves ${DISCOUNTS.monthly}%`;
