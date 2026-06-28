# Vamshi Shyamala Portfolio

A modern, performance-first developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed with a server-first architecture, reusable design system, cinematic animations, and highly maintainable code organization.

---

## Live Demo

**Portfolio:** https://vamshi-dev.netlify.app

---

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis Smooth Scroll
- EmailJS
- Lucide React

---

# Features

- Server-first architecture
- Minimal client-side JavaScript
- Reusable design system
- Fully responsive
- Smooth scrolling
- Custom animated cursor
- Cinematic page animations
- Interactive project showcase
- EmailJS contact form
- Centralized content management
- Strong TypeScript typing
- Pixel-perfect project mockups
- SEO-ready metadata
- Accessible UI

---

# Project Structure

```
portfolio/
│
├── app/
├── components/
│   ├── layout/
│   ├── sections/
│   ├── projects/
│   ├── motion/
│   └── ui/
│
├── data/
├── hooks/
├── lib/
├── providers/
├── constants/
└── types/
```

---

# Architecture

## Server Components by Default

Every page section is rendered as a Server Component unless interactivity is required.

Interactive components such as:

- Hero
- Skills
- Contact Form

are Client Components.

This significantly reduces client-side JavaScript while keeping animations and interactions smooth.

---

## Motion System

Animations are centralized inside

```
lib/motion.ts
```

Reusable wrappers include

- FadeUp
- ScaleIn
- Stagger

Hero animations use dedicated entrance variants from

```
lib/motion-hero.ts
```

All sections share consistent timing and easing for a cohesive experience.

---

## Design System

Reusable UI primitives live inside

```
components/ui
```

including

- Button
- Chip
- StackBadge
- SectionLabel
- SectionHeading

This keeps styling consistent across the application.

---

## Data-Driven Content

All portfolio content is stored in

```
data/portfolio.ts
```

No hardcoded text exists inside components.

Projects, skills, testimonials, and contact information can all be updated from a single location.

---

## Custom Hooks

### useLenis()

- Smooth scrolling
- requestAnimationFrame loop
- Automatic cleanup

### useCursor()

- Custom cursor tracking
- Hover detection
- Optimized for desktop devices

---

## Project Mockups

Every featured project includes its own isolated component inside

```
components/projects/
```

Each mockup is built entirely with Tailwind CSS and custom CSS animations without relying on external illustration libraries.

---

## Folder Highlights

### app/

Application entry, layout, metadata, and global styles.

### components/

Reusable UI and page sections.

### hooks/

Custom React hooks.

### lib/

Utility functions and animation variants.

### providers/

Application-wide providers.

### constants/

Site configuration.

### data/

Portfolio content.

### types/

Shared TypeScript interfaces.

---

# Performance Optimizations

- Server Components wherever possible
- Minimal hydration
- Lazy-loaded interactive components
- Shared animation variants
- Optimized Tailwind utilities
- Smooth scrolling without layout shifts
- Centralized content architecture

---

# Deployment

The project is deployed using **Vercel**.

Deployment steps:

1. Push to GitHub
2. Import repository into Vercel
3. Framework auto-detected as Next.js
4. Add EmailJS keys if required
5. Deploy

---

# Local Development

Clone the repository

```bash
git clone https://github.com/vamshi-vamsharaj/portfolio.git
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

---

# Design Philosophy

The portfolio was built with a strong emphasis on:

- Performance
- Scalability
- Maintainability
- Reusability
- Accessibility
- Clean architecture
- Modern UI/UX

Every component has a single responsibility, animations are centralized, and content is completely data-driven to make future updates effortless.

---

# License

This project is open source and available under the MIT License.

---

## Author

**Vamshi Shyamala**

Portfolio: https://vamshi-dev.netlify.app

GitHub: https://github.com/vamshi-vamsharaj

LinkedIn: https://linkedin.com/in/vamshi-shyamala
