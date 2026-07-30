import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Contact } from "@/components/sections/contact"
import { ChatWidget } from "@/components/chat-widget"
import { SocialSidebar } from "@/components/social-sidebar"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <SocialSidebar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <ChatWidget />
    </div>
  )
}
