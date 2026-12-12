import type { Metadata } from "next";
import Link from "next/link";
import { formatPrice, OTHER_FEES } from "@/lib/pricing";
import {
  CONTACT_EMAIL,
  GUARANTEE_TEXT,
  PAYMENT_NOTE,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service - Lord Cleaners",
  description: "Basic terms for requesting and booking a cleaning through Lord Cleaners.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 space-y-6 text-neutral-dark leading-relaxed">
      <Link href="/" className="text-primary-blue underline">
        Back to home
      </Link>
      <h1 className="text-3xl font-extrabold">Terms of Service</h1>
      <p className="text-sm text-neutral-gray">Last updated December 2026</p>

      <h2 className="text-xl font-bold">What we do</h2>
      <p>
        Lord Cleaners is a matching service. We connect people who need cleaning
        with independent local cleaners in Central Florida. The
        cleaners are independent and are not Lord Cleaners employees.
      </p>

      <h2 className="text-xl font-bold">Prices and estimates</h2>
      <p>
        Prices shown on the site and in the request form are estimates. The final
        price depends on the size and condition of your space and is confirmed
        with you before the appointment. {PAYMENT_NOTE}
      </p>

      <h2 className="text-xl font-bold">Booking and cancellation</h2>
      <p>
        Sending a request does not book an appointment. A booking is made once we
        confirm a time and price with you. Please give 48 hours notice to cancel
        or reschedule. Later cancellations may be charged a{" "}
        {formatPrice(OTHER_FEES.cancellation)} fee.
      </p>

      <h2 className="text-xl font-bold">Your responsibilities</h2>
      <p>
        Give accurate information about your space, provide safe access, tell us
        about pets or hazards, and secure valuables before the appointment.
      </p>

      <h2 className="text-xl font-bold">Problems with a clean</h2>
      <p>
        {GUARANTEE_TEXT} If something is damaged, contact us within 24 hours so
        we can look into it.
      </p>

      <h2 className="text-xl font-bold">Contact</h2>
      <p>
        Email{" "}
        <a className="text-primary-blue underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>{" "}
        or call or text{" "}
        <a className="text-primary-blue underline" href={PHONE_HREF}>
          {PHONE_DISPLAY}
        </a>
        .
      </p>
    </main>
  );
}
