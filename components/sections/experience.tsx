import { Briefcase, ShieldCheck, Trophy, Dot } from "lucide-react"
import { SectionHeading } from "@/components/sections/section-heading"
import { experience, certifications, achievements } from "@/lib/portfolio-data"

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've contributed"
        description="Hands-on administrative work alongside certifications and achievements."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Work experience */}
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {experience.map((job) => (
              <article key={job.role} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Briefcase className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold leading-tight">{job.role}</h3>
                    {job.org ? <p className="text-sm text-muted-foreground">{job.org}</p> : null}
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-1.5 text-sm leading-relaxed text-muted-foreground">
                      <Dot className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Achievements */}
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Trophy className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">Achievements &amp; Activities</h3>
              </div>
              <div className="mt-4 space-y-5">
                {achievements.map((a) => (
                  <div key={a.title}>
                    <p className="font-medium">{a.title}</p>
                    <ul className="mt-2 space-y-2">
                      {a.points.map((point) => (
                        <li key={point} className="flex gap-1.5 text-sm leading-relaxed text-muted-foreground">
                          <Dot className="mt-0.5 size-5 shrink-0 text-primary" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications" className="scroll-mt-20">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <ShieldCheck className="size-5" />
              </span>
              <h3 className="font-heading text-lg font-semibold">Certifications</h3>
            </div>
            <div className="mt-4 space-y-4">
              {certifications.map((c) => (
                <div key={c.name} className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="font-medium leading-snug">{c.name}</p>
                  <p className="mt-0.5 font-mono text-xs text-primary">{c.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
