/**
 * routes/legal.js
 * Legal information routes
 *
 * GET /api/legal          — all categories (summary list)
 * GET /api/legal/:category — full bilingual detail for one category
 */

const express = require('express');
const legalContent = require('../data/legalContent');

const router = express.Router();

// ── GET /api/legal ────────────────────────────────────────────────────────────
// Returns a lightweight list of all categories (no steps/docs)
router.get('/', (req, res) => {
  const summary = legalContent.map(({ category, title_en, title_ta, keywords }) => ({
    category,
    title_en,
    title_ta,
    keywordCount: keywords.length
  }));

  res.status(200).json({ success: true, count: summary.length, data: summary });
});

// ── GET /api/legal/:category ──────────────────────────────────────────────────
// Returns full bilingual detail for the requested category
router.get('/:category', (req, res) => {
  const entry = legalContent.find(
    (e) => e.category === req.params.category.toLowerCase()
  );

  if (!entry) {
    return res.status(404).json({
      success: false,
      message: `Category "${req.params.category}" not found`
    });
  }

  res.status(200).json({ success: true, data: entry });
});

module.exports = router;
