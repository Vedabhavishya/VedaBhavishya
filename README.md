# Veda Bhavishya Gudivaka — Personal Portfolio

A dark, responsive, animation-rich personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Content & Placeholders

All personal details, links, dates, projects, and certifications live in a single file:

- `src/data/portfolio.js`

Items marked as placeholders to update with your real details:

1. **Social links & email** (`PROFILE.socials`) — replace `email`, `linkedin`, and `github`, and set `*IsPlaceholder: false`.
2. **Profile photo** (`PROFILE.heroVisual`) — place an image in `public/images/` and set `heroVisual: '/images/profile.jpg'`. (Without an image, a minimalist `VB` glassmorphic frame is rendered.)
3. **Resume PDF** — replace `public/Veda_Bhavishya_Gudivaka_Resume.pdf` with your final resume PDF.
4. **Internship dates** (`EXPERIENCES`) — replace `duration` and set `durationIsPlaceholder: false`.
5. **Project screenshots & links** (`PROJECTS`) — add `githubUrl`, `liveUrl`, and optional `image` paths in `public/images/`. (Until then, custom animated vector illustrations are displayed.)
6. **Certificate dates & links** (`CERTIFICATIONS`) — add `date` and `certificateUrl`, and set `dateIsPlaceholder: false`.
7. **Contact Form Endpoint** — copy `.env.example` to `.env` and set `VITE_CONTACT_FORM_ENDPOINT` to a real backend/email service endpoint (e.g., Formspree or Web3Forms). The form **never** simulates fake success submissions.
