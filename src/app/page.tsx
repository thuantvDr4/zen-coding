"use client"

import { useRef } from "react"
import { PostCard } from "@/components/post-card"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const MOCK_POSTS = [
  {
    title: "The Art of Clean Code",
    description: "Discover the principles of writing maintainable, readable, and elegant code that stands the test of time.",
    date: "April 20, 2026",
    readTime: "5 min read",
    slug: "art-of-clean-code",
    category: "Engineering",
    author: {
      name: "Lindsay Walton",
      role: "Front-end Developer",
      avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
  {
    title: "Mastering Tailwind CSS v4",
    description: "A deep dive into the new features of Tailwind CSS v4, including native CSS variables and the new build engine.",
    date: "April 18, 2026",
    readTime: "8 min read",
    slug: "mastering-tailwind-v4",
    category: "Styling",
    author: {
      name: "Courtney Henry",
      role: "Designer",
      avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
  {
    title: "State Management with Zustand",
    description: "Why Zustand is becoming the go-to state management solution for modern React applications.",
    date: "April 15, 2026",
    readTime: "6 min read",
    slug: "state-management-zustand",
    category: "React",
    author: {
      name: "Tom Cook",
      role: "Director of Product",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
  {
    title: "GSAP Micro-interactions",
    description: "Enhance your user experience with subtle, performant animations using GSAP.",
    date: "April 10, 2026",
    readTime: "4 min read",
    slug: "gsap-micro-interactions",
    category: "UI/UX",
    author: {
      name: "Lindsay Walton",
      role: "Front-end Developer",
      avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
  {
    title: "Next.js App Router Best Practices",
    description: "Learn how to structure your Next.js applications for scalability and performance.",
    date: "April 05, 2026",
    readTime: "10 min read",
    slug: "nextjs-app-router",
    category: "Next.js",
    author: {
      name: "Whitney Francis",
      role: "Copywriter",
      avatarUrl: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
  {
    title: "The Zen of TypeScript",
    description: "Finding balance and productivity when working with TypeScript in large codebases.",
    date: "March 28, 2026",
    readTime: "7 min read",
    slug: "zen-of-typescript",
    category: "TypeScript",
    author: {
      name: "Tom Cook",
      role: "Director of Product",
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo(heroRef.current, 
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      }
    )
  }, { scope: heroRef })

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <section className="mb-20">
        <div
          ref={heroRef}
          className="max-w-3xl opacity-100"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Writing about <span className="text-primary">code</span>, design, and building products.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Welcome to zencoding. A digital garden where I share my thoughts, learnings, and experiences in software engineering and web development.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Latest Posts</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_POSTS.map((post, index) => (
            <PostCard key={post.slug} {...post} index={index} />
          ))}
        </div>
      </section>
    </div>
  )
}

