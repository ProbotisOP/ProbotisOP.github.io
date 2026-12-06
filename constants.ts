import { Experience, Project, SkillCategory, Certification, Education } from './types';

export const RESUME_DATA = {
  personal: {
    name: 'Satnam Singh',
    role: 'Data Analyst · Engineering & ML',
    location: 'Mississauga, ON, Canada',
    email: 'sohalsatnam792@gmail.com',
    phone: '+1-548-255-3223',
    linkedin: 'https://www.linkedin.com/in/satnams/',
    github: 'https://github.com/ProbotisOP',
    resume: 'Satnam_ResumeCO-OP.pdf',
    summary:
      'Data Analyst who builds like an Engineer — turning raw telemetry, Snowflake pipelines, and XGBoost models into clear, decision-ready systems backed by 3+ years of enterprise delivery and security engineering.',
  },
  heroKpis: [
    { value: '4,500', label: 'Accounts Modelled', sub: 'SQL · Snowflake · Stress Sims', target: 'file-01' },
    { value: '95%+', label: 'Triage Time Cut', sub: '2–3 Days → <10 Min (MCP + AI)', target: 'file-02' },
    { value: '-40%', label: 'Incident Drop', sub: 'Root-Cause Analytics · 4 OS Fleets', target: 'file-03' },
    { value: '$3M+', label: 'Enterprise Delivery', sub: '1,000+ Devices · Singapore Pools & WMATA', target: 'file-03' },
  ],
  education: [
    {
      degree: 'Ontario College Graduate Certificate — Applied Data Analytics & Visualization',
      school: 'Sheridan College',
      year: '2026 – Present',
      note: 'SQL, Python, Snowflake, Statistical Modeling, ML & Executive BI Dashboards',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Sant Baba Bhag Singh University, Jalandhar',
      year: 'Sep 2021',
      note: 'GPA: 8.7 / 10 · Software Engineering & Computer Systems',
    },
  ] as Education[],
  experience: [
    {
      id: 'exp-hsc',
      company: 'Hughes Systique Corporation',
      role: 'Senior Software Engineer · Adobe AEM Screens',
      period: 'Jun 2022 – Apr 2026',
      location: 'Enterprise Digital Signage & Telemetry',
      impactBadge: '$3M+ CONTRACTS · 1,000+ DEVICES',
      metrics: [
        { label: 'Production Incident Drop', value: '-40%', pct: 80 },
        { label: 'Device Fleet Scale', value: '2× (1,000+)', pct: 92 },
        { label: 'Platform Defect Reduction', value: '-30%', pct: 68 },
        { label: 'Committed Milestones Hit', value: '100%', pct: 100 },
      ],
      highlights: [
        'Analyzed system metrics, logs, and production failures across 1,000+ active devices, reducing recurring incidents by 40% via root-cause analytics.',
        'Delivered enterprise digital signage software powering $3M+ contracts for Singapore Pools and WMATA across Tizen, Windows, ChromeOS, and Android.',
        'Scaled fleet coverage 2× and cut platform-specific defects by 30% through automated cross-OS QA frameworks and telemetry validation.',
        'Built real-time KPI dashboards for engineering leadership, achieving 100% on-time delivery across committed release milestones.',
      ],
      skills: ['JavaScript', 'Java', 'Node.js', 'SQL', 'Docker', 'Jenkins', 'CI/CD', 'Git', 'REST APIs', 'AWS'],
    },
    {
      id: 'exp-genpact',
      company: 'Genpact',
      role: 'Software Engineer',
      period: 'Nov 2021 – Jun 2022',
      location: 'Microservices & API Engineering',
      impactBadge: '10K+ MONTHLY API REQS',
      metrics: [
        { label: 'Microservices Shipped (First 90d)', value: '3+ Services', pct: 82 },
        { label: 'Monthly API Throughput', value: '10K+ Reqs', pct: 88 },
      ],
      highlights: [
        'Engineered and deployed 3+ Spring Boot microservices within the first 3 months, handling 10K+ monthly API requests with structured logging.',
        'Designed normalized database schemas and data transformation layers to optimize API query latency and downstream reporting reliability.',
      ],
      skills: ['Java', 'SQL', 'REST APIs', 'Git', 'CI/CD'],
    },
  ] as Experience[],
  projects: [
    {
      id: 'file-01',
      fileNo: 'FILE #01',
      name: 'Sheridan Datathon 2026 — Resilience Rewired',
      subtitle: 'Tangerine Bank Track · Household Financial Stress-Test Simulator',
      stamp: '4,500 HOUSEHOLDS',
      metrics: '4,500 customer households · Snowflake + Python · Interactive scenario simulator',
      headlineStat: { value: '4,500', label: 'HOUSEHOLDS' },
      description:
        'Built for the Sheridan Datathon 2026 (Tangerine Bank Track) to help bank teams forecast which of 4,500 customer households would face bill-payment distress during interest-rate hikes or recessions — using Snowflake SQL pipelines and a live scenario simulator.',
      tech: ['Python', 'SQL', 'Snowflake', 'Scikit-learn', 'Streamlit', 'Pandas'],
      link: 'https://github.com/ProbotisOP/resilience-rewired-tangerine',
      linkLabel: 'ProbotisOP/resilience-rewired-tangerine',
      widget: 'datathon',
      dossier: {
        challenge:
          'Financial teams needed to identify vulnerable customer cohorts under macroeconomic shock scenarios (rate hikes, income drops) across 4,500 multi-feature accounts before delinquency spiked.',
        approach: [
          'Built reproducible SQL + Snowflake feature engineering pipelines normalizing debt-to-income, liquidity buffers, and behavioral velocity.',
          'Engineered multi-tier vulnerability scoring models comparing stress sensitivities across income and savings bands.',
          'Shipped an interactive Streamlit stress-test cockpit allowing stakeholders to dial shock severity and inspect cohort migration in real time.',
        ],
        impact: [
          '4,500 accounts segmented into actionable intervention tiers (Resilient, Watchlist, High Risk) with transparent feature attribution.',
          'Cut ad-hoc scenario evaluation from manual spreadsheet modeling to instant interactive slider simulation.',
          'Delivered executive-ready visual telemetry for rapid portfolio stress-testing.',
        ],
        stack: ['Python', 'SQL', 'Snowflake', 'Scikit-learn', 'Pandas', 'Streamlit'],
      },
    },
    {
      id: 'file-02',
      fileNo: 'FILE #02',
      name: 'AI Agentic Security Triage Workflow',
      subtitle: 'Autonomous Alert Enrichment & Ticket Routing',
      stamp: '95%+ FASTER',
      metrics: '2–3 days → <10 min triage · Python + MCP + Docker + Jira API',
      headlineStat: { value: '-95%', label: 'TRIAGE TIME' },
      description:
        'Autonomous multi-step security triage pipeline using Python, Model Context Protocol (MCP), containerized AI agents, and the Jira API — compressing manual investigation cycles from 2–3 days down to under 10 minutes.',
      tech: ['Python', 'MCP', 'AI Agents', 'Docker', 'Jira API', 'REST APIs', 'Security'],
      link: 'https://github.com/ProbotisOP',
      linkLabel: 'Inspect Repos',
      widget: 'triage',
      dossier: {
        challenge:
          'Security engineers spent 2–3 days manually correlating alert logs, checking asset ownership, deduping findings, and formatting Jira remediation tickets.',
        approach: [
          'Architected an MCP-connected agent workflow in Docker that ingests raw vulnerability alerts and pulls contextual telemetry.',
          'Implemented deterministic severity scoring, deduplication guards, and structured evidence extraction before ticket creation.',
          'Integrated directly with the Jira REST API to emit reproducible, owner-routed tickets with remediation steps.',
        ],
        impact: [
          '95%+ reduction in end-to-end triage latency (2–3 days → <10 minutes).',
          'Standardized evidence quality across every generated Jira ticket, eliminating back-and-forth with engineering teams.',
        ],
        stack: ['Python', 'MCP', 'AI Agents', 'Docker', 'Jira API', 'REST APIs'],
      },
    },
    {
      id: 'file-03',
      fileNo: 'FILE #03',
      name: 'Enterprise Fleet Telemetry & QA — Adobe AEM Screens',
      subtitle: 'Cross-OS Reliability Across 1,000+ Production Devices',
      stamp: '$3M+ SHIPPED',
      metrics: '1,000+ active devices · 4 OS platforms · -40% incidents · 2× scale',
      headlineStat: { value: '1,000+', label: 'LIVE DEVICES' },
      description:
        'Production telemetry analysis and automated QA engineering across Tizen, Windows, ChromeOS, and Android fleets powering $3M+ enterprise signage deployments for Singapore Pools and WMATA.',
      tech: ['JavaScript', 'Java', 'Node.js', 'SQL', 'Docker', 'Jenkins', 'CI/CD', 'AWS'],
      widget: 'aem',
      dossier: {
        challenge:
          'Mission-critical digital signage fleets running across four distinct operating systems suffered fragmented failure modes and costly field outages.',
        approach: [
          'Aggregated device logs, crash traces, and playback telemetry into root-cause clusters by OS, firmware, and release version.',
          'Engineered automated cross-platform regression suites in CI/CD (Jenkins + Docker) catching OS-specific breaks pre-release.',
          'Built leadership KPI scorecards tracking incident burn-down, fleet uptime, and milestone commitment health.',
        ],
        impact: [
          '40% reduction in recurring production incidents across 1,000+ live devices.',
          '2× device scale expansion and 30% fewer platform-specific defects.',
          '100% delivery on committed milestones backing $3M+ contracts (Singapore Pools & WMATA).',
        ],
        stack: ['JavaScript', 'Java', 'Node.js', 'SQL', 'Docker', 'Jenkins', 'CI/CD', 'AWS'],
      },
    },
    {
      id: 'file-04',
      fileNo: 'FILE #04',
      name: 'skill-nudge — Agent Skill Orchestration CLI & Plugin',
      subtitle: 'Open-Source Hook Plugin for Claude Code & Antigravity',
      stamp: 'OSS SHIPPED',
      metrics: 'TypeScript CLI · Claude Code + Antigravity hooks · 13/13 tests passing',
      headlineStat: { value: '13/13', label: 'TESTS PASS' },
      description:
        'Prompt-time skill, slash-command, plugin, and MCP matcher for Claude Code and Google Antigravity (agy) — zero telemetry, fast local matching, multi-runtime support.',
      tech: ['TypeScript', 'Node.js', 'MCP', 'AI Agents', 'Git', 'CI/CD'],
      link: 'https://github.com/ProbotisOP/skill-nudge',
      linkLabel: 'ProbotisOP/skill-nudge',
      widget: 'nudge',
      dossier: {
        challenge:
          'AI coding agents frequently ignore dozens of installed domain skills and fall back to generic behavior unless explicitly reminded on turn start.',
        approach: [
          'Built a fast, deterministic TypeScript CLI and PreInvocation/UserPromptSubmit hook adapter compatible with both Claude Code and Antigravity.',
          'Added per-turn invocation gating, safe metadata handling, and interactive skill-picker prompt injection.',
          'Covered core matching, installation, and hook-gating logic with a clean 13/13 automated test suite.',
        ],
        impact: [
          'Published open-source on GitHub with one-command global install and automated cross-client config patching.',
          'Zero-latency local execution with zero external API calls.',
        ],
        stack: ['TypeScript', 'Node.js', 'AI Agents', 'Git', 'CLI Architecture'],
      },
    },
  ] as Project[],
  skills: [
    {
      id: 'data',
      category: 'Data & ML',
      items: ['Python', 'SQL', 'Snowflake', 'XGBoost', 'Scikit-learn', 'Pandas', 'Streamlit', 'Power BI', 'Tableau', 'Statistics & EDA'],
    },
    {
      id: 'eng',
      category: 'Engineering',
      items: ['TypeScript', 'JavaScript', 'Java', 'Node.js', 'REST APIs', 'MCP', 'AI Agents', 'Jira API'],
    },
    {
      id: 'cloud',
      category: 'Cloud & Ops',
      items: ['AWS', 'Docker', 'Jenkins', 'CI/CD', 'Git', 'Linux'],
    },
    {
      id: 'sec',
      category: 'Security',
      items: ['OWASP Top 10', 'Vulnerability Triage', 'Burp Suite', 'VDP Disclosure', 'Security'],
    },
  ] as SkillCategory[],
  certifications: [
    {
      name: 'CompTIA Security+ CE Certification',
      issuer: 'CompTIA',
      code: 'CERT-01',
      url: 'https://www.credly.com/badges/593de3cc-8f61-44ea-a753-a63bacb92892/public_url',
    },
    {
      name: 'AWS Academy Graduate – Cloud Foundations',
      issuer: 'Amazon Web Services',
      code: 'CERT-02',
      url: 'https://www.credly.com/badges/f47ec0c9-90bc-4cd6-8ad4-f7aa74f2d76f/public_url',
    },
    {
      name: 'Cyber Attack Countermeasures',
      issuer: 'New York University (NYU)',
      code: 'CERT-03',
    },
  ] as Certification[],
  security: {
    hallOfFame: [
      { org: 'Cisco VDP', badge: 'HALL OF FAME', note: 'Responsible vulnerability disclosure recognized by Cisco PSIRT.' },
      { org: 'Lacework VDP', badge: 'HALL OF FAME', note: 'Cloud security platform disclosure acknowledged in Hall of Fame.' },
      { org: 'CaratLane', badge: 'APPRECIATION', note: 'Critical payment-bypass vulnerability — formal Letter of Appreciation.' },
      { org: '5+ E-Commerce Platforms', badge: 'DISCLOSED', note: 'Multiple high-severity business-logic & auth flaws responsibly reported.' },
    ],
    book: {
      title: 'Approach to Real World Hacking',
      year: '2020',
      role: 'Published Author',
      description:
        'Practical offensive security handbook covering reconnaissance, web exploitation methodology, and real-world responsible disclosure workflows.',
    },
  },
};
