// ─── TypeScript Interfaces ────────────────────────────────────────────────────

/** Names of the site's icons (Heroicons, mapped in components/Icon). */
export type IconName =
  | 'agent'
  | 'ai'
  | 'award'
  | 'badge'
  | 'cloud'
  | 'code'
  | 'dashboard'
  | 'duplicate'
  | 'education'
  | 'escalation'
  | 'platform'
  | 'support'
  | 'survey'
  | 'terminal';

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  resumePath: string;
  cvPath: string;
  about: string[];
  careerJourney: { title: string; period: string }[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  responsibilities: string[];
  resumeBullets: string[];
  startDate: string;
  endDate: string | null;
  techStack: string[];
}

export interface SkillCategory {
  title: string;
  icon: IconName;
  skills: string[];
  resumeSkills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CertificationItem {
  name: string;
  level: string;
  issuer?: string;
  /** Public verification page (e.g. Credly); shown as a "Verify" link when present. */
  url?: string;
}

export interface NavLink {
  id: number;
  link: string;
}

export interface AchievementItem {
  title: string;
  event: string;
  place: string;
  year: string;
  description: string;
}

export interface ProjectItem {
  icon: IconName;
  title: string;
  description: string;
  highlights: string[];
  problem: string;
  resumeSummary: string;
  evidenceNote: string;
  techStack: string[];
  status: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: 'Von Joefrey Orpia',
  title: 'Application Support Engineer · Google Cloud',
  email: 'orpiavonjoefrey@gmail.com',
  phone: '+63 917 167 1595',
  location: 'Taguig City, Philippines',
  linkedin: 'https://www.linkedin.com/in/vjorpia',
  github: 'https://github.com/vjel211',
  resumePath: '/resume', // Points to the ATS-friendly resume page
  cvPath: '/cv', // Points to the detailed CV page
  about: [
    "My journey has evolved from hands-on ATM systems maintenance to advanced enterprise application support, specializing in Google Cloud Platform. Starting with hardware troubleshooting and field service, I've transitioned to cloud infrastructure support, focusing on GCP billing, resource management, and platform optimization.",
    'What sets me apart is my ability to bridge technical complexities with business needs, implementing solutions that drive operational excellence. I excel at translating complex cloud billing inquiries into actionable insights and optimizing platform utilization to reduce costs while maintaining service quality.',
  ],
  careerJourney: [
    { title: 'Field service & hardware maintenance', period: '2015–2020' },
    { title: 'ATM operations & system monitoring', period: '2020–2022' },
    { title: 'E-commerce platform support', period: '2022–2025' },
    { title: 'Enterprise cloud platform support', period: '2025–Present' },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    company: 'Accenture',
    position: 'Application Support Engineer',
    location: 'Taguig City, Philippines',
    startDate: '2025-03',
    endDate: null,
    resumeBullets: [
      'Support enterprise applications and resolve GCP billing, usage, and access inquiries.',
      'Monitor system health and logs; collaborate with engineering teams on incident resolution.',
    ],
    responsibilities: [
      'Provide technical support for enterprise-level applications and system operations',
      'Analyze and resolve application issues to ensure stable performance',
      'Monitor system health, logs, and perform preventive maintenance to reduce downtime',
      'Support users with GCP billing, usage inquiries, and cost-related concerns',
      'Assist in utilization and maximization of GCP services, including resource visibility and platform capability support',
      'Apply IAM and resource management concepts when assisting with platform access inquiries',
      'Collaborate with engineering and product teams to maintain service quality',
    ],
    techStack: ['GCP', 'BigQuery', 'IAM', 'Cloud Monitoring', 'ITSM'],
  },
  {
    company: 'Concentrix',
    position: 'Senior Technical Support Analyst L2 SME',
    location: 'Philippines',
    startDate: '2022-09',
    endDate: '2025-03',
    resumeBullets: [
      'Supported Meta Shops onboarding, catalog feeds, Shopify integrations, and Dynamic Ads.',
      'Coordinated technical issue resolution with cross-functional partners.',
    ],
    responsibilities: [
      'Supported Meta Shops onboarding, catalog setup & third-party integrations',
      'Troubleshot Shopify & Dynamic Ads platform issues',
      'Ensured data feed accuracy and catalog system functionality',
      'Coordinated with cross-functional partners to enhance system reliability and customer experience',
    ],
    techStack: ['Shopify', 'Meta Graph API', 'Dynamic Ads', 'Catalogs', 'Zendesk'],
  },
  {
    company: 'Gilmore',
    position: 'ATM IT Specialist',
    location: 'Pampanga, Philippines',
    startDate: '2021-01',
    endDate: '2022-09',
    resumeBullets: ['Monitored ATM traffic and logs; coordinated incident resolution with field engineers.'],
    responsibilities: [
      'Monitored backend traffic, logs, and dispatch systems to support ATM availability',
      'Diagnosed real-time errors and coordinated resolutions with field engineers and clients',
      'Implemented preventive maintenance strategies to reduce service disruptions',
    ],
    techStack: ['ATM Systems', 'Log Analysis', 'Proactive Monitoring'],
  },
  {
    company: 'ATPI',
    position: 'ATM Teller',
    location: 'Pasig',
    startDate: '2020-04',
    endDate: '2020-12',
    resumeBullets: ['Managed ATM replenishment and troubleshot dispenser hardware and software.'],
    responsibilities: [
      'Managed cash loading and replenishment for ATM machines',
      'Performed troubleshooting of cash dispensers, software, and hardware components',
    ],
    techStack: ['Hardware Maintenance', 'Cash Management'],
  },
  {
    company: 'Gilmore',
    position: 'Field Services Engineer',
    location: 'Makati',
    startDate: '2015-09',
    endDate: '2020-02',
    resumeBullets: ['Maintained ATM hardware and investigated failures through root cause analysis.'],
    responsibilities: [
      'Conducted comprehensive ATM maintenance and hardware troubleshooting',
      'Performed root cause analysis on failures and implemented corrective actions',
    ],
    techStack: ['Network Troubleshooting', 'Root Cause Analysis', 'Field Engineering'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Google Cloud Platform',
    resumeSkills: ['Billing & usage analysis', 'IAM', 'Cloud Monitoring & Logging'],
    icon: 'cloud',
    skills: [
      'Billing Support & Usage Analysis',
      'IAM (Identity & Access Management)',
      'Resource Management',
      'Cloud Monitoring & Logging',
      'Platform Utilization & Service Optimization',
      'Cost Optimization Strategies',
    ],
  },
  {
    title: 'AI Agents & Gemini Enterprise',
    resumeSkills: [
      'Agent Development Kit (ADK)',
      'MCP & A2A',
      'Gemini Enterprise deployment',
      'Data stores & connectors',
    ],
    icon: 'agent',
    skills: [
      'Agent Development Kit (ADK)',
      'AI Agent Development',
      'Model Context Protocol (MCP) & Agent2Agent (A2A)',
      'Agent Memory Management',
      'Gemini Enterprise Deployment',
      'Identity Provider Configuration',
      'Data Stores & Connectors',
      'Integrating Existing Agents',
    ],
  },
  {
    title: 'AI-Assisted Development',
    resumeSkills: ['Claude', 'Antigravity', 'Codex', 'Gemini', 'Skills & subagents', 'AI CLI tools'],
    icon: 'terminal',
    skills: [
      'Claude',
      'Google Antigravity',
      'OpenAI Codex',
      'Gemini',
      'Agent Skills & Subagents',
      'AI Coding Tools in the CLI',
    ],
  },
  {
    title: 'Technical Support',
    resumeSkills: ['Incident management', 'Root cause analysis', 'SLA-driven operations'],
    icon: 'support',
    skills: [
      'E-commerce Technical Support',
      'Network & System Troubleshooting',
      'Incident & Problem Management',
      'SLA-driven Support Operations',
      'Root Cause Analysis',
      'Field Service Coordination',
    ],
  },
  {
    title: 'Platforms / Systems',
    resumeSkills: ['Salesforce', 'Meta Commerce', 'Shopify', 'ATM systems', 'ITSM'],
    icon: 'platform',
    skills: [
      'Salesforce (CRM)',
      'Meta Commerce (Shops, Catalog, Dynamic Ads)',
      'Shopify Integration',
      'ATM Hardware, Software & Network Systems',
      'ITSM Tools',
      'Google Cloud Console',
      'Google Workspace',
    ],
  },
  {
    title: 'Development & Automation',
    resumeSkills: [
      'Apps Script',
      'Salesforce integration',
      'Google Chat API & webhooks',
      'React',
      'Firebase',
      'Gemini API',
    ],
    icon: 'code',
    skills: [
      'Google Apps Script',
      'Salesforce Integration',
      'Google Chat API & Webhooks',
      'React & Tailwind CSS',
      'Firebase & Node.js',
      'Gemini API Integrations',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'AMA University',
    period: 'Aug 2025 - Present',
    status: 'In Progress',
  },
];

export const certifications: CertificationItem[] = [
  {
    name: 'Gemini Enterprise Agent Development',
    level: 'Certified Partner Specialist (Advanced)',
    issuer: 'Google Cloud',
  },
  {
    name: 'Gemini Enterprise Deployment',
    level: 'Certified Partner Specialist (Advanced)',
    issuer: 'Google Cloud',
  },
  {
    name: 'Lean Six Sigma',
    level: 'Yellow Belt Certified',
  },
  {
    name: 'Civil Service Eligibility',
    level: 'Professional Level',
    issuer: 'Civil Service Commission',
  },
];

export const achievements: AchievementItem[] = [
  {
    title: '4th Place Winner',
    event: 'Google X Accenture AI (Agenticon) Hackathon',
    place: 'Philippines',
    year: '2026',
    description:
      'Competed against diverse tech talents to build innovative AI-driven solutions using Google Cloud Gemini API.',
  },
];

export const projects: ProjectItem[] = [
  {
    icon: 'dashboard',
    title: 'Centralized Dashboard for Support Team',
    resumeSummary: 'Internal dashboard consolidating support snippets, notes, schedules, and metrics.',
    problem:
      'Frontline support workflows span snippets, notes, schedules, and performance information across multiple tools.',
    evidenceNote: 'Internal-use project. Public demo and source code are not linked.',
    description:
      'A comprehensive internal tool designed for frontline agents to consolidate essential workflow components into a single interface.',
    highlights: [
      'Tailor-fit integration of snippets, notes, and schedules',
      'Real-time metrics tracking for performance monitoring',
      'Consolidated access to tools used in support workflows',
      'Custom-built to align with specific organizational SOPs',
    ],
    techStack: ['React.js', 'Firebase', 'Node.js', 'Tailwind CSS'],
    status: 'Deployed / Internal Use',
  },
  {
    icon: 'ai',
    title: 'Agent AI Bot Assistant',
    resumeSummary: 'AI assistant for case routing, technical guidance, and sales pitch generation.',
    problem: 'Support and sales teams need contextual technical guidance and assistance with recurring tasks.',
    evidenceNote: 'Beta project. Capabilities describe the current project scope; measured outcomes are not published.',
    description: 'An agentic AI tool designed to augment sales and support performance through intelligent automation.',
    highlights: [
      'Intelligent routing for optimized case distribution',
      'Virtual SME providing real-time technical guidance',
      'Automated pitch generation for sales conversion',
      'LLM-powered context awareness for customer interactions',
    ],
    techStack: ['Gemini API', 'Google Apps Script', 'Google Workspace'],
    status: 'Beta / Innovation Phase',
  },
  {
    icon: 'escalation',
    title: 'Escalation Bot',
    resumeSummary:
      'Apps Script bot that alerts a Google Chat space (Chat API and webhooks) when a new Salesforce escalation arrives. Built with Gemini-assisted development.',
    problem:
      'Escalated cases need fast attention, but a new escalation in Salesforce can sit unnoticed until someone checks the queue.',
    evidenceNote: 'Internal tool. Source code and screenshots are not public; measured outcomes are not published.',
    description:
      'An internal bot that watches Salesforce for incoming escalations and notifies the support team in their Google Chat space. Developed with the help of Gemini and other LLM tools.',
    highlights: [
      'Detects newly escalated cases in Salesforce',
      'Posts an alert to the team’s Google Chat space through the Google Chat API and webhooks',
      'Runs on Google Apps Script, with no separate server to maintain',
      'Connects Salesforce (CRM) with Google Workspace',
    ],
    techStack: [
      'Google Apps Script',
      'Salesforce',
      'Google Chat API',
      'Webhooks',
      'Google Workspace',
      'Google Cloud',
      'Gemini (AI-assisted dev)',
    ],
    status: 'Internal Tool',
  },
  {
    icon: 'duplicate',
    title: 'Duplicate Bot',
    resumeSummary:
      'Apps Script bot that flags incoming Salesforce cases that may duplicate active cases, via the Google Chat API and webhooks. Built with Gemini-assisted development.',
    problem: 'Duplicate cases split work across agents and risk inconsistent replies to the same customer issue.',
    evidenceNote: 'Internal tool. Source code and screenshots are not public; measured outcomes are not published.',
    description:
      'An internal bot that checks each incoming case against ongoing and active cases in Salesforce and flags possible duplicates in Google Chat. Developed with the help of Gemini and other LLM tools.',
    highlights: [
      'Compares incoming cases with ongoing and active cases in Salesforce',
      'Notifies the team’s Google Chat space through the Google Chat API and webhooks',
      'Lets agents review and link related cases before work is split',
      'Built on Google Apps Script and integrated with Google Workspace',
    ],
    techStack: [
      'Google Apps Script',
      'Salesforce',
      'Google Chat API',
      'Webhooks',
      'Google Workspace',
      'Google Cloud',
      'Gemini (AI-assisted dev)',
    ],
    status: 'Internal Tool',
  },
  {
    icon: 'survey',
    title: 'Survey Bot',
    resumeSummary:
      'Apps Script bot that shares passing customer surveys on closed Salesforce cases in Google Chat via the Chat API and webhooks; extensible to other KPIs. Built with Gemini-assisted development.',
    problem:
      'Positive customer feedback arrives after a case closes and is easy to miss, so wins and success metrics go unseen by the team.',
    evidenceNote: 'Internal tool. Source code and screenshots are not public; measured outcomes are not published.',
    description:
      'An internal bot that notifies the team’s Google Chat space when a closed Salesforce case receives a passing customer survey. Developed with the help of Gemini and other LLM tools.',
    highlights: [
      'Detects passing customer surveys on closed Salesforce cases',
      'Shares them in the team’s Google Chat space through the Google Chat API and webhooks',
      'Designed to extend to other success metrics and KPIs',
      'Built on Google Apps Script and integrated with Google Workspace',
    ],
    techStack: [
      'Google Apps Script',
      'Salesforce',
      'Google Chat API',
      'Webhooks',
      'Google Workspace',
      'Google Cloud',
      'Gemini (AI-assisted dev)',
    ],
    status: 'Internal Tool',
  },
];

export const navLinks: NavLink[] = [
  { id: 1, link: 'certifications' },
  { id: 2, link: 'projects' },
  { id: 3, link: 'experience' },
  { id: 4, link: 'about' },
  { id: 5, link: 'contact' },
];
