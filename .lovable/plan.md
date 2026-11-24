# Saran Krishna — Personal Portfolio

## Goal
Replace the starter screen with a polished, responsive portfolio for Saran Krishna, positioned as a Full-Stack AI Engineer & Solutions Architect. Follow the uploaded brief’s dark visual direction and central message: “I don't just build applications. I engineer complete solutions.”

## What will be built
- A one-page portfolio at `/`, with sticky desktop and mobile navigation and smooth scrolling across Home, About, Expertise, Projects, Experience, Architecture, Beyond Code, and Contact.
- An editorial hero, restrained technical visuals, an engineering introduction, six skills groups, and an operations-focused section, using only the supplied professional information.
- A filterable project showcase for the ten supplied projects, with accessible detail views for their descriptions, technologies, and features. Use transparent “status to verify” labels rather than implying delivery or production status.
- Three responsive, keyboard-accessible architecture diagrams with interactive nodes and concise explanations.
- A contact form with validation and clear loading/error/confirmation states. Since this phase is frontend-only and no email destination or service is supplied, it will not claim that a message was delivered.
- Explicit placeholders for unprovided profile links and email. Keep résumé-dependent career details and the real download pending until the verified résumé file is supplied; do not invent employment history.
- Page-specific title, description, and social metadata for the portfolio.

## Technical approach
- Keep the existing TanStack Start, React, TypeScript, and Tailwind v4 setup; implement the requested scrolling sections on the existing `/` page.
- Use semantic design tokens for the brief’s palette, Space Grotesk/Inter typography, Lucide icons already available in the project, and reusable local TypeScript data for projects and skills.
- Keep this initial scope frontend-only: no database, email service, AI features, or admin tools.
- Verify project filtering, detail views, navigation, form validation, keyboard access, reduced-motion behavior, and desktop/mobile layouts; run the relevant routing test and inspect the preview/build diagnostics.

## Pending information
The résumé itself has not been attached yet. Until it is provided, career history and a real résumé download remain marked as pending. LinkedIn, GitHub, and email details will remain clearly identifiable placeholders.