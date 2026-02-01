import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircleIcon } from "@heroicons/react/24/solid"

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started with English learning",
    features: [
      "5 grammar corrections per day",
      "Basic pronunciation feedback",
      "100 vocabulary words",
      "Text-only AI tutor",
      "Community access",
      "Mobile app access",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    description: "Best for serious learners who want unlimited practice",
    features: [
      "Unlimited grammar corrections",
      "Advanced pronunciation analysis",
      "Unlimited vocabulary tracking",
      "Video & audio AI tutor sessions",
      "Personalized learning path",
      "Progress analytics",
      "Spaced repetition system",
      "Priority support",
      "Download lessons offline",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$49",
    description: "For professionals who need the best AI English coaching",
    features: [
      "Everything in Pro",
      "Live tutor sessions (5 hours/month)",
      "Business English modules",
      "Industry-specific vocabulary",
      "Certification preparation",
      "Custom pronunciation models",
      "API access",
      "Team collaboration tools",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

const faqs = [
  {
    question: "Can I change my plan later?",
    answer: "Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect at the start of your next billing cycle.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 14-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and Apple Pay. Enterprise customers can request invoice billing.",
  },
  {
    question: "Is there a student discount?",
    answer: "Yes! Students and educators get 50% off Pro and Premium plans. Verify your status with a valid .edu email.",
  },
  {
    question: "How does the AI tutor work?",
    answer: "Our AI tutor uses advanced language models to provide instant feedback on your writing and speaking. Video sessions include facial expression recognition for more natural conversations.",
  },
  {
    question: "Can I use it offline?",
    answer: "Pro and Premium users can download lessons and exercises for offline practice. Corrections sync when you're back online.",
  },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                Simple, <span className="gradient-text">Transparent Pricing</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Choose the plan that fits your learning goals. All plans include core AI features.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {tiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={`relative flex flex-col ${tier.highlighted
                    ? "border-4 border-primary shadow-2xl scale-105"
                    : "border-2"
                    }`}
                >
                  {tier.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-gradient-primary px-4 py-1 text-sm font-semibold text-white">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="pb-8">
                    <CardTitle className="text-2xl">{tier.name}</CardTitle>
                    <div className="mt-4 flex items-baseline gap-x-2">
                      <span className="text-5xl font-bold tracking-tight gradient-text">
                        {tier.price}
                      </span>
                      <span className="text-sm font-semibold text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <CardDescription className="mt-6 text-base">
                      {tier.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <ul className="space-y-3 flex-1">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Button
                        asChild
                        className={`w-full ${tier.highlighted
                          ? "gradient-primary text-white"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          }`}
                        size="lg"
                      >
                        <Link href="/auth/signup">{tier.cta}</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-muted-foreground mb-6">
                Looking for a custom plan for your organization?
              </p>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Enterprise Sales</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about pricing and plans
              </p>
            </div>
            <div className="mx-auto max-w-3xl divide-y divide-border">
              {faqs.map((faq) => (
                <div key={faq.question} className="py-8">
                  <h3 className="text-lg font-semibold mb-4">{faq.question}</h3>
                  <p className="text-base text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden py-24 sm:py-32 bg-muted/30">
          <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-5" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Start Your Free Trial Today
              </h2>
              <p className="text-lg leading-8 text-muted-foreground mb-10">
                No credit card required. Upgrade anytime.
              </p>
              <div className="flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="gradient-primary text-white">
                  <Link href="/auth/signup">Get Started Free</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
