// Site content lives here so it can be edited without touching the components.

export const experience = [
  { company: 'Supio', role: 'Senior Product Designer', desc: 'Designing AI agents for personal injury lawyers.', logo: 'assets/logos/supio.png' },
  { company: 'Salesloft', role: 'Product Designer', desc: 'Designing workflows for sales teams.', logo: 'assets/logos/salesloft.png' },
  { company: 'Mastercard', role: 'Product Designer (Contract)', desc: 'Streamlining contact management for payment operators.', logo: 'assets/logos/mastercard.png' },
  { company: 'Anchorage', role: 'Product Designer (Intern)', desc: 'Helping institutions manage high-value assets.', logo: 'assets/logos/anchorage.png' },
  { company: 'UC Berkeley', role: 'B.A. Computer Science, Cognitive Science', desc: 'Go bears!', logo: 'assets/logos/cal.png' },
];

// Selected works, in display order. `card` picks the component in Works.jsx.
// The title sits above each card; roles below on the left, company + year below on the right.
export const works = [
  {
    card: 'ledger',
    href: '#',
    title: 'Instant Ledger',
    company: 'Supio',
    year: '2025–2026',
    roles: 'Product Design, UX Research, Design Engineering',
  },
  {
    card: 'rhythm',
    href: '#',
    title: 'Rhythm',
    company: 'Salesloft',
    year: '2024–2025',
    roles: 'Product Design, User Testing',
  },
  {
    card: 'case-file-syncing',
    href: '#',
    title: 'Case file syncing',
    company: 'Supio',
    year: '2026',
    roles: 'Product Design, User Testing',
  },
  // Shorter cards (CompactCard) also take a screenshot.
  {
    card: 'compact',
    id: 'ai',
    href: '#',
    title: 'How I work with AI',
    company: 'Supio',
    year: '2026',
    roles: 'Product Design, Data analysis, Design Engineering',
    image: 'assets/work/ai-chat-input.png',
    alt: 'Supio chat input: Write message, with a note that AI can make mistakes',
    variant: 'dark',
    flush: true,
  },
  {
    card: 'compact',
    id: 'portal',
    href: '#',
    title: 'Connect Portal',
    company: 'Mastercard (Contract)',
    year: '2022',
    roles: 'Product Design, User Research',
    image: 'assets/work/connect-portal.jpg',
    alt: 'Mastercard Connect contacts table with search, filters, and a list of external contacts',
    variant: 'light',
    peek: true, // top-left corner shows; runs off the right and bottom edges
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

// Experience + Education lists at the bottom of About.
export const history = [
  {
    title: 'Experience',
    rows: [
      { org: 'Supio', href: 'https://www.supio.com', dates: '2025 – Present', role: 'Senior Product Designer' },
      { org: 'Salesloft', href: 'https://www.salesloft.com', dates: '2024 – 2025', role: 'Associate Product Designer → Product Designer' },
      { org: 'Drift', href: 'https://www.drift.com', dates: '2023 – 2024', role: 'Product Design Intern → Associate Product Designer',
        note: 'Acquired by Salesloft in 2024' },
      { org: 'Playbook', href: 'https://www.playbook.com', dates: '2022', role: 'Product Designer', tag: 'Contract' },
      { org: 'Anchorage Digital', href: 'https://www.anchorage.com', dates: '2022', role: 'Product Designer', tag: 'Intern' },
      { org: 'Mastercard', href: 'https://www.mastercard.com', dates: '2022', role: 'Product Designer', tag: 'Contract' },
    ],
  },
  {
    title: 'Education',
    rows: [
      { org: 'UC Berkeley', href: 'https://www.berkeley.edu', dates: '2020 – 2023', role: 'B.A. Computer Science, Cognitive Science' },
    ],
  },
];

export const links = {
  email: 'alysaluu@gmail.com',
  linkedin: '#', // TODO: add LinkedIn URL
  resume: '#', // TODO: add resume link
};
