export interface ConversationalResponse {
  type: string;
  keywords: string[];
  response: string;
  showQuickReplies?: boolean;
  followUp?: string;
}

export const conversationalResponses: ConversationalResponse[] = [
  {
    type: "greeting",
    keywords: [
      "hello",
      "hi",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "howdy",
      "greetings",
    ],
    response: "Hi there! 👋 Welcome to LordCleaners. How can I help you today?",
    showQuickReplies: true,
  },
  {
    type: "gratitude",
    keywords: [
      "thank you",
      "thanks",
      "thank",
      "appreciate",
      "helpful",
      "great",
      "awesome",
      "perfect",
    ],
    response:
      "You're very welcome! 😊 Is there anything else I can help you with?",
  },
  {
    type: "farewell",
    keywords: [
      "bye",
      "goodbye",
      "see you",
      "later",
      "done",
      "that's all",
      "no more questions",
      "that's it",
      "all set",
    ],
    response:
      "Thanks for chatting with us! We look forward to making your space spotless. 🌟",
  },
  {
    type: "affirmation",
    keywords: ["yes", "yeah", "yep", "sure", "okay", "ok", "sounds good", "correct"],
    response: "Great! What else would you like to know?",
  },
  {
    type: "negation",
    keywords: ["no", "nope", "nah", "not really", "nothing else"],
    response: "No problem! If you think of anything, I'm here to help. 🙂",
  },
  {
    type: "confusion",
    keywords: [
      "i don't understand",
      "confused",
      "not helpful",
      "that doesn't answer",
      "huh",
      "what",
      "doesn't make sense",
    ],
    response:
      "I apologize if that wasn't clear! Let me connect you with a human who can help. Would you like to request a free quote or text us directly?",
  },
  {
    type: "compliment",
    keywords: ["amazing", "awesome", "perfect", "excellent", "love it", "fantastic"],
    response:
      "That's wonderful to hear! We can't wait to exceed your expectations. 😊",
  },
];

export interface Intent {
  name: string;
  patterns: string[];
  relatedFAQs: number[];
  emoji?: string;
  responseTemplate?: string;
}

export const intents: Intent[] = [
  {
    name: "pricing_inquiry",
    patterns: [
      "how much",
      "cost",
      "price",
      "expensive",
      "cheap",
      "rate",
      "fee",
      "charge",
      "budget",
      "pricing",
    ],
    relatedFAQs: [1, 2, 3],
    emoji: "💰",
    responseTemplate: "Great question! Let me break down our pricing for you...",
  },
  {
    name: "booking_inquiry",
    patterns: [
      "book",
      "schedule",
      "appointment",
      "when",
      "available",
      "reserve",
      "hire",
      "when can",
    ],
    relatedFAQs: [11, 12, 13, 14],
    emoji: "📅",
    responseTemplate: "I'd love to help you schedule! Here's what you need to know...",
  },
  {
    name: "service_details",
    patterns: [
      "what do you clean",
      "included",
      "what's in",
      "do you clean",
      "services",
      "what's included",
      "what does",
    ],
    relatedFAQs: [4, 5, 6, 7],
    emoji: "🏠",
  },
  {
    name: "trust_safety",
    patterns: [
      "trust",
      "safe",
      "background",
      "insured",
      "bonded",
      "reliable",
      "vetted",
      "screened",
    ],
    relatedFAQs: [15, 16, 17],
    emoji: "🛡️",
    responseTemplate:
      "Your safety and trust are our top priorities. Here's what you should know...",
  },
  {
    name: "supplies_products",
    patterns: [
      "supplies",
      "products",
      "bring",
      "provide",
      "equipment",
      "chemicals",
      "what do you bring",
    ],
    relatedFAQs: [8, 9, 10],
    emoji: "🧹",
  },
  {
    name: "same_day",
    patterns: [
      "today",
      "tomorrow",
      "same day",
      "asap",
      "urgent",
      "now",
      "right away",
      "emergency",
      "quick",
    ],
    relatedFAQs: [12],
    emoji: "⏰",
  },
];

// Typo correction map
export const typoMap: Record<string, string> = {
  claening: "cleaning",
  clening: "cleaning",
  cleaing: "cleaning",
  hpw: "how",
  hwat: "what",
  teh: "the",
  cna: "can",
  whn: "when",
  pric: "price",
  servic: "service",
  servies: "services",
  houes: "house",
  houose: "house",
  hwo: "how",
  mcuh: "much",
  dose: "does",
  cots: "costs",
  cot: "cost",
  boook: "book",
  scheudle: "schedule",
  avialable: "available",
  avaialble: "available",
};

export function correctTypos(input: string): string {
  let corrected = input.toLowerCase();
  Object.entries(typoMap).forEach(([typo, correct]) => {
    const regex = new RegExp(`\\b${typo}\\b`, "gi");
    corrected = corrected.replace(regex, correct);
  });
  return corrected;
}

