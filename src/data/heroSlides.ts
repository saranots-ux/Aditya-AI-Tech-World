export interface HeroSlide {
  id: string;
  index: string;
  kicker: string;
  meta: string;
  shortLabel: string;
  headline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  accentHex: string;
  secondaryHex: string;
  primaryCta: {
    label: string;
    href?: string;
    enquirySubject?: string;
  };
  secondaryCta: {
    label: string;
    href?: string;
    enquirySubject?: string;
  };
}

export const HERO_AUTOPLAY_MS = 5000;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ai-strategy',
    index: '01',
    kicker: 'AI & Automation Labs',
    meta: 'Chennai, India · Global Delivery',
    shortLabel: 'AI Quantum Core',
    headline: 'Next-generation AI built for bold enterprises.',
    description:
      'We architect autonomous workflows, generative AI assistants, and enterprise RAG intelligence systems engineered with precision governance and measurable outcomes.',
    imageSrc: '/src/assets/images/futuristic_banner_ai_core_1798700413044.jpg',
    imageAlt:
      'Futuristic 3D titanium AI quantum core emitting luminous cobalt blue and amber light beams inside an obsidian architectural hall',
    imagePosition: 'center center',
    accentHex: '#3b82f6',
    secondaryHex: '#f59e0b',
    primaryCta: {
      label: 'Explore AI Solutions',
      href: '#ai',
    },
    secondaryCta: {
      label: 'Schedule Consultation',
      enquirySubject: 'AI Strategy & Automation Consultation',
    },
  },
  {
    id: 'cloud-infrastructure',
    index: '02',
    kicker: 'Cloud & Security',
    meta: 'Hyperscale · DevOps · Zero-Trust',
    shortLabel: 'Cloud Grid',
    headline: 'Futuristic cloud networks engineered for scale.',
    description:
      'Resilient distributed infrastructure, container orchestration, and optical-speed data pipelines fortified with continuous monitoring and zero-trust security controls.',
    imageSrc: '/src/assets/images/futuristic_banner_cloud_grid_1798700413623.jpg',
    imageAlt:
      'Futuristic 3D sapphire glass cloud computing monoliths connected by glowing blue optical fiber pathways',
    imagePosition: 'center center',
    accentHex: '#38bdf8',
    secondaryHex: '#2563eb',
    primaryCta: {
      label: 'Explore Cloud Services',
      href: '#services',
    },
    secondaryCta: {
      label: 'Request Architecture Review',
      enquirySubject: 'Cloud Architecture & Security Review',
    },
  },
  {
    id: 'custom-software',
    index: '03',
    kicker: 'Neural Engineering',
    meta: 'Web · Mobile · ERP & SaaS',
    shortLabel: 'Software Systems',
    headline: 'Intelligent software architectures built to last.',
    description:
      'Custom web ecosystems, high-performance mobile apps, and connected ERP platforms forged from modern engineering stacks designed for global growth.',
    imageSrc: '/src/assets/images/futuristic_banner_neural_mesh_1798700413459.jpg',
    imageAlt:
      'Intricate 3D crystalline neural network sculpture with faceted glass prisms and glowing blue and gold synaptic nodes',
    imagePosition: 'right center',
    accentHex: '#60a5fa',
    secondaryHex: '#fbbf24',
    primaryCta: {
      label: 'View Selected Work',
      href: '#portfolio',
    },
    secondaryCta: {
      label: 'Start a Project',
      enquirySubject: 'Custom Software Engineering Project',
    },
  },
  {
    id: 'digital-growth',
    index: '04',
    kicker: 'Digital Ecosystems',
    meta: 'Smart Platforms · Commerce · AI Products',
    shortLabel: 'Smart Platforms',
    headline: 'Connected digital platforms powering tomorrow.',
    description:
      'Flagship corporate web platforms, automated growth engines, and subscription-ready AI products aligned to international commerce and speed.',
    imageSrc: '/src/assets/images/futuristic_banner_digital_city_1798700413422.jpg',
    imageAlt:
      'Futuristic 3D smart metropolis skyline at midnight with glowing cobalt and amber architectural light corridors',
    imagePosition: 'right center',
    accentHex: '#3b82f6',
    secondaryHex: '#f97316',
    primaryCta: {
      label: 'Explore AI Products',
      href: '#products',
    },
    secondaryCta: {
      label: 'Book a Product Demo',
      enquirySubject: 'AI Subscription Platform Demo',
    },
  },
  {
    id: 'global-partnerships',
    index: '05',
    kicker: 'Global Network',
    meta: '20% Referral Commission · International Desk',
    shortLabel: 'Global Partners',
    headline: 'Scale your reach across global AI markets.',
    description:
      'Partner with ADITYA AI TECH WORLD to bring advanced AI, software, and cloud transformation to organizations worldwide with transparent partner rewards.',
    imageSrc: '/src/assets/images/futuristic_banner_global_network_1798700414062.jpg',
    imageAlt:
      'Glowing 3D holographic Earth globe floating above a dark stone pedestal with golden and cobalt orbital satellite arcs',
    imagePosition: 'right center',
    accentHex: '#fbbf24',
    secondaryHex: '#3b82f6',
    primaryCta: {
      label: 'Join Partner Program',
      href: '#refer',
    },
    secondaryCta: {
      label: 'Contact Our Team',
      href: '#contact',
    },
  },
];
