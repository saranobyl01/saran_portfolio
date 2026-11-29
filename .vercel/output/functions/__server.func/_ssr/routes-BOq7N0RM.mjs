import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as require_lucide_react } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1, u as Slot } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Label$1 } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BOq7N0RM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lucide_react = require_lucide_react();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label$1, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Label$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var Saran_Krishna_Resume_pdf_asset_default = {
	version: 1,
	asset_id: "cb0e582e-b970-466a-80b6-3a5a7b778e2a",
	project_id: "6f154c56-bfe4-4365-9e69-5119722fea6b",
	url: "/__l5e/assets-v1/cb0e582e-b970-466a-80b6-3a5a7b778e2a/Saran-Krishna-Resume.pdf",
	r2_key: "a/v1/6f154c56-bfe4-4365-9e69-5119722fea6b/cb0e582e-b970-466a-80b6-3a5a7b778e2a/Saran-Krishna-Resume.pdf",
	original_filename: "Saran-Krishna-Resume.pdf",
	size: 101143,
	content_type: "application/pdf",
	created_at: "2026-11-24T08:15:31Z"
};
var profile = {
	name: "Saran Krishna",
	role: "Full-Stack AI Engineer & Solutions Architect",
	location: "Hyderabad, India",
	email: "sharankrishna01@gmail.com"
};
var skillGroups = [
	{
		title: "Frontend Engineering",
		description: "Accessible interfaces and reusable product experiences.",
		skills: [
			"React.js",
			"Next.js",
			"TypeScript",
			"JavaScript",
			"Tailwind CSS",
			"HTML5",
			"CSS3",
			"Shadcn UI",
			"Flutter",
			"Dart",
			"Bloc",
			"Provider"
		]
	},
	{
		title: "Backend Engineering",
		description: "Reliable APIs, service boundaries, and application security.",
		skills: [
			"Python",
			"FastAPI",
			"Node.js",
			"REST APIs",
			"Microservices",
			"PostgreSQL",
			"Prisma",
			"Redis",
			"JWT",
			"OAuth2",
			"RBAC"
		]
	},
	{
		title: "AI & Machine Learning",
		description: "Practical language-model features grounded in useful context.",
		skills: [
			"LLM Integrations",
			"AI Agents",
			"Agentic Workflows",
			"RAG",
			"Vector Databases",
			"Pinecone",
			"ChromaDB",
			"Semantic Search",
			"Prompt Engineering",
			"Claude API",
			"Ollama",
			"OpenCV",
			"OCR"
		]
	},
	{
		title: "Cloud & Infrastructure",
		description: "Deployment, monitoring, and the systems behind applications.",
		skills: [
			"AWS",
			"EC2",
			"ECS",
			"Docker",
			"Linux",
			"Rocky Linux",
			"Ubuntu",
			"Nginx",
			"PM2",
			"GitHub Actions",
			"CI/CD",
			"CloudWatch",
			"SSL Management"
		]
	},
	{
		title: "Enterprise Solutions",
		description: "Connected business applications and operational workflows.",
		skills: [
			"Odoo ERP",
			"Odoo Community Edition",
			"CRM Customization",
			"ERP Integrations",
			"WhatsApp Cloud API",
			"Business Process Automation",
			"Sales & Inventory Workflows"
		]
	},
	{
		title: "Automation & Integration",
		description: "Connecting services to reduce manual, repetitive work.",
		skills: [
			"n8n",
			"REST API Integrations",
			"AI Workflow Automation",
			"Lead Capture Automation",
			"Customer Notification Systems",
			"System Integration"
		]
	}
];
var projectFilters = [
	"All Projects",
	"AI & Machine Learning",
	"Enterprise Solutions",
	"Full-Stack Development",
	"Mobile Applications",
	"Automation & Infrastructure"
];
var projects = [
	{
		id: "document-intelligence",
		number: "01",
		title: "AI Document Intelligence & RAG Assistant",
		category: "AI & Machine Learning",
		description: "An AI-powered document assistant that processes uploaded documents and provides contextual answers using retrieval-augmented generation.",
		technologies: [
			"Python",
			"FastAPI",
			"Ollama",
			"Qwen",
			"ChromaDB",
			"Embeddings"
		],
		featureAreas: [
			"Document processing",
			"Text extraction and chunking",
			"Embedding generation",
			"Vector search",
			"Context-aware responses"
		],
		status: "Status to verify"
	},
	{
		id: "security-compliance",
		number: "02",
		title: "Enterprise Security & Compliance Platform",
		category: "Enterprise Solutions",
		additionalCategories: ["Full-Stack Development"],
		description: "A multi-tenant enterprise certification and compliance management platform designed to support security frameworks and audit workflows.",
		technologies: [
			"React",
			"FastAPI",
			"PostgreSQL",
			"RBAC",
			"Microservices"
		],
		featureAreas: [
			"Role-based dashboards",
			"Client and auditor workflows",
			"Compliance tracking",
			"Document management",
			"Certification progress monitoring"
		],
		status: "Status to verify",
		frameworks: [
			"FedRAMP",
			"CMMC",
			"ISO 27001",
			"SOC 2",
			"NIST"
		]
	},
	{
		id: "agent-workflow",
		number: "03",
		title: "AI Agent & Business Workflow Automation",
		category: "Automation & Infrastructure",
		description: "Intelligent automation workflows that connect business systems, interact with APIs, retrieve information, and execute authorized tasks.",
		technologies: [
			"Python",
			"FastAPI",
			"LLMs",
			"Tool Calling",
			"n8n"
		],
		featureAreas: [
			"API-connected workflows",
			"Context retrieval",
			"Tool selection",
			"Authorized task execution"
		],
		status: "Status to verify"
	},
	{
		id: "odoo-erp",
		number: "04",
		title: "Odoo ERP & CRM Customization",
		category: "Enterprise Solutions",
		description: "Enterprise application customization across CRM, sales, purchase, inventory, POS, employee management, and business workflows.",
		technologies: [
			"Odoo 17/18/19",
			"Python",
			"PostgreSQL",
			"XML",
			"Linux"
		],
		featureAreas: [
			"CRM and sales",
			"Purchase and inventory",
			"Point of sale",
			"Employee management",
			"Business workflows"
		],
		status: "Status to verify"
	},
	{
		id: "whatsapp-crm",
		number: "05",
		title: "WhatsApp CRM & Marketing Automation",
		category: "Automation & Infrastructure",
		description: "CRM integrations for lead capture, customer notifications, and automated product communication through WhatsApp Cloud API.",
		technologies: [
			"Odoo",
			"Python",
			"WhatsApp Cloud API"
		],
		featureAreas: [
			"Lead capture",
			"Customer notifications",
			"Product communication"
		],
		status: "Status to verify"
	},
	{
		id: "security-report-analyzer",
		number: "06",
		title: "AI-Powered Security Report Analyzer",
		category: "AI & Machine Learning",
		description: "An AI-powered system that summarizes security reports, extracts relevant findings, and simplifies technical security information.",
		technologies: [
			"Python",
			"Claude API",
			"AI integrations",
			"Document Processing"
		],
		featureAreas: [
			"Report summarization",
			"Finding extraction",
			"Technical information simplification"
		],
		status: "Status to verify"
	},
	{
		id: "semantic-alert-search",
		number: "07",
		title: "Intelligent Semantic Alert Search",
		category: "AI & Machine Learning",
		description: "A semantic search system for finding operational alerts and related information using vector-based retrieval.",
		technologies: [
			"Python",
			"ChromaDB",
			"Embeddings"
		],
		featureAreas: [
			"Vector-based retrieval",
			"Semantic alert discovery",
			"Related information search"
		],
		status: "Status to verify"
	},
	{
		id: "rummy-ludo",
		number: "08",
		title: "Rummy & Ludo Gaming Applications",
		category: "Mobile Applications",
		description: "Mobile gaming application development with user authentication, OTP verification, leaderboard functionality, referral flows, and payment integration.",
		technologies: [
			"Flutter",
			"Dart",
			"GoRouter",
			"Bloc",
			"Provider",
			"Cashfree"
		],
		featureAreas: [
			"Authentication and OTP",
			"Leaderboards",
			"Referral flows",
			"Payment integration"
		],
		status: "Status to verify"
	},
	{
		id: "opinion-trading",
		number: "09",
		title: "Opinion Trading Application",
		category: "Mobile Applications",
		description: "A prediction-based trading application with authentication, user accounts, and leaderboard functionality.",
		technologies: [
			"Flutter",
			"Dart",
			"API Integration"
		],
		featureAreas: [
			"Authentication",
			"User accounts",
			"Leaderboards"
		],
		status: "Status to verify"
	},
	{
		id: "home-services",
		number: "10",
		title: "Home Services Marketplace",
		category: "Mobile Applications",
		description: "A service marketplace concept connecting customers with service providers through a mobile application.",
		technologies: [
			"Flutter",
			"APIs",
			"Authentication"
		],
		featureAreas: ["Customer and provider flows", "Mobile marketplace experience"],
		status: "Status to verify"
	}
];
var experience = [
	{
		title: "Full Stack AI Engineer",
		period: "January 2025 — Present",
		company: "E Com Security Solutions",
		location: "Hyderabad, India",
		highlights: [
			"Built an internal natural-language assistant with Next.js and FastAPI, including RAG pipelines over company documentation.",
			"Integrated Claude summaries for security reports and tool-calling services for structured data retrieval.",
			"Added semantic alert search with ChromaDB and deployed AI services to AWS ECS with Docker and CloudWatch alerting."
		],
		technologies: [
			"Next.js",
			"FastAPI",
			"Pinecone",
			"Claude API",
			"ChromaDB",
			"AWS ECS",
			"Docker"
		]
	},
	{
		title: "Full Stack Developer",
		period: "January 2024 — December 2024",
		company: "E Com Security Solutions",
		location: "Hyderabad, India",
		highlights: [
			"Led a security-dashboard frontend rebuild with Next.js and TypeScript, replacing an AngularJS codebase.",
			"Built shared React components and FastAPI device-event endpoints with Redis caching.",
			"Implemented JWT authentication and RBAC, supported AWS ECS migration, and set up GitHub Actions CI/CD checks."
		],
		technologies: [
			"Next.js",
			"TypeScript",
			"React",
			"FastAPI",
			"Redis",
			"PostgreSQL",
			"AWS ECS"
		]
	},
	{
		title: "Associate Software Developer",
		period: "April 2023 — December 2023",
		company: "E Com Security Solutions",
		location: "Hyderabad, India",
		highlights: [
			"Built responsive React components, including data tables, filter panels, and alert notifications.",
			"Integrated third-party REST APIs and implemented Tailwind CSS layouts for an onboarding flow.",
			"Contributed unit and integration tests with Jest and React Testing Library and collaborated through code review."
		],
		technologies: [
			"React.js",
			"REST APIs",
			"Tailwind CSS",
			"Jest",
			"React Testing Library",
			"MongoDB"
		]
	}
];
var education = {
	degree: "B.Sc. Data Science",
	institution: "GITAM University",
	period: "2020 — 2023",
	location: "Hyderabad, India"
};
var architectureDiagrams = [
	{
		id: "document",
		label: "Document intelligence",
		title: "AI document intelligence",
		summary: "A document moves through extraction, retrieval, and generation before a contextual answer is returned.",
		nodes: [
			{
				label: "Upload",
				detail: "A document enters the processing flow."
			},
			{
				label: "Extract",
				detail: "Text is extracted from the source document."
			},
			{
				label: "Chunk",
				detail: "The text is split into retrieval-friendly sections."
			},
			{
				label: "Embed",
				detail: "Embeddings represent the sections for semantic search."
			},
			{
				label: "Vector store",
				detail: "Document embeddings are stored for retrieval."
			},
			{
				label: "LLM",
				detail: "Retrieved context is supplied to a language model."
			},
			{
				label: "Response",
				detail: "The user receives a contextual answer."
			}
		]
	},
	{
		id: "enterprise",
		label: "Enterprise application",
		title: "Enterprise application",
		summary: "A structured service path connects the product interface to secure business data and external systems.",
		nodes: [
			{
				label: "Frontend",
				detail: "The application interface presents role-specific workflows."
			},
			{
				label: "API + RBAC",
				detail: "The API authenticates requests and enforces access roles."
			},
			{
				label: "Services",
				detail: "Application services coordinate business operations."
			},
			{
				label: "PostgreSQL",
				detail: "Structured application data is persisted."
			},
			{
				label: "Integrations",
				detail: "External services connect through defined interfaces."
			}
		]
	},
	{
		id: "agent",
		label: "AI agent workflow",
		title: "AI agent workflow",
		summary: "An agent retrieves context, selects an allowed tool, and processes the result before responding.",
		nodes: [
			{
				label: "Request",
				detail: "A user submits a request."
			},
			{
				label: "Agent",
				detail: "The agent interprets intent and available context."
			},
			{
				label: "Retrieve",
				detail: "Relevant context is gathered for the task."
			},
			{
				label: "Select tool",
				detail: "The agent chooses from the available tools."
			},
			{
				label: "Execute",
				detail: "An authorized tool runs the requested operation."
			},
			{
				label: "Process",
				detail: "The tool result is checked and prepared."
			},
			{
				label: "Respond",
				detail: "The agent returns the result to the user."
			}
		]
	}
];
var operationalCapabilities = [
	"Linux server administration",
	"Application deployment",
	"Docker configuration",
	"Nginx reverse proxy management",
	"SSL certificate management",
	"Server hardening",
	"Production troubleshooting",
	"Performance optimization",
	"Monitoring and maintenance",
	"CI/CD automation"
];
var navItems = [
	{
		label: "Home",
		id: "home"
	},
	{
		label: "About",
		id: "about"
	},
	{
		label: "Expertise",
		id: "expertise"
	},
	{
		label: "Projects",
		id: "projects"
	},
	{
		label: "Architecture",
		id: "architecture"
	},
	{
		label: "Beyond code",
		id: "operations"
	},
	{
		label: "Experience",
		id: "experience"
	},
	{
		label: "Contact",
		id: "contact"
	}
];
var projectGlyphs = {
	"document-intelligence": import_lucide_react.FileText,
	"security-compliance": import_lucide_react.ShieldCheck,
	"agent-workflow": import_lucide_react.Workflow,
	"odoo-erp": import_lucide_react.Layers3,
	"whatsapp-crm": import_lucide_react.Mail,
	"security-report-analyzer": import_lucide_react.Search,
	"semantic-alert-search": import_lucide_react.Network,
	"rummy-ludo": import_lucide_react.Smartphone,
	"opinion-trading": import_lucide_react.ArrowUpRight,
	"home-services": import_lucide_react.Layers3
};
function SectionEyebrow({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "section-eyebrow",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "section-eyebrow__rule",
			"aria-hidden": "true"
		}), children]
	});
}
function SiteNavigation() {
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [activeSection, setActiveSection] = (0, import_react.useState)("home");
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const targets = Array.from(document.querySelectorAll("main [data-nav-section]"));
		const updateScroll = () => {
			setScrolled(window.scrollY > 16);
			let currentSection = "home";
			for (const target of targets) if (target.getBoundingClientRect().top <= 140) currentSection = target.id;
			setActiveSection(currentSection);
		};
		updateScroll();
		window.addEventListener("scroll", updateScroll, { passive: true });
		window.addEventListener("resize", updateScroll);
		return () => {
			window.removeEventListener("scroll", updateScroll);
			window.removeEventListener("resize", updateScroll);
		};
	}, []);
	const closeMenu = () => setMobileOpen(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: `site-header ${scrolled ? "site-header--scrolled" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "site-header__inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "wordmark",
					href: "#home",
					onClick: closeMenu,
					"aria-label": "Saran Krishna, home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "wordmark__monogram",
						children: "SK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "wordmark__name",
						children: "Saran Krishna"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "desktop-nav",
					"aria-label": "Main navigation",
					children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${item.id}`,
						className: `nav-link ${activeSection === item.id ? "nav-link--active" : ""}`,
						"aria-current": activeSection === item.id ? "location" : void 0,
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-header__actions",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							className: "header-resume",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: Saran_Krishna_Resume_pdf_asset_default.url,
								download: "Saran-Krishna-Resume.pdf",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Download, { "aria-hidden": "true" }), "Résumé"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							className: "header-talk",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#contact",
								children: ["Let’s talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon",
							className: "mobile-menu-toggle",
							"aria-label": mobileOpen ? "Close navigation" : "Open navigation",
							"aria-expanded": mobileOpen,
							"aria-controls": "mobile-navigation",
							onClick: () => setMobileOpen((open) => !open),
							children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Menu, { "aria-hidden": "true" })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			id: "mobile-navigation",
			className: `mobile-nav ${mobileOpen ? "mobile-nav--open" : ""}`,
			"aria-label": "Mobile navigation",
			hidden: !mobileOpen,
			children: [navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `#${item.id}`,
				className: `mobile-nav__link ${activeSection === item.id ? "mobile-nav__link--active" : ""}`,
				onClick: closeMenu,
				"aria-current": activeSection === item.id ? "location" : void 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
			}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "mobile-nav__resume",
				href: Saran_Krishna_Resume_pdf_asset_default.url,
				download: "Saran-Krishna-Resume.pdf",
				onClick: closeMenu,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Download, { "aria-hidden": "true" }), " Download résumé"]
			})]
		})]
	});
}
function SystemBlueprint() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "system-blueprint",
		role: "img",
		"aria-label": "An abstract system map connecting interface, intelligence, and infrastructure",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "system-blueprint__topline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ENGINEERING / 001" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "system-blueprint__live",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " SYSTEMS THINKING"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "blueprint-orbit blueprint-orbit--outer" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "blueprint-orbit blueprint-orbit--inner" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "blueprint-crosshair blueprint-crosshair--horizontal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "blueprint-crosshair blueprint-crosshair--vertical" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "blueprint-node blueprint-node--interface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Code2, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INTERFACE" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "blueprint-node blueprint-node--intelligence",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Sparkles, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INTELLIGENCE" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "blueprint-node blueprint-node--infrastructure",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Server, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INFRASTRUCTURE" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "blueprint-core",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "blueprint-core__mark",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Braces, { "aria-hidden": "true" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ONE CONNECTED SYSTEM" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "system-blueprint__coordinates",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI / FULL-STACK / CLOUD" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "17.3850° N\xA0\xA0 78.4867° E" })]
			})
		]
	});
}
function HeroSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		className: "hero-section",
		"data-nav-section": true,
		"aria-labelledby": "hero-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hero-section__grid",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width hero-layout",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Full-stack AI engineer & solutions architect" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							id: "hero-title",
							children: [
								"Building intelligent systems.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engineering meaningful solutions." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-copy__description",
							children: "I design and develop modern applications, AI-powered systems, and scalable enterprise solutions — turning complex business requirements into reliable software."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "#projects",
										children: ["Explore my work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: Saran_Krishna_Resume_pdf_asset_default.url,
										download: "Saran-Krishna-Resume.pdf",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Download, { "aria-hidden": "true" }), " Download résumé"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "hero-text-link",
									href: "#contact",
									children: ["Let’s talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, { "aria-hidden": "true" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hero-capabilities",
							"aria-label": "Areas of focus",
							children: [
								"AI engineering",
								"Full-stack development",
								"Solution architecture",
								"Cloud & automation"
							].map((capability) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true" }), capability] }, capability))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemBlueprint, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-bottomline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HYDERABAD, INDIA · FULL LIFECYCLE ENGINEERING" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#about",
						children: ["Scroll to explore ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowDown, { "aria-hidden": "true" })]
					})]
				})
			]
		})]
	});
}
function AboutSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "section-band about-section",
		"data-nav-section": true,
		"aria-labelledby": "about-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading section-heading--split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "01 / About" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "about-title",
					children: ["Engineering ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "beyond the code." })]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-heading__aside",
					children: "A complete view of the product, from its first interface to the systems that keep it running."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "about-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "about-copy__lead",
							children: "I’m a full-stack engineer working across web applications, backend services, enterprise systems, and AI integrations."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "My work connects the layers: thoughtful product interfaces, dependable APIs, useful language-model features, and cloud infrastructure. I enjoy understanding the full engineering lifecycle and taking a solution from a complex requirement to software people can rely on." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "inline-link",
							href: "#experience",
							children: ["Explore my professional journey ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "about-principles",
					children: [
						{
							number: "01",
							title: "Understand the system",
							copy: "Start with the people, constraints, and workflows around the problem."
						},
						{
							number: "02",
							title: "Build the right layers",
							copy: "Connect interface, service logic, data, and intelligence with clear boundaries."
						},
						{
							number: "03",
							title: "Own the lifecycle",
							copy: "Design for deployment, observability, and the next change—not just launch day."
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "principle-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "principle-row__number",
								children: item.number
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.copy })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowDownRight, { "aria-hidden": "true" })
						]
					}, item.number))
				})]
			})]
		})
	});
}
function ExpertiseSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "expertise",
		className: "section-band expertise-section",
		"data-nav-section": true,
		"aria-labelledby": "expertise-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "02 / Expertise" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "expertise-title",
						children: [
							"Technology is the toolkit.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Problem-solving is the skill." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-heading__aside",
						children: "A practical toolkit built across product engineering, applied AI, and the infrastructure beneath it."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "expertise-grid",
				children: skillGroups.map((group, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "expertise-item",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "expertise-item__topline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: group.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "expertise-item__description",
							children: group.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "skill-list",
							"aria-label": `${group.title} technologies`,
							children: group.skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: skill }, skill))
						})
					]
				}, group.title))
			})]
		})
	});
}
function ProjectVisual({ project }) {
	const Icon = projectGlyphs[project.id] ?? import_lucide_react.Code2;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "project-visual",
		"data-category": project.category,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "project-visual__trace project-visual__trace--one" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "project-visual__trace project-visual__trace--two" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "project-visual__node project-visual__node--one" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "project-visual__node project-visual__node--two" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "project-visual__glyph",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "project-visual__index",
				children: ["PROJECT / ", project.number]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "project-visual__coordinates",
				children: project.category.toUpperCase()
			})
		]
	});
}
function ProjectCard({ project, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "project-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, { project }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "project-card__body",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "project-card__meta",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "project-status",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), project.status]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: project.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.description }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "project-tags",
					"aria-label": `${project.title} technologies`,
					children: [project.technologies.slice(0, 4).map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: technology }, technology)), project.technologies.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["+", project.technologies.length - 4] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "project-card__action",
					onClick: () => onOpen(project),
					children: ["View project details ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
				})
			]
		})]
	});
}
function ProjectsSection() {
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("All Projects");
	const [selectedProject, setSelectedProject] = (0, import_react.useState)(null);
	const visibleProjects = (0, import_react.useMemo)(() => activeFilter === "All Projects" ? projects : projects.filter((project) => project.category === activeFilter || "additionalCategories" in project && project.additionalCategories.some((category) => category === activeFilter)), [activeFilter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "projects",
		className: "section-band projects-section",
		"data-nav-section": true,
		"aria-labelledby": "projects-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading section-heading--split",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "03 / Selected work" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "projects-title",
						children: [
							"Selected work.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real engineering." })
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-heading__aside",
						children: "A cross-section of AI, enterprise, mobile, and automation concepts. Each project’s delivery status is left open until confirmed."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "project-filters",
					role: "group",
					"aria-label": "Filter projects by category",
					children: projectFilters.map((filter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						variant: activeFilter === filter ? "default" : "outline",
						"aria-pressed": activeFilter === filter,
						onClick: () => setActiveFilter(filter),
						children: filter
					}, filter))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "project-count",
					"aria-live": "polite",
					children: [
						"Showing ",
						visibleProjects.length,
						" ",
						visibleProjects.length === 1 ? "project" : "projects"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "projects-grid",
					children: visibleProjects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, {
						project,
						onOpen: setSelectedProject
					}, project.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: selectedProject !== null,
			onOpenChange: (open) => {
				if (!open) setSelectedProject(null);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				className: "project-dialog max-h-[86vh] max-w-3xl overflow-y-auto border-border bg-card text-card-foreground",
				children: selectedProject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
						className: "project-dialog__header",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "section-eyebrow",
								children: [
									selectedProject.number,
									" / ",
									selectedProject.category
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "project-dialog__title",
								children: selectedProject.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "project-dialog__description",
								children: selectedProject.description
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-dialog__status",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
							"Delivery status: ",
							selectedProject.status.toLowerCase()
						]
					}),
					"frameworks" in selectedProject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-dialog__block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Frameworks named" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "project-tags",
							children: selectedProject.frameworks.map((framework) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: framework }, framework))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-dialog__block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Feature areas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "project-feature-list",
							children: selectedProject.featureAreas.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { "aria-hidden": "true" }), feature] }, feature))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-dialog__block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Technology stack" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "project-tags",
							children: selectedProject.technologies.map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: technology }, technology))
						})]
					})
				] })
			})
		})]
	});
}
function ArchitectureSection() {
	const [activeDiagramId, setActiveDiagramId] = (0, import_react.useState)(architectureDiagrams[0]?.id ?? "document");
	const [activeNodeIndex, setActiveNodeIndex] = (0, import_react.useState)(0);
	const activeDiagram = architectureDiagrams.find((diagram) => diagram.id === activeDiagramId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "architecture",
		className: "section-band architecture-section",
		"data-nav-section": true,
		"aria-labelledby": "architecture-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading section-heading--split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "04 / Architecture" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "architecture-title",
					children: [
						"Thinking in systems.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Building for scale." })
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-heading__aside",
					children: "Clear paths from input to outcome, with each part of the system doing a defined job."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "architecture-workbench",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "architecture-tabs",
					role: "group",
					"aria-label": "Choose an architecture diagram",
					children: architectureDiagrams.map((diagram) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						"aria-pressed": activeDiagramId === diagram.id,
						variant: activeDiagramId === diagram.id ? "default" : "ghost",
						size: "sm",
						onClick: () => {
							setActiveDiagramId(diagram.id);
							setActiveNodeIndex(0);
						},
						children: diagram.label
					}, diagram.id))
				}), activeDiagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: `panel-${activeDiagram.id}`,
					className: "architecture-panel",
					"aria-live": "polite",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "architecture-panel__heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "architecture-panel__index",
								children: ["SYSTEM MAP / ", activeDiagram.id.toUpperCase()]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: activeDiagram.title })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Network, { "aria-hidden": "true" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "architecture-panel__summary",
							children: activeDiagram.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "architecture-flow",
							"aria-label": `${activeDiagram.title} steps`,
							children: activeDiagram.nodes.map((node, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "architecture-flow__item",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: activeNodeIndex === index ? "secondary" : "outline",
									className: `architecture-node ${activeNodeIndex === index ? "architecture-node--active" : ""}`,
									"aria-pressed": activeNodeIndex === index,
									onClick: () => setActiveNodeIndex(index),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "architecture-node__index",
										children: String(index + 1).padStart(2, "0")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: node.label })]
								}), index < activeDiagram.nodes.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ChevronRight, {
									className: "architecture-flow__connector",
									"aria-hidden": "true"
								})]
							}, node.label))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "architecture-node-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "architecture-node-detail__signal" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: activeDiagram.nodes[activeNodeIndex]?.detail ?? activeDiagram.nodes[0]?.detail }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									String(activeNodeIndex + 1).padStart(2, "0"),
									" / ",
									String(activeDiagram.nodes.length).padStart(2, "0")
								] })
							]
						})
					]
				})]
			})]
		})
	});
}
function OperationsSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "operations",
		className: "section-band operations-section",
		"data-nav-section": true,
		"aria-labelledby": "operations-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width operations-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "operations-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "05 / Beyond code" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "operations-title",
						children: [
							"From development",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "to deployment." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Engineering continues after the code is written. I work across deployment, infrastructure, monitoring, and the operational details that keep applications dependable." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "inline-link",
						href: "#contact",
						children: ["Build the whole system ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "operations-console",
				"aria-label": "Infrastructure and operations capabilities",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "operations-console__topline",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ops / capabilities" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01 — 10" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "operations-console__prompt",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "$" }), " systems that ship and stay healthy"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: operationalCapabilities.map((capability, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { "aria-hidden": "true" }),
						capability
					] }, capability)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "operations-console__footer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DEPLOY" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, { "aria-hidden": "true" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OBSERVE" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowRight, { "aria-hidden": "true" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "IMPROVE" })
						]
					})
				]
			})]
		})
	});
}
function ExperienceSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "experience",
		className: "section-band experience-section",
		"data-nav-section": true,
		"aria-labelledby": "experience-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading section-heading--split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "06 / Experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					id: "experience-title",
					children: [
						"Professional",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "journey." })
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-heading__aside",
					children: "Three roles at E Com Security Solutions, Hyderabad—progressing from product foundations to AI engineering."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "experience-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "experience-timeline",
					children: experience.map((role, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "experience-role",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "experience-role__rail",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "experience-role__line" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "experience-role__body",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "experience-role__meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role.period }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role.location })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: role.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "experience-role__company",
									children: role.company
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: role.highlights.map((highlight) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: highlight }, highlight)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "project-tags experience-role__tags",
									"aria-label": `${role.title} technologies`,
									children: role.technologies.map((technology) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: technology }, technology))
								})
							]
						})]
					}, role.title))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "education-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "education-note__icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Database, { "aria-hidden": "true" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "Education" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: education.degree }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: education.institution }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: education.period }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: education.location })] })
					]
				})]
			})]
		})
	});
}
function ContactSection() {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [draftHref, setDraftHref] = (0, import_react.useState)("");
	const handleSubmit = (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		if (!form.checkValidity()) {
			setStatus("invalid");
			return;
		}
		const formData = new FormData(form);
		const name = String(formData.get("name") ?? "").trim();
		const email = String(formData.get("email") ?? "").trim();
		const subject = String(formData.get("subject") ?? "").trim();
		const message = String(formData.get("message") ?? "").trim();
		if (!name || !email || !subject || !message) {
			setStatus("invalid");
			return;
		}
		setStatus("preparing");
		window.setTimeout(() => {
			try {
				const body = `From: ${name} (${email})\n\n${message}`;
				setDraftHref(`mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
				setStatus("ready");
			} catch {
				setStatus("error");
			}
		}, 300);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "section-band contact-section",
		"data-nav-section": true,
		"aria-labelledby": "contact-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "contact-topline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEyebrow, { children: "07 / Contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HYDERABAD · INDIA" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "contact-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "contact-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "contact-title",
							children: [
								"Have an idea?",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Let’s build something meaningful." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Whether you’re building an intelligent product, scaling an application, or exploring automation opportunities, I’d be happy to connect." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "contact-email",
							href: `mailto:${profile.email}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Mail, { "aria-hidden": "true" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.email }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "social-links",
							"aria-label": "Social profiles",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "social-link",
								href: "https://github.com/saranobyl01",
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ExternalLink, { "aria-hidden": "true" }), "GitHub"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "social-link",
								href: "https://www.linkedin.com/in/saran-krishna-0198771b1/",
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.User, { "aria-hidden": "true" }), "LinkedIn"]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "contact-form",
					onSubmit: handleSubmit,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-form__heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "START A CONVERSATION" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FIELDS MARKED * ARE REQUIRED" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-form__grid",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "contact-name",
										children: "Name *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "contact-name",
										name: "name",
										autoComplete: "name",
										required: true,
										placeholder: "Your name",
										onChange: () => status !== "idle" && setStatus("idle")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-field",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "contact-email",
										children: "Email *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "contact-email",
										name: "email",
										type: "email",
										autoComplete: "email",
										required: true,
										placeholder: "you@example.com",
										onChange: () => status !== "idle" && setStatus("idle")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-field form-field--full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "contact-subject",
										children: "Subject *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "contact-subject",
										name: "subject",
										required: true,
										placeholder: "What would you like to build?",
										onChange: () => status !== "idle" && setStatus("idle")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-field form-field--full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "contact-message",
										children: "Message *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										id: "contact-message",
										name: "message",
										required: true,
										rows: 4,
										placeholder: "Tell me a little about your idea…",
										onChange: () => status !== "idle" && setStatus("idle")
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-form__submit-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: status === "preparing",
								children: [status === "preparing" ? "Preparing email…" : "Prepare email", status === "preparing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "submit-spinner",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Opens your email app. Nothing is sent or stored here." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "form-feedback",
							"aria-live": "polite",
							role: status === "invalid" || status === "error" ? "alert" : "status",
							children: [
								status === "invalid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Please complete each field with a valid email address." }),
								status === "preparing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Preparing a message draft…" }),
								status === "ready" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Your draft is ready. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: draftHref,
										children: "Open it in your email app"
									}),
									" and send it there. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "This site does not send messages itself." })
								] }),
								status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Could not prepare the draft. Please email ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${profile.email}`,
										children: profile.email
									}),
									" directly."
								] })
							]
						})
					]
				})]
			})]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "site-footer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "content-width site-footer__inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "wordmark",
					href: "#home",
					"aria-label": "Saran Krishna, back to top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "wordmark__monogram",
						children: "SK"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "wordmark__name",
						children: "Saran Krishna"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Full-stack AI engineer · Building complete solutions." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "site-footer__actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Saran Krishna"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#home",
						children: ["Back to top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })]
					})]
				})
			]
		})
	});
}
function PortfolioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "portfolio-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#main-content",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNavigation, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AboutSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpertiseSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectsSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchitectureSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperationsSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceSection, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactSection, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "back-to-top",
				href: "#home",
				"aria-label": "Back to top",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { "aria-hidden": "true" })
			})
		]
	});
}
var SplitComponent = PortfolioPage;
//#endregion
export { SplitComponent as component };
