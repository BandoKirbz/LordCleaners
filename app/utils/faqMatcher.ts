import { FAQ, faqs, popularFAQs } from "./faqDatabase";

export interface ScoredFAQ {
  faq: FAQ;
  score: number;
}

/**
 * Find relevant FAQs based on user input using keyword matching
 */
export function findRelevantFAQ(userInput: string): FAQ[] {
  const input = userInput.toLowerCase().trim();
  const words = input.split(/\s+/).filter((word) => word.length > 0);

  // Score each FAQ based on keyword matches
  const scored: ScoredFAQ[] = faqs.map((faq) => {
    let score = 0;

    // Check for exact phrase matches in keywords
    faq.keywords.forEach((keyword) => {
      const keywordLower = keyword.toLowerCase();
      if (input.includes(keywordLower)) {
        score += 3; // Exact phrase match gets higher score
      }
    });

    // Check for word matches
    words.forEach((word) => {
      if (word.length > 2) {
        // Only match words longer than 2 characters
        faq.keywords.forEach((keyword) => {
          const keywordLower = keyword.toLowerCase();
          if (keywordLower.includes(word) || word.includes(keywordLower)) {
            score += 1;
          }
        });

        // Also check if word appears in question or answer
        if (faq.question.toLowerCase().includes(word)) {
          score += 2;
        }
        if (faq.answer.toLowerCase().includes(word)) {
          score += 1;
        }
      }
    });

    return { faq, score };
  });

  // Return top matches with score > 0, sorted by score
  const matches = scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.faq);

  return matches;
}

/**
 * Get random popular FAQs for fallback suggestions
 */
export function getRandomPopularFAQs(count: number = 3): FAQ[] {
  const shuffled = [...popularFAQs].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

