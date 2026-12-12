import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy - Lord Cleaners",
  description: "What information Lord Cleaners collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 space-y-6 text-neutral-dark leading-relaxed">
      <Link href="/" className="text-primary-blue underline">
        Back to home
      </Link>
      <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
      <p className="text-sm text-neutral-gray">Last updated December 2026</p>
      <p>
        Lord Cleaners matches people in Kissimmee, Orlando and nearby
        parts of Central Florida with independent local cleaners. This page explains what we collect and what we do with
        it.
      </p>

      <h2 className="text-xl font-bold">What we collect</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>
          What you send in the request form: your name, phone number or email,
          ZIP code, details about your home and the cleaning you want, your
          preferred date and time, and any notes you choose to add.
        </li>
        <li>
          Photos, only if you choose to send them: with the request form, or by
          text or email. We use them to prepare your quote and plan the clean.
        </li>
        <li>
          For Airbnb turnovers, before and after photos of the property are
          taken as a record of the clean.
        </li>
        <li>
          If you call us, an automated AI receptionist may answer. A summary of
          the call, including the details you give, is emailed to us.
        </li>
        <li>Basic technical data, such as IP address, used to limit abuse.</li>
        <li>
          A setting your browser keeps for the current visit, to remember that
          you closed the chat greeting.
        </li>
      </ul>

      <h2 className="text-xl font-bold">How we use it</h2>
      <p>
        We use it to prepare your price, contact you, match you with a cleaner
        and arrange your appointment. We share the details needed for the job
        with the cleaner we match you with. We do not sell your information.
      </p>

      <h2 className="text-xl font-bold">Services we rely on</h2>
      <p>
        Our website is hosted by Vercel, request emails are sent through Resend,
        and phone calls answered by the AI receptionist are processed by
        ElevenLabs. These providers handle information on our behalf under their
        own terms.
      </p>

      <h2 className="text-xl font-bold">Your choices</h2>
      <p>
        To ask what we hold about you, or to have it corrected or deleted, email{" "}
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
