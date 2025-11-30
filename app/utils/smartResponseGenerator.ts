import { FAQ, faqs } from "./faqDatabase";
import {
  conversationalResponses,
  intents,
  correctTypos,
  type ConversationalResponse,
  type Intent,
} from "./conversationalResponses";
import { findRelevantFAQ, getRandomPopularFAQs } from "./faqMatcher";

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
 */
function checkConversationalResponse(
  input: string
): ConversationalResponse | null {
  const lowerInput = input.toLowerCase().trim();

  for (const response of conversationalResponses) {
    for (const keyword of response.keywords) {
      if (lowerInput.includes(keyword.toLowerCase())) {
        return response;
      }
    }
  }

  return null;
}

/**
 * Detect intent from user input
 */
function detectIntent(input: string): Intent | null {
  const lowerInput = input.toLowerCase().trim();
  let bestMatch: Intent | null = null;
  let highestScore = 0;

  for (const intent of intents) {
    let score = 0;
    for (const pattern of intent.patterns) {
      if (lowerInput.includes(pattern.toLowerCase())) {
        score += pattern.length; // Longer patterns get higher scores
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = intent;
    }
  }

  return highestScore > 0 ? bestMatch : null;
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
      text: "We've got you covered! 🚀 We often accommodate same-day or next-day bookings. We work Monday-Saturday, 8am-6pm. Click 'Get Free Quote' below and mention you need urgent service - our team will prioritize your request!",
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
      text: `Sounds like you need a thorough clean! 🏠 Based on a ${bedrooms}-bedroom home, I'd recommend our Deep Cleaning service (starting at $280). We're pet-friendly and can definitely accommodate your timeline. Click 'Get Free Quote' below and mention your specific needs - we'll make sure everything is perfect! ✨`,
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
        text: `Great questions! Here's the info you need:\n\n💰 **Pricing**: Our standard cleaning starts at $120 for 1-bedroom apartments, and $220-280 for 3-bedroom homes. Request a quote for your exact price.\n\n📅 **Availability**: We can often schedule same-day or next-day! We work Monday-Saturday, 8am-6pm.\n\nReady to book? Click 'Get Free Quote' below!`,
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

/**
 * Format FAQ response with personality and suggestions
 */
function formatFAQResponse(
  faqs: FAQ[],
  intent?: Intent
): BotResponse {
  const emoji = intent?.emoji || "💡";
  let text = "";
  let suggestedQuestions: string[] = [];

  if (faqs.length === 1) {
    text = `${emoji} ${faqs[0].answer}`;
    
    // Add suggested follow-up questions based on category
    if (faqs[0].category === "pricing") {
      suggestedQuestions = [
        "What's included in standard cleaning?",
        "Do you offer recurring discounts?",
        "How do I book a cleaning?",
      ];
    } else if (faqs[0].category === "services") {
      suggestedQuestions = [
        "How much does cleaning cost?",
        "What's the difference between standard and deep cleaning?",
        "Do you bring your own supplies?",
      ];
    } else if (faqs[0].category === "booking") {
      suggestedQuestions = [
        "How much does cleaning cost?",
        "What's included in standard cleaning?",
        "Are your cleaners background checked?",
      ];
    }
  } else {
    text = `${emoji} Here are some answers that might help:\n\n`;
    faqs.forEach((faq, idx) => {
      text += `${idx + 1}. **${faq.question}**\n${faq.answer}\n\n`;
    });
  }

  return {
    text,
    faqs,
    suggestedQuestions: suggestedQuestions.length > 0 ? suggestedQuestions : undefined,
    emoji,
  };
}

/**
 * Get helpful fallback response
 */
function getHelpfulFallback(input: string): BotResponse {
  const popular = getRandomPopularFAQs(3);
  
  return {
    text: `Hmm, I'm not quite sure about that one. Let me help you get the right answer!\n\nYou can:\n📧 Request a Free Quote (I'll make sure your question gets answered!)\n💬 Text us: (407) 536-7428\n📨 Email: lordkiqs@gmail.com\n\nOr try rephrasing your question - I might understand it better!\n\n**Popular questions I can answer:**`,
    faqs: popular,
    showQuoteButton: true,
    suggestedQuestions: [
      "How much does cleaning cost?",
      "What's included in a standard clean?",
      "Do you bring your own supplies?",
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

  // 3. Check for specific intents
  const intent = detectIntent(correctedInput);
  if (intent) {
    const intentFAQs = faqs.filter((faq) =>
      intent.relatedFAQs.includes(faq.id)
    );
    if (intentFAQs.length > 0) {
      const matches = findRelevantFAQ(correctedInput).filter((faq) =>
        intent.relatedFAQs.includes(faq.id)
      );
      if (matches.length > 0) {
        return formatFAQResponse(matches, intent);
      }
      return formatFAQResponse(intentFAQs.slice(0, 2), intent);
    }
  }

  // 4. Fall back to keyword matching
  const faqMatches = findRelevantFAQ(correctedInput);
  if (faqMatches.length > 0) {
    return formatFAQResponse(faqMatches, intent || undefined);
  }

  // 5. No match - provide helpful fallback
  return getHelpfulFallback(correctedInput);
}

