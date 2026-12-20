/**
 * data/legalContent.js
 * Bilingual (English + Tamil) structured legal content.
 * Each category has keywords, steps, required documents, and guidance.
 */

const legalContent = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. THEFT
  // ─────────────────────────────────────────────────────────────────────────
  {
    category: 'theft',
    keywords: [
      'theft', 'stolen', 'steal', 'robbery', 'burglary', 'pickpocket',
      'chain snatching', 'mobile stolen', 'bike stolen', 'house break',
      'திருட்டு', 'திருடு', 'கொள்ளை', 'பறிப்பு', 'சங்கிலி பறிப்பு',
      'மொபைல் திருட்டு', 'பைக் திருட்டு'
    ],
    title_en: 'Theft / Robbery',
    title_ta: 'திருட்டு / கொள்ளை',

    steps_en: [
      'Go to the nearest police station immediately and file an FIR.',
      'Provide a detailed description of the stolen item(s) — model, color, serial number if known.',
      'Collect the FIR copy (you are legally entitled to a free copy).',
      'If valuables like gold or vehicle were stolen, inform the insurance company.',
      'Follow up with the investigating officer regularly.',
      'If police refuse to file FIR, complain to DSP or SP office or file online at your state police portal.'
    ],
    steps_ta: [
      'உடனடியாக அருகிலுள்ள காவல் நிலையத்திற்குச் சென்று FIR பதிவு செய்யுங்கள்.',
      'திருடப்பட்ட பொருட்களின் விவரங்களை தெளிவாக கூறுங்கள் — மாடல், நிறம், சீரியல் நம்பர் தெரிந்தால் குறிப்பிடுங்கள்.',
      'FIR நகலை பெறுங்கள் (இலவசமாக பெற உங்களுக்கு சட்ட உரிமை உண்டு).',
      'தங்கம் அல்லது வாகனம் திருடப்பட்டிருந்தால், காப்பீட்டு நிறுவனத்திற்கு தெரிவியுங்கள்.',
      'விசாரணை அதிகாரியிடம் தொடர்ந்து பின்தொடருங்கள்.',
      'காவல் துறை FIR பதிவு செய்ய மறுத்தால், DSP அல்லது SP அலுவலகத்தில் புகார் செய்யுங்கள் அல்லது மாநில காவல் போர்ட்டலில் ஆன்லைனில் புகார் அளிக்கலாம்.'
    ],

    documents_en: [
      'Government-issued ID proof (Aadhaar / Voter ID / Passport)',
      'Address proof',
      'Description or photo of stolen item',
      'Purchase receipt or invoice of stolen item (if available)',
      'Insurance documents (if applicable)'
    ],
    documents_ta: [
      'அரசு வழங்கிய அடையாள அட்டை (ஆதார் / வாக்காளர் அட்டை / பாஸ்போர்ட்)',
      'முகவரி சான்று',
      'திருடப்பட்ட பொருளின் விவரம் அல்லது படம்',
      'திருடப்பட்ட பொருளின் கொள்முதல் ரசீது (இருந்தால்)',
      'காப்பீட்டு ஆவணங்கள் (பொருந்தினால்)'
    ],

    guidance_en: 'Go to your nearest police station. File a First Information Report (FIR) under Section 379 (theft) or 392 (robbery) IPC. Do not delay — report within 24 hours for best results.',
    guidance_ta: 'உங்கள் அருகிலுள்ள காவல் நிலையத்திற்குச் செல்லுங்கள். IPC பிரிவு 379 (திருட்டு) அல்லது 392 (கொள்ளை) கீழ் FIR பதிவு செய்யுங்கள். தாமதிக்காதீர்கள் — 24 மணி நேரத்திற்குள் புகார் செய்வது சிறந்தது.'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. LAND DISPUTE
  // ─────────────────────────────────────────────────────────────────────────
  {
    category: 'land_dispute',
    keywords: [
      'land', 'property', 'encroachment', 'land dispute', 'patta', 'survey',
      'boundary', 'ownership', 'real estate', 'plot', 'illegal possession',
      'நிலம்', 'சொத்து', 'ஆக்கிரமிப்பு', 'நில தகராறு', 'பட்டா', 'ஆய்வு',
      'எல்லை', 'உரிமை', 'மனை', 'அக்கிரமம்'
    ],
    title_en: 'Land / Property Dispute',
    title_ta: 'நில / சொத்து தகராறு',

    steps_en: [
      'Gather all property documents: sale deed, patta, encumbrance certificate.',
      'File a complaint at the local Tahsildar office for revenue disputes.',
      'For encroachment, file a complaint at the local police station and revenue department.',
      'Approach the Civil Court to file a civil suit for possession or injunction.',
      'Hire a property lawyer if the dispute involves large amounts or complex ownership claims.',
      'Apply for patta transfer at the village administrative officer (VAO) office if ownership has changed.'
    ],
    steps_ta: [
      'அனைத்து சொத்து ஆவணங்களையும் சேகரிக்கவும்: விற்பனை பத்திரம், பட்டா, சுமை இல்லா சான்றிதழ்.',
      'வருவாய் தகராறுகளுக்கு உள்ளூர் தாசில்தார் அலுவலகத்தில் புகார் செய்யுங்கள்.',
      'ஆக்கிரமிப்புக்கு, உள்ளூர் காவல் நிலையம் மற்றும் வருவாய் துறையில் புகார் அளிக்கவும்.',
      'உரிமை அல்லது தடை உத்தரவுக்கு உரிமையியல் நீதிமன்றத்தில் வழக்கு தொடருங்கள்.',
      'பெரிய தொகை அல்லது சிக்கலான உரிமை கோரல்கள் இருந்தால் சொத்து வழக்கறிஞரை அமர்த்துங்கள்.',
      'உரிமை மாறியிருந்தால், கிராம நிர்வாக அதிகாரி (VAO) அலுவலகத்தில் பட்டா மாற்றத்திற்கு விண்ணப்பிக்கவும்.'
    ],

    documents_en: [
      'Sale deed / Title deed',
      'Patta (land record document)',
      'Encumbrance Certificate (EC)',
      'Survey sketch / FMB sketch',
      'Property tax receipts',
      'Aadhaar card and address proof'
    ],
    documents_ta: [
      'விற்பனை பத்திரம் / உரிமை பத்திரம்',
      'பட்டா (நில பதிவு ஆவணம்)',
      'சுமை இல்லா சான்றிதழ் (EC)',
      'ஆய்வு வரைப்படம் / FMB வரைப்படம்',
      'சொத்து வரி ரசீதுகள்',
      'ஆதார் அட்டை மற்றும் முகவரி சான்று'
    ],

    guidance_en: 'Go to the Tahsildar office (for revenue matters) or the Civil Court (for ownership disputes). For urgent encroachment, contact the local police station first.',
    guidance_ta: 'தாசில்தார் அலுவலகம் (வருவாய் விஷயங்களுக்கு) அல்லது உரிமையியல் நீதிமன்றம் (உரிமை தகராறுகளுக்கு) செல்லுங்கள். அவசர ஆக்கிரமிப்புக்கு முதலில் உள்ளூர் காவல் நிலையத்தை தொடர்பு கொள்ளுங்கள்.'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. TENANT RIGHTS
  // ─────────────────────────────────────────────────────────────────────────
  {
    category: 'tenant_rights',
    keywords: [
      'tenant', 'rent', 'landlord', 'eviction', 'rental', 'house rent',
      'lease', 'deposit', 'notice', 'illegal eviction', 'rent increase',
      'வாடகைதாரர்', 'வாடகை', 'வீட்டு உரிமையாளர்', 'வெளியேற்றம்', 'குத்தகை',
      'வைப்பு', 'அறிவிப்பு', 'அட்டுழியம்', 'வாடகை உயர்வு'
    ],
    title_en: 'Tenant Rights',
    title_ta: 'வாடகைதாரர் உரிமைகள்',

    steps_en: [
      'Always insist on a written rental agreement registered with the Sub-Registrar office.',
      'If landlord illegally locks you out or threatens, file a complaint at the police station.',
      'Landlord must give a minimum 30-day notice before asking you to vacate.',
      'Approach the Rent Control Court if landlord raises rent illegally or harasses you.',
      'Collect rent receipts every month — these are proof of tenancy.',
      'Get your security deposit back in writing. If denied, file a case in Consumer Forum or Civil Court.'
    ],
    steps_ta: [
      'துணை பதிவாளர் அலுவலகத்தில் பதிவு செய்யப்பட்ட எழுத்துமூல வாடகை ஒப்பந்தத்தை எப்போதும் வலியுறுத்துங்கள்.',
      'வீட்டு உரிமையாளர் சட்டவிரோதமாக பூட்டிட்டால் அல்லது அச்சுறுத்தினால், காவல் நிலையத்தில் புகார் செய்யுங்கள்.',
      'உங்களை வெளியேற்றுவதற்கு முன் வீட்டு உரிமையாளர் குறைந்தது 30 நாள் அறிவிப்பு கொடுக்க வேண்டும்.',
      'வீட்டு உரிமையாளர் சட்டவிரோதமாக வாடகை உயர்த்தினால் அல்லது தொந்தரவு செய்தால், வாடகை கட்டுப்பாட்டு நீதிமன்றத்தை அணுகுங்கள்.',
      'ஒவ்வொரு மாதமும் வாடகை ரசீதுகளை வாங்குங்கள் — இவை குடியிருப்பின் சான்று.',
      'வைப்புத்தொகை திரும்பப் பெறுவதை எழுத்தில் பெறுங்கள். மறுத்தால், நுகர்வோர் மன்றம் அல்லது உரிமையியல் நீதிமன்றத்தில் வழக்கு தொடருங்கள்.'
    ],

    documents_en: [
      'Rental agreement (registered if possible)',
      'Rent receipts (all months)',
      'Security deposit receipt',
      'Any written communication with landlord (letters, WhatsApp, email)',
      'Aadhaar card / ID proof',
      'Utility bills showing your stay (electricity/water)'
    ],
    documents_ta: [
      'வாடகை ஒப்பந்தம் (முடிந்தால் பதிவு செய்யப்பட்டது)',
      'வாடகை ரசீதுகள் (அனைத்து மாதங்கள்)',
      'வைப்புத்தொகை ரசீது',
      'வீட்டு உரிமையாளருடன் எழுத்துமூல தொடர்பு (கடிதங்கள், WhatsApp, மின்னஞ்சல்)',
      'ஆதார் அட்டை / அடையாள சான்று',
      'உங்கள் தங்குதலை காட்டும் பயன்பாட்டு கட்டண ரசீதுகள் (மின்சாரம்/தண்ணீர்)'
    ],

    guidance_en: 'For illegal eviction, go to the local police station first, then approach the Rent Control Court. For security deposit disputes, file at the Consumer Forum or Civil Court.',
    guidance_ta: 'சட்டவிரோத வெளியேற்றத்திற்கு, முதலில் உள்ளூர் காவல் நிலையத்திற்குச் சென்று, பின்னர் வாடகை கட்டுப்பாட்டு நீதிமன்றத்தை அணுகுங்கள். வைப்புத்தொகை தகராறுக்கு, நுகர்வோர் மன்றம் அல்லது உரிமையியல் நீதிமன்றத்தில் புகார் செய்யுங்கள்.'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. CYBERCRIME
  // ─────────────────────────────────────────────────────────────────────────
  {
    category: 'cybercrime',
    keywords: [
      'cybercrime', 'online fraud', 'hacked', 'scam', 'phishing', 'otp fraud',
      'social media', 'fake account', 'online cheating', 'upi fraud', 'bank fraud',
      'blackmail', 'cyber bullying', 'sextortion', 'data theft',
      'இணைய குற்றம்', 'ஆன்லைன் மோசடி', 'ஹேக்', 'ஃபிஷிங்', 'OTP மோசடி',
      'போலி கணக்கு', 'UPI மோசடி', 'வங்கி மோசடி', 'சைபர் தொல்லை'
    ],
    title_en: 'Cybercrime / Online Fraud',
    title_ta: 'இணைய குற்றம் / ஆன்லைன் மோசடி',

    steps_en: [
      'Do NOT transfer any more money or share personal details with the fraudster.',
      'Take screenshots of all conversations, transaction IDs, and evidence immediately.',
      'Report on the National Cybercrime Portal: cybercrime.gov.in or call 1930 (Cyber Helpline).',
      'File an FIR at the nearest cybercrime police station or local police station.',
      'Contact your bank immediately if money was deducted — request a chargeback.',
      'For UPI fraud, report to NPCI and your payment app (PhonePe / GPay / Paytm) with transaction ID.',
      'Preserve all digital evidence — do not delete chats or call history.'
    ],
    steps_ta: [
      'மோசடிக்காரருக்கு மேலும் பணம் அனுப்பாதீர்கள் அல்லது தனிப்பட்ட விவரங்களை பகிர்ந்துகொள்ளாதீர்கள்.',
      'அனைத்து உரையாடல்கள், பரிவர்த்தனை IDs மற்றும் ஆதாரங்களின் ஸ்கிரீன்ஷாட் எடுத்துக்கொள்ளுங்கள்.',
      'cybercrime.gov.in இல் புகார் செய்யுங்கள் அல்லது 1930 (சைபர் உதவி எண்) அழைக்கவும்.',
      'அருகிலுள்ள சைபர் குற்றவியல் காவல் நிலையம் அல்லது உள்ளூர் காவல் நிலையத்தில் FIR பதிவு செய்யுங்கள்.',
      'பணம் எடுக்கப்பட்டிருந்தால் உடனடியாக உங்கள் வங்கியை தொடர்பு கொள்ளுங்கள் — திரும்பப் பெறுவதற்கு கோருங்கள்.',
      'UPI மோசடிக்கு, NPCI மற்றும் உங்கள் பணம் செலுத்தும் செயலியில் (PhonePe / GPay / Paytm) பரிவர்த்தனை IDயுடன் புகார் செய்யுங்கள்.',
      'அனைத்து டிஜிட்டல் ஆதாரங்களையும் பாதுகாக்கவும் — அரட்டைகள் அல்லது அழைப்பு வரலாற்றை நீக்காதீர்கள்.'
    ],

    documents_en: [
      'Screenshots of fraud messages / transactions',
      'Bank statement showing fraudulent transaction',
      'UPI transaction ID or reference number',
      'Email / WhatsApp conversation with scammer',
      'Aadhaar card and mobile number registered with bank'
    ],
    documents_ta: [
      'மோசடி செய்திகள் / பரிவர்த்தனைகளின் ஸ்கிரீன்ஷாட்',
      'மோசடி பரிவர்த்தனையை காட்டும் வங்கி அறிக்கை',
      'UPI பரிவர்த்தனை ID அல்லது குறிப்பு எண்',
      'மோசடிக்காரருடன் மின்னஞ்சல் / WhatsApp உரையாடல்',
      'வங்கியில் பதிவு செய்யப்பட்ட ஆதார் அட்டை மற்றும் மொபைல் எண்'
    ],

    guidance_en: 'Call Cybercrime Helpline 1930 immediately. File online at cybercrime.gov.in or visit the nearest Cybercrime Police Station. For financial fraud, also inform your bank within 24 hours to freeze the transaction.',
    guidance_ta: 'உடனடியாக சைபர் குற்றவியல் உதவி எண் 1930 ஐ அழைக்கவும். cybercrime.gov.in இல் ஆன்லைனில் புகார் செய்யுங்கள் அல்லது அருகிலுள்ள சைபர் குற்றவியல் காவல் நிலையத்திற்கு செல்லுங்கள். நிதி மோசடிக்கு, பரிவர்த்தனையை முடக்க 24 மணி நேரத்திற்குள் உங்கள் வங்கியையும் தெரிவியுங்கள்.'
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. CONSUMER RIGHTS
  // ─────────────────────────────────────────────────────────────────────────
  {
    category: 'consumer_rights',
    keywords: [
      'consumer', 'product', 'defective', 'refund', 'replacement', 'cheating',
      'overcharging', 'fake product', 'expired', 'service complaint', 'warranty',
      'amazon', 'flipkart', 'ecommerce', 'hospital bill', 'insurance claim',
      'நுகர்வோர்', 'தயாரிப்பு', 'குறைபாடு', 'பணத்திரும்பல்', 'மாற்றீடு',
      'ஏமாற்று', 'அதிக கட்டணம்', 'போலி பொருள்', 'காலாவதி', 'உத்தரவாதம்'
    ],
    title_en: 'Consumer Rights / Complaint',
    title_ta: 'நுகர்வோர் உரிமைகள் / புகார்',

    steps_en: [
      'First contact the company / seller and request a refund or replacement in writing (email/letter).',
      'If no response within 15 days, file a complaint on the National Consumer Helpline: 1800-11-4000 or consumerhelpline.gov.in.',
      'For e-commerce fraud, also report to the platform (Amazon / Flipkart) and reserve the right to go to consumer court.',
      'File a case in the District Consumer Disputes Redressal Commission (for claims up to ₹50 lakhs).',
      'You can appear yourself — no lawyer required in consumer court.',
      'Keep all bills, receipts, and product photos as evidence.'
    ],
    steps_ta: [
      'முதலில் நிறுவனம் / விற்பனையாளரை தொடர்பு கொண்டு எழுத்தில் (மின்னஞ்சல்/கடிதம்) பணத்திரும்பல் அல்லது மாற்றீட்டை கோருங்கள்.',
      '15 நாட்களுக்குள் பதில் இல்லாவிட்டால், தேசிய நுகர்வோர் உதவி எண் 1800-11-4000 அல்லது consumerhelpline.gov.in இல் புகார் செய்யுங்கள்.',
      'இ-காமர்ஸ் மோசடிக்கு, தளத்திலும் (Amazon / Flipkart) புகார் செய்து நுகர்வோர் நீதிமன்றம் செல்ல உரிமை வைத்திருங்கள்.',
      'மாவட்ட நுகர்வோர் தகராறு தீர்ப்பு ஆணையத்தில் (₹50 லட்சம் வரையிலான கோரிக்கைகளுக்கு) வழக்கு தொடருங்கள்.',
      'நீங்களே ஆஜராகலாம் — நுகர்வோர் நீதிமன்றத்தில் வழக்கறிஞர் தேவையில்லை.',
      'அனைத்து ரசீதுகள், பில்கள் மற்றும் பொருட்களின் புகைப்படங்களை ஆதாரமாக வைத்திருங்கள்.'
    ],

    documents_en: [
      'Purchase bill / invoice / receipt',
      'Product photos (showing defect)',
      'Warranty card (if applicable)',
      'Written complaint sent to company and their reply (or no reply proof)',
      'Bank statement / payment proof',
      'Aadhaar card / ID proof'
    ],
    documents_ta: [
      'கொள்முதல் பில் / இன்வாய்ஸ் / ரசீது',
      'பொருட்களின் புகைப்படங்கள் (குறைபாட்டை காட்டும்)',
      'உத்தரவாத அட்டை (பொருந்தினால்)',
      'நிறுவனத்திற்கு அனுப்பிய எழுத்துமூல புகார் மற்றும் அவர்களின் பதில் (அல்லது பதில் இல்லாத சான்று)',
      'வங்கி அறிக்கை / பணம் செலுத்திய சான்று',
      'ஆதார் அட்டை / அடையாள சான்று'
    ],

    guidance_en: 'Call National Consumer Helpline 1800-11-4000 (free, Mon–Sat). File online at consumerhelpline.gov.in. For larger disputes, visit the District Consumer Disputes Redressal Commission in your district.',
    guidance_ta: 'தேசிய நுகர்வோர் உதவி எண் 1800-11-4000 (இலவசம், திங்கள்–சனி) அழைக்கவும். consumerhelpline.gov.in இல் ஆன்லைனில் புகார் செய்யுங்கள். பெரிய தகராறுகளுக்கு உங்கள் மாவட்ட நுகர்வோர் தகராறு தீர்ப்பு ஆணையத்திற்குச் செல்லுங்கள்.'
  }
];

module.exports = legalContent;
