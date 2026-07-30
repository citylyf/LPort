import { Mail, MapPin, Phone, ArrowDown, FileText } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { profile } from "@/lib/portfolio-data"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-accent)_0%,transparent_70%)] opacity-40"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 pb-16 pt-20 sm:px-6 md:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-2 rounded-full bg-primary" />
          Available for internships &amp; graduate roles
        </span>

        <h1 className="max-w-4xl text-pretty font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          {profile.name}
        </h1>

        <p className="font-mono text-sm text-primary sm:text-base">{profile.title}</p>

        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-primary" /> {profile.location}
          </span>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Mail className="size-4 text-primary" /> {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
            <Phone className="size-4 text-primary" /> {profile.phone}
          </a>
        </div>

        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Get in touch
          </a>
          <a
            href={profile.links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <FileText className="size-4 text-primary" /> View CV
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-secondary"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-secondary"
          >
            <GithubIcon className="size-5" />
          </a>
        </div>

        <a
          href="#about"
          className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowDown className="size-4 animate-bounce" /> Scroll to explore
        </a>
      </div>
    </section>
  )
}
