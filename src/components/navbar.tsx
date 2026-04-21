"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { ThemeToggle } from "./theme-toggle"
import { cn } from "@/lib/utils"
import gsap from "gsap"

const navItems = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
  { name: "About", path: "/about" },
]

export function Navbar() {
  const pathname = usePathname()
  const indicatorRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const activeIndex = navItems.findIndex(item => item.path === pathname)
    const activeLink = linksRef.current[activeIndex]
    const indicator = indicatorRef.current

    if (activeLink && indicator) {
      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        duration: 0.5,
        ease: "power3.out"
      })
    }
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 w-full glass-effect">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tighter hover:text-primary transition-colors">
            zencoding<span className="text-primary">.</span>
          </span>
        </Link>

        <nav ref={navRef} className="hidden md:flex items-center space-x-8 relative">
          <div
            ref={indicatorRef}
            className="absolute -bottom-1 left-0 h-[2px] bg-primary"
            style={{ width: 0 }}
          />
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              href={item.path}
              ref={(el) => {
                linksRef.current[index] = el
              }}
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-foreground/80",
                pathname === item.path ? "text-foreground" : "text-foreground/60"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

