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

- The default production URL is set to `https://wileover.vercel.app` in [src/app/layout.tsx](/d:/3rd%20yr/portfolio/src/app/layout.tsx). Update it only if you move to another domain later.

## Contact Form Behavior

The contact modal validates the visitor input in the browser, shows a success confirmation, and clears the form. It does not send or store messages. Visitors can still use the direct email link shown alongside the form.

## Challenge Checklist

- Home section with profile image and bio
- Project section with multiple projects, descriptions, technology labels, previews, and links
- Contact form with name, email, subject, and message fields plus a success confirmation
- Responsive layout, section navigation, and light/dark theme controls
- Setup instructions and deployment guidance are included above

Live site: [https://wileover.vercel.app](https://wileover.vercel.app) (confirm this deployment is public and reachable before submission).

## Deployment

For a free deployment on Vercel:

1. Install the Vercel CLI if needed: `npm install -g vercel`
2. Run `vercel` in the project root and use `wileover` as the project name if available.
3. Run `vercel --prod` to create the production deployment.
4. Use `https://wileover.vercel.app` as the primary production URL. If that subdomain is unavailable in your account, use `wileover-portfolio.vercel.app`, then `wileover-site.vercel.app`.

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
