export const profile = {
  name: "Saran Krishna",
  role: "Full-Stack AI Engineer & Solutions Architect",
  location: "Hyderabad, India",
  email: "sharankrishna01@gmail.com",
  resumePath: "/__l5e/assets-v1/cb0e582e-b970-466a-80b6-3a5a7b778e2a/Saran-Krishna-Resume.pdf",
};

export const skillGroups = [
  {
    title: "Frontend Engineering",
    description: "Accessible interfaces and reusable product experiences.",
    skills: [
      "React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3",
      "Shadcn UI", "Flutter", "Dart", "Bloc", "Provider",
    ],
  },
  {
    title: "Backend Engineering",
    description: "Reliable APIs, service boundaries, and application security.",
    skills: [
      "Python", "FastAPI", "Node.js", "REST APIs", "Microservices", "PostgreSQL", "Prisma",
      "Redis", "JWT", "OAuth2", "RBAC",
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Practical language-model features grounded in useful context.",
    skills: [
      "LLM Integrations", "AI Agents", "Agentic Workflows", "RAG", "Vector Databases",
      "Pinecone", "ChromaDB", "Semantic Search", "Prompt Engineering", "Claude API", "Ollama",
      "OpenCV", "OCR",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    description: "Deployment, monitoring, and the systems behind applications.",
    skills: [
      "AWS", "EC2", "ECS", "Docker", "Linux", "Rocky Linux", "Ubuntu", "Nginx", "PM2",
      "GitHub Actions", "CI/CD", "CloudWatch", "SSL Management",
    ],
  },
  {
    title: "Enterprise Solutions",
    description: "Connected business applications and operational workflows.",
    skills: [
      "Odoo ERP", "Odoo Community Edition", "CRM Customization", "ERP Integrations",
      "WhatsApp Cloud API", "Business Process Automation", "Sales & Inventory Workflows",
    ],
  },
  {
    title: "Automation & Integration",
    description: "Connecting services to reduce manual, repetitive work.",
    skills: [
      "n8n", "REST API Integrations", "AI Workflow Automation", "Lead Capture Automation",
      "Customer Notification Systems", "System Integration",
    ],
  },
] as const;

export const projectFilters = [
  "All Projects",
  "AI & Machine Learning",
  "Enterprise Solutions",
  "Full-Stack Development",
  "Mobile Applications",
  "Automation & Infrastructure",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const projects = [
  {
    id: "document-intelligence",
    number: "01",
    title: "AI Document Intelligence & RAG Assistant",
    category: "AI & Machine Learning",
    description: "An AI-powered document assistant that processes uploaded documents and provides contextual answers using retrieval-augmented generation.",
    technologies: ["Python", "FastAPI", "Ollama", "Qwen", "ChromaDB", "Embeddings"],
    featureAreas: ["Document processing", "Text extraction and chunking", "Embedding generation", "Vector search", "Context-aware responses"],
    status: "Status to verify",
  },
  {
    id: "security-compliance",
    number: "02",
    title: "Enterprise Security & Compliance Platform",
    category: "Enterprise Solutions",
    description: "A multi-tenant enterprise certification and compliance management platform designed to support security frameworks and audit workflows.",
    technologies: ["React", "FastAPI", "PostgreSQL", "RBAC", "Microservices"],
    featureAreas: ["Role-based dashboards", "Client and auditor workflows", "Compliance tracking", "Document management", "Certification progress monitoring"],
    status: "Status to verify",
    frameworks: ["FedRAMP", "CMMC", "ISO 27001", "SOC 2", "NIST"],
  },
  {
    id: "agent-workflow",
    number: "03",
    title: "AI Agent & Business Workflow Automation",
    category: "Automation & Infrastructure",
    description: "Intelligent automation workflows that connect business systems, interact with APIs, retrieve information, and execute authorized tasks.",
    technologies: ["Python", "FastAPI", "LLMs", "Tool Calling", "n8n"],
    featureAreas: ["API-connected workflows", "Context retrieval", "Tool selection", "Authorized task execution"],
    status: "Status to verify",
  },
  {
    id: "odoo-erp",
    number: "04",
    title: "Odoo ERP & CRM Customization",
    category: "Enterprise Solutions",
    description: "Enterprise application customization across CRM, sales, purchase, inventory, POS, employee management, and business workflows.",
    technologies: ["Odoo 17/18/19", "Python", "PostgreSQL", "XML", "Linux"],
    featureAreas: ["CRM and sales", "Purchase and inventory", "Point of sale", "Employee management", "Business workflows"],
    status: "Status to verify",
  },
  {
    id: "whatsapp-crm",
    number: "05",
    title: "WhatsApp CRM & Marketing Automation",
    category: "Automation & Infrastructure",
    description: "CRM integrations for lead capture, customer notifications, and automated product communication through WhatsApp Cloud API.",
    technologies: ["Odoo", "Python", "WhatsApp Cloud API"],
    featureAreas: ["Lead capture", "Customer notifications", "Product communication"],
    status: "Status to verify",
  },
  {
    id: "security-report-analyzer",
    number: "06",
    title: "AI-Powered Security Report Analyzer",
    category: "AI & Machine Learning",
    description: "An AI-powered system that summarizes security reports, extracts relevant findings, and simplifies technical security information.",
    technologies: ["Python", "Claude API", "AI integrations", "Document Processing"],
    featureAreas: ["Report summarization", "Finding extraction", "Technical information simplification"],
    status: "Status to verify",
  },
  {
    id: "semantic-alert-search",
    number: "07",
    title: "Intelligent Semantic Alert Search",
    category: "AI & Machine Learning",
    description: "A semantic search system for finding operational alerts and related information using vector-based retrieval.",
    technologies: ["Python", "ChromaDB", "Embeddings"],
    featureAreas: ["Vector-based retrieval", "Semantic alert discovery", "Related information search"],
    status: "Status to verify",
  },
  {
    id: "rummy-ludo",
    number: "08",
    title: "Rummy & Ludo Gaming Applications",
    category: "Mobile Applications",
    description: "Mobile gaming application development with user authentication, OTP verification, leaderboard functionality, referral flows, and payment integration.",
    technologies: ["Flutter", "Dart", "GoRouter", "Bloc", "Provider", "Cashfree"],
    featureAreas: ["Authentication and OTP", "Leaderboards", "Referral flows", "Payment integration"],
    status: "Status to verify",
  },
  {
    id: "opinion-trading",
    number: "09",
    title: "Opinion Trading Application",
    category: "Mobile Applications",
    description: "A prediction-based trading application with authentication, user accounts, and leaderboard functionality.",
    technologies: ["Flutter", "Dart", "API Integration"],
    featureAreas: ["Authentication", "User accounts", "Leaderboards"],
    status: "Status to verify",
  },
  {
    id: "home-services",
    number: "10",
    title: "Home Services Marketplace",
    category: "Mobile Applications",
    description: "A service marketplace concept connecting customers with service providers through a mobile application.",
    technologies: ["Flutter", "APIs", "Authentication"],
    featureAreas: ["Customer and provider flows", "Mobile marketplace experience"],
    status: "Status to verify",
  },
] as const;

export const experience = [
  {
    title: "Full Stack AI Engineer",
    period: "January 2025 — Present",
    company: "E Com Security Solutions",
    location: "Hyderabad, India",
    highlights: [
      "Built an internal natural-language assistant with Next.js and FastAPI, including RAG pipelines over company documentation.",
      "Integrated Claude summaries for security reports and tool-calling services for structured data retrieval.",
      "Added semantic alert search with ChromaDB and deployed AI services to AWS ECS with Docker and CloudWatch alerting.",
    ],
    technologies: ["Next.js", "FastAPI", "Pinecone", "Claude API", "ChromaDB", "AWS ECS", "Docker"],
  },
  {
    title: "Full Stack Developer",
    period: "January 2024 — December 2024",
    company: "E Com Security Solutions",
    location: "Hyderabad, India",
    highlights: [
      "Led a security-dashboard frontend rebuild with Next.js and TypeScript, replacing an AngularJS codebase.",
      "Built shared React components and FastAPI device-event endpoints with Redis caching.",
      "Implemented JWT authentication and RBAC, supported AWS ECS migration, and set up GitHub Actions CI/CD checks.",
    ],
    technologies: ["Next.js", "TypeScript", "React", "FastAPI", "Redis", "PostgreSQL", "AWS ECS"],
  },
  {
    title: "Associate Software Developer",
    period: "April 2023 — December 2023",
    company: "E Com Security Solutions",
    location: "Hyderabad, India",
    highlights: [
      "Built responsive React components, including data tables, filter panels, and alert notifications.",
      "Integrated third-party REST APIs and implemented Tailwind CSS layouts for an onboarding flow.",
      "Contributed unit and integration tests with Jest and React Testing Library and collaborated through code review.",
    ],
    technologies: ["React.js", "REST APIs", "Tailwind CSS", "Jest", "React Testing Library", "MongoDB"],
  },
] as const;

export const education = {
  degree: "B.Sc. Data Science",
  institution: "GITAM University",
  period: "2020 — 2023",
  location: "Hyderabad, India",
};

export const architectureDiagrams = [
  {
    id: "document",
    label: "Document intelligence",
    title: "AI document intelligence",
    summary: "A document moves through extraction, retrieval, and generation before a contextual answer is returned.",
    nodes: [
      { label: "Upload", detail: "A document enters the processing flow." },
      { label: "Extract", detail: "Text is extracted from the source document." },
      { label: "Chunk", detail: "The text is split into retrieval-friendly sections." },
      { label: "Embed", detail: "Embeddings represent the sections for semantic search." },
      { label: "Vector store", detail: "Document embeddings are stored for retrieval." },
      { label: "LLM", detail: "Retrieved context is supplied to a language model." },
      { label: "Response", detail: "The user receives a contextual answer." },
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise application",
    title: "Enterprise application",
    summary: "A structured service path connects the product interface to secure business data and external systems.",
    nodes: [
      { label: "Frontend", detail: "The application interface presents role-specific workflows." },
      { label: "API + RBAC", detail: "The API authenticates requests and enforces access roles." },
      { label: "Services", detail: "Application services coordinate business operations." },
      { label: "PostgreSQL", detail: "Structured application data is persisted." },
      { label: "Integrations", detail: "External services connect through defined interfaces." },
    ],
  },
  {
    id: "agent",
    label: "AI agent workflow",
    title: "AI agent workflow",
    summary: "An agent retrieves context, selects an allowed tool, and processes the result before responding.",
    nodes: [
      { label: "Request", detail: "A user submits a request." },
      { label: "Agent", detail: "The agent interprets intent and available context." },
      { label: "Retrieve", detail: "Relevant context is gathered for the task." },
      { label: "Select tool", detail: "The agent chooses from the available tools." },
      { label: "Execute", detail: "An authorized tool runs the requested operation." },
      { label: "Process", detail: "The tool result is checked and prepared." },
      { label: "Respond", detail: "The agent returns the result to the user." },
    ],
  },
] as const;

export const operationalCapabilities = [
  "Linux server administration",
  "Application deployment",
  "Docker configuration",
  "Nginx reverse proxy management",
  "SSL certificate management",
  "Server hardening",
  "Production troubleshooting",
  "Performance optimization",
  "Monitoring and maintenance",
  "CI/CD automation",
] as const;