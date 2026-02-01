import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import {
  ChatBubbleBottomCenterTextIcon,
  MicrophoneIcon,
  BookOpenIcon,
  VideoCameraIcon,
  ChartBarIcon,
  SparklesIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline"

const features = [
  {
    name: "AI Grammar Correction",
    description: "Real-time grammar checking with detailed explanations and alternative phrasings powered by advanced AI.",
    icon: ChatBubbleBottomCenterTextIcon,
  },
  {
    name: "Pronunciation Practice",
    description: "Perfect your accent with AI-powered speech recognition and detailed phonetic feedback.",
    icon: MicrophoneIcon,
  },
  {
    name: "Vocabulary Building",
    description: "Smart vocabulary tracking with CEFR levels, spaced repetition, and contextual examples.",
    icon: BookOpenIcon,
  },
  {
    name: "Video AI Tutor",
    description: "Interactive video sessions with AI avatars that respond to your facial expressions and gestures.",
    icon: VideoCameraIcon,
  },
  {
    name: "Progress Tracking",
    description: "Comprehensive analytics dashboard showing your improvement across grammar, vocabulary, and pronunciation.",
    icon: ChartBarIcon,
  },
  {
    name: "Adaptive Learning",
    description: "AI-generated exercises that adapt to your level and focus on your weak areas.",
    icon: SparklesIcon,
  },
]

const benefits = [
  "Learn at your own pace, anytime, anywhere",
  "Instant feedback on grammar and pronunciation",
  "Personalized learning path based on your goals",
  "Track your progress with detailed analytics",
  "Practice with AI avatars in realistic scenarios",
  "Build confidence through consistent practice",
]

export default function Home() {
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
                Master English with{" "}
                <span className="gradient-text">AI-Powered Learning</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground mb-10">
                Perfect your grammar, pronunciation, and vocabulary with personalized AI tutoring.
                Get instant feedback and learn faster than ever before.
              </p>
              <div className="flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="gradient-primary text-white">
                  <Link href="/auth/signup">
                    Start Learning Free
                    <ArrowRightIcon className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <div className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm text-muted-foreground">No credit card required</span>
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm text-muted-foreground">Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Everything You Need to Master English
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive AI-powered tools designed to accelerate your English learning journey
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.name} className="relative overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 inline-flex rounded-lg bg-gradient-primary p-3 text-white">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                  Why Choose AI English Learning?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Our AI-powered platform combines cutting-edge technology with proven language
                  learning methods to help you achieve fluency faster.
                </p>
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start">
                      <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-0.5 shrink-0" />
                      <span className="text-base text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Button asChild size="lg" className="gradient-primary text-white">
                    <Link href="/auth/signup">Get Started Today</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-accent opacity-20 absolute -top-4 -right-4 w-72 h-72 blur-3xl" />
                <Card className="relative glass border-2">
                  <CardHeader>
                    <CardTitle className="text-2xl">Start Your Journey</CardTitle>
                    <CardDescription className="text-base">
                      Join thousands of learners improving their English every day
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-gradient-primary p-2 text-white">
                        <span className="text-2xl font-bold">1</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Create Account</h3>
                        <p className="text-sm text-muted-foreground">Sign up in seconds</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-gradient-secondary p-2 text-white">
                        <span className="text-2xl font-bold">2</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Choose Your AI Tutor</h3>
                        <p className="text-sm text-muted-foreground">Select male or female avatar</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-gradient-accent p-2 text-white">
                        <span className="text-2xl font-bold">3</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Start Learning</h3>
                        <p className="text-sm text-muted-foreground">Practice grammar, vocabulary & more</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden py-24 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-5" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Ready to Transform Your English?
              </h2>
              <p className="text-lg leading-8 text-muted-foreground mb-10">
                Start your free trial today. No credit card required.
              </p>
              <div className="flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="gradient-primary text-white">
                  <Link href="/auth/signup">Start Free Trial</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/pricing">View Pricing</Link>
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