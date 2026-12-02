// Answers for the chat widget. This is the one place to plug in a real API later:
// set VITE_CHAT_API_URL and askRithvik POSTs { question } there, expecting { text, links? } back.
// Without it (or if the API fails) answers come from src/data/knowledge.json,
// built by scripts/build_knowledge.py from the site's own content.
import knowledge from '../data/knowledge.json';

const API_URL = import.meta.env.VITE_CHAT_API_URL;

const STOPWORDS = new Set([
  'a', 'an', 'and', 'the', 'of', 'for', 'to', 'in', 'on', 'with', 'at', 'by', 'from', 'or', 'is', 'are',
  'was', 'his', 'he', 'him', 'rithvik', 'panchumarthi', 'what', 'which', 'does', 'do', 'did',
  'about', 'me', 'tell', 'how', 'can', 'i', 'you', 'your', 'has', 'have', 'any', 'some', 'there',
]);

const tokenize = (text) =>
  (text.toLowerCase().match(/[a-z0-9+#.'-]+/g) || [])
    .map((token) => token.replace(/^[.'-]+|[.'-]+$/g, ''))
    .filter((token) => token.length > 1 && !STOPWORDS.has(token));

const keywordSets = knowledge.entries.map((entry) => new Set(entry.keywords));
const titleSets = knowledge.entries.map((entry) => new Set(tokenize(entry.topic)));

// Rarer keywords count for more, so "snowflake" picks the Snowflake project over the long skills list.
const weightOf = (token) => {
  const hits = keywordSets.filter((set) => set.has(token)).length;
  return hits ? Math.log(1 + knowledge.entries.length / hits) : 0;
};

export function matchKnowledge(question) {
  const tokens = tokenize(question);
  // Nothing left after filler words ("tell me about Rithvik"): introduce him.
  let best = tokens.length ? null : knowledge.entries.find((entry) => entry.id === 'intro') || null;
  let bestScore = 0;

  knowledge.entries.forEach((entry, index) => {
    let score = 0;
    for (const raw of tokens) {
      // Try the word as typed, then without a plural "s".
      const token = keywordSets[index].has(raw) ? raw : raw.replace(/s$/, '');
      if (keywordSets[index].has(token)) score += weightOf(token);
      if (titleSets[index].has(token)) score += 0.5;
    }
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  });

  return best
    ? { text: best.answer, links: best.links }
    : { text: knowledge.fallback.answer, links: knowledge.fallback.links };
}

export async function askRithvik(question) {
  if (API_URL) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data?.text) return { text: data.text, links: data.links || [] };
      }
    } catch {
      // Fall through to the local knowledge file.
    }
  }
  return matchKnowledge(question);
}

export const chatGreeting = knowledge.greeting;
export const chatSuggestions = knowledge.suggestions;
