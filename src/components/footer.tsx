import Link from "next/link"
import { Globe, Mail, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <Link href="/" className="text-lg font-bold tracking-tighter">
            zencoding<span className="text-primary">.</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Built with Next.js & Tailwind CSS. Simple and clean.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Website"
          >
            <Globe className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Contact"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Community"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}

