/**
 * utils/ragEngine.js
 * Rule-Based Retrieval Engine (no external AI).
 *
 * Flow:
 *   userQuery + language
 *       ↓
 *   keywordMatcher  →  best legalContent entry
 *       ↓
 *   formatResponse  →  structured { caseType, steps, documents, guidance, insight }
 */

const { matchQuery } = require('./keywordMatcher');

// ── Insight label thresholds ──────────────────────────────────────────────────
// Based on the match score returned by keywordMatcher
const getInsightLevel = (score) => {
  if (score >= 30) return 'Strong';
  if (score >= 10) return 'Medium';
  return 'Low';
};

// ── Fallback content when no category is matched ──────────────────────────────
const FALLBACK = {
  en: {
    caseType: 'General Legal Query',
    steps: [
      'Describe your problem clearly in writing.',
      'Visit the nearest District Legal Services Authority (DLSA) for free legal aid.',
      'You can also call the National Legal Services Authority helpline: 15100.',
      'Consult a licensed advocate for specific legal advice.'
    ],
    documents: [
      'Aadhaar card / Government ID',
      'Written description of your problem',
      'Any supporting evidence (photos, receipts, messages)'
    ],
    guidance: 'Visit your nearest District Legal Services Authority (DLSA) office or call 15100 for free legal help.',
    insight: 'Low'
  },
  ta: {
    caseType: 'பொது சட்ட வினவல்',
    steps: [
      'உங்கள் பிரச்சனையை தெளிவாக எழுத்தில் விவரிக்கவும்.',
      'இலவச சட்ட உதவிக்கு அருகிலுள்ள மாவட்ட சட்ட சேவைகள் ஆணையம் (DLSA) அலுவலகத்திற்குச் செல்லுங்கள்.',
      'தேசிய சட்ட சேவைகள் ஆணையம் உதவி எண்: 15100 ஐ அழைக்கலாம்.',
      'குறிப்பிட்ட சட்ட ஆலோசனைக்கு உரிமம் பெற்ற வழக்கறிஞரை அணுகுங்கள்.'
    ],
    documents: [
      'ஆதார் அட்டை / அரசு அடையாளம்',
      'உங்கள் பிரச்சனையின் எழுத்துமூல விவரம்',
      'எந்த ஆதார சான்றும் (புகைப்படங்கள், ரசீதுகள், செய்திகள்)'
    ],
    guidance: 'உங்கள் அருகிலுள்ள மாவட்ட சட்ட சேவைகள் ஆணையம் (DLSA) அலுவலகத்திற்கு செல்லுங்கள் அல்லது இலவச சட்ட உதவிக்கு 15100 அழைக்கவும்.',
    insight: 'Low'
  }
};

/**
 * processQuery — main export
 *
 * @param {string} userQuery  - raw text from user (voice or typed)
 * @param {string} lang       - 'en' | 'ta'  (default 'en')
 * @returns {{
 *   success:   boolean,
 *   caseType:  string,
 *   category:  string | null,
 *   steps:     string[],
 *   documents: string[],
 *   guidance:  string,
 *   insight:   'Low' | 'Medium' | 'Strong',
 *   score:     number,
 *   allScores: {category: string, score: number}[]
 * }}
 */
const processQuery = (userQuery, lang = 'en') => {
  const language = lang === 'ta' ? 'ta' : 'en';

  // ── 1. Run keyword matching ───────────────────────────────────────────────
  const { matched, score, allScores } = matchQuery(userQuery);

  // ── 2. No match → return friendly fallback ───────────────────────────────
  if (!matched) {
    return {
      success: true,
      category: null,
      ...FALLBACK[language],
      score: 0,
      allScores
    };
  }

  // ── 3. Build structured response from matched entry ───────────────────────
  const steps     = language === 'ta' ? matched.steps_ta     : matched.steps_en;
  const documents = language === 'ta' ? matched.documents_ta : matched.documents_en;
  const guidance  = language === 'ta' ? matched.guidance_ta  : matched.guidance_en;
  const caseType  = language === 'ta' ? matched.title_ta     : matched.title_en;
  const insight   = getInsightLevel(score);

  return {
    success:  true,
    category: matched.category,
    caseType,
    steps,
    documents,
    guidance,
    insight,
    score,
    allScores
  };
};

module.exports = { processQuery };
