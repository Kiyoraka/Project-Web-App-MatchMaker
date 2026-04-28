/* MyDeenMate — mock-data.js
 * Seed data for the demo. Read once and persisted into localStorage by store.js.
 */
(function (root) {
  'use strict';

  const SCENARIOS_PSY = [
    'Your spouse makes a major financial decision without telling you. Your immediate response is...',
    'After a heated disagreement, you would prefer to...',
    'When stressed by work or studies, you typically...',
    'Your partner wants to take an unexpected career risk. You feel...',
    'In your ideal household, decisions are made...',
    'When facing a deadline, your instinct is to...',
    'You discover your partner has a small habit you find irritating. You...',
    'A close friend criticises your spouse to your face. You...',
    'You and your spouse disagree on raising children strictly vs gently. You lean...',
    'When tired, you prefer your partner to...'
  ];

  const SCENARIOS_SPI = [
    'How important is it that your spouse prays five daily prayers consistently?',
    'How aligned should you be on madhhab/jurisprudential school?',
    'How important is shared time for daily Quran recitation at home?',
    'Should the household observe sunnah practices in daily life?',
    'How important is regular Islamic learning together (halaqah, classes)?',
    'How important is a halal-only household (food, finance, entertainment)?',
    'Should the home be a place where guests are received in Islamic adab?',
    'How important is donating sadaqah/zakat as a couple decision?',
    'Should children be enrolled in Islamic studies from a young age?',
    'How aligned should you be on tareeqah / spiritual practice?'
  ];

  const NON_NEGOTIABLE_TILES = [
    { id: 'relocate', label: 'Willing to relocate' },
    { id: 'polygamy', label: 'Polygamy considered' },
    { id: 'sahm', label: 'Stay-at-home parent' },
    { id: 'career-first', label: 'Career-first lifestyle' },
    { id: 'income-tier', label: 'Specific income tier' },
    { id: 'madhhab', label: 'Same madhhab' },
    { id: 'children-soon', label: 'Children within 2 years' },
    { id: 'in-laws', label: 'Living with in-laws' },
    { id: 'hijab', label: 'Hijab expectation' },
    { id: 'travel', label: 'Frequent travel' },
    { id: 'pets', label: 'Pets at home' },
    { id: 'no-smoking', label: 'No smoking household' }
  ];

  const RADAR_AXES = ['Emotional Intelligence', 'Deen', 'Communication', 'Family Goals', 'Financial Outlook', 'Lifestyle'];

  const candidates = [
    {
      id: 'cand-aisha',
      email: 'aisha@example.com',
      name: 'Aisha B.',
      gender: 'female',
      age: 27,
      city: 'Kuala Lumpur, MY',
      avatar: 'avatar-1.svg',
      bio: 'Software engineer, lifelong student of tafsir, runs a halaqah for working women on Saturdays.',
      traits: { ei: 82, deen: 88, comms: 78, family: 86, finance: 72, lifestyle: 74 }
    },
    {
      id: 'cand-fatimah',
      email: 'fatimah@example.com',
      name: 'Fatimah H.',
      gender: 'female',
      age: 25,
      city: 'Penang, MY',
      avatar: 'avatar-2.svg',
      bio: 'Pediatric nurse, hafizah of Juz Amma, prefers a quiet home with deep adab.',
      traits: { ei: 88, deen: 92, comms: 84, family: 90, finance: 68, lifestyle: 70 }
    },
    {
      id: 'cand-maryam',
      email: 'maryam@example.com',
      name: 'Maryam S.',
      gender: 'female',
      age: 29,
      city: 'Johor Bahru, MY',
      avatar: 'avatar-3.svg',
      bio: 'Architect designing mosque renovations, second-degree in Islamic studies.',
      traits: { ei: 76, deen: 86, comms: 82, family: 80, finance: 84, lifestyle: 78 }
    },
    {
      id: 'cand-ahmad',
      email: 'ahmad@example.com',
      name: 'Ahmad H.',
      gender: 'male',
      age: 30,
      city: 'Kuala Lumpur, MY',
      avatar: 'avatar-4.svg',
      bio: 'Senior backend engineer, treasurer of his neighbourhood masjid building fund.',
      traits: { ei: 78, deen: 84, comms: 80, family: 88, finance: 86, lifestyle: 76 }
    },
    {
      id: 'cand-yusuf',
      email: 'yusuf@example.com',
      name: 'Yusuf R.',
      gender: 'male',
      age: 32,
      city: 'Shah Alam, MY',
      avatar: 'avatar-5.svg',
      bio: 'GP doctor, weekend khateeb, raising orphan mentees through a local NGO.',
      traits: { ei: 90, deen: 90, comms: 86, family: 92, finance: 80, lifestyle: 72 }
    },
    {
      id: 'cand-bilal',
      email: 'bilal@example.com',
      name: 'Bilal L.',
      gender: 'male',
      age: 28,
      city: 'Kelantan, MY',
      avatar: 'avatar-6.svg',
      bio: 'Civil engineer building affordable housing, reads tafsir Ibn Kathir every Maghrib.',
      traits: { ei: 74, deen: 88, comms: 76, family: 84, finance: 78, lifestyle: 80 }
    }
  ];

  const walis = [
    {
      id: 'wali-ibrahim',
      email: 'wali.uncle@example.com',
      name: 'Uncle Ibrahim',
      avatar: 'avatar-7.svg',
      relationshipTo: 'cand-aisha',
      relation: 'Paternal Uncle'
    },
    {
      id: 'wali-hassan',
      email: 'wali.hassan@example.com',
      name: 'Imam Hassan',
      avatar: 'avatar-8.svg',
      relationshipTo: 'cand-fatimah',
      relation: 'Family Mentor'
    },
    {
      id: 'wali-khalid',
      email: 'wali.khalid@example.com',
      name: 'Khalid the Father',
      avatar: 'avatar-9.svg',
      relationshipTo: 'cand-maryam',
      relation: 'Father'
    }
  ];

  // Sample matches — pre-vetted candidate pairs for the demo
  const matches = [
    {
      id: 'match-001',
      candidateA: 'cand-aisha',
      candidateB: 'cand-yusuf',
      waliId: 'wali-ibrahim',
      rawAlignment: 84,        // pre-Wali baseline coefficient (0-100)
      psy: 80,
      spi: 88,
      delta: 1.1,
      epsilon: 0.4,
      omega: null,             // unset until Wali submits
      status: 'pending',       // pending | reviewing | approved
      greenFlags: ['relocate', 'no-smoking', 'children-soon', 'madhhab']
    },
    {
      id: 'match-002',
      candidateA: 'cand-fatimah',
      candidateB: 'cand-ahmad',
      waliId: 'wali-hassan',
      rawAlignment: 78,
      psy: 76,
      spi: 84,
      delta: 1.4,
      epsilon: 0.6,
      omega: null,
      status: 'pending',
      greenFlags: ['no-smoking', 'sahm', 'in-laws']
    },
    {
      id: 'match-003',
      candidateA: 'cand-maryam',
      candidateB: 'cand-bilal',
      waliId: 'wali-khalid',
      rawAlignment: 72,
      psy: 70,
      spi: 80,
      delta: 1.8,
      epsilon: 0.5,
      omega: null,
      status: 'pending',
      greenFlags: ['no-smoking', 'madhhab']
    },
    {
      id: 'match-004',
      candidateA: 'cand-aisha',
      candidateB: 'cand-ahmad',
      waliId: 'wali-ibrahim',
      rawAlignment: 88,
      psy: 86,
      spi: 90,
      delta: 1.0,
      epsilon: 0.3,
      omega: 78,
      status: 'approved',
      greenFlags: ['relocate', 'no-smoking', 'children-soon', 'madhhab', 'hijab']
    }
  ];

  root.MDM = root.MDM || {};
  root.MDM.MOCK = {
    candidates,
    walis,
    matches,
    SCENARIOS_PSY,
    SCENARIOS_SPI,
    NON_NEGOTIABLE_TILES,
    RADAR_AXES
  };
})(window);
