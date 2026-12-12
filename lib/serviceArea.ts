/**
 * Where Lord Cleaners works. Edit this file to add/remove areas. Every service is
 * offered in every area listed here. A ZIP that isn't listed is "outside the usual
 * area": the request is still accepted and flagged so the owners can decide.
 *
 * ZIP lists compiled Dec 2026 from zip-codes.com city pages (USPS standard ZIPs by
 * primary city; PO Box/unique ZIPs excluded). Neighborhoods and communities map to
 * these ZIPs:
 *  - Celebration, Reunion and parts of Four Corners: Kissimmee ZIPs
 *  - ChampionsGate (33896) and parts of Four Corners (33837): Davenport ZIPs
 *  - Parts of Four Corners (34714): Clermont ZIPs
 *  - Baldwin Park, College Park, Lake Nona, Dr. Phillips: Orlando ZIPs
 *  - Poinciana: the Kissimmee ZIPs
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
  Lakeland: ["33801", "33803", "33805", "33809", "33810", "33811", "33812", "33813", "33815"],
  "Winter Haven": ["33880", "33881", "33884"],
  "Haines City": ["33844"],
  Auburndale: ["33823"],
  "Lake Wales": ["33853", "33859", "33867", "33898"],
};

/** Names used in copy and chatbot search, in the order they are listed. */
export const CORE_AREAS = [
  "Kissimmee", "Celebration", "St. Cloud", "Orlando", "Lake Nona", "Dr. Phillips",
  "Windermere", "Winter Garden", "College Park", "Baldwin Park", "Winter Park", "Maitland",
] as const;
export const EXTENDED_AREAS = [
  "Davenport", "ChampionsGate", "Reunion", "Four Corners", "Clermont",
  "Poinciana", "Haines City", "Auburndale", "Winter Haven", "Lake Wales", "Lakeland",
] as const;

export const SERVICE_AREA_SHORT = "Serving Central Florida & surrounding areas";
export const SERVICE_AREA_LINE = `${SERVICE_AREA_SHORT}: ${[...CORE_AREAS, ...EXTENDED_AREAS].join(", ")}, and surrounding areas.`;
export const OUTSIDE_AREA_INVITE = `Just outside? Send a request or call ${PHONE_DISPLAY} and we'll confirm whether we can reach you.`;

export type ZipArea = { served: true; city: string } | { served: false };

export const isValidZipFormat = (zip: string): boolean => /^\d{5}$/.test(zip);

export function getZipArea(zip: string): ZipArea {
  const city = Object.keys(SERVICE_ZIPS).find((name) => SERVICE_ZIPS[name].includes(zip));
  return city ? { served: true, city } : { served: false };
}

export const ZIP_FORMAT_MESSAGE = "Enter a 5-digit ZIP code";
export const ZIP_OUT_NOTICE =
  "You're a bit outside our usual area. Send your request and we'll confirm within a few hours whether we can reach you.";

/** A well-formed ZIP that isn't on the list. Never a reason to reject a request. */
export const isOutsideUsualArea = (zip: string): boolean => isValidZipFormat(zip) && !getZipArea(zip).served;

/** Blocking error for the quote form: format only. */
export const zipError = (zip: string): string | null => (isValidZipFormat(zip) ? null : ZIP_FORMAT_MESSAGE);

/** Neutral, non-blocking note for the quote form. */
export const zipNotice = (zip: string): string | null => (isOutsideUsualArea(zip) ? ZIP_OUT_NOTICE : null);
