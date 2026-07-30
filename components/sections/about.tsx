import { GraduationCap, Code2, Database, Network, Wrench, Lightbulb } from "lucide-react"
import { SectionHeading } from "@/components/sections/section-heading"
import { summary, skills, education } from "@/lib/portfolio-data"

const groupIcons: Record<string, typeof Code2> = {
  Programming: Code2,
  Databases: Database,
  Networking: Network,
  Tools: Wrench,
  Concepts: Lightbulb,
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading eyebrow="About" title="Who I am" description={summary} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-1">
          <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <GraduationCap className="size-5" />
          </span>
          <h3 className="mt-4 font-heading text-lg font-semibold">Education</h3>
          {education.map((e) => (
            <div key={e.school} className="mt-3">
              <p className="font-medium leading-snug">{e.degree}</p>
              <p className="text-sm text-muted-foreground">{e.school}</p>
              <p className="mt-1 font-mono text-xs text-primary">{e.period}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
          <h3 className="font-heading text-lg font-semibold">Technical Skills</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {skills.map((group) => {
              const Icon = groupIcons[group.group] ?? Code2
              return (
                <div key={group.group}>
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium">
                    <Icon className="size-4 text-primary" />
                    {group.group}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
