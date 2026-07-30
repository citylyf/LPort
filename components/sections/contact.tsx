import { Mail, Phone, MapPin, UserCheck, Linkedin, Github } from "lucide-react"
import { SectionHeading } from "@/components/sections/section-heading"
import { profile, references } from "@/lib/portfolio-data"

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description="Open to internships, graduate roles, and collaborative IT projects. Reach out anytime."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-heading text-lg font-semibold">Get in touch</h3>
            <div className="mt-4 space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Mail className="size-4" />
                </span>
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm hover:text-primary">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Phone className="size-4" />
                </span>
                {profile.phone}
              </a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <MapPin className="size-4" />
                </span>
                {profile.location}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-heading text-lg font-semibold">References</h3>
            <div className="mt-4 space-y-3">
              {references.map((r) => (
                <div key={r.name} className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <UserCheck className="size-5" />
                  </span>
                  <div>
                    <p className="font-medium leading-tight">{r.name}</p>
                    <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="font-mono text-sm text-muted-foreground hover:text-primary">
                      {r.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js.
          </p>
        </footer>
      </div>
    </section>
  )
}
