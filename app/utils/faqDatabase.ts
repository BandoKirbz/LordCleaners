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
    question: "How much does house cleaning cost?",
    answer:
      "Our standard cleaning starts at $120 for a 1-bedroom apartment in Houston. Prices vary based on home size, number of bathrooms, and service type. Most 3-bedroom homes range from $220-280. Request a free quote for an exact price based on your specific needs.",
    keywords: [
      "price",
      "cost",
      "how much",
      "pricing",
      "rates",
      "fees",
      "charge",
      "expensive",
      "cheap",
      "affordable",
    ],
    category: "pricing",
  },
  {
    id: 2,
    question: "Do you offer recurring service discounts?",
    answer:
      "Yes! Save 15-20% when you book regular cleaning services. Weekly service saves 20%, bi-weekly saves 18%, and monthly saves 15%. Lock in consistent service at lower prices!",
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
    question: "What's included in a standard cleaning?",
    answer:
      "Standard cleaning includes: dusting all surfaces, vacuuming carpets and rugs, mopping hard floors, kitchen cleaning (countertops, sinks, exterior appliances), bathroom cleaning (toilets, tubs, showers, sinks, mirrors), trash removal, and light switch/door handle sanitization.",
    keywords: [
      "standard clean",
      "included",
      "what do you clean",
      "basic cleaning",
      "regular cleaning",
    ],
    category: "services",
  },
  {
    id: 5,
    question: "What's the difference between standard and deep cleaning?",
    answer:
      "Deep cleaning includes everything in standard cleaning PLUS: inside ovens, refrigerators, and dishwashers; inside cabinets; behind appliances; detailed baseboard and trim cleaning; light fixtures; window sills and tracks; detailed grout cleaning. Deep cleaning takes 4-6 hours vs 2-3 for standard.",
    keywords: [
      "deep clean",
      "difference",
      "standard vs deep",
      "thorough",
      "intensive",
    ],
    category: "services",
  },
  {
    id: 6,
    question: "Do you clean inside refrigerators and ovens?",
    answer:
      "Yes, but only with our deep cleaning service. Standard cleaning covers exterior appliances. Deep cleaning includes the inside of ovens, refrigerators, dishwashers, and microwaves.",
    keywords: [
      "refrigerator",
      "oven",
      "inside appliances",
      "fridge",
      "stove",
    ],
    category: "services",
  },
  {
    id: 7,
    question: "What is move-in/move-out cleaning?",
    answer:
      "Move-in/out cleaning is a complete deep clean of an empty property. It includes all surfaces, inside all cabinets and closets, all appliances inside and out, windows, baseboards, and detailed cleaning throughout. Perfect for landlords, renters, or new homeowners. Starting at $350.",
    keywords: [
      "move out",
      "move in",
      "moving",
      "empty house",
      "vacant",
      "rental",
      "landlord",
    ],
    category: "services",
  },
  // SUPPLIES & EQUIPMENT
  {
    id: 8,
    question: "Do you bring your own cleaning supplies and equipment?",
    answer:
      "Yes! We arrive with all professional-grade cleaning supplies and equipment. You don't need to provide anything. We use eco-friendly products that are safe for your family and pets.",
    keywords: [
      "supplies",
      "equipment",
      "products",
      "bring your own",
      "provide",
      "eco friendly",
      "green",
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
      "Click the 'Get Free Quote' button, fill out the quick form with your home details, and we'll send you a personalized quote within 24 hours. Once you approve, we'll schedule your cleaning at your preferred time.",
    keywords: [
      "book",
      "schedule",
      "appointment",
      "how to book",
      "reservation",
      "hire",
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
      "We clean Monday through Saturday, 8am to 6pm. We'll work around your schedule to find a convenient time for you.",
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
      "We have a 100% satisfaction guarantee! If you're not happy with any aspect of the cleaning, contact us within 24 hours and we'll return to re-clean those areas at no charge.",
    keywords: [
      "not satisfied",
      "unhappy",
      "guarantee",
      "redo",
      "not happy",
      "complaint",
      "quality",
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
      "We proudly serve Houston, TX and surrounding areas. Enter your ZIP code when requesting a quote to confirm we service your area.",
    keywords: [
      "areas",
      "location",
      "service area",
      "Houston",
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
      "We serve most of Houston and surrounding areas! Request a free quote and include your ZIP code - we'll confirm coverage when we respond.",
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
      "Yes! LordCleaners is family-owned and operated by three brothers based in Houston. We're committed to serving our local community with professional, reliable cleaning services.",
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
      "We use exclusively premium, eco-friendly products! All of our cleaning solutions are 100% biodegradable, plant-based, non-toxic, and free from harsh chemicals. They're safe for your family, pets, and the planet while delivering powerful, spotless results. 🌿",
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
      "Absolutely! Our all-natural, non-toxic products are completely safe for children and pets. No harsh fumes, no toxic residue—just a beautifully clean home. Your family can safely use all surfaces immediately after cleaning. 🐾👶",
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
      "Yes! Our premium biodegradable products deliver the same powerful, spotless results as harsh chemical cleaners—without the toxins. We've selected professional-grade, plant-based solutions that are tough on dirt but gentle on your home. ✨",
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
];

// Quick reply questions for initial state
export const quickReplies = [
  "How much does cleaning cost?",
  "What's included in standard cleaning?",
  "Do you bring your own supplies?",
  "How do I book a cleaning?",
  "Do you offer recurring service discounts?",
  "What areas do you serve?",
];

// Popular FAQs for fallback suggestions
export const popularFAQs = [
  faqs.find((f) => f.id === 1)!,
  faqs.find((f) => f.id === 4)!,
  faqs.find((f) => f.id === 8)!,
  faqs.find((f) => f.id === 11)!,
  faqs.find((f) => f.id === 15)!,
  faqs.find((f) => f.id === 20)!,
  faqs.find((f) => f.id === 29)!, // Eco-friendly products
];

