import { OTHER_FEES, formatPrice } from "./pricing";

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
  `Free rescheduling. Please give 48 hours' notice to cancel; late cancellations have a ${formatPrice(OTHER_FEES.cancellation)} fee.`;
export const WHO_CLEANS_TEXT =
  `Independent local cleaners, matched with your booking by Lord Cleaners. We, the owners, stay accountable to you: reach us at ${PHONE_DISPLAY}, and if your cleaner cancels, we'll make it right.`;
export const PAYMENT_NOTE =
  "You pay after the cleaning is done, once you've seen the results, by card, Venmo, Zelle or cash.";
