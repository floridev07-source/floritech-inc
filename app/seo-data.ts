export const SITE_URL = 'https://floritech-inc.com';
export const SITE_NAME = 'Floritech Inc.';
export const SITE_TAGLINE = 'Promote the Best of Technology Innovation';
export const SITE_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  'Promote the Best of Technology Innovation. Floritech Inc. connects IT, software engineering, artificial intelligence, clean energy, digital health and education — launching July 7, 2030, with the first Floritech Summit in Cotonou, Benin in July 2032.';
export const CONTACT_EMAIL = 'hello@floritech-inc.com';
export const GOOGLE_BUSINESS_URL = 'https://g.page/r/CS29jVp5hPxfEBI/review';
export const LAUNCH_ISO = '2030-07-07T00:00:00+01:00';

export const WORLDS = [
  {
    name: 'Intelligence',
    tag: 'AI · Machine learning · Data',
    line: 'Where everything begins.',
    text: 'Intelligence is our starting point. We explore how data, learning and human ingenuity can become the foundation of more useful technology.',
    sub: 'THE NEURAL CORE',
    glyph: '◎',
  },
  {
    name: 'Energy',
    tag: 'Solar · Wind · Smart energy',
    line: 'A brighter kind of power.',
    text: 'Our vision connects renewable energy with intelligent systems. From the sun to the wind, we see the possibility of a cleaner, more resilient future.',
    sub: 'ENERGY IN MOTION',
    glyph: '☼',
  },
  {
    name: 'Health',
    tag: 'Digital health · Connected care',
    line: 'More human. By design.',
    text: 'Technology matters when it improves lives. We envision a future where connected care and intelligence bring people closer to the support they need.',
    sub: 'HUMAN AT THE CENTER',
    glyph: '⌁',
  },
  {
    name: 'Software',
    tag: 'Web · Mobile · Infrastructure',
    line: 'Ideas become systems.',
    text: 'Software is the connective tissue of our universe. Our ambition is to turn complex challenges into thoughtful digital experiences and dependable systems.',
    sub: 'THE CONNECTIVE LAYER',
    glyph: '⌘',
  },
  {
    name: 'Academy',
    tag: 'Education · Training · Research',
    line: 'The future is learned.',
    text: 'Floritech Academy is our vision for sharing knowledge, nurturing curiosity and equipping the next generation to build what comes next.',
    sub: 'KNOWLEDGE WITHOUT LIMITS',
    glyph: '✳',
  },
] as const;

export const TRANSFORMATION_STAGES = [
  { label: 'IDEA', phrase: 'Every possibility begins with a spark.' },
  { label: 'DATA', phrase: 'A spark becomes a connection.' },
  { label: 'CODE', phrase: 'Connections become a language.' },
  { label: 'SYSTEM', phrase: 'A language becomes a system.' },
  { label: 'INTELLIGENCE', phrase: 'Everything comes back to intelligence.' },
] as const;

export const PARTNERS = [
  'LBASSUR',
  'ACAB',
  'Chariow',
  'Spotify',
  'Eranove',
  'Wave',
  'Flutterwave',
  'MStudio',
  'Itoju',
  'Cookinito',
  'Floritech Foundation',
  'Memoria',
  'Force-Citoyenne',
] as const;

export const SUMMIT_2032 = {
  name: 'Floritech Summit 2032 — First Edition',
  venue: 'Sofitel Cotonou Marina Hotel & Spa',
  city: 'Cotonou',
  country: 'Benin',
  countryCode: 'BJ',
  startDate: '2032-07-07',
  endDate: '2032-07-10',
  description:
    'The inaugural Floritech Summit in Benin, bringing together innovators, builders and partners shaping the future of technology across Africa.',
} as const;

export const SUMMIT_DESTINATIONS = [
  ['bj', 'Benin'],
  ['tg', 'Togo'],
  ['ci', 'Côte d’Ivoire'],
  ['sn', 'Senegal'],
  ['cd', 'DR Congo · Kinshasa'],
  ['et', 'Ethiopia'],
  ['za', 'South Africa'],
  ['eg', 'Egypt'],
] as const;

export const FAQ_ITEMS = [
  {
    question: 'What is Floritech Inc.?',
    answer:
      'Floritech Inc. is a technology innovation initiative guided by the slogan "Promote the Best of Technology Innovation". Its vision connects five interdisciplinary worlds — Intelligence, Energy, Health, Software, and Floritech Academy — into a smarter, greener, and more human future.',
  },
  {
    question: 'What are the five worlds of Floritech Inc.?',
    answer:
      'Floritech Inc. explores five connected domains: Intelligence (AI, machine learning, and data), Energy (solar, wind, and smart energy), Health (digital health and connected care), Software (web, mobile, and infrastructure), and Academy (education, training, and research).',
  },
  {
    question: 'When does Floritech Inc. launch?',
    answer:
      'Floritech Inc. is scheduled to launch on July 7, 2030 at 00:00 UTC+1 (Benin time). The current website presents Floritech Inc.’s vision, philosophy, and upcoming roadmap ahead of launch.',
  },
  {
    question: 'When and where is the first Floritech Summit?',
    answer:
      'The first edition of the Floritech Summit will take place from Wednesday, July 7 to Saturday, July 10, 2032 at Sofitel Cotonou Marina Hotel & Spa in Cotonou, Benin. Invitation details will be announced on the official website.',
  },
  {
    question: 'Which African countries are planned for future Floritech Summit editions?',
    answer:
      'Following the inaugural edition in Benin, planned future Floritech Summit destinations across Africa include Togo, Côte d’Ivoire, Senegal, DR Congo (Kinshasa), Ethiopia, South Africa, and Egypt, with dates and venues to be announced.',
  },
  {
    question: 'How can I contact Floritech Inc. for partnerships, projects, or press?',
    answer:
      'You can reach the Floritech Inc. team via the contact form on floritech-inc.com or by email at hello@floritech-inc.com for general enquiries, partnerships, projects, Floritech Summit inquiries, or press and media.',
  },
] as const;
