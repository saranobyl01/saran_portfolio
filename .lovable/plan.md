# Saran Krishna — Personal Portfolio

## Goal
Replace the starter screen with a polished, responsive portfolio for Saran Krishna, positioned as a Full-Stack AI Engineer & Solutions Architect. Follow the uploaded brief’s dark visual direction and central message: “I don't just build applications. I engineer complete solutions.”

## What will be built
- A one-page portfolio at `/`, with sticky desktop and mobile navigation and smooth scrolling across Home, About, Expertise, Projects, Experience, Architecture, Beyond Code, and Contact.
- An editorial hero, restrained technical visuals, an engineering introduction, six skills groups, and an operations-focused section, using only the supplied professional information.
- A filterable project showcase for the ten projects supplied in the brief, with accessible detail views for descriptions, technologies, and features. Use transparent “status to verify” labels rather than implying delivery or production status; keep project-brief details distinct from résumé work when their technology stacks differ.
- Three responsive, keyboard-accessible architecture diagrams with interactive nodes and concise explanations.
- A professional timeline using the résumé’s three roles at E Com Security Solutions (Associate Software Developer, April–December 2023; Full Stack Developer, January–December 2024; Full Stack AI Engineer, January 2025–Present), plus the supplied B.Sc. Data Science education entry.
- A working download for the uploaded résumé PDF, with the résumé action clearly named and the provided email available as a contact link. Keep LinkedIn and GitHub clearly marked as unconfigured; do not publish the résumé’s phone number unless specifically requested.
- A contact form with validation and clear loading/error/confirmation states. Since this phase is frontend-only and no email destination or service is supplied, it will not claim that a message was delivered.
- No invented employment history, metrics, project outcomes, or deployment claims; use only information supplied in the brief and résumé.
- Page-specific title, description, and social metadata for the portfolio.

## Technical approach
- Keep the existing TanStack Start, React, TypeScript, and Tailwind v4 setup; implement the requested scrolling sections on the existing `/` page.
- Use semantic design tokens for the brief’s palette, Space Grotesk/Inter typography, Lucide icons already available in the project, and reusable local TypeScript data for projects and skills.
- Keep this initial scope frontend-only: no database, email service, AI features, or admin tools.
- Verify project filtering, detail views, navigation, form validation, keyboard access, reduced-motion behavior, and desktop/mobile layouts; run the relevant routing test and inspect the preview/build diagnostics.

## Pending information
LinkedIn and GitHub URLs and project statuses were not supplied, so they will remain clearly marked as unconfigured or to verify. Email delivery is not part of this frontend-only phase.