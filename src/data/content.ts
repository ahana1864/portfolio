// ─────────────────────────────────────────────────────────────
//  EVERYTHING YOU'LL WANT TO EDIT LIVES IN THIS FILE.
//  Items marked TODO are placeholders for you to fill in.
// ─────────────────────────────────────────────────────────────

export const content = {
  name: 'ahana',
  email: 'ahana.sasmal@gmail.com',

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // Shown as icon links in the footer, next to the email.
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahana-sasmal-82077b331/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/ahanasasmal', icon: 'x' },
  ] as { label: string; href: string; icon: 'linkedin' | 'x' }[],

  heroTagline: 'a cybersecurity-focused developer building secure, smart things',

  // Lines typed out on the CRT screen in the hero portrait
  terminal: [
    { cmd: 'whoami', out: 'ahana' },
    { cmd: 'cat focus.txt', out: 'cybersecurity, frontend, ai/ml' },
    { cmd: 'status', out: 'learning + building' },
    { cmd: 'open_to', out: 'internships' },
  ],
  terminalExcited: 'ssh hello@ahana',

  // Small readout shown beside the portrait on large screens
  hud: [
    ['status', 'learning'],
    ['focus', 'cybersecurity'],
    ['stack', 'js · react'],
    ['building', 'business website'],
  ] as [string, string][],

  about: {
    heading: 'About me',
    text:
      "I'm a CS student who likes projects where frontend, security, and a bit of AI meet. I build interfaces in React, and I've gone deeper into security side-projects like an SSH honeypot that logged real attacker behavior on a cloud VM. I've also shipped frontend work on a few team projects — a FinOps dashboard, a hackathon digital-twin — and I'm currently open to internships.",
  },

  // Two rows of website screenshots that slide sideways as you scroll.
  // Add `src: '/your-image.png'`; leave it out for a styled placeholder until you have one.
  marqueeRow1: [
    { label: 'Digital Twin', src: '/images/digital-twin.webp' },
    { label: 'CloudSense', src: '/images/cloud-sense.webp' },
    { label: 'Chess Union', src: '/images/chess-union.webp' },
    { label: 'SSH Honeypot', src: '/images/honeypot.webp' },
  ] as { label: string; src?: string }[],
  marqueeRow2: [
    { label: 'SSH Honeypot', src: '/images/honeypot.webp' },
    { label: 'Chess Union', src: '/images/chess-union.webp' },
    { label: 'Digital Twin', src: '/images/digital-twin.webp' },
    { label: 'CloudSense', src: '/images/cloud-sense.webp' },
  ] as { label: string; src?: string }[],

  skills: {
    heading: 'Skills',
    // TODO: tweak the descriptions to match what you want to be known for
    // Tag cloud shown under the list below. Each needs a matching icon in SkillsSection's STACK_ICONS map.
    stack: [
      'JavaScript',
      'React',
      'Cybersecurity',
      'AI / ML',
      'SSH Honeypot',
      'Azure',
      'Linux',
      'Dashboards',
      'Hackathons',
      'Threat Data',
      'Web Apps',
    ],
    items: [
      {
        name: 'Frontend Development',
        description:
          'Building responsive, polished interfaces with JavaScript and React, from dashboards to portfolio sites.',
      },
      {
        name: 'Cybersecurity',
        description:
          'Learning offensive and defensive security hands-on, including running an SSH honeypot on a cloud VM.',
      },
      {
        name: 'AI / Machine Learning',
        description:
          'Learning the fundamentals of machine learning and applying them to small, practical projects.',
      },
      {
        name: 'Hackathons',
        description:
          'Building quickly with a team under pressure, including PowerNext-AI.',
      },
    ],
  },

  projects: {
    heading: 'Projects',
    items: [
      {
        name: 'SSH Honeypot',
        category: 'Personal',
        href: 'https://github.com/ahana1864/honeypot',
        description: 'A Cowrie-based SSH honeypot on a cloud VM, logging attacker commands and credential attempts for threat analysis.',
        images: ['/images/honeypot.webp'] as string[],
      },
      {
        name: 'Digital Twin',
        category: 'Hackathon',
        href: 'https://digital-twin-transformer.onrender.com/',
        description: 'A real-time digital-twin dashboard for a power transformer, built for PowerNext-AI.',
        images: ['/images/digital-twin.webp'] as string[],
      },
      {
        name: 'CloudSense',
        category: 'Project',
        href: 'https://cloud-sense-v1.vercel.app/',
        description: 'Real-time AWS cost telemetry that closes the gap between deployment and billing surprises.',
        images: ['/images/cloud-sense.webp'] as string[],
      },
      {
        name: 'Chess Union',
        category: 'Personal',
        href: 'https://chess-union.vercel.app/',
        description: 'A browser chess game where captured pieces unionize, with live move tracking and in-game commentary.',
        images: ['/images/chess-union.webp'] as string[],
      },
    ],
  },

  footer: {
    heading: "Let's talk",
    note: '© 2026 Ahana',
  },
};
