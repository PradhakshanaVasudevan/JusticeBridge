/**
 * routes/cases.js
 * Case Helper API routes
 *
 * POST /api/cases/match   — match query with ragEngine (public)
 * POST /api/cases/save    — save a case for logged-in user (protected)
 * GET  /api/cases/my      — get current user's saved cases (protected)
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const { processQuery } = require('../utils/ragEngine');
const Case = require('../models/Case');

const router = express.Router();

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/cases/match
// Public — no auth required
// Body: { query: string, lang: 'en' | 'ta' }
// Returns structured legal guidance via ragEngine
// ─────────────────────────────────────────────────────────────────────────────
router.post(
  '/match',
  [
    body('query')
      .trim()
      .notEmpty().withMessage('Query is required')
      .isLength({ max: 1000 }).withMessage('Query must be under 1000 characters'),
    body('lang')
      .optional()
      .isIn(['en', 'ta']).withMessage('Language must be "en" or "ta"')
  ],
  (req, res) => {
    // Validate inputs
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((e) => e.msg)
      });
    }

    const { query, lang = 'en' } = req.body;

    try {
      // Run rule-based RAG engine
      const result = processQuery(query, lang);

      return res.status(200).json({
        success: true,
        caseType: result.caseType || "",
        category: result.category || "",
        steps: result.steps || [],
        documents: result.documents || [],
        guidance: result.guidance || "",
        confidence: result.score || 0
      });
    } catch (err) {
      console.error('Case match error:', err);
      return res.status(500).json({
        success: false,
        message: 'Failed to process query. Please try again.'
      });
    }
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/cases/save
// Protected — requires JWT
// Body: { query, lang } — re-runs ragEngine and saves result to DB
// ─────────────────────────────────────────────────────────────────────────────
router.post(
  '/save',
  protect,
  [
    body('query')
      .trim()
      .notEmpty().withMessage('Query is required')
      .isLength({ max: 1000 }).withMessage('Query too long'),
    body('lang')
      .optional()
      .isIn(['en', 'ta']).withMessage('Language must be "en" or "ta"')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map((e) => e.msg)
      });
    }

    const { query, lang = 'en' } = req.body;

    try {
      const result = processQuery(query, lang);

      // Build step objects for schema
      const guidanceSteps = (result.steps || []).map((desc, i) => ({
        order: i + 1,
        title: `Step ${i + 1}`,
        description: desc
      }));

      const newCase = await Case.create({
        user:              req.user._id,
        category:          result.category || 'general',
        description:       query,
        language:          lang,
        matchScore:        result.score || 0,
        guidanceSteps,
        requiredDocuments: result.documents || [],
        whereToGo:         result.guidance  || ''
      });

      return res.status(201).json({
        success: true,
        data: {
          caseId: newCase._id,
          ...result
        }
      });
    } catch (err) {
      console.error('Case save error:', err);
      return res.status(500).json({
        success: false,
        message: 'Failed to save case. Please try again.'
      });
    }
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// GET /api/cases/my
// Protected — returns all cases for the logged-in user (newest first)
// ─────────────────────────────────────────────────────────────────────────────
router.get('/my', protect, async (req, res) => {
  try {
    const cases = await Case.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json({
      success: true,
      count: cases.length,
      data: cases
    });
  } catch (err) {
    console.error('Fetch cases error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch cases.'
    });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /api/cases/:id
// Protected — requires JWT
// Deletes a saved case by ID, ensuring it belongs to the logged-in user
// ─────────────────────────────────────────────────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const caseId = req.params.id;
    
    // Find the case and ensure it belongs to the logged-in user
    const caseToDelete = await Case.findOne({ _id: caseId, user: req.user._id });
    
    if (!caseToDelete) {
      return res.status(404).json({
        success: false,
        message: 'Case not found or you are not authorized to delete it.'
      });
    }

    await caseToDelete.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Case successfully deleted.'
    });
  } catch (err) {
    console.error('Delete case error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete case. Please try again.'
    });
  }
});

module.exports = router;
