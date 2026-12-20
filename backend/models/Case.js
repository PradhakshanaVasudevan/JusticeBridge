/**
 * models/Case.js — User Legal Case Schema
 * Stores cases submitted by users with guidance results
 */

const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
  order:       { type: Number, required: true },
  title:       { type: String, required: true },
  description: { type: String, required: true }
}, { _id: false });

const CaseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // The category matched by keyword AI (e.g. 'fir', 'tenant', 'cybercrime')
  category: {
    type: String,
    required: true
  },
  // Raw problem description entered/spoken by user
  description: {
    type: String,
    required: true,
    maxlength: [2000, 'Description too long']
  },
  language: {
    type: String,
    enum: ['en', 'ta'],
    default: 'en'
  },
  // Confidence score from keyword matcher (0-100)
  matchScore: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['open', 'in_progress', 'resolved', 'closed'],
    default: 'open'
  },
  // Snapshot of guidance steps at time of case creation
  guidanceSteps: [StepSchema],
  // Documents required for this case
  requiredDocuments: [String],
  // Where the user needs to go (police station / court / etc.)
  whereToGo: {
    type: String,
    default: ''
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Auto-update updatedAt on save
CaseSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Case', CaseSchema);
