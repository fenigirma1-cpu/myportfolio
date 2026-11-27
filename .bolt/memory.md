# Project memory

## Product intent & audience

- Personal portfolio for **Feni Girma** (Frontend & Mobile Developer).
- Goal: attract clients, employers, and collaborators by showcasing skills, projects, experience, and contact info.
- Production-ready, deployable on Vercel.

## Brand personality & voice

- Professional, premium, modern.
- Confident but understated; no fake claims or inflated metrics.
- Clear, plain-spoken copy centered on practical outcomes.

## Visual design & UX direction

- Premium **dark theme** with gradients, subtle glowing effects, faint grid background.
- Exact palette: bg `#080D1A`, secondary bg `#101A2E`, primary blue `#2563EB`, accent blue `#60A5FA`, text `#FFFFFF`, secondary text `#A1AFC4`.
- Rounded cards, clean spacing, gradient text accents, tasteful hover/lift animations; scroll-reveal fade-ins.
- Fully responsive: desktop, tablet, mobile; mobile uses a slide-down nav menu.
- Accessible: semantic HTML, labels, focus rings, skip-to-content link.
- Skills shown as tags only — never invent proficiency percentages.
- Images use SVG/gradient placeholders (Pexels unavailable); profile is a gradient monogram.
- Framework: Vite + React + TypeScript + Tailwind + lucide-react. No extra UI/icon packages.
- Imports use `@/` path alias to `src/`.

## Decisions, constraints & rationale

- Project data centralized in one file for easy updates.
- Project cards include Live Demo + GitHub buttons; Live Demo disabled as "coming soon" placeholder until real URLs provided — no fake links.
- Contact form validated client-side (name, email, subject, message); does not pretend to send. Falls back to "Open in email app" using the contact email since no backend/email service is configured.
- React Router not used (single-page sections + smooth nav).
- Both `tsc` typecheck and Vite build pass with no errors.

## Open questions & assumptions

- Real profile photo needed (currently gradient placeholder).
- Real LinkedIn URL and contact email still placeholders.
- Live demo URLs for projects pending; currently labeled "coming soon".
- GitHub confirmed: https://github.com/fenigirma1-cpu.
- `.bolt/prompt` contains global design/stack instructions; not restated here.