// Central place for editable company, contact and product details.
// Update values here to change them everywhere on the site.

export const SITE = {
  name: 'RupamLab',
  legalName: 'RupamLab Private Limited',
  url: 'https://rupamlab.com',
  title: 'RupamLab Private Limited | AI, Computer Vision & Beauty Technology',
  description:
    'RupamLab Private Limited is a DPIIT-recognised AI and computer vision company in Ahmedabad, India. Creator of Rupam™, AI skin analysis for beauty brands, and Febyn, online consultation software for experts, brands and doctors.',
};

// Product names. "Rupam™" carries the TM mark everywhere it appears in text;
// the RUPAM word mark is the subject of Indian trademark application 8198772 (Class 42).
export const RUPAM = {
  name: 'Rupam™',
  plainName: 'Rupam',
  url: 'https://rupam.ai',
  host: 'rupam.ai',
  tagline: 'AI skin analysis for beauty and skincare brands',
  summary:
    'Rupam™ combines a skin quiz and selfie scan with recommendations from a brand\u2019s own catalogue. Built for Indian, South Asian and darker skin tones, for Shopify stores, websites and apps.',
  tags: ['Computer Vision', 'Selfie Skin Analysis', 'Shopify App & API', 'Catalogue Recommendations'],
  shopify: 'https://apps.shopify.com/rupam',
  logo: '/brand/rupam-logo-tm.png',
  logoWhite: '/brand/rupam-logo-white-tm.png',
  image: '/brand/rupam-skin-analysis-product.jpg',
  imageAlt: 'Rupam™ detecting pimples on a facial scan',
  disclaimer:
    'Rupam™ gives cosmetic guidance. It is not a medical device and is not intended to diagnose or treat medical conditions.',
};

export const FEBYN = {
  name: 'Febyn',
  url: 'https://febyn.com',
  host: 'febyn.com',
  tagline: 'Online consultation software for experts, brands and doctors',
  summary:
    'Febyn lets brands, experts and doctors run photo, chat and video consultations from their own website, then send the client a clear plan, product links or a ready-to-buy cart.',
  tags: ['Photo Consultations', 'Video Consultations', 'Consult-to-Cart', 'Shopify Integration'],
  logo: '/brand/febyn-logo.png',
  logoWhite: '/brand/febyn-logo-white.png',
  image: 'https://febyn.com/hero-consultation-1200.webp',
  imageAlt: 'An expert on a live video consultation with a client, and the routine the client receives afterwards',
  disclaimer:
    'Febyn provides the software. Advice comes from the brand, expert or doctor the client consults.',
};

export const PRODUCTS = [RUPAM, FEBYN];

// Kept for older imports: the flagship product.
export const PRODUCT = RUPAM;

export const CONTACT = {
  email: 'hello@rupam.ai',
};

export const COMPANY_INFO = {
  legalName: 'RUPAMLAB PRIVATE LIMITED',
  cin: 'U62011GJ2026PTC184509',
  companyType: 'Private Limited Company',
  incorporationDate: '30 September 2026',
  country: 'India',
  registeredOffice: [
    'B-1305, Ganesh Glory-II',
    'Near BSNL Office',
    'Jagatpur, Dascroi',
    'Ahmedabad – 382470',
    'Gujarat, India',
  ],
  website: 'rupamlab.com',
  dpiit: {
    label: 'DPIIT-recognised startup',
    certificate: 'DIPP299668',
    date: '18 December 2026',
  },
  duns: '312422711',
  trademark: {
    mark: 'RUPAM',
    applicationNo: '8198772',
    class: 'Class 42',
    filed: '21 December 2026',
    office: 'Trade Marks Registry, India',
  },
};

// Company timeline shown in the Progress section. Newest last.
export const MILESTONES = [
  {
    date: '30 September 2026',
    title: 'RupamLab Private Limited incorporated',
    body: 'Registered in Ahmedabad, Gujarat, as an AI research and technology company.',
  },
  {
    date: '18 December 2026',
    title: 'Recognised as a startup by DPIIT',
    body: 'Startup India recognition from the Department for Promotion of Industry and Internal Trade, certificate DIPP299668.',
  },
  {
    date: '21 December 2026',
    title: 'RUPAM trademark application filed',
    body: 'Word mark RUPAM filed with the Trade Marks Registry, India, in Class 42 (application no. 8198772).',
  },
  {
    date: 'End of 2026',
    title: 'Two products in market',
    body: 'Rupam™, AI skin analysis for beauty brands, available through the Shopify App Store and API; Febyn, online consultation software, open with a free trial.',
  },
  {
    date: 'Early 2027',
    title: 'First research paper',
    body: 'A data-governance framework for cosmetic skin-image AI across ten jurisdictions, in preparation for preprint and journal submission.',
    upcoming: true,
  },
];
