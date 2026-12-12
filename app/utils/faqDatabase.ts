import {
  DEEP_ADDON,
  OTHER_FEES,
  airbnbPriceText,
  formatPrice,
  recurringBreakdownText,
  recurringDiscountText,
  standardPriceText,
  tierBullets,
} from "@/lib/pricing";

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
}

export const faqs: FAQ[] = [
  // PRICING & COSTS
  {
    id: 1,
    question: "How much does cleaning cost?",
    answer:
      `${standardPriceText()} Request a free quote for an exact price based on your specific needs.`,
    keywords: [
      "price",
      "cost",
      "how much",
      "how much does cleaning cost",
      "pricing",
      "rates",
      "fees",
      "charge",
      "expensive",
      "cheap",
      "affordable",
      "house cleaning cost",
    ],
    category: "pricing",
  },
  {
    id: 2,
    question: "Do you offer recurring service discounts?",
    answer:
      `Yes! Save ${recurringDiscountText} when you book regular cleaning services. ${recurringBreakdownText}. Lock in consistent service at lower prices!`,
    keywords: [
      "discount",
      "recurring",
      "weekly",
      "biweekly",
      "monthly",
      "regular",
      "save",
      "cheaper",
      "repeat",
    ],
    category: "pricing",
  },
  {
    id: 3,
    question: "Are there any hidden fees?",
    answer:
      "No hidden fees, ever. The price we quote is the price you pay. We're upfront about our pricing and what's included in each service.",
    keywords: [
      "hidden fees",
      "extra charges",
      "additional costs",
      "surprise fees",
      "upfront",
    ],
    category: "pricing",
  },
  // SERVICES & WHAT'S INCLUDED
  {
    id: 4,
    question: "What's included in standard cleaning?",
    answer:
      "Our standard cleaning includes everything you need for regular maintenance:\n\n**All Rooms:**\n• Dusting all surfaces, furniture, and decor\n• Vacuuming carpets and rugs thoroughly\n• Mopping hard floors and baseboards\n\n**Kitchen:**\n• Clean countertops, sinks, and exterior appliances\n• Wipe down cabinet fronts and handles\n• Clean stovetop and microwave exterior\n\n**Bathrooms:**\n• Scrub and disinfect toilets, tubs, and showers\n• Clean sinks, counters, and mirrors\n• Wipe down fixtures and chrome\n\n**General:**\n• Empty all trash bins and replace liners\n• Light switch and door handle sanitization\n• Straighten and organize visible areas\n• 100% eco-friendly products used throughout",
    keywords: [
      "standard clean",
      "standard cleaning",
      "what's included",
      "whats included",
      "included in standard",
      "what do you clean",
      "basic cleaning",
      "regular cleaning",
      "standard service",
      "what comes with",
    ],
    category: "services",
  },
  {
    id: 5,
    question: "What's the difference between standard and deep cleaning?",
    answer:
      "Great question! Here's the breakdown:\n\n**Standard Cleaning** (2-3 hours):\nPerfect for regular maintenance. Includes dusting, vacuuming, mopping, kitchen and bathroom cleaning, trash removal, and general tidying. Uses eco-friendly products throughout.\n\n**Deep Cleaning** (4-6 hours):\nIncludes everything in standard cleaning PLUS:\n• Inside ovens, refrigerators, and dishwashers\n• Inside cabinets and drawers (emptied by you)\n• Behind and under movable appliances\n• Detailed baseboard and trim cleaning\n• Light fixtures and ceiling fan cleaning\n• Window sills, tracks, and interior glass\n• Door frames and detailed door cleaning\n• Detailed grout cleaning in bathrooms\n• Inside microwave deep clean\n• Shower door and tile deep scrub\n• Closet floors and shelving (if accessible)\n• Air vent cover cleaning\n\n**When to choose each:**\n• Standard: Weekly/bi-weekly maintenance\n• Deep: Seasonal refresh, special events, post-renovation, or homes that haven't been professionally cleaned in months",
    keywords: [
      "deep clean",
      "deep cleaning",
      "difference",
      "standard vs deep",
      "standard versus deep",
      "compare",
      "comparison",
      "what's the difference",
      "thorough",
      "intensive",
      "which one",
      "should I get",
    ],
    category: "services",
  },
  {
    id: 6,
    question: "Do you clean inside refrigerators and ovens?",
    answer:
      `Yes, but only with our deep cleaning service! 🧹\n\n**Standard Cleaning:** Covers exterior of appliances (countertops, stovetop, microwave exterior, fridge exterior)\n\n**Deep Cleaning:** Includes the inside of:\n• Ovens (add ${formatPrice(OTHER_FEES.oven)})\n• Refrigerators (add ${formatPrice(OTHER_FEES.fridge)})\n• Dishwashers\n• Microwaves\n\nIf you need appliance cleaning, just mention it when booking your deep clean and we'll add it to your quote!`,
    keywords: [
      "refrigerator",
      "oven",
      "inside appliances",
      "fridge",
      "stove",
      "inside fridge",
      "inside oven",
      "appliance cleaning",
    ],
    category: "services",
  },
  {
    id: 7,
    question: "What is Airbnb/Short-Term Rental Turnover cleaning?",
    answer:
      `Our Airbnb/Short-Term Rental Turnover service is perfect for rental properties between guests. It includes complete cleaning of all surfaces, bathrooms, kitchen, and bedrooms to ensure your property is guest-ready.\n\n${airbnbPriceText()}\n\nPerfect for Airbnb hosts, vacation rentals, and short-term rental properties!`,
    keywords: [
      "move out",
      "move in",
      "moving",
      "empty house",
      "vacant",
      "rental",
      "landlord",
      "airbnb",
      "short term",
      "turnover",
      "vacation rental",
    ],
    category: "services",
  },
  {
    id: 32,
    question: "Standard vs Deep Cleaning: Which should I choose?",
    answer:
      "Here's how to decide:\n\n**Choose Standard Cleaning if:**\n✓ You want regular maintenance (weekly, bi-weekly, monthly)\n✓ Your home is in good condition\n✓ You just need routine upkeep\n✓ You want to maintain cleanliness between deep cleans\n\n**Choose Deep Cleaning if:**\n✓ It's been months since a professional clean\n✓ You're preparing for a special event or holiday\n✓ You just moved in or are moving out\n✓ You need appliances cleaned inside (oven, fridge)\n✓ You want a seasonal refresh (spring/fall cleaning)\n✓ You've had renovations or construction\n\n**Pro Tip:** Many customers start with a deep clean, then switch to regular standard cleanings to maintain the results!",
    keywords: [
      "which one",
      "should I get",
      "choose",
      "standard or deep",
      "standard vs deep",
      "standard versus deep",
      "standard vs deep cleaning which should i choose",
      "when to use",
      "help me decide",
      "recommendation",
      "difference between standard and deep",
      "what's the difference",
      "compare standard deep",
    ],
    category: "services",
  },
  {
    id: 33,
    question: "What's included in deep cleaning?",
    answer:
      `Deep cleaning includes everything in standard cleaning PLUS:\n\n**Inside Appliances:**\n• Inside ovens (add ${formatPrice(OTHER_FEES.oven)})\n• Inside refrigerators (add ${formatPrice(OTHER_FEES.fridge)})\n• Inside dishwashers\n• Inside microwaves\n\n**Detailed Areas:**\n• Inside cabinets and drawers (emptied by you)\n• Behind and under movable appliances\n• Detailed baseboard and trim cleaning\n• Light fixtures and ceiling fan cleaning\n• Window sills, tracks, and interior glass\n• Door frames and detailed door cleaning\n• Detailed grout cleaning in bathrooms\n• Shower door and tile deep scrub\n• Closet floors and shelving (if accessible)\n• Air vent cover cleaning\n\n**Pricing (Standard price + ${formatPrice(DEEP_ADDON)}):**\n${tierBullets("deep")}\n• Over 3,000 sqft: Custom Quote\n• Add ${formatPrice(OTHER_FEES.heavyCondition)} for heavy conditions\n• Add ${formatPrice(OTHER_FEES.deepLinenChange)} for sheet/linen change`,
    keywords: [
      "deep clean",
      "deep cleaning",
      "what's included in deep",
      "thorough cleaning",
      "intensive cleaning",
    ],
    category: "services",
  },
  // SUPPLIES & EQUIPMENT
  {
    id: 8,
    question: "Do you bring your own supplies?",
    answer:
      "Yes! We arrive with all professional-grade cleaning supplies and equipment. You don't need to provide anything. We use eco-friendly products that are safe for your family and pets.",
    keywords: [
      "supplies",
      "equipment",
      "products",
      "bring your own",
      "bring your own supplies",
      "do you bring",
      "provide",
      "eco friendly",
      "green",
      "cleaning supplies",
      "cleaning equipment",
    ],
    category: "supplies",
  },
  {
    id: 9,
    question: "Are your cleaning products safe for pets and children?",
    answer:
      "Absolutely! We use eco-friendly, non-toxic cleaning products that are safe for your entire family, including pets and children. All surfaces are safe to use immediately after cleaning.",
    keywords: [
      "pet safe",
      "child safe",
      "kids",
      "toxic",
      "chemicals",
      "safe",
      "non-toxic",
      "pets",
      "animals",
    ],
    category: "supplies",
  },
  {
    id: 10,
    question: "Can I request specific cleaning products be used?",
    answer:
      "Yes! If you have preferred products or allergies to certain ingredients, just let us know when booking and we'll accommodate your needs.",
    keywords: [
      "specific products",
      "allergies",
      "preferences",
      "request",
      "own products",
    ],
    category: "supplies",
  },
  // BOOKING & SCHEDULING
  {
    id: 11,
    question: "How do I book a cleaning?",
    answer:
      "Booking is easy! Click the 'Get Free Quote' button, fill out the quick form with your home details, and we'll send you a personalized quote within 24 hours. Once you approve, we'll schedule your cleaning at your preferred time. You can also call us at (407) 536-7428 or email lordkiqs@gmail.com.",
    keywords: [
      "book",
      "schedule",
      "appointment",
      "how to book",
      "how do I book",
      "how do i book a cleaning",
      "reservation",
      "hire",
      "booking",
    ],
    category: "booking",
  },
  {
    id: 12,
    question: "How far in advance do I need to book?",
    answer:
      "We can often accommodate same-day or next-day bookings! For best availability, we recommend booking 2-3 days in advance, but we're flexible and will do our best to fit you in.",
    keywords: [
      "advance",
      "how soon",
      "same day",
      "last minute",
      "availability",
      "when",
    ],
    category: "booking",
  },
  {
    id: 13,
    question: "Can I change or cancel my appointment?",
    answer:
      "Yes! We ask for 48 hours notice for cancellations or rescheduling to avoid any fees. You can contact us anytime to make changes to your appointment.",
    keywords: [
      "cancel",
      "reschedule",
      "change appointment",
      "modify",
      "postpone",
    ],
    category: "booking",
  },
  {
    id: 14,
    question: "What days and hours do you clean?",
    answer:
      "We clean Monday through Saturday, 8am to 6pm EST. We'll work around your schedule to find a convenient time for you.",
    keywords: [
      "hours",
      "days",
      "when",
      "schedule",
      "time",
      "availability",
      "weekend",
    ],
    category: "booking",
  },
  // TRUST & SAFETY
  {
    id: 15,
    question: "Are your cleaners background checked?",
    answer:
      "Yes! Every cleaner undergoes thorough background checks and is fully trained in our professional cleaning protocols. Your safety and peace of mind are our top priorities.",
    keywords: [
      "background check",
      "trust",
      "safe",
      "reliable",
      "vetted",
      "screened",
      "trustworthy",
    ],
    category: "trust",
  },
  {
    id: 16,
    question: "Are you insured and bonded?",
    answer:
      "Yes! We are fully insured and bonded. If anything is damaged during cleaning (which is rare), we're covered and will make it right immediately.",
    keywords: [
      "insured",
      "bonded",
      "insurance",
      "damage",
      "liability",
      "covered",
      "protected",
    ],
    category: "trust",
  },
  {
    id: 17,
    question: "Do I need to be home during the cleaning?",
    answer:
      "No! Most of our clients aren't home during cleaning. You can provide us with a key, garage code, or door code. We respect your trust and handle all access information securely.",
    keywords: ["be home", "leave", "present", "away", "key", "access", "trust"],
    category: "trust",
  },
  // SERVICE DETAILS
  {
    id: 18,
    question: "How long does a cleaning take?",
    answer:
      "Standard cleaning typically takes 2-3 hours for an average home. Deep cleaning takes 4-6 hours. The exact time depends on your home's size and condition.",
    keywords: ["how long", "duration", "time", "hours", "takes"],
    category: "service",
  },
  {
    id: 19,
    question: "How many cleaners will come?",
    answer:
      "Depending on your home's size, we send 1-2 professional cleaners. Larger homes may have a team of 2 for efficiency.",
    keywords: ["how many cleaners", "team", "crew", "people"],
    category: "service",
  },
  {
    id: 20,
    question: "What if I'm not satisfied with the cleaning?",
    answer:
      "We're committed to your complete satisfaction! If you're not happy with any aspect of our cleaning, contact us within 24 hours and we'll return to re-clean any areas of concern at no additional charge. We want every home to be spotless, and we appreciate the opportunity to make things right.",
    keywords: [
      "not satisfied",
      "unhappy",
      "guarantee",
      "redo",
      "not happy",
      "complaint",
      "quality",
      "dissatisfied",
      "make it right",
      "re-clean",
    ],
    category: "service",
  },
  {
    id: 21,
    question: "Do you clean offices or commercial spaces?",
    answer:
      "Currently we specialize in residential cleaning (homes and apartments). We're expanding into commercial cleaning soon! Contact us for updates.",
    keywords: ["office", "commercial", "business", "workplace", "company"],
    category: "service",
  },
  {
    id: 22,
    question: "What should I do to prepare for your arrival?",
    answer:
      "Just pick up any personal items, toys, or clutter so we can focus on cleaning surfaces. Secure any valuables and make sure we can access all areas you want cleaned. That's it!",
    keywords: ["prepare", "before you arrive", "get ready", "prep"],
    category: "service",
  },
  // LOCATION & COVERAGE
  {
    id: 23,
    question: "What areas do you serve?",
    answer:
      "We proudly serve Kissimmee, FL and surrounding areas. Enter your ZIP code when requesting a quote to confirm we service your area.",
    keywords: [
      "areas",
      "location",
      "service area",
      "Kissimmee",
      "where",
      "zip code",
      "coverage",
    ],
    category: "location",
  },
  {
    id: 24,
    question: "Do you serve my neighborhood?",
    answer:
      "We serve most of Kissimmee, FL and surrounding areas! Request a free quote and include your ZIP code - we'll confirm coverage when we respond.",
    keywords: ["neighborhood", "my area", "near me", "local"],
    category: "location",
  },
  // PAYMENT
  {
    id: 25,
    question: "When do I pay?",
    answer:
      "Payment is due on the day of service. We accept all major credit cards. You'll receive an invoice after the cleaning is complete.",
    keywords: ["payment", "pay", "when", "invoice", "billing", "charge"],
    category: "payment",
  },
  {
    id: 26,
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express, Discover). Payment is processed securely online.",
    keywords: [
      "payment methods",
      "credit card",
      "how to pay",
      "accepted",
    ],
    category: "payment",
  },
  // GENERAL
  {
    id: 27,
    question: "Are you a local business?",
    answer:
      "Yes! LordCleaners is family-owned and operated by three brothers based in Kissimmee, FL. We're committed to serving our local community with professional, reliable cleaning services.",
    keywords: ["local", "family owned", "brothers", "who are you", "about"],
    category: "general",
  },
  {
    id: 28,
    question: "Do you offer gift certificates?",
    answer:
      "Yes! Cleaning service gift certificates make great gifts. Contact us to purchase one for a friend or family member.",
    keywords: ["gift certificate", "gift card", "present", "gift"],
    category: "general",
  },
  // ECO-FRIENDLY PRODUCTS
  {
    id: 29,
    question: "What cleaning products do you use?",
    answer:
      "We use exclusively premium, eco-friendly products! All of our cleaning solutions are 100% biodegradable, plant-based, non-toxic, and free from harsh chemicals. They're safe for your family, pets, and the planet while delivering powerful, spotless results.",
    keywords: [
      "products",
      "cleaning products",
      "what do you use",
      "chemicals",
      "eco friendly",
      "green",
      "natural",
      "biodegradable",
      "safe",
    ],
    category: "supplies",
  },
  {
    id: 30,
    question: "Are your products safe for my pets and kids?",
    answer:
      "Absolutely! Our all-natural, non-toxic products are completely safe for children and pets. No harsh fumes, no toxic residue—just a beautifully clean home. Your family can safely use all surfaces immediately after cleaning.",
    keywords: [
      "safe",
      "pets",
      "kids",
      "children",
      "animals",
      "dog",
      "cat",
      "baby",
      "toddler",
      "non-toxic",
      "toxic",
    ],
    category: "supplies",
  },
  {
    id: 31,
    question: "Do eco-friendly products work as well?",
    answer:
      "Yes! Our premium biodegradable products deliver the same powerful, spotless results as harsh chemical cleaners—without the toxins. We've selected professional-grade, plant-based solutions that are tough on dirt but gentle on your home.",
    keywords: [
      "eco friendly work",
      "effective",
      "as good",
      "work well",
      "powerful",
      "do they work",
    ],
    category: "supplies",
  },
  // PRICING-SPECIFIC FAQs
  {
    id: 34,
    question: "Is the price negotiable?",
    answer:
      `Our pricing is fair and competitive for premium eco-friendly cleaning in Kissimmee, FL. We occasionally offer promotions—ask about current specials! Recurring service automatically includes ${recurringDiscountText} discount.`,
    keywords: [
      "negotiable",
      "discount",
      "deal",
      "promotion",
      "special",
      "lower price",
      "cheaper",
    ],
    category: "pricing",
  },
  {
    id: 35,
    question: "Why do prices vary?",
    answer:
      "Every home is unique! Factors include size, number of bathrooms, current condition, pet hair, and any special requests. We provide exact quotes so you know precisely what you'll pay. No surprises, ever.",
    keywords: [
      "why prices vary",
      "price difference",
      "why different prices",
      "factors",
      "what affects price",
    ],
    category: "pricing",
  },
  {
    id: 36,
    question: "Do you have any hidden fees?",
    answer:
      "Never. The price we quote is the final price. We include all supplies, travel, and standard services in one transparent fee. What you see is what you pay.",
    keywords: [
      "hidden fees",
      "extra charges",
      "additional costs",
      "surprise fees",
      "transparent",
    ],
    category: "pricing",
  },
  {
    id: 37,
    question: "Can I get a discount?",
    answer:
      `Yes! We offer ${recurringDiscountText} off recurring services (weekly, bi-weekly, monthly). We also occasionally run promotions for new customers—ask when you request a quote!`,
    keywords: [
      "discount",
      "promotion",
      "special offer",
      "deal",
      "save money",
      "cheaper",
    ],
    category: "pricing",
  },
  {
    id: 38,
    question: "When do I pay?",
    answer:
      "Payment is due upon completion of service. You see the results before you pay. We accept Venmo, Zelle, credit card, and cash. No payment until you're satisfied!",
    keywords: [
      "when do I pay",
      "payment",
      "how to pay",
      "payment methods",
      "pay after",
      "payment due",
    ],
    category: "payment",
  },
  // POLICY & TERMS FAQs
  {
    id: 39,
    question: "What is your cancellation policy?",
    answer:
      `We kindly ask for 48 hours notice to cancel or reschedule. Cancellations with less than 48 hours notice incur a ${formatPrice(OTHER_FEES.cancellation)} fee. Same-day cancellations are charged the full ${formatPrice(OTHER_FEES.cancellation)}. Contact us ASAP if you need to change your appointment and we'll waive fees when possible!`,
    keywords: [
      "cancel",
      "cancellation",
      "reschedule",
      "change appointment",
      "cancel appointment",
      "cancellation fee",
      "cancellation policy",
      "48 hours",
    ],
    category: "booking",
  },
  {
    id: 40,
    question: "Do you charge extra for cluttered homes?",
    answer:
      "If your home has excessive clutter covering floors and surfaces, additional time and fees may apply. Share photos when requesting a quote to ensure accurate pricing! We'll always discuss any additional charges with you before starting. We're here to help, not judge!",
    keywords: [
      "clutter",
      "messy",
      "dirty",
      "extra charge",
      "additional fee",
      "cluttered",
      "pick up",
      "excessive",
      "hoarder",
      "very messy",
    ],
    category: "pricing",
  },
  {
    id: 41,
    question: "How accurate is my quote?",
    answer:
      "Quotes are based on the info you provide. If the home requires significantly more time than discussed, we'll give you a new estimate before starting. You can approve the new price or stay within your original quote. For accuracy, share photos or schedule a free in-home estimate!",
    keywords: [
      "accurate",
      "quote accuracy",
      "estimate",
      "final price",
      "change price",
      "different price",
      "actual cost",
    ],
    category: "pricing",
  },
  {
    id: 42,
    question: "What should I do before you arrive?",
    answer:
      "Please pick up personal items, toys, clothes, and clutter from floors and surfaces. Secure valuables and ensure we can access all rooms. The clearer the surfaces, the better we can clean! For pets, just let us know in advance - we're pet-friendly!",
    keywords: [
      "prepare",
      "before you arrive",
      "before cleaning",
      "get ready",
      "what to do",
      "prep",
      "preparation",
    ],
    category: "service",
  },
  {
    id: 43,
    question: "When are there additional charges?",
    answer:
      "Additional charges may apply for: excessive clutter, homes requiring significantly more time than estimated, difficult stains, or undisclosed issues. We ALWAYS discuss and get your approval before any extra charges. Transparent pricing, no surprises!",
    keywords: [
      "additional charges",
      "extra cost",
      "extra fee",
      "additional fee",
      "surprise charges",
      "hidden fees",
      "more money",
    ],
    category: "pricing",
  },
  {
    id: 44,
    question: "Can I reschedule my appointment?",
    answer:
      "Yes! Just give us 48 hours notice and we'll reschedule at no charge. Contact us by phone, text, or email. We're flexible and want to find a time that works for you!",
    keywords: [
      "reschedule",
      "change time",
      "change date",
      "move appointment",
      "different time",
      "different day",
    ],
    category: "booking",
  },
  {
    id: 45,
    question: "What if LordCleaners needs to cancel?",
    answer:
      "In the rare event we need to cancel due to emergency or unforeseen circumstances, we'll notify you as soon as possible and reschedule at your convenience with a priority booking. Your satisfaction and reliability are our top priorities!",
    keywords: [
      "you cancel",
      "company cancel",
      "cancel service",
      "emergency",
      "unforeseen",
    ],
    category: "booking",
  },
];

// Quick reply questions for initial state - mapped to FAQ IDs
export const quickReplies = [
  {
    text: "How much does cleaning cost?",
    faqId: 1, // Pricing FAQ
  },
  {
    text: "What's included in standard cleaning?",
    faqId: 4, // Standard cleaning FAQ
  },
  {
    text: "Standard vs Deep Cleaning: Which should I choose?",
    faqId: 32, // Standard vs Deep comparison FAQ
  },
  {
    text: "Do you bring your own supplies?",
    faqId: 8, // Supplies FAQ
  },
  {
    text: "How do I book a cleaning?",
    faqId: 11, // Booking FAQ
  },
  {
    text: "Do you offer recurring service discounts?",
    faqId: 2, // Discounts FAQ
  },
];

// Popular FAQs for fallback suggestions
export const popularFAQs = [
  faqs.find((f) => f.id === 1)!, // Pricing
  faqs.find((f) => f.id === 4)!, // What's included in standard
  faqs.find((f) => f.id === 5)!, // Standard vs Deep
  faqs.find((f) => f.id === 8)!, // Bring own supplies
  faqs.find((f) => f.id === 11)!, // How to book
  faqs.find((f) => f.id === 15)!, // Background checked
  faqs.find((f) => f.id === 20)!, // Satisfaction guarantee
  faqs.find((f) => f.id === 29)!, // Eco-friendly products
  faqs.find((f) => f.id === 32)!, // Standard vs Deep: Which to choose
];

