export type ServiceCategory =
  | 'All'
  | 'Cloud & Web'
  | 'Software & Apps'
  | 'Growth & Design'
  | 'Enterprise & Security';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  summary: string;
  outcome: string;
  deliverables: string[];
  featured?: boolean;
}

export type AICategory =
  | 'All'
  | 'Conversational & Agents'
  | 'Analytics & Vision'
  | 'GenAI & Enterprise';

export interface AISolutionItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<AICategory, 'All'>;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProductItem {
  id: string;
  index: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
}

export interface SubscriptionPlan {
  id: string;
  audience: string;
  name: string;
  monthlyPriceInr: number | null;
  annualMonthlyInr: number | null;
  ctaLabel: string;
  featured?: boolean;
  features: string[];
}

export interface EngagementPlan {
  id: string;
  name: string;
  summary: string;
  ctaLabel: string;
  featured?: boolean;
  features: string[];
}

export interface PortfolioTrack {
  index: string;
  title: string;
  scope: string;
  description: string;
  examples: string[];
}

export interface DeliveryStage {
  index: string;
  title: string;
  description: string;
}

export interface PortalModule {
  index: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'domain-hosting',
    index: '01',
    title: 'Domain Registration & Web Hosting',
    category: 'Cloud & Web',
    summary:
      'Build a reliable online presence with domain, DNS, business email, and managed hosting configured for your organization.',
    outcome: 'Launch your online presence',
    deliverables: [
      'Domain search, registration and renewal',
      'Shared, business and managed hosting',
      'Professional email and DNS setup',
      'SSL certificates, backups and migration',
    ],
  },
  {
    id: 'cloud-infrastructure',
    index: '02',
    title: 'Cloud Servers & Infrastructure',
    category: 'Cloud & Web',
    summary:
      'Deploy secure, scalable infrastructure for websites, applications, databases, and mission-critical business workloads.',
    outcome: 'Scale with confidence',
    deliverables: [
      'Cloud VPS and dedicated server setup',
      'Cloud migration and configuration',
      'Database, storage and backup planning',
      'Monitoring, uptime and cost optimization',
    ],
    featured: true,
  },
  {
    id: 'website-development',
    index: '03',
    title: 'Website Design & Development',
    category: 'Cloud & Web',
    summary:
      'Responsive, mobile-first corporate websites, e-commerce storefronts, and booking portals engineered to convert enquiries.',
    outcome: 'Responsive & SEO-ready',
    deliverables: [
      'Corporate, portfolio and landing-page websites',
      'E-commerce and online booking websites',
      'CMS, payment and CRM integrations',
      'SEO foundations, analytics and performance',
    ],
  },
  {
    id: 'mobile-apps',
    index: '04',
    title: 'Android & iOS App Development',
    category: 'Software & Apps',
    summary:
      'Custom mobile applications for customers, employees, field partners, and distributed franchise networks.',
    outcome: 'From idea to app launch',
    deliverables: [
      'Android and iOS application development',
      'UI/UX design and clickable prototypes',
      'Login, payments, maps and notifications',
      'App testing, publishing and maintenance',
    ],
  },
  {
    id: 'custom-software',
    index: '05',
    title: 'Custom Software Development',
    category: 'Software & Apps',
    summary:
      'Purpose-built software aligned with your workflows, user roles, operational rules, and multi-year expansion plans.',
    outcome: 'Built around your business',
    deliverables: [
      'Web applications and internal portals',
      'Workflow and business process systems',
      'API development and third-party integrations',
      'Testing, deployment and documentation',
    ],
    featured: true,
  },
  {
    id: 'crm-erp-saas',
    index: '06',
    title: 'CRM, ERP & SaaS Platforms',
    category: 'Software & Apps',
    summary:
      'Connect teams across sales, operations, inventory, finance workflows, and multi-tenant subscription management.',
    outcome: 'One connected platform',
    deliverables: [
      'Lead management, sales CRM and support desk',
      'Inventory, order and franchise management',
      'ERP dashboards and business reporting',
      'Multi-tenant SaaS and subscription billing',
    ],
  },
  {
    id: 'digital-marketing',
    index: '07',
    title: 'Digital Marketing & Lead Generation',
    category: 'Growth & Design',
    summary:
      'Reach the right decision-makers through search visibility and measurable campaigns engineered for pipeline growth.',
    outcome: 'Turn reach into enquiries',
    deliverables: [
      'Search engine optimization (SEO)',
      'Google and social media advertising',
      'Landing pages and conversion optimization',
      'Lead funnels, campaign tracking and reports',
    ],
  },
  {
    id: 'social-media',
    index: '08',
    title: 'Social Media Management',
    category: 'Growth & Design',
    summary:
      'Maintain a consistent corporate brand presence and structured engagement across relevant social channels.',
    outcome: 'Build your digital brand',
    deliverables: [
      'Content strategy and monthly calendars',
      'Creative design, reels and short videos',
      'Publishing and community management',
      'Engagement insights and performance reports',
    ],
  },
  {
    id: 'ui-ux-design',
    index: '09',
    title: 'UI/UX & Product Design',
    category: 'Growth & Design',
    summary:
      'Make web and mobile digital products intuitive, clear, and accessible across desktop and handheld screens.',
    outcome: 'Designed for real users',
    deliverables: [
      'User research and journey mapping',
      'Wireframes and interactive prototypes',
      'Web and mobile interface design',
      'Usability reviews and design systems',
    ],
  },
  {
    id: 'api-integrations',
    index: '10',
    title: 'API & Business Integrations',
    category: 'Enterprise & Security',
    summary:
      'Connect websites, mobile apps, and internal business systems so data moves reliably and securely between tools.',
    outcome: 'Systems working together',
    deliverables: [
      'Payment gateway and billing integrations',
      'CRM, ERP and accounting integrations',
      'WhatsApp, email and SMS workflows',
      'Secure API design and integration testing',
    ],
  },
  {
    id: 'cybersecurity',
    index: '11',
    title: 'Cybersecurity & Data Protection',
    category: 'Enterprise & Security',
    summary:
      'Strengthen the security posture of your digital infrastructure with practical safeguards, backups, and access controls.',
    outcome: 'Security built into delivery',
    deliverables: [
      'SSL, access control and security configuration',
      'Backup and recovery planning',
      'Vulnerability review and update management',
      'Data access and application security practices',
    ],
  },
  {
    id: 'maintenance-support',
    index: '12',
    title: 'Maintenance, IT Support & Consulting',
    category: 'Enterprise & Security',
    summary:
      'Keep websites, applications, and cloud servers dependable with ongoing technical assistance and roadmap planning.',
    outcome: 'Support beyond launch',
    deliverables: [
      'Website, app and server maintenance',
      'Bug fixes, upgrades and performance tuning',
      'Technical support and issue resolution',
      'Technology roadmap and project consulting',
    ],
  },
  {
    id: 'it-consulting-devops',
    index: '13',
    title: 'IT Consulting & DevOps',
    category: 'Enterprise & Security',
    summary:
      'Plan, modernize, and operate engineering environments with repeatable CI/CD pipelines and container orchestration.',
    outcome: 'Modernize operations',
    deliverables: [
      'IT strategy and solution architecture',
      'DevOps, CI/CD and release automation',
      'Docker, Kubernetes and container platforms',
      'Infrastructure monitoring and cloud cost optimization',
    ],
  },
  {
    id: 'data-analytics-bi',
    index: '14',
    title: 'Data Analytics & Business Intelligence',
    category: 'Enterprise & Security',
    summary:
      'Transform operational and financial records into clear management dashboards and practical forecasting insights.',
    outcome: 'Make data useful',
    deliverables: [
      'Power BI and management dashboards',
      'Data integration and warehousing',
      'Sales, finance and operations reporting',
      'Predictive analytics and forecasting',
    ],
  },
  {
    id: 'qa-testing',
    index: '15',
    title: 'Software Testing & Quality Assurance',
    category: 'Software & Apps',
    summary:
      'Protect product reliability, performance, and user experience through disciplined manual and automated validation.',
    outcome: 'Quality at every release',
    deliverables: [
      'Manual and automated testing',
      'API, mobile and website testing',
      'Performance and load testing',
      'Defect tracking and release validation',
    ],
  },
  {
    id: 'advanced-tech',
    index: '16',
    title: 'Advanced Technology & Innovation',
    category: 'Cloud & Web',
    summary:
      'Evaluate emerging technologies through focused prototypes, industrial architectures, and quantum readiness consulting.',
    outcome: 'Explore emerging technology',
    deliverables: [
      'Blockchain and smart contract solutions',
      'IoT and connected device applications',
      'Digital twin and industrial software concepts',
      'Quantum computing research and readiness consulting',
    ],
  },
];

export const AI_SOLUTIONS: AISolutionItem[] = [
  {
    id: 'ai-chatbots',
    index: '01',
    title: 'AI Chatbots & Virtual Assistants',
    category: 'Conversational & Agents',
    summary:
      'Conversational assistants for websites, apps, and internal teams that answer questions and guide users smoothly.',
    deliverables: [
      'Website and customer support chatbots',
      'Product, service and FAQ assistants',
      'Multilingual experiences where supported',
      'Human handover for complex enquiries',
    ],
    featured: true,
  },
  {
    id: 'ai-voice-agents',
    index: '02',
    title: 'AI Voice Agents',
    category: 'Conversational & Agents',
    summary:
      'Voice-based assistants for inbound enquiry handling and consent-led outbound scheduling workflows.',
    deliverables: [
      'Call answering and enquiry qualification',
      'Appointment and callback workflows',
      'Speech-to-text and call summaries',
      'Consent, disclosure and escalation controls',
    ],
  },
  {
    id: 'ai-workflow-automation',
    index: '03',
    title: 'AI Workflow & Process Automation',
    category: 'Conversational & Agents',
    summary:
      'Reduce repetitive manual work by connecting AI models directly to business applications and human approval steps.',
    deliverables: [
      'Lead capture, classification and routing',
      'Email and document workflow assistance',
      'Task creation, reminders and summaries',
      'Human approval for important actions',
    ],
  },
  {
    id: 'custom-ai-copilots',
    index: '04',
    title: 'Custom AI Software & Copilots',
    category: 'GenAI & Enterprise',
    summary:
      'Embed role-based AI copilots inside your web portals, internal tools, CRM, ERP, and SaaS products.',
    deliverables: [
      'Role-based employee copilots',
      'Natural-language search and reporting',
      'AI features in CRM, ERP and SaaS products',
      'Model and API integration',
    ],
  },
  {
    id: 'predictive-analytics',
    index: '05',
    title: 'Business Intelligence & Predictive Analytics',
    category: 'Analytics & Vision',
    summary:
      'Use historical and operational data to recognize trends, anticipate demand, and support disciplined planning.',
    deliverables: [
      'Demand and sales forecasting',
      'Customer and churn analysis',
      'Inventory and resource planning insights',
      'Dashboards, alerts and scenario analysis',
    ],
  },
  {
    id: 'document-ai',
    index: '06',
    title: 'Document AI & Knowledge Assistants',
    category: 'GenAI & Enterprise',
    summary:
      'Search, summarize, and extract structured fields from approved business policies, invoices, and knowledge libraries.',
    deliverables: [
      'Document classification and data extraction',
      'Search across policies and knowledge bases',
      'Invoice and form processing assistance',
      'Source-linked answers and review queues',
    ],
  },
  {
    id: 'ai-sales-marketing',
    index: '07',
    title: 'AI Sales & Marketing Intelligence',
    category: 'Analytics & Vision',
    summary:
      'Support revenue teams with structured research, lead prioritization, and query-level customer insights.',
    deliverables: [
      'Lead scoring and segmentation suggestions',
      'Campaign and content drafting assistance',
      'Customer query insights',
      'Sales summaries and follow-up suggestions',
    ],
  },
  {
    id: 'recommendation-engines',
    index: '08',
    title: 'Recommendation & Personalization Engines',
    category: 'Analytics & Vision',
    summary:
      'Help digital commerce and content platforms surface relevant products, services, and tailored user journeys.',
    deliverables: [
      'Product and service recommendations',
      'Personalized discovery experiences',
      'Customer preference analysis',
      'Recommendation performance measurement',
    ],
  },
  {
    id: 'computer-vision',
    index: '09',
    title: 'Computer Vision & Image AI',
    category: 'Analytics & Vision',
    summary:
      'Apply image and video analysis for visual search, quality inspection, and document recognition with human review.',
    deliverables: [
      'Image classification and visual search',
      'Quality inspection support',
      'Object and document image recognition',
      'Human review for critical decisions',
    ],
  },
  {
    id: 'ai-fintech-risk',
    index: '10',
    title: 'AI for FinTech & Risk Operations',
    category: 'Analytics & Vision',
    summary:
      'Decision-support tools for financial workflows built with audit trails, compliance awareness, and human oversight.',
    deliverables: [
      'Transaction pattern and anomaly alerts',
      'Document and application processing',
      'Risk indicators and case prioritization',
      'Audit trails and explainable review steps',
    ],
  },
  {
    id: 'ai-retail-agri',
    index: '11',
    title: 'AI for Retail, E-commerce & Agriculture',
    category: 'Analytics & Vision',
    summary:
      'Improve product discovery, replenishment forecasting, and supplier visibility across retail and agri-tech chains.',
    deliverables: [
      'Demand and replenishment forecasts',
      'Shopping assistants and product search',
      'Price and assortment insights',
      'Farm, supplier and delivery planning support',
    ],
  },
  {
    id: 'ai-strategy-governance',
    index: '12',
    title: 'AI Strategy, Integration & Governance',
    category: 'GenAI & Enterprise',
    summary:
      'Start from a clear business case and deploy artificial intelligence responsibly with privacy and evaluation controls.',
    deliverables: [
      'AI opportunity assessment and roadmap',
      'Proof of concept and model evaluation',
      'Privacy, access and data governance planning',
      'Monitoring, quality checks and ongoing tuning',
    ],
  },
  {
    id: 'genai-llm',
    index: '13',
    title: 'Generative AI & LLM Applications',
    category: 'GenAI & Enterprise',
    summary:
      'Design and ship applications using large language models with structured prompts, safety rules, and access controls.',
    deliverables: [
      'LLM integration and model selection',
      'Custom GPT-style assistants',
      'Prompt design and evaluation',
      'Enterprise access and safety controls',
    ],
    featured: true,
  },
  {
    id: 'rag-search',
    index: '14',
    title: 'RAG & Enterprise Knowledge Search',
    category: 'GenAI & Enterprise',
    summary:
      'Ground AI assistants in your approved internal documents using permission-aware semantic retrieval and citations.',
    deliverables: [
      'Retrieval-Augmented Generation (RAG)',
      'Document indexing and semantic search',
      'Source-linked answers',
      'Permission-aware knowledge access',
    ],
  },
  {
    id: 'multi-agent-ai',
    index: '15',
    title: 'Multi-Agent AI Systems',
    category: 'Conversational & Agents',
    summary:
      'Coordinate specialized AI agents across multi-step operational workflows with clear checkpoints and audit logging.',
    deliverables: [
      'Agent orchestration and task routing',
      'Tool and API integrations',
      'Human approval checkpoints',
      'Monitoring, testing and audit logs',
    ],
  },
  {
    id: 'mlops',
    index: '16',
    title: 'AI Model Deployment & MLOps',
    category: 'GenAI & Enterprise',
    summary:
      'Operate production AI workloads with repeatable deployments, quality evaluation, latency visibility, and cost tracking.',
    deliverables: [
      'Model hosting and deployment',
      'Evaluation and monitoring',
      'Version and prompt management',
      'Usage, latency and cost reporting',
    ],
  },
];

export const AI_DELIVERY_STAGES: DeliveryStage[] = [
  {
    index: '01',
    title: 'Discover',
    description: 'Understand business goals, end users, available data, and compliance constraints.',
  },
  {
    index: '02',
    title: 'Design',
    description: 'Define the target use case, technical architecture, and human-in-the-loop safeguards.',
  },
  {
    index: '03',
    title: 'Build & Test',
    description: 'Develop integrations, benchmark response quality, and validate outputs against real scenarios.',
  },
  {
    index: '04',
    title: 'Deploy & Improve',
    description: 'Launch into production, train teams, monitor usage, and refine accuracy over time.',
  },
];

export const AI_PRODUCTS: ProductItem[] = [
  {
    id: 'quantumdesk-ai',
    index: '01',
    name: 'QuantumDesk AI',
    category: 'Productivity Assistant',
    summary:
      'An AI business assistant that answers team questions, drafts content, summarizes notes, and streamlines routine work.',
    highlights: [
      'Business knowledge assistant',
      'Document and content drafting',
      'Team access and usage controls',
    ],
  },
  {
    id: 'leadflow-ai',
    index: '02',
    name: 'LeadFlow AI',
    category: 'Sales & Lead Management',
    summary:
      'Capture, qualify, and organize enquiries while recommending timely follow-ups across your sales pipeline.',
    highlights: [
      'Lead capture and qualification',
      'Follow-up reminders and summaries',
      'CRM pipeline integration',
    ],
  },
  {
    id: 'voiceconnect-ai',
    index: '03',
    name: 'VoiceConnect AI',
    category: 'Voice Automation',
    summary:
      'AI voice and conversational agents that handle routine enquiries and route complex calls to the right team.',
    highlights: [
      'Inbound enquiry assistant',
      'Appointment and callback workflows',
      'Human handover options',
    ],
  },
  {
    id: 'documind-ai',
    index: '04',
    name: 'DocuMind AI',
    category: 'Document Intelligence',
    summary:
      'Search, summarize, and extract structured facts from approved internal documents and knowledge repositories.',
    highlights: [
      'Document Q&A and summaries',
      'Knowledge-base search',
      'Access permissions and source references',
    ],
  },
  {
    id: 'insightiq-ai',
    index: '05',
    name: 'InsightIQ AI',
    category: 'Analytics & Intelligence',
    summary:
      'Turn operational records into clear KPI dashboards, plain-language questions, and decision-support insights.',
    highlights: [
      'Business KPI dashboards',
      'Trend and performance analysis',
      'Forecasting where suitable data exists',
    ],
  },
  {
    id: 'workflowpilot-ai',
    index: '06',
    name: 'WorkflowPilot AI',
    category: 'Business Automation',
    summary:
      'Connect business applications and automate repeatable processes with approval checkpoints and audit logs.',
    highlights: [
      'Workflow and task automation',
      'System and API integrations',
      'Human approval and audit trail',
    ],
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter-ai',
    audience: 'For individuals & small teams',
    name: 'Starter AI',
    monthlyPriceInr: 1999,
    annualMonthlyInr: 1699,
    ctaLabel: 'Enquire About Starter',
    features: [
      'One selected AI product',
      'Up to 3 user accounts',
      'Basic setup and onboarding',
      'Standard email support',
      'Usage limits based on product',
    ],
  },
  {
    id: 'business-ai',
    audience: 'Recommended for growing businesses',
    name: 'Business AI',
    monthlyPriceInr: 4999,
    annualMonthlyInr: 4249,
    ctaLabel: 'Enquire About Business',
    featured: true,
    features: [
      'One or more selected AI products',
      'Up to 10 user accounts',
      'Workflow and CRM integrations',
      'Usage and activity reports',
      'Priority support',
    ],
  },
  {
    id: 'enterprise-ai',
    audience: 'For larger organizations',
    name: 'Enterprise AI',
    monthlyPriceInr: null,
    annualMonthlyInr: null,
    ctaLabel: 'Request Enterprise Quote',
    features: [
      'Multiple products and departments',
      'Custom users, roles and permissions',
      'Private integrations and deployment options',
      'Security and governance planning',
      'Dedicated support agreement',
    ],
  },
];

export const ENGAGEMENT_PLANS: EngagementPlan[] = [
  {
    id: 'starter-engagement',
    name: 'Starter',
    summary: 'For individuals, founders, and new businesses building their digital foundation.',
    ctaLabel: 'Request Quote',
    features: [
      'Essential website or digital setup',
      'Domain, hosting and core integrations',
      'Mobile-responsive foundation',
      'Launch guidance and handover',
    ],
  },
  {
    id: 'growth-engagement',
    name: 'Growth',
    summary: 'For growing teams ready to automate operations and expand customer acquisition.',
    ctaLabel: 'Request Quote',
    featured: true,
    features: [
      'Advanced website, e-commerce or app features',
      'CRM, workflow automation and integrations',
      'SEO and conversion tracking readiness',
      'Ongoing optimization and technical support',
    ],
  },
  {
    id: 'enterprise-engagement',
    name: 'Enterprise',
    summary: 'For established organizations with multi-system software and AI requirements.',
    ctaLabel: 'Request Quote',
    features: [
      'Custom software, SaaS and AI implementations',
      'Cloud architecture and security governance',
      'Dedicated delivery and QA validation',
      'Tailored SLA and support agreement',
    ],
  },
];

export const INDUSTRIES: string[] = [
  'Banking & Financial Services',
  'Real Estate',
  'Agriculture & Agri-Tech',
  'E-commerce & Retail',
  'Healthcare',
  'Education',
  'Manufacturing',
  'Hospitality',
  'Logistics & Transportation',
  'Startups & Enterprises',
];

export const PORTFOLIO_TRACKS: PortfolioTrack[] = [
  {
    index: '01',
    title: 'Web & E-commerce Projects',
    scope: 'Digital Presence · Storefronts',
    description:
      'Corporate websites, online stores, booking experiences, and conversion-focused landing architectures designed for desktop and mobile audiences.',
    examples: [
      'Multi-language corporate portals',
      'Online product catalogs & checkout flows',
      'Booking, enquiry & CRM-integrated sites',
    ],
  },
  {
    index: '02',
    title: 'AI & Automation Projects',
    scope: 'ADITYA AI TECH WORLD · Operations',
    description:
      'Conversational assistants, internal knowledge search, lead routing workflows, and practical decision-support automations built with human oversight.',
    examples: [
      'Customer FAQ & enquiry assistants',
      'Document Q&A & policy search tools',
      'Automated lead qualification pipelines',
    ],
  },
  {
    index: '03',
    title: 'Apps & SaaS Platforms',
    scope: 'Mobile · Enterprise Software',
    description:
      'Android and iOS applications, multi-tenant SaaS products, CRM dashboards, and custom operational software engineered to scale cleanly.',
    examples: [
      'Field-service & franchise mobile apps',
      'Sales CRM & inventory management portals',
      'Subscription billing & analytics platforms',
    ],
  },
];

export const PORTAL_MODULES: PortalModule[] = [
  {
    index: '01',
    title: 'My Services & Infrastructure',
    description:
      'Central view for active services, domain and hosting configurations, cloud server health, renewals, and change requests.',
    capabilities: ['Active domains & DNS status', 'Cloud server renewal tracking', 'Configuration change requests'],
  },
  {
    index: '02',
    title: 'Projects & Deliverables',
    description:
      'Monitor website, mobile app, and custom software milestones, design approvals, shared files, and delivery schedules.',
    capabilities: ['Milestone & timeline tracking', 'Deliverable review & sign-off', 'Shared project documentation'],
  },
  {
    index: '03',
    title: 'Subscriptions & Billing',
    description:
      'Manage active AI product subscriptions, service retainers, GST invoices, payment history, and renewal reminders.',
    capabilities: ['AI plan & seat management', 'Invoice & payment archive', 'Automated renewal reminders'],
  },
  {
    index: '04',
    title: 'Support Tickets',
    description:
      'Submit structured technical requests, share supporting attachments, monitor response times, and audit past resolutions.',
    capabilities: ['Priority ticket submission', 'Response & resolution history', 'Direct escalation tracking'],
  },
];

export const CRM_PILLARS: PortalModule[] = [
  {
    index: '01',
    title: 'Lead Capture',
    description:
      'Structured enquiry intake across service and product pages capturing contact details, country, target service, budget, and brief.',
    capabilities: ['Service-specific intake forms', 'Global country & currency support', 'Validation & duplicate checks'],
  },
  {
    index: '02',
    title: 'Sales Follow-up',
    description:
      'Assign enquiries to the right account lead, track stage progression, schedule reminders, and manage proposals and conversion records.',
    capabilities: ['Owner assignment & stage tracking', 'Follow-up schedules & notes', 'Quotation & outcome logging'],
  },
  {
    index: '03',
    title: 'Connected Enquiries',
    description:
      'Bridge web enquiry forms with WhatsApp initiation, email notifications, and automated acknowledgements once backend services are connected.',
    capabilities: ['Direct WhatsApp message routing', 'Email alert notifications', 'Instant enquiry confirmation'],
  },
];

export const REFERRAL_SERVICE_OPTIONS: string[] = [
  'Domain Registration & Web Hosting',
  'Cloud Servers & Infrastructure',
  'Website Development',
  'Android & iOS App Development',
  'AI Agents & AI Software',
  'Digital Marketing',
  'Social Media Management',
  'CRM, ERP & SaaS Development',
  'Website Maintenance & Support',
  'Business Automation & Consulting',
];
