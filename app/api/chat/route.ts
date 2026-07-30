import {
  generateText,
  type UIMessage,
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
} from "ai"
import {
  profile,
  summary,
  skills,
  education,
  projects,
  experience,
  certifications,
  achievements,
  references,
} from "@/lib/portfolio-data"

export const maxDuration = 30

function buildKnowledgeBase() {
  const skillsText = skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join("\n")
  const eduText = education.map((e) => `${e.degree}, ${e.school} (${e.period})`).join("\n")
  const projectsText = projects
    .map((p) => `- ${p.name} — Role: ${p.role}\n  ${p.points.join("\n  ")}`)
    .join("\n")
  const expText = experience
    .map((e) => `- ${e.role}\n  ${e.points.join("\n  ")}`)
    .join("\n")
  const certText = certifications.map((c) => `- ${c.name} (${c.issuer}): ${c.description}`).join("\n")
  const achievementsText = achievements
    .map((a) => `- ${a.title}\n  ${a.points.join("\n  ")}`)
    .join("\n")
  const refText = references.map((r) => `- ${r.name}, ${r.phone}`).join("\n")

  return `NAME: ${profile.name}
TITLE: ${profile.title}
LOCATION: ${profile.location}
EMAIL: ${profile.email}
PHONE: ${profile.phone}

PROFESSIONAL SUMMARY:
${summary}

TECHNICAL SKILLS:
${skillsText}

EDUCATION:
${eduText}

PROJECT EXPERIENCE:
${projectsText}

WORK EXPERIENCE:
${expText}

CERTIFICATIONS:
${certText}

ACHIEVEMENTS & ACTIVITIES:
${achievementsText}

REFERENCES:
${refText}`
}

const systemPrompt = `You are the friendly AI assistant embedded in ${profile.name}'s personal portfolio website. Your job is to answer questions from visitors (recruiters, peers, collaborators) about ${profile.name} based ONLY on the information below.

Guidelines:
- Speak about ${profile.name} in the third person, warmly and professionally.
- Keep answers concise and easy to skim. Use short paragraphs or bullet points.
- If asked something not covered by the information below, say you don't have that detail and suggest contacting ${profile.name} directly at ${profile.email}.
- Never invent facts, employers, dates, or skills that are not listed.
- You can help visitors understand ${profile.name}'s fit for roles in IT, networking, cybersecurity, databases, and systems analysis.

INFORMATION ABOUT ${profile.name.toUpperCase()}:
${buildKnowledgeBase()}`

// Extracts the latest user question text from the UI messages.
function getLatestUserText(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== "user") continue
    const text = (m.parts ?? [])
      .filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join(" ")
    if (text.trim()) return text
  }
  return ""
}

// A lightweight keyword-based answer built from the portfolio data.
// Used whenever the AI provider is unavailable (e.g. no AI Gateway credits).
function buildLocalAnswer(question: string): string {
  const q = question.toLowerCase()
  const has = (...keys: string[]) => keys.some((k) => q.includes(k))
  const name = profile.name

  if (has("hello", "hi ", "hey", "greet") || q.trim() === "hi") {
    return `Hi! I'm ${name}'s portfolio assistant. Ask me about their skills, projects, education, experience, certifications, or how to get in touch.`
  }
  if (has("contact", "email", "reach", "phone", "call", "hire", "get in touch")) {
    return `You can reach ${name} at ${profile.email} or ${profile.phone}. They're based in ${profile.location}.`
  }
  if (has("skill", "tech", "language", "programming", "tool", "stack")) {
    return `${name}'s technical skills include:\n${skills
      .map((s) => `• ${s.group}: ${s.items.join(", ")}`)
      .join("\n")}`
  }
  if (has("education", "study", "degree", "university", "school", "nwu", "graduate")) {
    return education.map((e) => `${e.degree} at ${e.school} — ${e.period}.`).join("\n")
  }
  if (has("project", "unilift", "lan", "network build", "packet tracer")) {
    return `${name} has worked on these projects:\n${projects
      .map((p) => `• ${p.name} (${p.role})`)
      .join("\n")}\n\nAsk about any one for more detail.`
  }
  if (has("experience", "work", "job", "admin", "employ")) {
    return experience
      .map((e) => `${e.role}:\n${e.points.map((pt) => `• ${pt}`).join("\n")}`)
      .join("\n\n")
  }
  if (has("certif", "cyber", "cisco", "security")) {
    return certifications
      .map((c) => `• ${c.name} (${c.issuer}): ${c.description}`)
      .join("\n")
  }
  if (has("achieve", "award", "ideathon", "activity", "activities")) {
    return achievements.map((a) => `• ${a.title}`).join("\n")
  }
  if (has("reference", "referee")) {
    return references.map((r) => `• ${r.name} — ${r.phone}`).join("\n")
  }
  if (has("summary", "about", "who is", "tell me about", "introduce")) {
    return `${name} — ${profile.title}.\n\n${summary}`
  }

  return `I can share details about ${name}'s skills, projects, education, experience, certifications, achievements, and references. Try asking one of those, or contact ${name} directly at ${profile.email}.`
}

// Streams a plain-text answer as a UI message stream (used for the local fallback).
function streamLocalAnswer(text: string) {
  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      execute: async ({ writer }) => {
        const id = "fallback-" + Date.now()
        writer.write({ type: "text-start", id })
        const words = text.split(/(\s+)/)
        for (const word of words) {
          writer.write({ type: "text-delta", id, delta: word })
          await new Promise((r) => setTimeout(r, 12))
        }
        writer.write({ type: "text-end", id })
      },
    }),
  })
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  // Try the AI provider first. If it's unavailable (no credits, network, etc.),
  // fall back to a local answer built from the portfolio data so the chat always works.
  try {
    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      system: systemPrompt,
      messages: convertToModelMessages(messages),
    })
    return streamLocalAnswer(text)
  } catch (error) {
    console.log("[v0] chat AI unavailable, using local fallback:", error instanceof Error ? error.message : String(error))
    const question = getLatestUserText(messages)
    return streamLocalAnswer(buildLocalAnswer(question))
  }
}
