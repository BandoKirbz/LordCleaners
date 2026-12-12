import { FAQ, faqs, popularFAQs } from "./faqDatabase";

export interface ScoredFAQ {
  faq: FAQ;
  score: number;
}

/**
 * Find relevant FAQs based on user input using keyword matching
 */
export function findRelevantFAQ(userInput: string): FAQ[] {
  // Normalize input: remove apostrophes, handle variations
  const normalizedInput = userInput.toLowerCase().trim().replace(/'/g, "");
  const input = normalizedInput;
  
  // Remove common filler words for better matching
  const fillerWords = ['a', 'the', 'is', 'are', 'what', 'how', 'do', 'does', 'can', 'could', 'would', 'should', 'will', 'i', 'you', 'me', 'my', 'your', 'offer', 'have', 'get', 'need', 'want', 'there', 'any', 'about', 'with', 'for', 'and', 'this', 'that'];
  const words = input.split(/\s+/).filter((word) => word.length > 2 && !fillerWords.includes(word));

  // Score each FAQ based on keyword matches
  const scored: ScoredFAQ[] = faqs.map((faq) => {
    let score = 0;

    // Check if question text matches exactly (very high priority - 100 points)
    const questionLower = faq.question.toLowerCase().replace(/'/g, "").replace(/\?/g, "").trim();
    const inputNoQuestion = input.replace(/\?/g, "").trim();
    
    if (inputNoQuestion === questionLower || inputNoQuestion.includes(questionLower) || questionLower.includes(inputNoQuestion)) {
      score += 100; // Direct question match gets highest score
    }
    
    // Check for close question matches (missing question mark, slight variations)
    if (questionLower.replace("?", "").trim() === inputNoQuestion) {
      score += 80;
    }

    // Check for exact phrase matches in keywords (high priority - 10 points)
    faq.keywords.forEach((keyword) => {
      const keywordLower = keyword.toLowerCase();
      if (input.includes(keywordLower)) {
        score += 10; // Exact phrase match gets high score
      }
    });

    // Check for word matches in keywords (3 points per match)
    words.forEach((word) => {
      faq.keywords.forEach((keyword) => {
        const keywordLower = keyword.toLowerCase();
        if (keywordLower.includes(word) || word.includes(keywordLower)) {
          score += 3;
        }
      });

      // Bonus if word appears in question (2 points)
      if (faq.question.toLowerCase().includes(word)) {
        score += 2;
      }
      
      // Bonus if word appears in answer (1 point)
      if (faq.answer.toLowerCase().includes(word)) {
        score += 1;
      }
      
      // Bonus for category match (2 points)
      if (faq.category.toLowerCase().includes(word)) {
        score += 2;
      }
    });

    return { faq, score };
  });

  // Return top matches with score > 5, sorted by score
  const matches = scored
    .filter((item) => item.score > 5)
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

