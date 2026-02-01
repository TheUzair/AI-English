import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QuestionMarkCircleIcon, ChatBubbleLeftRightIcon, EnvelopeIcon, BookOpenIcon } from "@heroicons/react/24/outline"
import Link from "next/link"

const helpOptions = [
  {
    title: "FAQ",
    description: "Find answers to commonly asked questions",
    icon: QuestionMarkCircleIcon,
    href: "#faq",
    color: "gradient-primary",
  },
  {
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    icon: ChatBubbleLeftRightIcon,
    href: "#chat",
    color: "gradient-secondary",
  },
  {
    title: "Email Support",
    description: "Send us an email and we'll respond within 24 hours",
    icon: EnvelopeIcon,
    href: "#email",
    color: "gradient-accent",
  },
  {
    title: "Documentation",
    description: "Browse our comprehensive guides and tutorials",
    icon: BookOpenIcon,
    href: "/docs",
    color: "gradient-success",
  },
]

const faqs = [
  {
    question: "How do I get started with AI English Learning?",
    answer: "Simply create an account, choose your AI tutor, and start your first lesson. Our onboarding process will guide you through everything you need to know.",
  },
  {
    question: "What are the different AI tutor accents available?",
    answer: "We offer British and American accents, with both male and female tutor options. Choose the accent that best matches your learning goals.",
  },
  {
    question: "Can I switch between video and audio modes?",
    answer: "Yes! You can switch between video and audio-only modes at any time during your session. This gives you flexibility based on your environment and preferences.",
  },
  {
    question: "How does the pronunciation scoring work?",
    answer: "Our AI analyzes your speech for clarity, accent, and fluency. You'll receive detailed feedback on specific sounds and words to help you improve.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we take privacy seriously. All recordings and personal data are encrypted and stored securely. See our Privacy Policy for more details.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and other payment methods through our secure payment processor.",
  },
]

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-accent opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">How Can We Help?</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Get the support you need to succeed in your English learning journey
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {helpOptions.map((option) => (
                <Link key={option.title} href={option.href}>
                  <Card className="h-full border-2 hover:shadow-lg transition-all cursor-pointer">
                    <CardHeader>
                      <div className={`mb-4 inline-flex rounded-lg bg-${option.color} p-3 text-white w-fit`}>
                        <option.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl">{option.title}</CardTitle>
                      <CardDescription>{option.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-24 sm:py-32 bg-muted/50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Quick answers to common questions
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Still need help?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our support team is here for you
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-gradient-primary px-8 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
            >
              Contact Support
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
