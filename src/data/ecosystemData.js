// Centralized NeoMinds Ecosystem Content & Verified Project Data
import {
  HOW_IT_WORKS_STEPS,
  COLLEGES,
  PROGRAMS,
  PROJECTS,
  SKILL_ASSESSMENT_DATA,
  INTERNSHIPS,
  PIPELINE_STEPS,
  SUCCESS_STORIES,
  EVENTS,
  CAMPUS_PROGRAM_STEPS,
  AMBASSADOR_PERKS,
  INDUSTRY_BENEFITS,
} from './mockData';

export const VERIFIED_CONTACT = {
  email: 'contact@neominds.dev',
  phoneDisplay: '+91 95156 54804',
  phoneHref: 'tel:+919515654804',
  whatsappHref: 'https://wa.me/919515654804',
  location: 'Hyderabad, Telangana, India',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/neomindstechhub' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/neomindstechhub/' },
    { label: 'GitHub', href: 'https://github.com/neomindstechhub/' },
    { label: 'X', href: 'https://x.com/neomindstechhub?s=21&t=HaLOiLRi2Pa_gMxFsf6nhQ' },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/people/Neominds-Tech-Hub/61584792628834/?mibextid=wwXIfr&rdid=StOw7BygvxqENqkW&share_url=https%253A%252F%252Fwww.facebook.com%252Fshare%252F1ZwEum2jis%252F%253Fmibextid%253DwwXIfr',
    },
  ],
};

export const PROGRAM_DETAILS = PROGRAMS.map((p) => {
  const slug = p.id;
  const detailsBySlug = {
    'ai-automation': {
      audience: 'Engineering students, aspiring AI builders, and technical learners who want to design real workflow automations and agentic pipelines.',
      objectives: [
        'Understand prompt engineering, structured JSON outputs, and LLM system constraints.',
        'Build automated multi-step pipelines in n8n using webhooks, REST APIs, and relational stores.',
        'Implement vector search and RAG memory patterns for production-grade AI assistants.',
      ],
      assignments: [
        'Structured-output prompt classifier with schema validation',
        'Multi-node n8n webhook + Supabase CRM automation workflow',
        'RAG assistant backed by vector search and tool calling',
      ],
      capstone: 'Enterprise AI Lead Qualifier — automated intake, LLM evaluation, database sync, and live test verification.',
      eligibility: 'Open to undergraduate and graduate students; basic familiarity with logic and APIs is helpful.',
      faqs: [
        { q: 'Do I need prior AI/ML research experience?', a: 'No. The track starts with practical prompt mechanics and API workflows before advancing to RAG and autonomous agents.' },
        { q: 'What tools are covered?', a: 'n8n, OpenAI, LangChain, Pinecone, Make, and REST APIs.' },
      ],
    },
    'digital-marketing': {
      audience: 'Students interested in quantitative growth marketing, paid acquisition analytics, conversion optimization, and AI-assisted creative workflows.',
      objectives: [
        'Design offer positioning and conversion funnels grounded in user psychology.',
        'Configure and analyze paid search and social acquisition campaigns.',
        'Build attribution tracking and A/B experiments in Google Analytics 4.',
      ],
      assignments: [
        'Landing page conversion audit and copy framework',
        'Meta & Google Search campaign structure with budget guardrails',
        'GA4 event tracking and ROAS reporting dashboard',
      ],
      capstone: 'Live Growth Campaign & Attribution Audit — end-to-end funnel design, event instrumentation, and ROAS review.',
      eligibility: 'Open to all college students across technical and management streams.',
      faqs: [
        { q: 'Is this purely theoretical marketing?', a: 'No. Modules focus on measurable funnels, analytics instrumentation, and conversion testing.' },
        { q: 'Which platforms are used?', a: 'Google Ads, Meta Business Suite, Google Analytics 4, Ahrefs, and Figma.' },
      ],
    },
    'web-software': {
      audience: 'Students with foundational programming knowledge ready to ship accessible, production-grade fullstack web applications.',
      objectives: [
        'Architect modular React interfaces with clean state management and responsive design.',
        'Design relational PostgreSQL schemas, authentication flows, and REST/GraphQL APIs.',
        'Deploy fullstack Next.js applications with CI/CD pipelines and Docker containers.',
      ],
      assignments: [
        'Component library & interactive state-driven frontend module',
        'Relational database schema with Prisma ORM and authenticated API endpoints',
        'Server-rendered Next.js feature with caching and deployment',
      ],
      capstone: 'Multi-Tenant SaaS Application — role-based access control, billing integration, CI/CD, and Dockerized deployment.',
      eligibility: 'Recommended for intermediate learners familiar with HTML, CSS, JavaScript, and Git basics.',
      faqs: [
        { q: 'What stack is taught?', a: 'React, Next.js, TypeScript, Node.js, PostgreSQL, Tailwind CSS, and Docker.' },
        { q: 'Do students deploy live code?', a: 'Yes, every capstone is hosted live with a public GitHub repository for mentor and partner review.' },
      ],
    },
    'emerging-technology': {
      audience: 'Advanced students exploring edge AI, IoT hardware gateways, real-time telemetry, and distributed cloud systems.',
      objectives: [
        'Implement edge communication protocols including MQTT and WebSockets.',
        'Run lightweight quantized neural inference models on edge hardware.',
        'Stream and monitor real-time sensor telemetry into cloud ingestion pipelines.',
      ],
      assignments: [
        'MQTT telemetry publisher/subscriber gateway simulation',
        'Quantized ONNX/TFLite inference benchmark on edge device',
        'Real-time WebSocket event monitor and alert trigger',
      ],
      capstone: 'Smart Campus Environmental Monitor — hardware sensor assembly, cloud ingestion, and real-time alert engine.',
      eligibility: 'Recommended for advanced students comfortable with Python, Linux, and networking fundamentals.',
      faqs: [
        { q: 'What technologies are covered?', a: 'Python, TensorFlow Lite, Raspberry Pi, MQTT, WebSockets, and AWS IoT.' },
        { q: 'How is work evaluated?', a: 'Through working telemetry pipelines, architecture reviews, and capstone demonstrations.' },
      ],
    },
  };

  const extra = detailsBySlug[slug] || {};
  return {
    ...p,
    slug,
    detailPath: `/programs/${slug}`,
    ...extra,
  };
});

export const DETAILED_PROJECTS = [
  {
    slug: 'resume-screener',
    number: '01',
    category: 'AI & Automation',
    subCategory: 'HR & Recruitment',
    title: 'Resume Screener — Fit Scores & Red Flags in Seconds',
    shortDesc: 'Autonomous n8n pipeline: Gmail intake, Groq AI evaluation against live Sheets rubric, and automatic Teamwork task generation.',
    problem: 'When hundreds of resumes flood a hiring inbox, manual screening creates multi-day bottlenecks and inconsistent evaluations.',
    solution: 'An autonomous recruitment pipeline where Gmail triggers intake, Groq AI evaluates candidates against a live Google Sheets rubric, Teamwork receives a structured PDF dossier, and HR gets an instant Fit Score briefing.',
    image: '/proj1.png',
    tech: ['HR Tech', 'Automation', 'Groq LPU', 'Resume Screening', 'Google Sheets', 'n8n', 'Teamwork API'],
    architecture: [
      'Gmail Webhook Trigger: Ingests incoming candidate attachments and resumes.',
      'Data Extraction & Formatting: Parses contact info, education, and career milestones.',
      'Live Rubric Sync: Fetches target role requirements directly from active Google Sheets.',
      'Groq LPU Reasoning: Evaluates candidate fit, scoring strengths and red flags.',
      'Teamwork API Integration: Provisions task cards with attached briefing dossier.',
    ],
    metrics: [
      { label: 'Evaluation Speed', value: '< 3s', desc: 'From inbox intake to briefing' },
      { label: 'Pipeline Automation', value: '100%', desc: 'Zero manual data entry' },
      { label: 'Scoring Accuracy', value: 'Objective', desc: 'Custom rubric-weighted evaluation' },
    ],
    team: 'NeoMinds Engineering Cohort',
    repoUrl: 'https://github.com/neomindstechhub/',
  },
  {
    slug: 'mindspace-ai',
    number: '02',
    category: 'AI & Automation',
    subCategory: 'Mental Wellness',
    title: 'Mindspace.ai: 24/7 AI Companion (TARA) for Mental Wellness',
    shortDesc: 'PWA combining ultra-low-latency AI voice calling and text chat with TARA, mental health assessments, and Cal.com booking.',
    problem: 'Accessing timely, compassionate mental wellness support and structured self-assessments outside clinic hours is difficult for students.',
    solution: 'A Progressive Web App combining real-time streaming voice calling and text chat with TARA, six vetted mental health assessments (including GAD-7 and PHQ-9), licensed therapist scheduling via Cal.com, and Razorpay minute management.',
    image: '/proj2.png',
    tech: ['Mental Wellness', 'Voice AI', 'TARA', 'ElevenLabs API', 'Cal.com', 'Razorpay', 'PWA', 'React'],
    architecture: [
      'ElevenLabs Real-time Streaming: Bi-directional low-latency voice synthesis.',
      'TARA Conversational Agent: Grounded in cognitive behavioral wellness methodologies.',
      'Interactive Assessments: Self-administered evaluations with personalized insights.',
      'Cal.com API Scheduling: Booking handoff with licensed therapists.',
      'Razorpay Minute Wallet: Pay-as-you-go micro-transactions for voice usage.',
    ],
    metrics: [
      { label: 'Voice Latency', value: '< 400ms', desc: 'Real-time conversational streaming' },
      { label: 'Clinical Screens', value: '6 Vetted', desc: 'Diagnostic health assessments' },
      { label: 'Therapist Hand-off', value: 'Direct', desc: 'Cal.com scheduling integration' },
    ],
    team: 'Zain Atif Khan & NeoMinds Cohort',
    repoUrl: 'https://github.com/neomindstechhub/',
  },
  {
    slug: 'incstores-analytics',
    number: '03',
    category: 'Software & Analytics',
    subCategory: 'E-Commerce / Analytics',
    title: 'IncStores: 360° E-commerce Analytics & AI Queries',
    shortDesc: 'Single pane of glass BI dashboard: revenue, orders, inventory, and natural-language AI queries via an in-app Groq chatbot.',
    problem: 'High-volume e-commerce teams struggle with fragmented spreadsheets across MySQL and Magento schemas when investigating margin drops.',
    solution: 'A 360° intelligence dashboard connected to live MySQL and Magento schemas with an integrated Groq-powered natural-language SQL chatbot that generates instant charts and data tables.',
    image: '/proj3.png',
    tech: ['E-commerce', 'Analytics', 'BI Dashboard', 'MySQL', 'Magento', 'Groq AI', 'React', 'TypeScript', 'Node.js'],
    architecture: [
      'MySQL Connectors: Synchronization with Magento and IncStores data schemas.',
      'Conversational AI Agent: Groq LPU translates natural language into SQL queries.',
      'Visualization Suite: Multi-series revenue vs order timelines and margin breakdowns.',
      'Custom SKU Filtering: Granular date range selectors and customer segmentation.',
      'Automated Anomaly Detection: Alerts for dips in conversion or inventory levels.',
    ],
    metrics: [
      { label: 'Query Turnaround', value: '10x Faster', desc: 'Conversational SQL via Groq' },
      { label: 'Data Freshness', value: 'Real-Time', desc: 'Live MySQL & Magento synchronization' },
      { label: 'Reporting Systems', value: 'Unified', desc: 'Replaces 5 disparate spreadsheets' },
    ],
    team: 'Md Shezan Ahmed, Syeda Sidra Fatima & Team',
    repoUrl: 'https://github.com/neomindstechhub/',
  },
  {
    slug: 'project-buddy',
    number: '04',
    category: 'AI & Automation',
    subCategory: 'Enterprise AI / RAG',
    title: 'Project Buddy: AI That Knows Your Drive, Jira & Slack',
    shortDesc: 'Enterprise RAG assistant in Slack searching Google Drive, Jira & Confluence to return cited answers in 1–2 seconds.',
    problem: 'Locating institutional knowledge scattered across project docs, Confluence pages, and Jira epics wastes 15–30 minutes per inquiry.',
    solution: 'A Slack assistant powered by Google Vertex AI RAG that indexes Google Drive, Jira issues, and Confluence documentation to return cited answers inside Slack within 1–2 seconds.',
    image: '/proj4.png',
    tech: ['Enterprise AI', 'RAG', 'Slack Bot', 'Vertex AI', 'Google Drive', 'Jira', 'Confluence', 'Node.js'],
    architecture: [
      'Slack Bolt SDK: Native interactive bot commands and conversational threads.',
      'Google Vertex AI RAG: High-dimensional semantic embeddings and enterprise vector search.',
      'Live Document Connectors: Delta indexing of Drive, Jira Epics, and Confluence.',
      'Permission Scopes: Role-based document access controls.',
    ],
    metrics: [
      { label: 'Search Latency', value: '< 2s', desc: 'Sub-second vector retrieval' },
      { label: 'Knowledge Scope', value: '47+ Repos', desc: 'Drive, Jira, Confluence, Slack' },
      { label: 'Time Saved', value: '90%', desc: 'Per technical architecture inquiry' },
    ],
    team: 'Syed Muneer Uddin, Mohd Khadar & Team',
    repoUrl: 'https://github.com/neomindstechhub/',
  },
  ...PROJECTS.map((p) => {
    const slugMap = {
      '01': 'ai-lead-automation-system',
      '02': 'autonomous-campus-placement-bot',
      '03': 'multi-tenant-college-event-hub',
      '04': 'performance-marketing-analytics-suite',
    };
    const catMap = {
      'AI & Automation': 'AI & Automation',
      'Web & Software': 'Web & Applications',
      'Digital Marketing': 'Software & Analytics',
    };
    return {
      slug: slugMap[p.id] || `project-${p.id}`,
      number: `0${Number(p.id) + 4}`.slice(-2),
      category: catMap[p.category] || p.category,
      subCategory: p.category,
      title: p.title,
      shortDesc: p.tagline,
      problem: p.tagline,
      solution: p.description,
      image: null,
      tech: p.tech,
      architecture: (p.workflowSteps || []).map((w) => `${w.step}: ${w.detail}`),
      metrics: [{ label: 'Reported Outcome', value: 'Verified', desc: p.impact }],
      team: p.author,
      repoUrl: p.repoUrl,
      demoUrl: p.demoUrl,
    };
  }),
];

export const ECOSYSTEM_FAQS = {
  programs: [
    {
      q: 'What makes NeoMinds programs different from standard classroom courses?',
      a: 'Every track focuses on practical tool mastery, production architectures, and deployable capstone projects evaluated against real engineering criteria rather than rote textbook exams.',
    },
    {
      q: 'How do students demonstrate what they learned?',
      a: 'Participants complete hands-on assignments and a capstone project with live repositories and demos that feed directly into their NeoMinds qualification profile.',
    },
    {
      q: 'Are there prerequisites to enroll?',
      a: 'Foundational tracks such as Digital Marketing and AI & Automation welcome beginners, while Web & Software and Emerging Technology recommend prior programming familiarity.',
    },
  ],
  campus: [
    {
      q: 'How does a college establish a NeoMinds Campus Chapter?',
      a: 'College leadership or student leaders submit an enquiry, complete a discovery discussion, formalize collaboration, and appoint student ambassadors to run on-campus build sprints.',
    },
    {
      q: 'Is there a barrier for colleges to partner?',
      a: 'As documented in our campus partnership flow, academic collaboration begins with a discovery session and formal MoU alignment with zero fee barrier.',
    },
    {
      q: 'What do Campus Ambassadors do?',
      a: 'Ambassadors coordinate technical workshops, hackathons, peer build squads, and student onboarding for diagnostic skill assessments on their campus.',
    },
  ],
  internships: [
    {
      q: 'Does completing a program guarantee an internship or job?',
      a: 'No. Training and project builds prepare your portfolio and qualify you for evaluation, while internship shortlisting and hiring decisions depend on assessment performance, project review, and partner interviews.',
    },
    {
      q: 'How does the 5-Gate Internship Qualification work?',
      a: 'Candidates move through Apply (profile + portfolio), Assess (diagnostic skill benchmark), Shortlist (project review), Interview (technical discussion), and Internship placement.',
    },
    {
      q: 'What is the difference between training, project experience, and internship eligibility?',
      a: 'Training builds practical tool fluency; project experience produces verified GitHub repositories and live demos; internship eligibility is earned by passing diagnostic benchmarks and technical project reviews.',
    },
  ],
};

export {
  HOW_IT_WORKS_STEPS,
  COLLEGES,
  PROGRAMS,
  PROJECTS,
  SKILL_ASSESSMENT_DATA,
  INTERNSHIPS,
  PIPELINE_STEPS,
  SUCCESS_STORIES,
  EVENTS,
  CAMPUS_PROGRAM_STEPS,
  AMBASSADOR_PERKS,
  INDUSTRY_BENEFITS,
};
