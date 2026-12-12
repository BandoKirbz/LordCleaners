import { faqs, popularFAQs, type FAQ } from "./faqDatabase";

/*
 * The bot only answers when it is reasonably sure; otherwise it returns nothing
 * and the caller shows the "call, text or use the quote form" fallback.
 * Matching is on whole words, never substrings.
 */

/** Grammar words: they say nothing about the topic. */
const STOP_WORDS = new Set(
  ("a an the is are am was be do does did can could would should will i im we you u me my your our it its " +
    "to of in on for at and or if with have has get need want there any about this that these those what " +
    "how when where why who which much many long please some from by so just also really offer").split(" ")
);

/** True of nearly every question here, so they cannot identify one on their own. */
const GENERIC_WORDS = ["clean", "cleaning", "cleaner", "cleaners", "service", "services"];

/** Ordinary words about a home that visitors use but the FAQ text may not. */
const EXTRA_WORDS =
  "home house apartment condo townhouse studio duplex room bedroom bathroom bed bath sq ft sqft square feet foot " +
  "located today tomorrow estimate quote";

const stem = (word: string): string => {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
};

const tokenize = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(stem);

/** Who is in the home. Mentioning them alone doesn't make a question answerable. */
const HOUSEHOLD_WORDS = ["pet", "dog", "cat", "kid", "children", "animal", "baby", "toddler"];

/** Things we do not clean: never answer as if we did. */
const OUT_OF_SCOPE = new Set(["car", "boat", "vehicle"]);

const STOP = new Set([...STOP_WORDS].map(stem));
const GENERIC = new Set(GENERIC_WORDS.map(stem));
const HOUSEHOLD = new Set(HOUSEHOLD_WORDS.map(stem));
const VOCABULARY = new Set(
  tokenize(
    faqs.map((f) => `${f.question} ${f.keywords.join(" ")} ${f.answer}`).join(" ") + " " + EXTRA_WORDS
  )
);

const INDEX = faqs.map((faq) => ({
  faq,
  question: tokenize(faq.question).join(" "),
  keywords: faq.keywords.map(tokenize),
}));

const containsPhrase = (words: string[], phrase: string[]) =>
  words.some((_, i) => phrase.every((w, j) => words[i + j] === w));

/** Returns the single best FAQ for the input, or nothing if unsure. */
export function findRelevantFAQ(userInput: string): FAQ[] {
  const words = tokenize(userInput);
  if (words.length === 0 || words.some((w) => OUT_OF_SCOPE.has(w))) return [];

  // Suggested-question buttons send the FAQ question itself.
  const sentence = words.join(" ");
  const exact = INDEX.find((entry) => entry.question === sentence);
  if (exact) return [exact.faq];

  let best: { faq: FAQ; score: number; matched: Set<string> } | null = null;
  for (const entry of INDEX) {
    let score = 0;
    const matched = new Set<string>();
    for (const phrase of entry.keywords) {
      if (!containsPhrase(words, phrase)) continue;
      // Longer phrases are more specific.
      score += phrase.length * phrase.length;
      for (const w of phrase) if (!STOP.has(w) && !GENERIC.has(w) && !HOUSEHOLD.has(w)) matched.add(w);
    }
    if (score > 0 && (!best || score > best.score)) best = { faq: entry.faq, score, matched };
  }
  if (!best) return [];

  // Too much of the question is about something we know nothing about.
  const unknown = words.filter(
    (w) => !STOP.has(w) && !GENERIC.has(w) && !VOCABULARY.has(w) && !/^\d+$/.test(w)
  );
  if (unknown.length > best.matched.size) return [];

  return [best.faq];
}

/**
 * Get random popular FAQs for fallback suggestions
 */
export function getRandomPopularFAQs(count: number = 3): FAQ[] {
  const shuffled = [...popularFAQs].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}
