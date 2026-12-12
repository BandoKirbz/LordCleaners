/**
 * Where Lord Cleaners works. Edit this file to add/remove areas.
 *
 * ZIP lists compiled Dec 2026 from zip-codes.com city pages (USPS standard ZIPs by
 * primary city; PO Box/unique ZIPs excluded). Neighborhoods (Baldwin Park, College
 * Park, Lake Nona, Dr. Phillips) are inside Orlando ZIPs.
 */
import { PHONE_DISPLAY } from "./site";
import { SERVICE_NAMES } from "./pricing";

/** Every service is offered here. */
export const FULL_SERVICE_AREAS: Record<string, readonly string[]> = {
  Orlando: [
    "32801", "32803", "32804", "32805", "32806", "32807", "32808", "32809", "32810", "32811",
    "32812", "32814", "32817", "32818", "32819", "32820", "32821", "32822", "32824", "32825",
    "32826", "32827", "32828", "32829", "32831", "32832", "32833", "32834", "32835", "32836",
    "32837", "32839",
  ],
  "Winter Park": ["32789", "32792"],
  Maitland: ["32751"],
  Windermere: ["34786"],
  "Winter Garden": ["34787"],
  "Altamonte Springs": ["32701", "32714"],
  "Lake Mary": ["32746"],
  Oviedo: ["32765", "32766"],
};

/** Only Airbnb / short-term rental turnovers are offered here. */
export const AIRBNB_ONLY_AREAS: Record<string, readonly string[]> = {
  Kissimmee: ["34741", "34743", "34744", "34746", "34747", "34758", "34759"],
  Davenport: ["33837", "33896", "33897"],
  Clermont: ["34711", "34714", "34715"],
};

/** Named in copy and search; their ZIPs are part of the Orlando list. */
export const ORLANDO_NEIGHBORHOODS = ["Baldwin Park", "College Park", "Lake Nona", "Dr. Phillips"] as const;

/** The full customer-facing sentence. Update it when you edit the lists above. */
export const SERVICE_AREA_LINE =
  "Serving Orlando, Winter Park, Baldwin Park, College Park, Maitland, Lake Nona, Dr. Phillips, Windermere, Winter Garden, Altamonte Springs, Lake Mary & Oviedo — plus Airbnb turnovers in Kissimmee, Davenport & Clermont.";
export const SERVICE_AREA_SHORT = "Serving Orlando & nearby";

export type ZipArea =
  | { status: "full" | "airbnb-only"; city: string }
  | { status: "out"; city?: undefined };

export const isValidZipFormat = (zip: string): boolean => /^\d{5}$/.test(zip);

const findCity = (areas: Record<string, readonly string[]>, zip: string) =>
  Object.keys(areas).find((city) => areas[city].includes(zip));

export function getZipArea(zip: string): ZipArea {
  const full = findCity(FULL_SERVICE_AREAS, zip);
  if (full) return { status: "full", city: full };
  const airbnb = findCity(AIRBNB_ONLY_AREAS, zip);
  if (airbnb) return { status: "airbnb-only", city: airbnb };
  return { status: "out" };
}

export const ZIP_FORMAT_MESSAGE = "Enter a 5-digit ZIP code";
export const ZIP_OUT_MESSAGE = `We don't serve this ZIP yet — call ${PHONE_DISPLAY} and we'll see what we can do`;
export const ZIP_AIRBNB_ONLY_MESSAGE =
  "In this area we currently offer Airbnb turnovers — call us for other services";

/**
 * Inline message for the quote form, or null when there is nothing to say.
 * `blocks` = the form must not be submitted.
 */
export function zipMessage(zip: string, serviceName: string): { message: string; blocks: boolean } | null {
  if (!isValidZipFormat(zip)) return { message: ZIP_FORMAT_MESSAGE, blocks: true };
  const { status } = getZipArea(zip);
  if (status === "out") return { message: ZIP_OUT_MESSAGE, blocks: true };
  if (status === "airbnb-only" && serviceName && serviceName !== SERVICE_NAMES.airbnb) {
    return { message: ZIP_AIRBNB_ONLY_MESSAGE, blocks: false };
  }
  return null;
}
