import type { IconType } from '../components/GlassIcon';

// ─── TypeScript Interfaces ────────────────────────────────────────────────────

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
    icon: string;
    skills: string[];
    resumeSkills: string[];
}

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    status: string;
    icon: string;
    color: string;
    borderColor: string;
}

export interface CertificationItem {
    name: string;
    level: string;
    issuer?: string;
}

export interface NavLink {
    id: number;
    link: string;
}

export interface AchievementItem {
    icon: string;
    title: string;
    event: string;
    place: string;
    year: string;
    description: string;
}

export interface ProjectItem {
    icon: IconType;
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
    name: "Von Joefrey Orpia",
    title: "Application Support Engineer | GCP & Automation",
    email: "orpiavonjoefrey@gmail.com",
    phone: "+63 917 167 1595",
    location: "Taguig City, Philippines",
    linkedin: "https://www.linkedin.com/in/vjorpia",
    github: "https://github.com/vjel211",
    resumePath: "/resume", // Points to the ATS-friendly resume page
    cvPath: "/cv",         // Points to the detailed CV page
    about: [
        "My journey has evolved from hands-on ATM systems maintenance to advanced enterprise application support, specializing in Google Cloud Platform. Starting with hardware troubleshooting and field service, I've transitioned to cloud infrastructure support, focusing on GCP billing, resource management, and platform optimization.",
        "What sets me apart is my ability to bridge technical complexities with business needs, implementing solutions that drive operational excellence. I excel at translating complex cloud billing inquiries into actionable insights and optimizing platform utilization to reduce costs while maintaining service quality."
    ],
    careerJourney: [
        { title: "Field service & hardware maintenance", period: "2015–2020" },
        { title: "ATM operations & system monitoring", period: "2020–2022" },
        { title: "E-commerce platform support", period: "2022–2025" },
        { title: "Enterprise cloud platform support", period: "2025–Present" }
    ],
};

export const experiences: ExperienceItem[] = [
    {
        company: "Accenture",
        position: "Application Support Engineer",
        location: "Taguig City, Philippines",
        startDate: "2025-03",
        endDate: null,
        resumeBullets: ["Support enterprise applications and resolve GCP billing, usage, and access inquiries.", "Monitor system health and logs; collaborate with engineering teams on incident resolution."],
        responsibilities: [
            "Provide technical support for enterprise-level applications and system operations",
            "Analyze and resolve application issues to ensure stable performance",
            "Monitor system health, logs, and perform preventive maintenance to reduce downtime",
            "Support users with GCP billing, usage inquiries, and cost-related concerns",
            "Assist in utilization and maximization of GCP services, including resource visibility and platform capability support",
            "Apply IAM and resource management concepts when assisting with platform access inquiries",
            "Collaborate with engineering and product teams to maintain service quality"
        ],
        techStack: ["GCP", "BigQuery", "IAM", "Cloud Monitoring", "ITSM"]
    },
    {
        company: "Concentrix",
        position: "Senior Technical Support Analyst L2 SME",
        location: "Philippines",
        startDate: "2022-09",
        endDate: "2025-03",
        resumeBullets: ["Supported Meta Shops onboarding, catalog feeds, Shopify integrations, and Dynamic Ads.", "Coordinated technical issue resolution with cross-functional partners."],
        responsibilities: [
            "Supported Meta Shops onboarding, catalog setup & third-party integrations",
            "Troubleshot Shopify & Dynamic Ads platform issues",
            "Ensured data feed accuracy and catalog system functionality",
            "Coordinated with cross-functional partners to enhance system reliability and customer experience"
        ],
        techStack: ["Shopify", "Meta Graph API", "Dynamic Ads", "Catalogs", "Zendesk"]
    },
    {
        company: "Gilmore",
        position: "ATM IT Specialist",
        location: "Pampanga, Philippines",
        startDate: "2021-01",
        endDate: "2022-09",
        resumeBullets: ["Monitored ATM traffic and logs; coordinated incident resolution with field engineers."],
        responsibilities: [
            "Monitored backend traffic, logs, and dispatch systems to support ATM availability",
            "Diagnosed real-time errors and coordinated resolutions with field engineers and clients",
            "Implemented preventive maintenance strategies to reduce service disruptions"
        ],
        techStack: ["ATM Systems", "Log Analysis", "Proactive Monitoring"]
    },
    {
        company: "ATPI",
        position: "ATM Teller",
        location: "Pasig",
        startDate: "2020-04",
        endDate: "2020-12",
        resumeBullets: ["Managed ATM replenishment and troubleshot dispenser hardware and software."],
        responsibilities: [
            "Managed cash loading and replenishment for ATM machines",
            "Performed troubleshooting of cash dispensers, software, and hardware components"
        ],
        techStack: ["Hardware Maintenance", "Cash Management"]
    },
    {
        company: "Gilmore",
        position: "Field Services Engineer",
        location: "Makati",
        startDate: "2015-09",
        endDate: "2020-02",
        resumeBullets: ["Maintained ATM hardware and investigated failures through root cause analysis."],
        responsibilities: [
            "Conducted comprehensive ATM maintenance and hardware troubleshooting",
            "Performed root cause analysis on failures and implemented corrective actions"
        ],
        techStack: ["Network Troubleshooting", "Root Cause Analysis", "Field Engineering"]
    }
];

export const skillCategories: SkillCategory[] = [
    {
        title: "Google Cloud Platform",
        resumeSkills: ["Billing & usage analysis", "IAM", "Cloud Monitoring & Logging"],
        icon: "☁️",
        skills: [
            "Billing Support & Usage Analysis",
            "IAM (Identity & Access Management)",
            "Resource Management",
            "Cloud Monitoring & Logging",
            "Platform Utilization & Service Optimization",
            "Cost Optimization Strategies",
        ]
    },
    {
        title: "AI Agents & Gemini Enterprise",
        resumeSkills: ["Agent Development Kit (ADK)", "MCP & A2A", "Gemini Enterprise deployment", "Data stores & connectors"],
        icon: "🤖",
        skills: [
            "Agent Development Kit (ADK)",
            "AI Agent Development",
            "Model Context Protocol (MCP) & Agent2Agent (A2A)",
            "Agent Memory Management",
            "Gemini Enterprise Deployment",
            "Identity Provider Configuration",
            "Data Stores & Connectors",
            "Integrating Existing Agents"
        ]
    },
    {
        title: "Technical Support",
        resumeSkills: ["Incident management", "Root cause analysis", "SLA-driven operations"],
        icon: "🛠️",
        skills: [
            "E-commerce Technical Support",
            "Network & System Troubleshooting",
            "Incident & Problem Management",
            "SLA-driven Support Operations",
            "Root Cause Analysis",
            "Field Service Coordination"
        ]
    },
    {
        title: "Platforms / Systems",
        resumeSkills: ["Meta Commerce", "Shopify", "ATM systems", "ITSM"],
        icon: "🔋",
        skills: [
            "Meta Commerce (Shops, Catalog, Dynamic Ads)",
            "Shopify Integration",
            "ATM Hardware, Software & Network Systems",
            "ITSM Tools",
            "Google Cloud Console",
            "Google Workspace"
        ]
    },
    {
        title: "Development & Automation",
        resumeSkills: ["React", "Firebase", "Node.js", "Apps Script", "Gemini API"],
        icon: "🎯",
        skills: [
            "React & Tailwind CSS",
            "Firebase & Node.js",
            "Google Apps Script",
            "Gemini API Integrations"
        ]
    }
];

export const education: EducationItem[] = [
    {
        degree: "Bachelor of Science in Information Technology",
        institution: "AMA University",
        period: "Aug 2025 - Present",
        status: "In Progress",
        icon: "🎓",
        color: "from-blue-500/20 to-cyan-500/20",
        borderColor: "border-blue-500/30"
    }
];

export const certifications: CertificationItem[] = [
    {
        name: "Gemini Enterprise Agent Development",
        level: "Certified Partner Specialist (Advanced)",
        issuer: "Google Cloud"
    },
    {
        name: "Gemini Enterprise Deployment",
        level: "Certified Partner Specialist (Advanced)",
        issuer: "Google Cloud"
    },
    {
        name: "Lean Six Sigma",
        level: "Yellow Belt Certified"
    },
    {
        name: "Civil Service Eligibility",
        level: "Professional Level",
        issuer: "Civil Service Commission"
    }
];

export const achievements: AchievementItem[] = [
    {
        icon: "🏆",
        title: "4th Place Winner",
        event: "Google X Accenture AI (Agenticon) Hackathon",
        place: "Philippines",
        year: "2026",
        description: "Competed against diverse tech talents to build innovative AI-driven solutions using Google Cloud Gemini API."
    }
];

export const projects: ProjectItem[] = [
    {
        icon: "dashboard",
        title: "Centralized Dashboard for Support Team",
        resumeSummary: "Internal dashboard consolidating support snippets, notes, schedules, and metrics.",
        problem: "Frontline support workflows span snippets, notes, schedules, and performance information across multiple tools.",
        evidenceNote: "Internal-use project. Public demo and source code are not linked.",
        description: "A comprehensive internal tool designed for frontline agents to consolidate essential workflow components into a single interface.",
        highlights: [
            "Tailor-fit integration of snippets, notes, and schedules",
            "Real-time metrics tracking for performance monitoring",
            "Consolidated access to tools used in support workflows",
            "Custom-built to align with specific organizational SOPs"
        ],
        techStack: ["React.js", "Firebase", "Node.js", "Tailwind CSS"],
        status: "Deployed / Internal Use"
    },
    {
        icon: "ai",
        title: "Agent AI Bot Assistant",
        resumeSummary: "AI assistant for case routing, technical guidance, and sales pitch generation.",
        problem: "Support and sales teams need contextual technical guidance and assistance with recurring tasks.",
        evidenceNote: "Beta project. Capabilities describe the current project scope; measured outcomes are not published.",
        description: "An agentic AI tool designed to augment sales and support performance through intelligent automation.",
        highlights: [
            "Intelligent routing for optimized case distribution",
            "Virtual SME providing real-time technical guidance",
            "Automated pitch generation for sales conversion",
            "LLM-powered context awareness for customer interactions"
        ],
        techStack: ["Gemini API", "Google Apps Script", "Google Workspace"],
        status: "Beta / Innovation Phase"
    }
];

export const navLinks: NavLink[] = [
    { id: 1, link: 'home' },
    { id: 4, link: 'projects' },
    { id: 2, link: 'about' },
    { id: 3, link: 'experience' },
    { id: 5, link: 'skills' },
    { id: 8, link: 'achievements' },
    { id: 6, link: 'education' },
    { id: 7, link: 'contact' },
];
