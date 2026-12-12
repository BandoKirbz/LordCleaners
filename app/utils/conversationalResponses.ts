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
    response: "Hi there! Welcome to Lord Cleaners. How can I help you today?",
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

