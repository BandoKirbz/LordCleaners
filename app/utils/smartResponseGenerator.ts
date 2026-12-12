import type { FAQ } from "./faqDatabase";
import {
  conversationalResponses,
  correctTypos,
  type ConversationalResponse,
} from "./conversationalResponses";
import { findRelevantFAQ, getRandomPopularFAQs } from "./faqMatcher";
import { deepPriceText, standardPriceText } from "@/lib/pricing";

export interface BotResponse {
  text: string;
  faqs?: FAQ[];
  suggestedQuestions?: string[];
  showQuoteButton?: boolean;
  emoji?: string;
  showQuickReplies?: boolean;
}

/**
 * Check if input matches a conversational response
 * Only matches if it's clearly conversational, not a question
 */
function checkConversationalResponse(
  input: string
): ConversationalResponse | null {
  const lowerInput = input.toLowerCase().trim();
  
  // Don't treat questions as conversational - let FAQ matching handle them
  const isQuestion = lowerInput.includes('?') || 
                     lowerInput.startsWith('what') || 
                     lowerInput.startsWith('how') || 
                     lowerInput.startsWith('when') || 
                     lowerInput.startsWith('where') || 
                     lowerInput.startsWith('why') || 
                     lowerInput.startsWith('do you') ||
                     lowerInput.startsWith('can you') ||
                     lowerInput.startsWith('are you') ||
                     lowerInput.startsWith('is the') ||
                     lowerInput.startsWith('does');
  
  if (isQuestion) {
    return null; // Let FAQ matching handle questions
  }

  // Only short messages that are clearly chit-chat: whole words, never substrings
  const words = lowerInput.replace(/[^a-z' ]+/g, " ").split(/\s+/).filter(Boolean);
  if (words.length === 0 || words.length > 5) return null;
  const padded = ` ${words.join(" ")} `;

  for (const response of conversationalResponses) {
    for (const keyword of response.keywords) {
      // "yes", "no", "what" and the like must be the whole message
      const wholeMessageOnly =
        response.type === "affirmation" || response.type === "negation" || keyword === "what";
      if (wholeMessageOnly ? padded === ` ${keyword} ` : padded.includes(` ${keyword} `)) {
        return response;
      }
    }
  }

  return null;
}

/**
 * Handle specific scenarios and edge cases
 */
function handleSpecialScenarios(input: string): BotResponse | null {
  const lowerInput = input.toLowerCase().trim();

  // Same-day/urgent cleaning
  if (
    lowerInput.includes("today") ||
    lowerInput.includes("tomorrow") ||
    lowerInput.includes("same day") ||
    lowerInput.includes("asap") ||
    lowerInput.includes("urgent") ||
    lowerInput.includes("emergency")
  ) {
    return {
      text: "Need it soon? We work Monday-Saturday, 8am-6pm. Call or text (407) 536-7428 to check availability, or click 'Get My Price' below and mention your date.",
      showQuoteButton: true,
      emoji: "⏰",
    };
  }

  // Complex scenario detection (multiple details)
  const hasBedroom = /\d+\s*(bed|bedroom|br)/i.test(input);
  const hasPet = /(dog|dogs|cat|cats|pet|pets)/i.test(input);
  const hasTimeline = /(next week|this week|before|by|deadline)/i.test(input);

  if (hasBedroom && (hasPet || hasTimeline)) {
    const bedroomMatch = input.match(/(\d+)\s*(bed|bedroom|br)/i);
    const bedrooms = bedroomMatch ? bedroomMatch[1] : "3";
    return {
      text: `Sounds like you need a thorough clean! 🏠 Based on a ${bedrooms}-bedroom home, I'd recommend our Deep Cleaning service. Pricing is based on square footage: ${deepPriceText()} Click 'Get My Price' below and mention your pets and timeline so we can match you. ✨`,
      showQuoteButton: true,
      emoji: "🏠",
    };
  }

  // Services not offered
  const notOffered = [
    { pattern: /(mow|lawn|yard|grass)/i, service: "lawn mowing" },
    { pattern: /(paint|painting)/i, service: "painting" },
    { pattern: /(plumb|plumber|plumbing)/i, service: "plumbing" },
    { pattern: /(electric|electrical)/i, service: "electrical work" },
  ];

  for (const item of notOffered) {
    if (item.pattern.test(input)) {
      return {
        text: `We don't currently offer ${item.service}, but we do provide comprehensive house cleaning services. Would you like to know more about what we offer?`,
        suggestedQuestions: [
          "What's included in standard cleaning?",
          "Do you offer deep cleaning?",
          "How much does cleaning cost?",
        ],
      };
    }
  }

  // Multiple questions in one message
  const questionCount = (input.match(/\?/g) || []).length;
  if (questionCount > 1) {
    const pricingMatch = /(how much|cost|price|pricing)/i.test(input);
    const bookingMatch = /(when|book|schedule|available)/i.test(input);

    if (pricingMatch && bookingMatch) {
      return {
        text: `Great questions! Here's the info you need:\n\n**Pricing**: ${standardPriceText()}\n\n**Availability**: We work Monday-Saturday, 8am-6pm ET. Call or text (407) 536-7428 to check dates.\n\nClick 'Get My Price' below to request your price.`,
        showQuoteButton: true,
        emoji: "💰",
      };
    }
  }

  // Single word inputs
  const singleWord = input.trim().split(/\s+/).length === 1;
  if (singleWord) {
    const word = input.toLowerCase().trim();
    if (word === "price" || word === "pricing" || word === "cost") {
      return {
        text: "Are you asking about our pricing? 💰 Let me help with that...",
        suggestedQuestions: [
          "How much does standard cleaning cost?",
          "Do you offer discounts?",
          "What's included in each service?",
        ],
      };
    }
    if (word === "schedule" || word === "book" || word === "booking") {
      return {
        text: "Would you like to know how to book a cleaning? 📅",
        suggestedQuestions: [
          "How do I book a cleaning?",
          "How far in advance do I need to book?",
          "What days and hours do you clean?",
        ],
      };
    }
    if (word === "when") {
      return {
        text: "Are you asking about our availability or how soon we can clean? ⏰",
        suggestedQuestions: [
          "How far in advance do I need to book?",
          "What days and hours do you clean?",
          "Do you offer same-day cleaning?",
        ],
      };
    }
  }

  // Spam/nonsense detection
  if (
    /^(asdf|test|111|aaa|qqq|zzz|xxx)$/i.test(input) ||
    input.length < 2 ||
    /^[^a-z]*$/i.test(input)
  ) {
    return {
      text: "I didn't quite catch that! 🤔 Are you looking for information about our cleaning services? Here are some ways I can help...",
      suggestedQuestions: [
        "How much does cleaning cost?",
        "What's included in standard cleaning?",
        "How do I book a cleaning?",
      ],
    };
  }

  return null;
}

/** Follow-up questions offered under an answer, by category */
const FOLLOW_UPS: Record<string, string[]> = {
  pricing: [
    "What's included in standard cleaning?",
    "Do you offer recurring discounts?",
    "How do I book a cleaning?",
  ],
  services: [
    "How much does cleaning cost?",
    "What's the difference between standard and deep cleaning?",
    "Do you bring your own supplies?",
  ],
  booking: [
    "How much does cleaning cost?",
    "What's included in standard cleaning?",
    "Are your cleaners background checked?",
  ],
};

function formatFAQResponse(faq: FAQ): BotResponse {
  return {
    text: faq.answer,
    suggestedQuestions: FOLLOW_UPS[faq.category],
    showQuoteButton: faq.category === "pricing" || faq.category === "booking",
  };
}

/**
 * Get helpful fallback response
 */
function getHelpfulFallback(): BotResponse {
  const popular = getRandomPopularFAQs(3);
  
  return {
    text: `I can't answer that one. Call or text (407) 536-7428, or use the quote form (tap 'Get My Price' below) and ask in your request.\n\nHere are some questions I can answer:`,
    faqs: popular,
    showQuoteButton: true,
    suggestedQuestions: [
      "How much does cleaning cost?",
      "What's included in standard cleaning?",
      "Do you bring your own supplies?",
      "How do I book a cleaning?",
    ],
  };
}

/**
 * Main response generator
 */
export function generateResponse(userInput: string): BotResponse {
  // Correct typos first
  const correctedInput = correctTypos(userInput);
  
  // 1. Check for conversational phrases first
  const conversational = checkConversationalResponse(correctedInput);
  if (conversational) {
    const response: BotResponse = {
      text: conversational.response,
    };
    if (conversational.showQuickReplies) {
      response.showQuickReplies = true;
    }
    return response;
  }

  // 2. Handle special scenarios
  const scenario = handleSpecialScenarios(correctedInput);
  if (scenario) {
    return scenario;
  }

  // 3. Answer only on a confident FAQ match
  const [match] = findRelevantFAQ(correctedInput);
  if (match) {
    return formatFAQResponse(match);
  }

  // 4. Otherwise say so
  return getHelpfulFallback();
}
