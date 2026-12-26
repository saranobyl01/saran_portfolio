import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Database,
  Download,
  FileText,
  ExternalLink,
  Layers3,
  User,
  Mail,
  Menu,
  Network,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { sendContactEmail } from "@/lib/contact";
import { COUNTRY_CODES, DEFAULT_COUNTRY_CODE, validatePhoneNumber } from "@/lib/phone";
import {
  architectureDiagrams,
  education,
  experience,
  operationalCapabilities,
  profile,
  projectFilters,
  projects,
  skillGroups,
  type ProjectFilter,
} from "@/data/portfolio";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Projects", id: "projects" },
  { label: "Architecture", id: "architecture" },
  { label: "Beyond code", id: "operations" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

const projectGlyphs: Record<string, LucideIcon> = {
  "document-intelligence": FileText,
  "security-compliance": ShieldCheck,
  "agent-workflow": Workflow,
  "odoo-erp": Layers3,
  "whatsapp-crm": Mail,
  "security-report-analyzer": Search,
  "hybrid-alert-search": Network,
  "rummy-ludo": Smartphone,
  "opinion-trading": ArrowUpRight,
  "home-services": Layers3,
};

type PortfolioProject = (typeof projects)[number];

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="section-eyebrow">
      <span className="section-eyebrow__rule" aria-hidden="true" />
      {children}
    </p>
  );
}

function SiteNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main [data-nav-section]"));
    const updateScroll = () => {
      setScrolled(window.scrollY > 16);
      let currentSection = "home";
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= 140) currentSection = target.id;
      }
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

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Saran Krishna, home">
          <img src="/logo.png" alt="" className="wordmark__logo" aria-hidden="true" />
          <span className="wordmark__name">Saran Krishna</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "nav-link--active" : ""}`}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <Button asChild variant="outline" size="sm" className="header-resume">
            <a href="/Saran-Krishna-Resume.pdf" download="Saran-Krishna-Resume.pdf">
              <Download aria-hidden="true" />
              Résumé
            </a>
          </Button>
          <Button asChild size="sm" className="header-talk">
            <a href="#contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${mobileOpen ? "mobile-nav--open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav__link ${activeSection === item.id ? "mobile-nav__link--active" : ""}`}
            onClick={closeMenu}
            aria-current={activeSection === item.id ? "location" : undefined}
          >
            <span>{item.label}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
        <a
          className="mobile-nav__resume"
          href="/Saran-Krishna-Resume.pdf"
          download="Saran-Krishna-Resume.pdf"
          onClick={closeMenu}
        >
          <Download aria-hidden="true" /> Download résumé
        </a>
      </nav>
    </header>
  );
}

function SystemBlueprint() {
  return (
    <div
      className="system-blueprint"
      role="img"
      aria-label="An abstract system map connecting interface, intelligence, and infrastructure"
    >
      <div className="system-blueprint__topline">
        <span>ENGINEERING / 001</span>
        <span className="system-blueprint__live">
          <span /> SYSTEMS THINKING
        </span>
      </div>
      <div className="blueprint-orbit blueprint-orbit--outer" />
      <div className="blueprint-orbit blueprint-orbit--inner" />
      <div className="blueprint-crosshair blueprint-crosshair--horizontal" />
      <div className="blueprint-crosshair blueprint-crosshair--vertical" />
      <div className="blueprint-node blueprint-node--interface">
        <Code2 aria-hidden="true" />
        <span>INTERFACE</span>
      </div>
      <div className="blueprint-node blueprint-node--intelligence">
        <Sparkles aria-hidden="true" />
        <span>INTELLIGENCE</span>
      </div>
      <div className="blueprint-node blueprint-node--infrastructure">
        <Server aria-hidden="true" />
        <span>INFRASTRUCTURE</span>
      </div>
      <div className="blueprint-core">
        <div className="blueprint-core__mark">
          <Braces aria-hidden="true" />
        </div>
        <span>ONE CONNECTED SYSTEM</span>
      </div>
      <div className="system-blueprint__coordinates">
        <span>AI / FULL-STACK / CLOUD</span>
        <span>17.3850° N&nbsp;&nbsp; 78.4867° E</span>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="home" className="hero-section" data-nav-section aria-labelledby="hero-title">
      <div className="hero-section__grid" aria-hidden="true" />
      <div className="content-width hero-layout">
        <div className="hero-copy">
          <SectionEyebrow>Full-stack AI engineer &amp; solutions architect</SectionEyebrow>
          <h1 id="hero-title">
            Building intelligent systems.
            <br />
            <span>Engineering meaningful solutions.</span>
          </h1>
          <p className="hero-copy__description">
            I design and develop modern applications, AI-powered systems, and scalable enterprise
            solutions - turning complex business requirements into reliable software.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg">
              <a href="#projects">
                Explore my work <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/Saran-Krishna-Resume.pdf" download="Saran-Krishna-Resume.pdf">
                <Download aria-hidden="true" /> Download résumé
              </a>
            </Button>
            <a className="hero-text-link" href="#contact">
              Let’s talk <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-capabilities" aria-label="Areas of focus">
            {[
              "AI engineering",
              "Full-stack development",
              "Solution architecture",
              "Cloud & automation",
            ].map((capability) => (
              <span key={capability}>
                <span aria-hidden="true" />
                {capability}
              </span>
            ))}
          </div>
        </div>
        <SystemBlueprint />
        <div className="hero-bottomline">
          <span>HYDERABAD, INDIA · FULL LIFECYCLE ENGINEERING</span>
          <a href="#about">
            Scroll to explore <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="section-band about-section"
      data-nav-section
      aria-labelledby="about-title"
    >
      <div className="content-width">
        <div className="section-heading section-heading--split">
          <div>
            <SectionEyebrow>01 / About</SectionEyebrow>
            <h2 id="about-title">
              Engineering <span>beyond the code.</span>
            </h2>
          </div>
          <p className="section-heading__aside">
            A complete view of the product, from its first interface to the systems that keep it
            running.
          </p>
        </div>
        <div className="about-layout">
          <div className="about-copy">
            <p className="about-copy__lead">
              I’m a full-stack engineer working across web applications, backend services,
              enterprise systems, and AI integrations.
            </p>
            <p>
              My work connects the layers: thoughtful product interfaces, dependable APIs, useful
              language-model features, and cloud infrastructure. I enjoy understanding the full
              engineering lifecycle and taking a solution from a complex requirement to software
              people can rely on.
            </p>
            <a className="inline-link" href="#experience">
              Explore my professional journey <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="about-principles">
            {[
              {
                number: "01",
                title: "Understand the system",
                copy: "Start with the people, constraints, and workflows around the problem.",
              },
              {
                number: "02",
                title: "Build the right layers",
                copy: "Connect interface, service logic, data, and intelligence with clear boundaries.",
              },
              {
                number: "03",
                title: "Own the lifecycle",
                copy: "Design for deployment, observability, and the next change — not just launch day.",
              },
            ].map((item) => (
              <div className="principle-row" key={item.number}>
                <span className="principle-row__number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <ArrowDownRight aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="section-band expertise-section"
      data-nav-section
      aria-labelledby="expertise-title"
    >
      <div className="content-width">
        <div className="section-heading">
          <SectionEyebrow>02 / Expertise</SectionEyebrow>
          <h2 id="expertise-title">
            Technology is the toolkit.
            <br />
            <span>Problem-solving is the skill.</span>
          </h2>
          <p className="section-heading__aside">
            A practical toolkit built across product engineering, applied AI, and the infrastructure
            beneath it.
          </p>
        </div>
        <div className="expertise-grid">
          {skillGroups.map((group, index) => (
            <article className="expertise-item" key={group.title}>
              <div className="expertise-item__topline">
                <span>0{index + 1}</span>
                <ArrowUpRight aria-hidden="true" />
              </div>
              <h3>{group.title}</h3>
              <p className="expertise-item__description">{group.description}</p>
              <ul className="skill-list" aria-label={`${group.title} technologies`}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ project }: { project: PortfolioProject }) {
  const Icon = projectGlyphs[project.id] ?? Code2;
  return (
    <div className="project-visual" data-category={project.category} aria-hidden="true">
      <div className="project-visual__trace project-visual__trace--one" />
      <div className="project-visual__trace project-visual__trace--two" />
      <div className="project-visual__node project-visual__node--one" />
      <div className="project-visual__node project-visual__node--two" />
      <div className="project-visual__glyph">
        <Icon />
      </div>
      <span className="project-visual__index">PROJECT / {project.number}</span>
      <span className="project-visual__coordinates">{project.category.toUpperCase()}</span>
    </div>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.category}</span>
          <span className="project-status">
            <span />
            {project.status}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-tags" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 4).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
          {project.technologies.length > 4 && <li>+{project.technologies.length - 4}</li>}
        </ul>
        <Button variant="ghost" className="project-card__action" onClick={() => onOpen(project)}>
          View project details <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const visibleProjects = useMemo(
    () =>
      activeFilter === "All Projects"
        ? projects
        : projects.filter(
            (project) =>
              project.category === activeFilter ||
              ("additionalCategories" in project &&
                project.additionalCategories.some((category) => category === activeFilter)),
          ),
    [activeFilter],
  );

  return (
    <section
      id="projects"
      className="section-band projects-section"
      data-nav-section
      aria-labelledby="projects-title"
    >
      <div className="content-width">
        <div className="section-heading section-heading--split">
          <div>
            <SectionEyebrow>03 / Selected work</SectionEyebrow>
            <h2 id="projects-title">
              Selected work.
              <br />
              <span>Real engineering.</span>
            </h2>
          </div>
          <p className="section-heading__aside">
            A cross-section of AI, enterprise, mobile, and automation concepts. Each project’s
            delivery status is left open until confirmed.
          </p>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              size="sm"
              variant={activeFilter === filter ? "default" : "outline"}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
        <p className="project-count" aria-live="polite">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        </p>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>
      </div>
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="project-dialog max-h-[86vh] max-w-3xl overflow-y-auto border-border bg-card text-card-foreground">
          {selectedProject && (
            <>
              <DialogHeader className="project-dialog__header">
                <p className="section-eyebrow">
                  {selectedProject.number} / {selectedProject.category}
                </p>
                <DialogTitle className="project-dialog__title">{selectedProject.title}</DialogTitle>
                <DialogDescription className="project-dialog__description">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              <div className="project-dialog__status">
                <span />
                Delivery status: {selectedProject.status.toLowerCase()}
              </div>
              {"frameworks" in selectedProject && (
                <div className="project-dialog__block">
                  <h3>Frameworks named</h3>
                  <ul className="project-tags">
                    {selectedProject.frameworks.map((framework) => (
                      <li key={framework}>{framework}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="project-dialog__block">
                <h3>Feature areas</h3>
                <ul className="project-feature-list">
                  {selectedProject.featureAreas.map((feature) => (
                    <li key={feature}>
                      <Check aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="project-dialog__block">
                <h3>Technology stack</h3>
                <ul className="project-tags">
                  {selectedProject.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ArchitectureSection() {
  const [activeDiagramId, setActiveDiagramId] = useState<string>(
    architectureDiagrams[0]?.id ?? "document",
  );
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const activeDiagram = architectureDiagrams.find((diagram) => diagram.id === activeDiagramId);

  return (
    <section
      id="architecture"
      className="section-band architecture-section"
      data-nav-section
      aria-labelledby="architecture-title"
    >
      <div className="content-width">
        <div className="section-heading section-heading--split">
          <div>
            <SectionEyebrow>04 / Architecture</SectionEyebrow>
            <h2 id="architecture-title">
              Thinking in systems.
              <br />
              <span>Building for scale.</span>
            </h2>
          </div>
          <p className="section-heading__aside">
            Clear paths from input to outcome, with each part of the system doing a defined job.
          </p>
        </div>
        <div className="architecture-workbench">
          <div
            className="architecture-tabs"
            role="group"
            aria-label="Choose an architecture diagram"
          >
            {architectureDiagrams.map((diagram) => (
              <Button
                key={diagram.id}
                type="button"
                aria-pressed={activeDiagramId === diagram.id}
                variant={activeDiagramId === diagram.id ? "default" : "ghost"}
                size="sm"
                onClick={() => {
                  setActiveDiagramId(diagram.id);
                  setActiveNodeIndex(0);
                }}
              >
                {diagram.label}
              </Button>
            ))}
          </div>
          {activeDiagram && (
            <div id={`panel-${activeDiagram.id}`} className="architecture-panel" aria-live="polite">
              <div className="architecture-panel__heading">
                <div>
                  <span className="architecture-panel__index">
                    SYSTEM MAP / {activeDiagram.id.toUpperCase()}
                  </span>
                  <h3>{activeDiagram.title}</h3>
                </div>
                <Network aria-hidden="true" />
              </div>
              <p className="architecture-panel__summary">{activeDiagram.summary}</p>
              <div className="architecture-flow" aria-label={`${activeDiagram.title} steps`}>
                {activeDiagram.nodes.map((node, index) => (
                  <div className="architecture-flow__item" key={node.label}>
                    <Button
                      type="button"
                      variant={activeNodeIndex === index ? "secondary" : "outline"}
                      className={`architecture-node ${activeNodeIndex === index ? "architecture-node--active" : ""}`}
                      aria-pressed={activeNodeIndex === index}
                      onClick={() => setActiveNodeIndex(index)}
                    >
                      <span className="architecture-node__index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{node.label}</span>
                    </Button>
                    {index < activeDiagram.nodes.length - 1 && (
                      <ChevronRight className="architecture-flow__connector" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
              <div className="architecture-node-detail" aria-live="polite">
                <span className="architecture-node-detail__signal" />
                <p>
                  {activeDiagram.nodes[activeNodeIndex]?.detail ?? activeDiagram.nodes[0]?.detail}
                </p>
                <span>
                  {String(activeNodeIndex + 1).padStart(2, "0")} /{" "}
                  {String(activeDiagram.nodes.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function OperationsSection() {
  return (
    <section
      id="operations"
      className="section-band operations-section"
      data-nav-section
      aria-labelledby="operations-title"
    >
      <div className="content-width operations-layout">
        <div className="operations-copy">
          <SectionEyebrow>05 / Beyond code</SectionEyebrow>
          <h2 id="operations-title">
            From development
            <br />
            <span>to deployment.</span>
          </h2>
          <p>
            Engineering continues after the code is written. I work across deployment,
            infrastructure, monitoring, and the operational details that keep applications
            dependable.
          </p>
          <a className="inline-link" href="#contact">
            Build the whole system <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="operations-console" aria-label="Infrastructure and operations capabilities">
          <div className="operations-console__topline">
            <span>
              <span /> <span /> <span />
            </span>
            <span>ops / capabilities</span>
            <span>01 — 10</span>
          </div>
          <div className="operations-console__prompt">
            <span>$</span> systems that ship and stay healthy
          </div>
          <ul>
            {operationalCapabilities.map((capability, index) => (
              <li key={capability}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Check aria-hidden="true" />
                {capability}
              </li>
            ))}
          </ul>
          <div className="operations-console__footer">
            <span>DEPLOY</span>
            <ArrowRight aria-hidden="true" />
            <span>OBSERVE</span>
            <ArrowRight aria-hidden="true" />
            <span>IMPROVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-band experience-section"
      data-nav-section
      aria-labelledby="experience-title"
    >
      <div className="content-width">
        <div className="section-heading section-heading--split">
          <div>
            <SectionEyebrow>06 / Experience</SectionEyebrow>
            <h2 id="experience-title">
              Professional
              <br />
              <span>journey.</span>
            </h2>
          </div>
          <p className="section-heading__aside">
            Three roles at E Com Security Solutions, Hyderabad - progressing from product
            foundations to AI engineering.
          </p>
        </div>
        <div className="experience-layout">
          <div className="experience-timeline">
            {experience.map((role, index) => (
              <article className="experience-role" key={role.title}>
                <div className="experience-role__rail">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="experience-role__line" />
                </div>
                <div className="experience-role__body">
                  <div className="experience-role__meta">
                    <span>{role.period}</span>
                    <span>{role.location}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p className="experience-role__company">{role.company}</p>
                  <ul>
                    {role.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <ul
                    className="project-tags experience-role__tags"
                    aria-label={`${role.title} technologies`}
                  >
                    {role.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <aside className="education-note">
            <span className="education-note__icon">
              <Database aria-hidden="true" />
            </span>
            <SectionEyebrow>Education</SectionEyebrow>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <div>
              <span>{education.period}</span>
              <span>{education.location}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

type ContactState = "idle" | "invalid" | "unverified" | "sending" | "sent" | "error";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function ContactSection() {
  const [status, setStatus] = useState<ContactState>("idle");
  const [countryCode, setCountryCode] = useState<string>(DEFAULT_COUNTRY_CODE);
  const [validationError, setValidationError] = useState<string>("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const startedAtRef = useRef<number>(Date.now());
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const siteKey = import.meta.env["VITE_TURNSTILE_SITE_KEY"];
  const selectedCountry = COUNTRY_CODES.find((c) => c.value === countryCode) ?? COUNTRY_CODES[0];

  useEffect(() => {
    startedAtRef.current = Date.now();
    if (!siteKey) return;

    let cancelled = false;
    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
      if (turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: (token) => {
          setTurnstileToken(token);
          setStatus((prev) => (prev === "unverified" ? "idle" : prev));
        },
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SCRIPT_URL}"]`,
      );
      if (!script) {
        script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT_URL;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", mountWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", mountWidget);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setValidationError("");
      setStatus("invalid");
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const company = String(formData.get("company") ?? "");
    if (!name || !email || !subject || !message) {
      setValidationError("");
      setStatus("invalid");
      return;
    }

    const phoneValidation = validatePhoneNumber(countryCode, phone);
    if (!phoneValidation.valid) {
      setValidationError(phoneValidation.message);
      setStatus("invalid");
      return;
    }

    if (!turnstileToken) {
      setValidationError("");
      setStatus("unverified");
      return;
    }

    setValidationError("");
    setStatus("sending");
    try {
      await sendContactEmail({
        data: {
          name,
          email,
          countryCode,
          phone,
          subject,
          message,
          company,
          startedAt: startedAtRef.current,
          turnstileToken,
        },
      });
      form.reset();
      setCountryCode(DEFAULT_COUNTRY_CODE);
      startedAtRef.current = Date.now();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      setTurnstileToken("");
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    }
  };

  return (
    <section
      id="contact"
      className="section-band contact-section"
      data-nav-section
      aria-labelledby="contact-title"
    >
      <div className="content-width">
        <div className="contact-topline">
          <SectionEyebrow>07 / Contact</SectionEyebrow>
          <span>HYDERABAD · INDIA</span>
        </div>
        <div className="contact-layout">
          <div className="contact-copy">
            <h2 id="contact-title">
              Have an idea?
              <br />
              <span>Let’s build something meaningful.</span>
            </h2>
            <p>
              Whether you’re building an intelligent product, scaling an application, or exploring
              automation opportunities, I’d be happy to connect.
            </p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              <span>{profile.email}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <div className="social-links" aria-label="Social profiles">
              <a
                className="social-link"
                href="https://github.com/saranobyl01"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink aria-hidden="true" />
                GitHub
              </a>
              <a
                className="social-link"
                href="https://www.linkedin.com/in/saran-krishna-0198771b1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <User aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__heading">
              <span>START A CONVERSATION</span>
              <span>FIELDS MARKED * ARE REQUIRED</span>
            </div>
            <div className="contact-form__grid">
              <div className="form-field">
                <Label htmlFor="contact-name">Name *</Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="Your name"
                  onChange={() => status !== "idle" && setStatus("idle")}
                />
              </div>
              <div className="form-field">
                <Label htmlFor="contact-email">Email *</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                  onChange={() => status !== "idle" && setStatus("idle")}
                />
              </div>
              <div className="form-field form-field--full">
                <Label htmlFor="contact-phone">Contact Number</Label>
                <div className="phone-input-group">
                  <Select
                    value={countryCode}
                    onValueChange={(value) => {
                      setCountryCode(value);
                      if (status !== "idle") {
                        setValidationError("");
                        setStatus("idle");
                      }
                    }}
                  >
                    <SelectTrigger className="phone-input-group__select" aria-label="Country code">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRY_CODES.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                          {country.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    maxLength={30}
                    placeholder={`${selectedCountry?.placeholder ?? "Phone number"} (optional)`}
                    onChange={() => {
                      if (status !== "idle") {
                        setValidationError("");
                        setStatus("idle");
                      }
                    }}
                  />
                </div>
              </div>
              <div className="form-field form-field--full">
                <Label htmlFor="contact-subject">Subject *</Label>
                <Input
                  id="contact-subject"
                  name="subject"
                  required
                  minLength={3}
                  maxLength={120}
                  placeholder="What would you like to build?"
                  onChange={() => status !== "idle" && setStatus("idle")}
                />
              </div>
              <div className="form-field form-field--full">
                <Label htmlFor="contact-message">Message *</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={4}
                  placeholder="Tell me a little about your idea…"
                  onChange={() => status !== "idle" && setStatus("idle")}
                />
              </div>
            </div>
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="contact-honeypot"
            />
            <div className="contact-turnstile" ref={turnstileContainerRef} />
            <div className="contact-form__submit-row">
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
                {status === "sending" ? (
                  <span className="submit-spinner" aria-hidden="true" />
                ) : (
                  <ArrowUpRight aria-hidden="true" />
                )}
              </Button>
              <span>Sends directly to my inbox.</span>
            </div>
            <div
              className="form-feedback"
              aria-live="polite"
              role={
                status === "invalid" || status === "unverified" || status === "error"
                  ? "alert"
                  : "status"
              }
            >
              {status === "invalid" && (
                <p>
                  {validationError ||
                    "Please complete each required field with a valid email address."}
                </p>
              )}
              {status === "unverified" && (
                <p>Please complete the Cloudflare verification check before sending.</p>
              )}
              {status === "sending" && <p>Sending your message…</p>}
              {status === "sent" && (
                <p>Message sent. Thanks for reaching out. I’ll reply to your email soon.</p>
              )}
              {status === "error" && (
                <p>
                  Could not send your message right now. Please email{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width site-footer__inner">
        <a className="wordmark" href="#home" aria-label="Saran Krishna, back to top">
          <img src="/logo.png" alt="" className="wordmark__logo" aria-hidden="true" />
          <span className="wordmark__name">Saran Krishna</span>
        </a>
        <p>Full-stack AI engineer · Building complete solutions.</p>
        <div className="site-footer__actions">
          <span>© {new Date().getFullYear()} Saran Krishna</span>
          <a href="#home">
            Back to top <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function PortfolioPage() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteNavigation />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ArchitectureSection />
        <OperationsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <a className="back-to-top" href="#home" aria-label="Back to top">
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
