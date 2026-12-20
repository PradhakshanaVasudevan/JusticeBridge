/**
 * models/Document.js — Generated Legal Document Schema
 * Stores generated documents (complaint letters, affidavits, agreements)
 */

const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: [
      'complaint_letter',
      'fir_complaint',
      'affidavit',
      'rental_agreement',
      'consumer_complaint',
      'cybercrime_complaint',
      'legal_notice'
    ]
  },
  // Display title (bilingual)
  title: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['en', 'ta'],
    default: 'en'
  },
  // Form data provided by user (key-value pairs)
  formData: {
    type: Map,
    of: String,
    default: {}
  },
  // Final rendered document content (plain text)
  content: {
    type: String,
    required: true
  },
  // File identifier for download
  fileId: {
    type: String,
    unique: true,
    required: true
  },
  generatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Document', DocumentSchema);
