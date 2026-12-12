/**
 * Where Lord Cleaners works. Edit this file to add/remove areas. Every service is
 * offered in every area listed here: a ZIP is either served or it isn't.
 *
 * ZIP lists compiled Dec 2026 from zip-codes.com city pages (USPS standard ZIPs by
 * primary city; PO Box/unique ZIPs excluded). Neighborhoods and communities map to
 * these ZIPs:
 *  - Celebration, Reunion and parts of Four Corners: Kissimmee ZIPs
 *  - ChampionsGate (33896) and parts of Four Corners (33837): Davenport ZIPs
 *  - Parts of Four Corners (34714): Clermont ZIPs
 *  - Baldwin Park, College Park, Lake Nona, Dr. Phillips: Orlando ZIPs
 */
import { PHONE_DISPLAY } from "./site";

/** ZIPs by USPS primary city. Each ZIP appears once. */
export const SERVICE_ZIPS: Record<string, readonly string[]> = {
  Kissimmee: ["34741", "34743", "34744", "34746", "34747", "34758", "34759"],
  "St. Cloud": ["34769", "34771", "34772", "34773"],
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
  Davenport: ["33837", "33896", "33897"],
  Clermont: ["34711", "34714", "34715"],
};

/** Names used in copy and chatbot search. The two groups only change the sentence wording. */
export const CORE_AREAS = [
  "Kissimmee", "Celebration", "St. Cloud", "Orlando", "Lake Nona", "Dr. Phillips",
  "Windermere", "Winter Garden", "College Park", "Baldwin Park", "Winter Park", "Maitland",
] as const;
export const EXTENDED_AREAS = ["Davenport", "ChampionsGate", "Reunion", "Four Corners", "Clermont"] as const;

const nameList = (names: readonly string[]) => `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;

export const SERVICE_AREA_LINE = `Serving ${nameList(CORE_AREAS)} — plus ${nameList(EXTENDED_AREAS)}, including vacation-rental turnovers.`;
export const SERVICE_AREA_SHORT = "Serving Orlando, Kissimmee & nearby";

export type ZipArea = { served: true; city: string } | { served: false };

export const isValidZipFormat = (zip: string): boolean => /^\d{5}$/.test(zip);

export function getZipArea(zip: string): ZipArea {
  const city = Object.keys(SERVICE_ZIPS).find((name) => SERVICE_ZIPS[name].includes(zip));
  return city ? { served: true, city } : { served: false };
}

export const ZIP_FORMAT_MESSAGE = "Enter a 5-digit ZIP code";
export const ZIP_OUT_MESSAGE = `We don't serve this ZIP yet — call ${PHONE_DISPLAY} and we'll see what we can do`;

/** Inline error for the quote form (the form can't be sent while there is one), or null. */
export function zipError(zip: string): string | null {
  if (!isValidZipFormat(zip)) return ZIP_FORMAT_MESSAGE;
  return getZipArea(zip).served ? null : ZIP_OUT_MESSAGE;
}
