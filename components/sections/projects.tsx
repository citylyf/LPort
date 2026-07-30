import { FolderGit2, CheckCircle2 } from "lucide-react"
import { SectionHeading } from "@/components/sections/section-heading"
import { projects } from "@/lib/portfolio-data"

export function Projects() {
  return (
    <section id="projects" className="border-y border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Academic and practical projects spanning systems analysis and network design."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FolderGit2 className="size-5" />
                </span>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">{p.role}</span>
              </div>

              <h3 className="mt-4 text-balance font-heading text-lg font-semibold leading-snug">{p.name}</h3>

              <ul className="mt-4 flex-1 space-y-2.5">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                {p.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
