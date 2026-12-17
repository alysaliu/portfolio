// Site content lives here so it can be edited without touching the components.

export const experience = [
  { company: 'Supio', role: 'Senior Product Designer', desc: 'Designing AI agents for personal injury lawyers.', logo: 'assets/logos/supio.png' },
  { company: 'Salesloft', role: 'Product Designer', desc: 'Designing workflows for sales teams.', logo: 'assets/logos/salesloft.png' },
  { company: 'Mastercard', role: 'Product Designer (Contract)', desc: 'Streamlining contact management for payment operators.', logo: 'assets/logos/mastercard.png' },
  { company: 'Anchorage', role: 'Product Designer (Intern)', desc: 'Helping institutions manage high-value assets.', logo: 'assets/logos/anchorage.png' },
  { company: 'UC Berkeley', role: 'B.A. Computer Science, Cognitive Science', desc: 'Go bears!', logo: 'assets/logos/cal.png', section: 'education' },
];

// Selected works, in display order. `card` picks the component in Works.jsx.
// The title sits above each card; roles below on the left, company + year below on the right.
// Selected works. `meta` is the mono line above the title; `quote` (optional) is a short
// excerpt from a teammate, shown under the description.
export const works = [
  {
    card: 'ledger',
    href: 'instant-ledger',
    title: 'Instant Ledger: Scaling case finances',
    meta: 'Supio · 2025–2026 · 6 min read',
    desc: 'Case ledgers took our ops team 5–7 days to build. I designed a self-serve flow so firms get them the same day, and manual ops processing dropped to zero.',
    quote: {
      text: 'We worked on complicated problems, and I could always trust Alysa to quickly learn unfamiliar spaces and design effectively for them. Throughout her design process, she consistently brought in user feedback to guide and improve her work.',
      name: 'Ryan Furuyama',
      role: 'Design Manager, Supio',
      photo: 'assets/testimonials/ryan.jpg',
    },
  },
  {
    card: 'rhythm',
    href: 'rhythm',
    title: 'Rhythm: Workflows for Sellers',
    meta: 'Salesloft · 2024–2025 · 5 min read',
    desc: 'Sellers didn’t know which accounts to work next. As sole product designer, I reworked Rhythm’s workspace around an account view, and weekly AE usage rose from 10% to 25%.',
    quote: {
      text: 'She worked from first principles and made sure our team was solving the right problem for our users and their specific jobs to be done. She’s a genuine leader who turned around high-quality designs quickly, and the whole team loved working with her.',
      name: 'Christian Olsen',
      role: 'Lead PM, Rhythm',
      photo: 'assets/testimonials/christian.jpg',
    },
  },
  {
    card: 'case-file-syncing',
    href: 'case-file-syncing',
    title: 'Case file syncing',
    meta: 'Supio · 2026 · 4 min read',
    desc: 'Supio’s new agent experience left out the file syncing firms relied on, and only 11% of firms had moved over. I shaped autosync, sync status and error states, and agent migration rose to 94% of firms.',
  },
  // Shorter cards (CompactCard) also take a screenshot.
  {
    card: 'compact',
    id: 'ai',
    href: 'case-agent',
    title: 'Case Agent: Designing for and with AI',
    meta: 'Supio · 2026 · 3 min read',
    desc: 'Lawyers at Supio work alongside an AI agent, so what it says is the interface. I rewrote its instructions so it suggests tasks, and active cases with a task went from 18% to 66% in three months.',
    image: 'assets/work/ai-chat-input.png',
    alt: 'Supio chat input: Write message, with a note that AI can make mistakes',
    variant: 'dark',
    flush: true,
  },
  {
    card: 'compact',
    id: 'portal',
    href: 'mastercard-connect',
    title: 'Connect Portal',
    meta: 'Mastercard (Contract) · 2022 · 3 min read',
    desc: 'Bank admins took over Mastercard’s contact upkeep on top of their real jobs. I pushed the client to rescope around that job and redesigned the Contacts page, and Mastercard used our prototypes in its redesign.',
    image: 'assets/work/connect-portal-1200.jpg',
    alt: 'Mastercard Connect contacts table with search, filters, and a list of external contacts',
    variant: 'light',
    peek: true, // top-left corner shows; runs off the right and bottom edges
  },
];

// Testimonials below Selected works. Leave an entry as {} to show an empty placeholder.
// Example: { quote: 'Alysa made our hardest workflow feel simple.', name: 'Jane Doe', role: 'VP of Product, Supio' }
// Kind words. The first one is the large featured card. `pull` is the short quote shown
// up front; `quote` is the full note (a list of strings shows as separate paragraphs).
export const testimonials = [
  {
    tag: 'Collaboration & ownership',
    pull: 'She’s an A++ collaborator… I would trust her to take ownership of any project.',
    quote: [
      'Alysa is an excellent, thoughtful designer, and someone I really enjoyed having on the team. She brought endless positive energy to the office and was always happy to step into whatever the team needed, whether that meant leading a project end to end, co-designing, or supporting someone else.',
      'We worked on complicated problems, and I could always trust Alysa to quickly learn unfamiliar spaces and design effectively for them. Throughout her design process, she brought in user feedback to guide and improve her work.',
      'Something I particularly appreciated about Alysa was how often she would wander the office with her laptop open, seeking feedback from her peers. She genuinely valued others’ perspectives, and I could see their feedback reflected in her work afterward. When she disagreed, she followed up with questions to better understand the other person’s thinking. She also gave thoughtful, useful feedback on others’ designs. She’s an A++ collaborator.',
      'I would happily work with Alysa again. She brings care to both the work and the people around her, and I would trust her to take ownership of any project.',
    ],
    name: 'Ryan Furuyama',
    role: 'Design Manager, Supio',
    photo: 'assets/testimonials/ryan.jpg',
  },
  {
    tag: 'Speed',
    pull: 'We’d have a quick discussion about an idea, and she’d already have something to show me, often within the same day.',
    quote: [
      'One thing that really stood out to me was how naturally she connected customer feedback to product decisions. After our planning discussions, she would proactively post in Slack to gather more context from other teams and initiate conversations with customers. I personally learned a lot from how proactive she was about reaching out to customers. With that context, she always had a clear sense of which parts of the user experience we shouldn’t compromise on, even when we had to cut scope.',
      'What I loved most about working with her was how collaborative and approachable she was. Talking through ideas with her was genuinely one of my favorite parts of work. Whenever I was struggling with a product decision, she was always open to jumping on a quick call and thinking it through together. Her feedback was always clear and thoughtful.',
      'Another thing that impressed me was how technically savvy she was. She was always trying out the latest AI tools and was really good at using them. We’d have a quick discussion about an idea, and she’d already have something to show me, often within the same day. It made working and iterating together so much easier.',
    ],
    name: 'Grace Lee',
    role: 'Product Manager, Supio',
    photo: 'assets/testimonials/grace.jpg',
  },
  {
    tag: 'Strategy & vision',
    pull: 'She has independently driven vision work that redefined the product roadmap.',
    quote: 'Alysa is a talented, thoughtful product designer with strong product sense who truly understands what matters. She has independently driven vision work that redefined the product roadmap and modeled new paradigms to align with customers’ mental models. She’s a systems thinker, and it’s been an incredible privilege to watch her grow her skills from her internship through evolving into the designer she is today.',
    name: 'Taylor Wagner',
    role: 'Head of Product, Supio · VP of Design, Salesloft',
    photo: 'assets/testimonials/taylor.jpg',
  },
  {
    tag: 'Customer insight',
    pull: 'She worked from first principles and made sure our team was solving the right problem for our users.',
    quote: 'I was the lead PM on Rhythm at Salesloft and worked with Alysa for about a year. She worked from first principles and made sure our team was solving the right problem for our users and their specific jobs to be done. She’s a genuine leader who turned around high-quality designs quickly, and the whole team loved working with her.',
    name: 'Christian Olsen',
    role: 'Lead PM, Rhythm · Salesloft',
    photo: 'assets/testimonials/christian.jpg',
  },
];

// Leave `image` out for an empty placeholder card.
export const play = [
  {
    image: 'assets/play/biomarin-bandana-1400.jpg',
    alt: 'Black BioMarin Green Team bandana with white line drawings of California wildlife: rabbits, butterflies, a quail, poppies, lupine, a bee and mushrooms, framed by a looping border',
    title: 'Biomarin Green team bandana',
    caption: 'I collaborated with the volunteers at Biomarin’s green team to design a bandana that had symbols of California wildlife.',
  },
  {
    // Phone screen recording, shown in a phone frame
    video: 'assets/play/lore.mp4',
    poster: 'assets/play/lore-poster.jpg',
    alt: 'Screen recording of Lore, an iPhone app: scrolling a feed of friends’ movie and TV ratings, then browsing a profile with bookmarked movies and shows',
    title: 'Lore: Share reviews of movies and TV shows with friends',
    caption: 'Imagine Beli for movies and TV shows. This is an app that I built with an engineer, that ~15 of our friends use to share and discover new titles.',
  },
  {
    // Collage: up to 5 photos, in order (1 is the large tile). Leave `image` out for a gray tile.
    collage: [
      { image: 'assets/play/photo-grads-circle.jpg', position: '50% 40%' },
      { image: 'assets/play/photo-arch.jpg', position: '50% 45%' },
      { image: 'assets/play/photo-grads-running.jpg', position: '50% 60%' },
      { image: 'assets/play/photo-grad-portrait.jpg', position: '50% 30%' },
      { image: 'assets/play/photo-heron.jpg', position: '55% 35%' },
    ],
    alt: 'Collage of photos by Alysa: five grads lying head to head in the grass, sunset through a sea arch at Pfeiffer Beach, grads running across a lawn, a graduate in a Berkeley stole under spring blossoms, and a black-and-white heron in falling light',
    title: 'Photography & Freelance',
    caption: 'I’ve done 21 family and grad shoots and share the photos I take (mostly nature) on @lensofalysa. I don’t take on many clients anymore, except a few close friends and family.',
  },
];

// `position` is the CSS object-position used to frame each photo.
export const polaroids = [
  { image: 'assets/about/hero.jpg?v=2', alt: 'Alysa smiling at a restaurant table', position: '50% 30%', caption: "Hi! It's me, Alysa :)" },
  { image: 'assets/about/painting.jpg?v=3', alt: 'Watercolor still life of a pumpkin on a box', position: '50% 50%', caption: "A still life study from my watercolor class at Golden Gate Park" },
  { image: 'assets/about/photography.jpg?v=3', alt: 'Golden Gate Bridge at a pink sunset, reflected in tide pools on the beach', position: '50% 38%', caption: "My favorite photograph I've taken of the bridge from Crissy Fields" },
  { image: 'assets/about/reading.jpg?v=3', alt: 'Cover of the book Tiny Experiments by Anne-Laure Le Cunff: colorful dots scattered across a cream background', position: '50% 50%', caption: "My current audiobook: Tiny Experiments by Anne-Laure Le Cunff" },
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
  linkedin: 'https://www.linkedin.com/in/alysaluu/',
  resume: 'https://drive.google.com/file/d/15fA2IlrVd9WwZcvqpASfm-32myCNMG81/view?usp=sharing',
};
