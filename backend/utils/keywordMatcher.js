/**
 * utils/keywordMatcher.js
 * Simple keyword-based matcher that scores a user query against
 * legalContent keywords and returns the best matching category.
 */

const legalContent = require('../data/legalContent');

/**
 * Normalise a string: lowercase, remove punctuation, collapse whitespace.
 * Works for both English and Tamil text.
 * @param {string} text
 * @returns {string}
 */
const normalise = (text) =>
  text
    .toLowerCase()
    .replace(/[^\u0B80-\u0BFFa-z0-9\s]/g, ' ') // keep Tamil unicode + latin alphanum
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Score a single legal category against the query.
 * Each keyword found in the query adds points:
 *   - longer keywords score more (length bonus) to prefer specific matches
 *   - exact word-boundary matches score double
 * @param {string[]} keywords  - keywords array from legalContent entry
 * @param {string}   query     - normalised user query
 * @returns {number} score
 */
const scoreCategory = (keywords, query) => {
  let score = 0;

  for (const kw of keywords) {
    const normKw = normalise(kw);
    if (!normKw) continue;

    if (query.includes(normKw)) {
      // Base score = keyword length (longer = more specific = more weight)
      const base = normKw.length;

      // Double score for word-boundary / whole-word match
      const wordBoundary = new RegExp(`(^|\\s)${normKw}(\\s|$)`);
      score += wordBoundary.test(query) ? base * 2 : base;
    }
  }

  return score;
};

/**
 * matchQuery — main export
 * @param {string} userQuery  - raw text from user (English or Tamil)
 * @returns {{
 *   matched: object|null,   // full legalContent entry, or null if no match
 *   score: number,          // best score (0 = no match)
 *   allScores: {category: string, score: number}[]  // scores for all categories
 * }}
 */
const matchQuery = (userQuery) => {
  if (!userQuery || typeof userQuery !== 'string' || userQuery.trim() === '') {
    return { matched: null, score: 0, allScores: [] };
  }

  const normQuery = normalise(userQuery);

  // Score every category
  const allScores = legalContent.map((entry) => ({
    category: entry.category,
    score: scoreCategory(entry.keywords, normQuery)
  }));

  // Sort descending
  allScores.sort((a, b) => b.score - a.score);

  const best = allScores[0];

  // Threshold: require at least a score of 2 to count as a real match
  if (best.score < 2) {
    return { matched: null, score: 0, allScores };
  }

  const matched = legalContent.find((e) => e.category === best.category) || null;

  return {
    matched,
    score: best.score,
    allScores
  };
};

module.exports = { matchQuery };
