// Site content lives here so it can be edited without touching the components.

export const experience = [
  { company: 'Supio', role: 'Senior Product Designer', desc: 'Designing AI agents for personal injury lawyers.', logo: 'assets/logos/supio.png' },
  { company: 'Salesloft', role: 'Product Designer', desc: 'Designing workflows for sales teams.', logo: 'assets/logos/salesloft.png' },
  { company: 'Mastercard', role: 'Product Designer (Contract)', desc: 'Streamlining contact management for payment operators.', logo: 'assets/logos/mastercard.png' },
  { company: 'Anchorage', role: 'Product Designer (Intern)', desc: 'Helping institutions manage high-value assets.', logo: 'assets/logos/anchorage.png' },
  { company: 'UC Berkeley', role: 'B.A. Computer Science, Cognitive Science', desc: 'Go bears!', logo: 'assets/logos/cal.png' },
];

// Selected works, in display order. `card` picks the component in Works.jsx.
// The animated cards (ledger, rhythm, case-file-syncing) hold their own copy and screenshots;
// only the link lives here.
export const works = [
  { card: 'ledger', href: '#' },
  { card: 'rhythm', href: '#' },
  { card: 'case-file-syncing', href: '#' },
  {
    card: 'portal',
    href: '#',
    title: 'Connect Portal',
    meta: 'Mastercard (Contract) | Product Design, User Research',
  },
];

// Leave `image` out for an empty placeholder card.
export const play = [
  { href: '#', image: 'assets/play/bandana-navy.jpg', alt: 'Navy BioMarin Green Team bandana with white botanical illustrations' },
  { href: '#' },
  { href: '#' },
];

// `position` is the CSS object-position used to frame each photo.
export const polaroids = [
  { image: 'assets/about/emt.jpg?v=2', alt: 'Alysa practicing EMT patient assessment on a friend', position: '50% 35%' },
  { image: 'assets/about/painting.jpg?v=3', alt: 'Watercolor still life of a pumpkin on a box', position: '50% 50%' },
  { image: 'assets/about/hero.jpg?v=2', alt: 'Alysa smiling at a restaurant table', position: '50% 30%' },
  { image: 'assets/about/photography.jpg?v=3', alt: 'Golden Gate Bridge at a pink sunset, reflected in tide pools on the beach', position: '50% 38%' },
  {},
];

export const links = {
  email: 'alysaluu@gmail.com',
  linkedin: '#', // TODO: add LinkedIn URL
  resume: '#', // TODO: add resume link
};
