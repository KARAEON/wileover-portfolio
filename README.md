# Premium IT Student Portfolio

A polished single-page portfolio built with Next.js, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui-style components, next-themes, Lenis, React Hook Form, Zod, and Sonner.

## Features

- Premium responsive portfolio layout with recruiter-focused sections
- Sticky glass navbar with active section highlighting
- Smooth scrolling, reveal animations, and back-to-top button
- Theme-aware hero portrait with animated light/dark image switching
- Project cards, skills grid, journey timeline, and services section
- Validated contact form with a success confirmation (demo only; no message is sent or stored)
- Central typed content file for easy text and link replacement

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes
- lucide-react
- Lenis
- React Hook Form
- Zod
- Sonner

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## Customization

Main portfolio content:

- Edit [src/content/portfolio.ts](/d:/3rd%20yr/portfolio/src/content/portfolio.ts) to replace your name, copy, links, projects, education, skills, services, and resume path.

Profile images:

- Replace [public/profile-light.png](/d:/3rd%20yr/portfolio/public/profile-light.png) for light mode.
- Replace [public/profile-dark.png](/d:/3rd%20yr/portfolio/public/profile-dark.png) for dark mode.

Resume:

- Replace [public/resume.pdf](/d:/3rd%20yr/portfolio/public/resume.pdf) with your actual resume file.

Metadata and deployment URL:

- Render supplies the public URL used for canonical metadata in [src/app/layout.tsx](src/app/layout.tsx).

## Contact Form Behavior

The contact modal validates the visitor input in the browser, shows a success confirmation, and clears the form. It does not send or store messages. Visitors can still use the direct email link shown alongside the form.

## Challenge Checklist

- Home section with profile image and bio
- Project section with multiple projects, descriptions, technology labels, previews, and links
- Contact form with name, email, subject, and message fields plus a success confirmation
- Responsive layout, section navigation, and light/dark theme controls
- Setup instructions and deployment guidance are included above

Live site: [https://wileover-portfolio.onrender.com](https://wileover-portfolio.onrender.com).

## Deployment

The portfolio uses a Render Static Site built from the render-deploy branch. Render runs npm install && npm run build and publishes the out directory. Trigger a manual deploy in Render after pushing updates to this branch.

## Available Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Project Structure

```text
src/
  app/
  components/
    portfolio/
    providers/
    shared/
    ui/
  content/
  hooks/
  lib/
public/
```
