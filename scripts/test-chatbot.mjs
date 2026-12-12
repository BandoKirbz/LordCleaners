// Usage: node scripts/test-chatbot.mjs   (Node 23.6+, which runs TypeScript directly)
// Imports the real chatbot code and checks which answer each question gets.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

const root = new URL("../", import.meta.url);

// Resolve the "@/..." alias and extensionless TypeScript imports.
registerHooks({
  resolve(specifier, context, next) {
    const base = specifier.startsWith("@/")
      ? new URL(specifier.slice(2), root)
      : specifier.startsWith(".")
        ? new URL(specifier, context.parentURL)
        : null;
    if (base && existsSync(new URL(`${base.href}.ts`))) return next(`${base.href}.ts`, context);
    return next(specifier, context);
  },
});

const { generateResponse } = await import("../app/utils/smartResponseGenerator.ts");
const { faqs, quickReplies } = await import("../app/utils/faqDatabase.ts");

const FALLBACK = "I can't answer that one";

// `node scripts/test-chatbot.mjs "a question"` just prints the reply.
if (process.argv[2]) {
  for (const q of process.argv.slice(2)) console.log(`${q}\n  -> ${generateResponse(q).text.slice(0, 80).replace(/\n/g, " ")}`);
  process.exit(0);
}
const answer = (id) => faqs.find((f) => f.id === id).answer;

let failed = 0;
function check(question, label, ok) {
  const { text } = generateResponse(question);
  const passed = ok(text);
  if (!passed) failed++;
  console.log(`${passed ? "PASS" : "FAIL"}  ${label.padEnd(14)} ${question}`);
  if (!passed) console.log(`      got: ${text.slice(0, 100).replace(/\n/g, " ")}`);
}
const expectFaq = (question, ...ids) =>
  check(question, `FAQ ${ids.join("/")}`, (t) => ids.some((id) => t === answer(id)));
const expectFallback = (question) => check(question, "fallback", (t) => t.startsWith(FALLBACK));
const expectText = (question, part) => check(question, "scripted", (t) => t.includes(part));

// Real questions
expectFaq("how much does cleaning cost?", 1);
expectFaq("How much is a deep clean?", 1, 33);
expectFaq("what areas do you serve?", 23);
expectFaq("do you serve Orlando?", 23);
expectFaq("where are you located", 23);
for (const city of ["Winter Park", "Kissimmee", "Dr. Phillips", "St. Cloud", "Celebration", "ChampionsGate", "Reunion", "Four Corners", "Clermont", "Lakeland", "Winter Haven", "Haines City", "Auburndale", "Lake Wales", "Poinciana"]) {
  expectFaq(`do you serve ${city}?`, 23);
}
// Places we don't list still get an invitation, never a flat no
expectFaq("do you serve Tampa?", 23);
expectFaq("do you come to Sanford?", 23);
expectText("do you serve Lake Mary?", "Just outside? Send a request or call (407) 536-7428");
expectText("can you help in New Smyrna Beach?", "we may still be able to help");
expectFaq("who does the cleaning?", 46);
expectFaq("are there hidden fees?", 3, 36, 43);
expectFaq("do you bring supplies?", 8);
expectFaq("what if I'm not satisfied?", 20);
expectFaq("is there a guarantee?", 20);
expectFaq("when do I pay?", 25, 38);
expectFaq("do you take venmo?", 25, 26, 38);
expectFaq("are your products safe for my dog?", 9, 30);
expectFaq("what is your cancellation policy?", 39);
expectFaq("are you insured?", 16);
expectFaq("are your cleaners background checked?", 15);
expectFaq("are your cleaners vetted?", 15);
expectFaq("when does the founding discount end?", 37);
expectFaq("do you clean offices?", 21);
expectFaq("do you clean windows?", 33);
expectFaq("do you clean carpets?", 4);
expectFaq("do you clean inside the oven?", 6);
expectFaq("can I get a discount?", 37);
expectFaq("what hours are you open?", 14);
expectFaq("do I need to be home?", 17);
expectFaq("how long does a cleaning take?", 18);
expectFaq("how do I book a cleaning?", 11);

// Every FAQ question (what the suggestion buttons send) must be answerable
for (const faq of faqs) {
  check(faq.question, "own question", (t) => !t.startsWith(FALLBACK));
}
for (const reply of quickReplies) expectFaq(reply.text, reply.faqId);

// Scripted replies
expectText("hi", "Welcome to Lord Cleaners");
expectText("thank you", "welcome");
expectText("can you come today?", "Need it soon?");
expectText("do you mow lawns?", "don't currently offer lawn mowing");

// Nonsense and off-topic
expectFallback("Do you clean boats in outer space?");
expectFallback("do you wash cars?");
expectFallback("can you walk my dog?");
expectFallback("can you watch my kids?");
expectFallback("can you clean my car windows?");
expectFallback("how much to wash my car?");
expectFallback("what is the capital of France?");
expectFallback("tell me a joke");
expectFallback("purple elephant sandwich");
expectFallback("can you fix my computer?");
expectFallback("do you sell boats?");
expectFallback("I know nothing about spaceships");
expectFallback("my rocket needs a look");

console.log(failed ? `\n${failed} FAILED` : "\nAll passed");
process.exit(failed ? 1 : 0);
