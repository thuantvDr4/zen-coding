"use client"

import { useRef } from "react"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

interface PostCardProps {
  title: string
  description: string
  date: string
  readTime: string
  slug: string
  category: string
  author: {
    name: string
    role: string
    avatarUrl: string
  }
  index?: number
}

export function PostCard({
  title,
  description,
  date,
  readTime,
  slug,
  category,
  author,
  index = 0,
}: PostCardProps) {
  const container = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.fromTo(container.current, 
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        delay: index * 0.1,
        ease: "power2.out"
      }
    )
  }, { scope: container })

  return (
    <article
      ref={container}
      className="group relative flex flex-col items-start justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
    >
      <div className="flex items-center gap-x-4 text-xs">
        <time dateTime={date} className="text-muted-foreground flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {date}
        </time>
        <span className="relative z-10 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary hover:bg-primary/20 transition-colors">
          {category}
        </span>
        <span className="text-muted-foreground flex items-center gap-1 ml-auto">
          <Clock className="w-3 h-3" />
          {readTime}
        </span>
      </div>
      
      <div className="group relative mt-4 flex-1">
        <h3 className="mt-3 text-xl font-semibold leading-6 text-foreground group-hover:text-primary transition-colors">
          <Link href={`/blog/${slug}`}>
            <span className="absolute inset-0" />
            {title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="relative mt-8 flex items-center gap-x-4">
        <img src={author.avatarUrl} alt={author.name} className="h-10 w-10 rounded-full bg-muted object-cover" />
        <div className="text-sm leading-6">
          <p className="font-semibold text-foreground">
            {author.name}
          </p>
          <p className="text-muted-foreground">{author.role}</p>
        </div>
      </div>
      
      <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Read Article <ArrowRight className="w-4 h-4" />
      </div>
    </article>
  )
}

