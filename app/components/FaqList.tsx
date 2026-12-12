"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  OTHER_FEES,
  RECURRING_MAX,
  formatPrice,
  recurringBreakdownText,
  standardPriceText,
} from "@/lib/pricing";
import { ECO_NOTE, GUARANTEE_TEXT, PAYMENT_NOTE } from "@/lib/site";

/** The first TOP_COUNT are always shown; the rest sit behind "See all FAQs". */
const TOP_COUNT = 5;

const FAQ_ITEMS = [
  {
    question: "How much does cleaning cost?",
    answer: `${standardPriceText()} Request a free quote for an exact price based on your specific needs.`,
  },
  {
    question: "When and how do I pay?",
    answer: PAYMENT_NOTE,
  },
  {
    question: "What if I'm not satisfied with the cleaning?",
    answer: GUARANTEE_TEXT,
  },
  {
    question: "Who does the cleaning?",
    answer:
      "Lord Cleaners is a matching service: we pair you with an independent local cleaner. If you have questions about who is coming, ask us before your appointment.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We proudly serve Central Florida. Enter your zip code when you request your price to confirm we service your area.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer: "No! Your cleaner brings the equipment and supplies. You don't need to provide anything.",
  },
  {
    question: "How long does a cleaning take?",
    answer:
      "Standard cleaning typically takes 2-3 hours for an average home. Deep cleaning may take 4-6 hours depending on size and condition.",
  },
  {
    question: "Can I schedule recurring cleanings?",
    answer: `Yes! We offer weekly, bi-weekly, and monthly recurring services with discounts up to ${RECURRING_MAX}%. ${recurringBreakdownText}. You can manage your schedule anytime.`,
  },
  {
    question: "What cleaning products do you use?",
    answer: `${ECO_NOTE} If you have allergies or product preferences, tell us when you request your price.`,
  },
  {
    question: "Are your products safe for pets and children?",
    answer: `${ECO_NOTE} Tell us about pets, children, allergies or sensitivities so your cleaner can plan for them.`,
  },
  {
    question: "What is your cancellation policy?",
    answer: `We understand plans change! If you need to cancel or reschedule your appointment, we kindly ask for 48 hours advance notice. Cancellations made with less than 48 hours notice will incur a ${formatPrice(OTHER_FEES.cancellation)} fee. Same-day cancellations will be charged the full ${formatPrice(OTHER_FEES.cancellation)} fee. To avoid fees, please contact us as soon as you know you need to reschedule - we're always happy to find a new time that works for you!`,
  },
];

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const item = (faq: (typeof FAQ_ITEMS)[number], index: number) => (
    <div key={faq.question} className="bg-white rounded-xl shadow-lg overflow-hidden">
      <h3>
        <button
          type="button"
          id={`faq-button-${index}`}
          onClick={() => setOpen(open === index ? null : index)}
          aria-expanded={open === index}
          aria-controls={`faq-answer-${index}`}
          className="w-full px-4 py-3 md:px-6 md:py-5 flex items-center justify-between text-left hover:bg-secondary-light-blue/50 transition-colors"
        >
          <span className="text-sm md:text-base font-semibold text-neutral-dark pr-4">{faq.question}</span>
          <ChevronDown
            className={`w-5 h-5 text-primary-blue flex-shrink-0 transition-transform ${
              open === index ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-button-${index}`}
        hidden={open !== index}
        className="px-4 pb-4 md:px-6 md:pb-5 text-sm md:text-base text-neutral-gray"
      >
        {faq.answer}
      </div>
    </div>
  );

  return (
    <div>
      <div className="space-y-2 md:space-y-4">{FAQ_ITEMS.slice(0, TOP_COUNT).map((f, i) => item(f, i))}</div>
      <div id="more-faqs" hidden={!showAll} className="mt-2 md:mt-4 space-y-2 md:space-y-4">
        {FAQ_ITEMS.slice(TOP_COUNT).map((f, i) => item(f, i + TOP_COUNT))}
      </div>
      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          aria-controls="more-faqs"
          className="rounded-full border-2 border-primary-blue px-6 py-2.5 text-sm font-bold text-primary-blue hover:bg-primary-blue hover:text-white transition-all"
        >
          {showAll ? "Show fewer FAQs" : "See all FAQs"}
        </button>
      </div>
    </div>
  );
}
