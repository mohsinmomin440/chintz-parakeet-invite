/**
 * Single source of truth for all editable engagement invitation content,
 * date, venue details, contacts, and local asset paths.
 */

export const EVENT_TARGET_ISO = '2027-01-24T18:00:00+05:30';
export const VENUE_NAME = 'The Leela, Gandhinagar';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Leela+Gandhinagar';

export const SITE_CONFIG = {
  pageTitle: 'Devanshi & Sumit · Roka & Engagement',
  coupleNames: 'Devanshi & Sumit',
  hashtag: '#SumitKiDevanshi',
  footerText: 'Devanshi & Sumit · January 2027',
  coverButtonLabel: 'Tap to open',
  musicCredit: 'Music: “Upbeat Sitar” by Antti Luode · CC BY 3.0',
  musicCreditUrl: 'https://commons.wikimedia.org/wiki/File:Upbeat_Sitar_(Antti_Luode).mp3',
  saveTheDate: {
    heading: 'Save the Date',
    venuePrefix: 'Sunday, 24th January 2027 at',
    buttonLabel: 'Get Directions',
    labels: {
      d: 'Days',
      h: 'Hours',
      m: 'Mins',
      s: 'Secs',
    },
  },
  assets: {
    logo: '/assets/ds_logo.webp',
    logoWidth: 706,
    logoHeight: 536,
    music: '/assets/music.mp3',
    strip1: '/assets/strip1.webp',
    strip1Alt: 'Flowering chintz branches with two green parakeets',
    butterflyTawny: '/assets/butterfly_tawny.webp',
    butterflyYellow: '/assets/butterfly_yellow.webp',
  },
};

export const INVITE_ITEMS = [
  { type: 'text', className: 'shlok', text: '|| Shree Ganeshay Namah ||' },
  { type: 'gap', variant: 'g2' },
  { type: 'text', className: 'body', text: 'With the blessings of' },
  { type: 'text', className: 'parents', text: 'Late Shri Balister Singh Bhadouria' },
  { type: 'text', className: 'parents', text: '& Smt. Virmati Balister Singh Bhadouria' },
  { type: 'gap', variant: 'g2' },
  { type: 'text', className: 'body', text: 'You are cordially invited to the' },
  { type: 'text', className: 'body', text: 'Roka & Ring Ceremony of' },
  { type: 'gap', variant: 'g3' },
  { type: 'text', className: 'name2', text: 'Devanshi' },
  { type: 'text', className: 'parents', text: 'Granddaughter of Late Shri Balister Singh Bhadouria' },
  { type: 'text', className: 'parents', text: '& Smt. Virmati Balister Singh Bhadouria' },
  { type: 'text', className: 'parents', text: 'Daughter of Late Shri Sanjay Singh Bhadouria' },
  { type: 'text', className: 'parents', text: '& Smt. Gunjan Sanjay Singh Bhadouria' },
  { type: 'gap', variant: 'g1' },
  { type: 'text', className: 'amp2', text: '&' },
  { type: 'gap', variant: 'g1' },
  { type: 'text', className: 'name2', text: 'Sumit' },
  { type: 'text', className: 'parents', text: 'Grandson of Shri Shivanand Singh Chauhan' },
  { type: 'text', className: 'parents', text: '& Smt. Urmila Shivanand Singh Chauhan' },
  { type: 'text', className: 'parents', text: 'Son of Shri Munendra Singh Chauhan' },
  { type: 'text', className: 'parents', text: '& Smt. Reeta Munendra Singh Chauhan' },
  { type: 'gap', variant: 'g2' },
  { type: 'text', className: 'date', text: 'Sunday, 24th January 2027' },
  { type: 'text', className: 'small', text: '6:00 PM – 10:30 PM' },
  { type: 'text', className: 'small', text: VENUE_NAME },
];

export const CELEBRATION_STRIPS = [
  {
    id: 'strip2',
    src: '/assets/strip2.webp',
    alt: 'A flower-draped mandap and a garlanded swing with a ring box',
    height: 3240,
    blocks: [
      {
        id: 'engagement',
        x: 40,
        y: 55.5,
        lines: [
          { className: 'date', text: '24th January 2027' },
          { className: 'small', text: 'Sunday' },
          { className: 'title', text: 'Roka &' },
          { className: 'title', text: 'Engagement' },
          { className: 'time', text: '6:00 PM – 10:30 PM' },
          { className: 'small', text: VENUE_NAME },
        ],
      },
    ],
  },
  {
    id: 'strip4',
    src: '/assets/strip4.webp',
    alt: 'Floral borders with a single flowering sprig',
    height: 1520,
    blocks: [
      {
        id: 'closing',
        x: 50,
        y: 11.5,
        lines: [
          { className: 'body', text: 'We eagerly await' },
          { className: 'body', text: 'your presence and blessings' },
        ],
      },
      {
        id: 'signoff',
        x: 50,
        y: 78.7,
        lines: [
          { className: 'sign', text: 'Invited by' },
          { className: 'family', text: 'Ajaysingh Balistersingh Bhadouria' },
          { className: 'family', text: 'Anilsingh Balistersingh Bhadouria' },
          { className: 'family', text: '& Gunjan Sanjaysingh Bhadouria' },
          { className: 'rsvp', text: 'RSVP / Contact' },
          { className: 'phone', text: '+91 93287 84599', href: 'tel:+919328784599' },
          { className: 'phone', text: '+91 99798 86665', href: 'tel:+919979886665' },
        ],
      },
    ],
  },
];
