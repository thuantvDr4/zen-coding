import Link from "next/link"
import { ArrowLeft, Calendar, Clock } from "lucide-react"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // Mock post data based on slug
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <article className="container mx-auto px-4 py-12 md:py-24 max-w-3xl">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8 group"
      >
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      <header className="mb-12">
        <div className="flex items-center gap-x-4 text-sm text-muted-foreground mb-6">
          <time className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            April 20, 2026
          </time>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />5 min read
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground">
          This is a beautifully rendered mock blog post for demonstration purposes.
        </p>
      </header>

      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p>
          Software engineering is an art. It&apos;s not just about making things work; it&apos;s about
          making them beautiful, maintainable, and understandable. Clean code is a philosophy.
        </p>
        <h2>The Principles of Clean UI</h2>
        <p>
          A simple, clean, and trendy UI relies on several key factors:
        </p>
        <ul>
          <li><strong>Whitespace</strong>: Don&apos;t be afraid of empty space. It lets your content breathe.</li>
          <li><strong>Typography</strong>: Choose a modern font and use consistent sizes and weights.</li>
          <li><strong>Color Palette</strong>: Stick to a primary color with a well-defined set of neutrals.</li>
          <li><strong>Micro-interactions</strong>: Subtle animations can make an interface feel alive.</li>
        </ul>
        <blockquote>
          &quot;Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.&quot; - Antoine de Saint-Exupéry
        </blockquote>
        <p>
          By following these principles, you can build applications that are not only functional but also a joy to use.
        </p>
      </div>
    </article>
  )
}
