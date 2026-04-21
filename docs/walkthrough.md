# Zencoding Blog Implementation (with GSAP)

I have successfully built the "zencoding" blog and completed the migration from Framer Motion to GSAP according to your requirements. The blog is built using Next.js App Router, Tailwind CSS (v4), Zustand, and GSAP.

## What Was Completed

### 1. Project Scaffolding
- Initialized a new Next.js project with TypeScript and App Router.
- Configured the project to use the latest Tailwind CSS v4.
- Installed necessary dependencies: `zustand`, `lucide-react`, `next-themes`, `clsx`, `tailwind-merge`, and the newly added `gsap` and `@gsap/react`.

### 2. Design System & Theming
- Established a clean color palette in `src/app/globals.css` using modern CSS variables.
- Implemented seamless Dark/Light mode switching using `next-themes`, defaulting to the system preference but allowing manual override via the navigation bar.
- Added a `glass-effect` utility class for trendy blur effects on the navigation bar.

### 3. GSAP Migration & Core Components
- **Navbar (`src/components/navbar.tsx`)**: Replaced Framer Motion's `layoutId` with a custom GSAP animation. It uses `useRef` and `gsap.to()` inside a `useEffect` to smoothly slide the active indicator to the currently selected link's position and width.
- **PostCard (`src/components/post-card.tsx`)**: Replaced `<motion.article>` with a standard `<article>` and the `useGSAP` hook. It animates the cards into view on load with a staggered delay using `gsap.from()`.
- **Home Page (`src/app/page.tsx`)**: Replaced `<motion.div>` in the hero section with a `<div>` and the `useGSAP` hook for a smooth fade-and-slide-up entrance.
- **ThemeToggle (`src/components/theme-toggle.tsx`)**: An animated button to switch between light and dark modes, utilizing CSS transitions for performance on simple state changes.
- **Footer (`src/components/footer.tsx`)**: A simple, clean footer with generic icons (`Globe`, `Mail`, `MessageCircle`).

### 4. Pages
- **Home Page (`src/app/page.tsx`)**: Features a clean hero section introducing the blog and a responsive grid displaying a list of mock blog posts.
- **Blog Post Template (`src/app/blog/[slug]/page.tsx`)**: A dynamic route that handles individual blog posts. It includes a "Back to Home" button and utilizes Tailwind Typography principles for an optimal reading experience.

### 5. State Management
- **Zustand Store (`src/store/use-store.ts`)**: Implemented a simple, persistable Zustand store that can manage a reading list (`addToReadingList`, `removeFromReadingList`, `isInReadingList`).

## Verification

> [!TIP]
> **Run the project locally**
> To see the blog in action, run the following command in your terminal:
> ```bash
> npm run dev
> ```
> Then open `http://localhost:3000` in your browser.

I have also run `npm run build` locally to verify that all TypeScript types are correct and the project compiles successfully without errors. Framer Motion has been completely uninstalled and removed from the codebase.
