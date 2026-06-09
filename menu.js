// Edit your menu, packages, and config here.
// Changes here propagate to the whole site.

export const config = {
  calendlyUrl: 'https://calendly.com/krishiantonio/30min',
  whatsappNumber: '34623765181', // no + sign, used by wa.me
};

// À la carte services
export const services = [
  {
    name: 'Full Body Massage',
    displayName: 'Full Body Massage',
    duration: '1 hour',
    price: 40,
    includes: ['One hour of full body massage'],
  },
  {
    name: 'Full Body Massage & Premium Facial',
    displayName: 'Full Body & Premium Facial',
    duration: '1h 45min',
    price: 50,
    includes: ['Full body massage', 'Premium facial'],
  },
  {
    name: 'Premium Facial',
    displayName: 'Premium Facial',
    duration: '45 min',
    price: 20,
    includes: ['Premium facial treatment'],
  },
  {
    name: 'Foot Massage',
    displayName: 'Foot Massage',
    duration: '30 min',
    price: 20,
    includes: ['Foot massage'],
  },
  {
    name: 'Body Scrub',
    displayName: 'Body Scrub',
    duration: '30 min',
    price: 15,
    includes: ['Full body scrub'],
  },
];

// Signature packages
export const packages = [
  {
    id: 'prelude',
    numeral: 'I',
    label: 'The Prelude',
    name: 'Prelude',
    fullName: 'The Prelude',
    duration: 'Valid 7 days',
    durationSummary: 'Valid 1 week',
    price: 50,
    includes: [
      { qty: 1, item: 'Full body massage' },
      { qty: 1, item: 'Premium facial' },
      { qty: 1, item: 'Body scrub' },
    ],
    includesSummary: ['1× Full body massage', '1× Premium facial', '1× Body scrub'],
    featured: false,
    corner: 'I',
  },
  {
    id: 'devotion',
    numeral: 'II',
    label: 'The Devotion',
    name: 'Devotion',
    fullName: 'The Devotion',
    duration: 'Valid 14 days',
    durationSummary: 'Valid 2 weeks',
    price: 80,
    includes: [
      { qty: 2, item: 'Full body massages' },
      { qty: 1, item: 'Premium facial' },
      { qty: 2, item: 'Body scrubs' },
    ],
    includesSummary: ['2× Full body massage', '1× Premium facial', '2× Body scrub'],
    featured: true,
    corner: 'II · Most loved',
  },
  {
    id: 'masterpiece',
    numeral: 'III',
    label: 'The Masterpiece',
    name: 'Masterpiece',
    fullName: 'The Masterpiece',
    duration: 'Valid 30 days',
    durationSummary: 'Valid 1 month',
    price: 120,
    includes: [
      { qty: 3, item: 'Full body massages' },
      { qty: 2, item: 'Premium facials' },
      { qty: 3, item: 'Body scrubs' },
    ],
    includesSummary: ['3× Full body massage', '2× Premium facial', '3× Body scrub'],
    featured: false,
    corner: 'III',
  },
];

// House rules shown at bottom of menu
export const houseRules = [
  'Payment confirms the booking — kindly settle before reserving.',
  'Cancellations after 6 PM are settled in kisses.',
  'Phones rest in the foyer. The spa is a no-screen sanctuary.',
  'Tipping is not expected, but warmly received in cuddles.',
];
