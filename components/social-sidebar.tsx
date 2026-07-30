"use client"

import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { profile } from "@/lib/portfolio-data"

const socials = [
  {
    label: "LinkedIn",
    href: profile.links.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    href: profile.links.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
]

export function SocialSidebar() {
  return (
    <nav
      aria-label="Social links"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-border bg-card/80 p-2 shadow-lg backdrop-blur-md xl:flex"
    >
      {socials.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={label}
          title={label}
          className="group flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon className="size-5" />
          <span className="sr-only">{label}</span>
        </a>
      ))}
      <span aria-hidden="true" className="mt-1 h-16 w-px bg-border" />
    </nav>
  )
}
