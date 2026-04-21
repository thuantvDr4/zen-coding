# Migration Plan: Framer Motion to GSAP

This document analyzes the impact of replacing `framer-motion` with `gsap` (GreenSock Animation Platform) in the `zencoding` blog and outlines the implementation steps.

## User Review Required

> [!IMPORTANT]
> Please review the analysis below. GSAP is incredibly powerful for complex timelines, but it requires a different approach to React state compared to Framer Motion. If you approve this analysis, I will proceed with the migration.

## Analysis: GSAP vs Framer Motion

### Current Usages of Framer Motion
1.  **Entrance Animations (`page.tsx` & `post-card.tsx`)**: Currently using `<motion.div>` and `<motion.article>` for simple fade-in and slide-up effects based on mounting.
2.  **Shared Layout Animations (`navbar.tsx`)**: Using `layoutId` for a smooth, spring-based underline indicator that moves between navigation links. This is a complex FLIP animation handled automatically by Framer Motion.

### Pros of migrating to GSAP
- **Performance & Control**: GSAP is the industry standard for high-performance, complex sequenced animations. It operates outside the React render cycle, which can sometimes result in smoother animations for highly complex scenes.
- **ScrollTrigger**: If we plan to add complex scroll-based animations in the future, GSAP's ScrollTrigger plugin is unmatched.

### Cons & Challenges
- **Layout Animations**: Framer Motion's `layoutId` is practically magic for shared element transitions (like the navbar indicator). Replicating this in GSAP requires capturing element states (using `gsap.Flip` plugin) and manually triggering animations when the active route changes.
- **Bundle Size**: GSAP can be larger depending on the plugins used.
- **React Integration**: While `@gsap/react` provides the `useGSAP` hook, GSAP is fundamentally imperative. It requires creating refs and writing imperative animation code inside hooks, which can feel less declarative than Framer Motion's `<motion.div animate={...}>`.

## Proposed Changes

If approved, here is the execution plan:

### 1. Dependencies
- Run `npm uninstall framer-motion`
- Run `npm install gsap @gsap/react`

### 2. Update `src/components/post-card.tsx`
- Remove `<motion.article>` and replace it with a standard `<article>`.
- Add a `useRef` to the article.
- Use the `useGSAP` hook to animate the element from `{ opacity: 0, y: 20 }` to `{ opacity: 1, y: 0 }`, utilizing the `index` prop for staggering.

### 3. Update `src/app/page.tsx`
- Replace `<motion.div>` with a standard `<div>`.
- Add a `useRef` and use `useGSAP` to replicate the hero section fade-in effect.
- Update the mock post title "Framer Motion Micro-interactions" to "GSAP Micro-interactions" to reflect the new tech stack.

### 4. Update `src/components/navbar.tsx`
- This is the most complex change. We will remove the `<motion.div layoutId="navbar-indicator">`.
- We will implement a custom active indicator using an absolute positioned `<div>`.
- We will use GSAP to animate the `left` and `width` properties of this indicator to match the currently hovered or active link.

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure no Framer Motion imports remain and that the project still builds correctly.

### Manual Verification
- Verify the hero section and post cards animate in smoothly on page load.
- Verify the active link indicator in the navbar transitions smoothly when navigating between pages.
