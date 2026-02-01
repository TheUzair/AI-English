import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { BookOpenIcon, ChatBubbleBottomCenterTextIcon, MicrophoneIcon, VideoCameraIcon } from "@heroicons/react/24/outline"

const docCategories = [
  {
    title: "Getting Started",
    icon: BookOpenIcon,
    links: [
      { name: "Quick Start Guide", href: "#" },
      { name: "Creating Your Account", href: "#" },
      { name: "Choosing an AI Tutor", href: "#" },
      { name: "Your First Lesson", href: "#" },
    ],
  },
  {
    title: "Grammar Practice",
    icon: ChatBubbleBottomCenterTextIcon,
    links: [
      { name: "How Grammar Correction Works", href: "#" },
      { name: "Understanding Feedback", href: "#" },
      { name: "Common Mistakes", href: "#" },
      { name: "Best Practices", href: "#" },
    ],
  },
  {
    title: "Pronunciation",
    icon: MicrophoneIcon,
    links: [
      { name: "Recording Audio", href: "#" },
      { name: "Understanding Scores", href: "#" },
      { name: "Accent Options", href: "#" },
      { name: "Practice Tips", href: "#" },
    ],
  },
  {
    title: "AI Tutor Sessions",
    icon: VideoCameraIcon,
    links: [
      { name: "Video Setup", href: "#" },
      { name: "Audio-Only Mode", href: "#" },
      { name: "Conversation Topics", href: "#" },
      { name: "Troubleshooting", href: "#" },
    ],
  },
]

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">Documentation</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Everything you need to know to get the most out of AI English Learning
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {docCategories.map((category) => (
                <Card key={category.title} className="border-2">
                  <CardHeader>
                    <div className="mb-4 inline-flex rounded-lg bg-gradient-primary p-3 text-white w-fit">
                      <category.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                    <CardDescription>Learn how to use this feature effectively</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            href={link.href}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            → {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
