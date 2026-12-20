/**
 * routes/documents.js
 * Document generation routes
 *
 * POST /api/documents/generate   — generate and save a document (protected)
 * GET  /api/documents/my         — list user's documents (protected)
 * GET  /api/documents/download/:id — download document as plain text (protected)
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const { v4: uuidv4 } = require('uuid');
const { protect } = require('../middleware/auth');
const Document = require('../models/Document');

const router = express.Router();

// ── Document templates ────────────────────────────────────────────────────────
const templates = {
  complaint_letter: (d, lang) => lang === 'ta'
    ? `புகார் கடிதம்\n\nநாள்: ${d.date || '___________'}\n\nவழங்குபவர்:\n${d.senderName || '___________'}\n${d.senderAddress || '___________'}\n\nபெறுபவர்:\n${d.recipientName || '___________'}\n${d.recipientDesignation || '___________'}\n\nதலைப்பு: ${d.subject || '___________'} தொடர்பான புகார்\n\nமரியாதைக்குரியவர்,\n\nநான் ${d.senderName || '___________'}, ${d.senderAddress || '___________'} முகவரியில் வசிக்கிறேன். பின்வரும் விஷயத்தில் உங்கள் கவனத்தை ஈர்க்க விரும்புகிறேன்:\n\n${d.description || '___________'}\n\nதாங்கள் விரைவில் நடவடிக்கை எடுப்பீர்கள் என்று நம்புகிறேன்.\n\nமரியாதையுடன்,\n${d.senderName || '___________'}\nதொடர்பு எண்: ${d.phone || '___________'}`
    : `COMPLAINT LETTER\n\nDate: ${d.date || '___________'}\n\nFrom:\n${d.senderName || '___________'}\n${d.senderAddress || '___________'}\n\nTo:\n${d.recipientName || '___________'}\n${d.recipientDesignation || '___________'}\n\nSubject: Complaint regarding ${d.subject || '___________'}\n\nRespected Sir/Madam,\n\nI, ${d.senderName || '___________'}, residing at ${d.senderAddress || '___________'}, wish to bring the following matter to your attention:\n\n${d.description || '___________'}\n\nI request your immediate action in this matter.\n\nYours sincerely,\n${d.senderName || '___________'}\nContact: ${d.phone || '___________'}`,

  affidavit: (d, lang) => lang === 'ta'
    ? `உறுதிமொழி பத்திரம்\n\nநான், ${d.deponentName || '___________'}, வயது ${d.age || '___'}, ${d.address || '___________'} முகவரியில் வசிப்பவர், இதன் மூலம் உறுதியளிக்கிறேன்:\n\n1. ${d.statement1 || '___________'}\n2. ${d.statement2 || '___________'}\n3. ${d.statement3 || '___________'}\n\nமேற்கண்டவை உண்மை என்று நான் அறிவிக்கிறேன். இது பொய்யான தகவலாக இருந்தால் சட்டப்படி தண்டிக்கப்படுவேன் என்று அறிவேன்.\n\nஊர்: ${d.place || '___________'}\nநாள்: ${d.date || '___________'}\n\nசாட்சி: ___________              கையொப்பம்: ___________`
    : `AFFIDAVIT\n\nI, ${d.deponentName || '___________'}, aged ${d.age || '___'}, residing at ${d.address || '___________'}, do hereby solemnly affirm and state as follows:\n\n1. ${d.statement1 || '___________'}\n2. ${d.statement2 || '___________'}\n3. ${d.statement3 || '___________'}\n\nI declare that the above statements are true to the best of my knowledge. I am aware that making a false affidavit is a punishable offence.\n\nPlace: ${d.place || '___________'}\nDate:  ${d.date  || '___________'}\n\nWitness: ___________              Signature: ___________`,

  rental_agreement: (d, lang) => lang === 'ta'
    ? `வாடகை ஒப்பந்தம்\n\nஒப்பந்த தேதி: ${d.date || '___________'}\n\nவீட்டு உரிமையாளர்: ${d.landlordName || '___________'}\nவாடகைதாரர்: ${d.tenantName || '___________'}\nசொத்து முகவரி: ${d.propertyAddress || '___________'}\nமாதாந்திர வாடகை: ₹${d.rent || '___________'}\nவைப்புத்தொகை: ₹${d.deposit || '___________'}\nஒப்பந்த காலம்: ${d.duration || '11'} மாதங்கள்\nதுவக்க தேதி: ${d.startDate || '___________'}\n\nவீட்டு உரிமையாளரும் வாடகைதாரரும் மேற்கண்ட விதிமுறைகளை ஏற்கிறோம்.\n\nவீட்டு உரிமையாளர் கையொப்பம்: ___________\nவாடகைதாரர் கையொப்பம்: ___________\nசாட்சி: ___________`
    : `RENTAL AGREEMENT\n\nThis agreement is made on ${d.date || '___________'}\n\nLandlord : ${d.landlordName    || '___________'}\nTenant   : ${d.tenantName      || '___________'}\nProperty : ${d.propertyAddress || '___________'}\nMonthly Rent  : ₹${d.rent    || '___________'}\nSecurity Deposit: ₹${d.deposit || '___________'}\nDuration : ${d.duration || '11'} months\nStart Date: ${d.startDate || '___________'}\n\nBoth parties agree to the above terms and conditions.\n\nLandlord Signature: ___________\nTenant Signature  : ___________\nWitness           : ___________`,

  consumer_complaint: (d, lang) => lang === 'ta'
    ? `நுகர்வோர் புகார்\n\nஆணையத்திற்கு,\nமாவட்ட நுகர்வோர் தகராறு தீர்ப்பு ஆணையம்\n\nமனுதாரர்: ${d.complainantName || '___________'}, ${d.complainantAddress || '___________'}\nவிடை தரப்பு: ${d.respondentName || '___________'}, ${d.respondentAddress || '___________'}\n\nமனு விஷயம்:\n${d.complaintDetails || '___________'}\n\nகோரிக்கை: ${d.reliefSought || '___________'}\n\nமனுதாரர் கையொப்பம்: ___________\nநாள்: ${d.date || '___________'}`
    : `CONSUMER COMPLAINT\n\nTo,\nThe District Consumer Disputes Redressal Commission\n\nComplainant : ${d.complainantName || '___________'}, ${d.complainantAddress || '___________'}\nRespondent  : ${d.respondentName  || '___________'}, ${d.respondentAddress  || '___________'}\n\nFacts of the Complaint:\n${d.complaintDetails || '___________'}\n\nRelief Sought: ${d.reliefSought || '___________'}\n\nComplainant Signature: ___________\nDate: ${d.date || '___________'}`,

  cybercrime_complaint: (d, lang) => lang === 'ta'
    ? `இணைய குற்றம் புகார்\n\nஆணையத்திற்கு,\nமாவட்ட சைபர் குற்றவியல் அலுவலம்\n\nபுகார்தாரர்: ${d.complainantName || '___________'}\nமொபைல்: ${d.phone || '___________'}\nமின்னஞ்சல்: ${d.email || '___________'}\n\nசம்பவம் நடந்த தேதி: ${d.incidentDate || '___________'}\nமோசடி வகை: ${d.fraudType || '___________'}\nஆன்லைன் தளம்/எண்: ${d.platform || '___________'}\nமோசடி செய்யப்பட்ட தொகை: ₹${d.amountLost || '0'}\n\nவிவரம்:\n${d.description || '___________'}\n\nபுகார்தாரர் கையொப்பம்: ___________\nநாள்: ${d.date || '___________'}`
    : `CYBERCRIME COMPLAINT\n\nTo,\nThe Cybercrime Police Station\n\nComplainant : ${d.complainantName || '___________'}\nMobile      : ${d.phone         || '___________'}\nEmail       : ${d.email         || '___________'}\n\nDate of Incident : ${d.incidentDate || '___________'}\nType of Fraud    : ${d.fraudType   || '___________'}\nPlatform/Number  : ${d.platform    || '___________'}\nAmount Lost      : ₹${d.amountLost || '0'}\n\nDetails:\n${d.description || '___________'}\n\nComplainant Signature: ___________\nDate: ${d.date || '___________'}`,

  fir_complaint: (d, lang) => lang === 'ta'
    ? `FIR புகார் கடிதம்\n\nஆணையத்திற்கு,\nஆய்வாளர், ${d.policeStation || '___________'} காவல் நிலையம்\n\nபுகார்தாரர்: ${d.complainantName || '___________'}\nமுகவரி: ${d.complainantAddress || '___________'}\nமொபைல்: ${d.phone || '___________'}\n\nசம்பவம் நடந்த இடம்: ${d.incidentPlace || '___________'}\nசம்பவம் நடந்த தேதி/நேரம்: ${d.incidentDate || '___________'}\n\nகுற்றம்: ${d.offenceType || '___________'}\n\nவிவரம்:\n${d.description || '___________'}\n\nதாங்கள் FIR பதிவு செய்து நடவடிக்கை எடுக்க வேண்டுகிறேன்.\n\nபுகார்தாரர் கையொப்பம்: ___________\nநாள்: ${d.date || '___________'}`
    : `FIR COMPLAINT LETTER\n\nTo,\nThe Inspector,\n${d.policeStation || '___________'} Police Station\n\nComplainant : ${d.complainantName    || '___________'}\nAddress     : ${d.complainantAddress || '___________'}\nMobile      : ${d.phone             || '___________'}\n\nPlace of Incident : ${d.incidentPlace || '___________'}\nDate / Time       : ${d.incidentDate  || '___________'}\n\nOffence : ${d.offenceType || '___________'}\n\nFacts:\n${d.description || '___________'}\n\nI request you to register an FIR and take appropriate legal action.\n\nComplainant Signature: ___________\nDate: ${d.date || '___________'}`
};

// ── POST /api/documents/generate ─────────────────────────────────────────────
router.post(
  '/generate',
  protect,
  [
    body('type').notEmpty().withMessage('Document type is required')
      .isIn(Object.keys(templates)).withMessage('Invalid document type'),
    body('lang').optional().isIn(['en', 'ta']),
    body('formData').isObject().withMessage('formData must be an object')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array().map(e => e.msg) });
    }

    const { type, lang = 'en', formData = {} } = req.body;

    try {
      const content  = templates[type](formData, lang);
      const fileId   = uuidv4();
      const titleMap = {
        complaint_letter:    { en: 'Complaint Letter',          ta: 'புகார் கடிதம்' },
        affidavit:           { en: 'Affidavit',                 ta: 'உறுதிமொழி பத்திரம்' },
        rental_agreement:    { en: 'Rental Agreement',          ta: 'வாடகை ஒப்பந்தம்' },
        consumer_complaint:  { en: 'Consumer Complaint',        ta: 'நுகர்வோர் புகார்' },
        cybercrime_complaint:{ en: 'Cybercrime Complaint',      ta: 'இணைய குற்றம் புகார்' },
        fir_complaint:       { en: 'FIR Complaint Letter',      ta: 'FIR புகார் கடிதம்' },
        legal_notice:        { en: 'Legal Notice',              ta: 'சட்ட அறிவிப்பு' }
      };

      const doc = await Document.create({
        user:     req.user._id,
        type,
        title:    titleMap[type]?.[lang] || type,
        language: lang,
        formData,
        content,
        fileId
      });

      res.status(201).json({ success: true, data: { id: doc._id, fileId, content, title: doc.title } });
    } catch (err) {
      console.error('Generate error:', err);
      res.status(500).json({ success: false, message: 'Document generation failed.' });
    }
  }
);

// ── GET /api/documents/my ─────────────────────────────────────────────────────
router.get('/my', protect, async (req, res) => {
  try {
    const docs = await Document.find({ user: req.user._id })
      .select('-content')
      .sort({ generatedAt: -1 })
      .limit(50);
    res.status(200).json({ success: true, count: docs.length, data: docs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch documents.' });
  }
});

// ── GET /api/documents/download/:id ──────────────────────────────────────────
router.get('/download/:id', protect, async (req, res) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, user: req.user._id });
    if (!doc) return res.status(404).json({ success: false, message: 'Document not found.' });

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${doc.fileId}.txt"`);
    res.send(doc.content);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Download failed.' });
  }
});

module.exports = router;
