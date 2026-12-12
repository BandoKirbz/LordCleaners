import { DISCOUNTS, OTHER_FEES, formatPrice } from "./pricing";

/** Site-wide contact details and the single primary call-to-action label. */
export const PRIMARY_CTA = "Get My Price";
export const PHONE_DISPLAY = "(407) 536-7428";
export const PHONE_HREF = "tel:+14075367428";
export const CONTACT_EMAIL = "lordkiqs@gmail.com";
export const ECO_NOTE =
  "Eco-friendly, pet-safe products available on request — just add it to your booking notes.";
export const GUARANTEE_TEXT =
  "If we miss something, tell us within 24 hours and we'll come back and re-clean it free.";
export const REQUEST_NOTE = "Request your price — confirmed within 24 hours. No payment due today.";
export const AI_CALL_NOTE = "Calls may be answered by our AI receptionist — ask for a person anytime.";
export const PRICE_PROMISE =
  "Your quote is your price. If the home is very different from what was described, we'll tell you and agree on any change before work starts — never after.";
export const CANCELLATION_NOTE =
  `Free rescheduling with 48+ hours' notice. Cancellations with less than 48 hours' notice have a ${formatPrice(OTHER_FEES.cancellation)} fee.`;

/** Last day of the founding-customer first-clean offer. Change both forms together. */
export const FOUNDING_OFFER_END = "March 31, 2027";
export const FOUNDING_OFFER_END_SHORT = "Mar 31, 2027";
export const FOUNDING_OFFER_TEXT = `Founding-customer launch pricing: ${DISCOUNTS.firstClean}% off your first clean, through ${FOUNDING_OFFER_END}.`;
export const DISCOUNT_STACK_NOTE = "Discounts don't stack — you always get the single best one that applies.";

export const VETTING_NOTE =
  "Every cleaner is personally interviewed by the owners and ID-verified before their first job.";
export const WHO_CLEANS_TEXT =
  `Independent local cleaners, matched with your booking by Lord Cleaners. ${VETTING_NOTE} You get your cleaner's first name before the visit. We, the owners, stay accountable to you: reach us at ${PHONE_DISPLAY}, and if your cleaner cancels, we'll make it right. If no independent cleaner is available, the owners may sometimes clean themselves.`;
export const PAYMENT_NOTE =
  "You pay after the cleaning is done, once you've seen the results, by card, Venmo, Zelle or cash.";
