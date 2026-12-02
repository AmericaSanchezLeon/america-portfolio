# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences with equal weight:
- **Hiring teams** (recruiters, design/engineering managers) evaluating América for UX engineer, UI developer or creative technologist roles. Their job: judge range and craft fast, then download the resume or get in touch.
- **Freelance clients** (brands, studios, institutions) looking for illustration, editorial/book design, interactive work or web development. Their job: see whether her hand fits their project, then write to her.

## Product Purpose
Personal portfolio of América Sanchez Leon: a showcase of freelance, academic and award-recognised work. Success is a visitor who leaves with a clear sense of her voice and contacts her (email, WhatsApp, LinkedIn) or downloads the resume.

## Positioning
A creative technologist first: an illustrator and integral designer (since 2015) who also writes production UI code (since 2021) and does UX research (since 2019). The artistic side leads; the design–development bridge (design systems, accessibility, components) is the proof she can ship what she imagines.

## Operating Context
- Single-page React (Vite) site deployed to Firebase Hosting (`americasanchezleon.web.app`).
- Sections: About, Stack, Projects (tag filter + in-place project detail with templates 1–4), Contact, Footer.
- Projects come from `src/data/projectsData.json` (13 projects: web development, UX/UI, research, illustration, books, interactive programming with p5.js).
- Project detail embeds external content: Figma, Yumpu document viewer, p5.js widgets, live sites and GitHub repos.

## Capabilities and Constraints
- Stack: React 18, Vite 5, Sass, Bootstrap 5 + react-bootstrap, bootstrap-icons, Firebase.
- Content must be **bilingual EN/ES** with a language switch; English is the current source text. Spanish project copy is translated from the English source and should be reviewed by América.
- Experience years are computed from start years (UX 2019, web dev 2021, design 2015).
- Resume is a Google Drive link.

## Brand Commitments
- Name: America Sanchez (América Sánchez León).
- Voice: first person, warm, direct, a bit playful ("Unicorn" in her title).
- Assets: profile photo (`src/assets/profile-photo.jpg`), per-project images and galleries in `src/assets/projects/<id>/`.

## Evidence on Hand
- Leonorapp: honorific mention, national design contest "Diseña México" 2021 (master's category); thesis documented.
- 13 real projects with images, galleries, repos and live links.
- No testimonials, client logos or metrics exist; do not invent them.

## Product Principles
1. The work leads; the interface recedes.
2. Art first, engineering as proof of craft.
3. Every project reaches contact in one step.
4. Equal footing for both languages.
5. Accessible by default: her own expertise is on display.

## Accessibility & Inclusion
WCAG 2.1 AA is a stated professional specialty; keyboard focus, contrast, alt text and reduced motion must hold.
