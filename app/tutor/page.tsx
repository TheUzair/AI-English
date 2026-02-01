import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { VideoCameraIcon, MicrophoneIcon, ChatBubbleBottomCenterTextIcon, SparklesIcon } from "@heroicons/react/24/outline"

const features = [
  {
    title: "Video Sessions",
    description: "Face-to-face conversations with AI tutors featuring realistic facial expressions and gestures",
    icon: VideoCameraIcon,
    color: "gradient-primary",
  },
  {
    title: "Audio Mode",
    description: "Practice anytime with audio-only sessions, perfect for on-the-go learning",
    icon: MicrophoneIcon,
    color: "gradient-secondary",
  },
  {
    title: "Real Conversations",
    description: "Natural dialogues that adapt to your level and interests",
    icon: ChatBubbleBottomCenterTextIcon,
    color: "gradient-accent",
  },
  {
    title: "Instant Feedback",
    description: "Get immediate corrections and suggestions to improve your English",
    icon: SparklesIcon,
    color: "gradient-success",
  },
]

const tutors = [
  {
    name: "Emma",
    accent: "British",
    gender: "Female",
    specialty: "Business English",
    description: "Professional and friendly tutor specializing in business communications",
  },
  {
    name: "Sophia",
    accent: "American",
    gender: "Female",
    specialty: "Casual Conversation",
    description: "Relaxed and engaging tutor perfect for everyday English",
  },
  {
    name: "James",
    accent: "British",
    gender: "Male",
    specialty: "Academic English",
    description: "Experienced tutor focused on academic writing and presentations",
  },
  {
    name: "Michael",
    accent: "American",
    gender: "Male",
    specialty: "General English",
    description: "Versatile tutor covering all aspects of English learning",
  },
]

export default function TutorPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">Meet Your AI Tutors</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground mb-8">
                Practice English with realistic AI tutors featuring natural conversations, facial expressions, and personalized feedback
              </p>
              <Link
                href="/onboarding/avatar"
                className="inline-flex items-center justify-center rounded-md bg-gradient-primary px-8 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
              >
                Choose Your Tutor
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Why AI Tutors?
              </h2>
              <p className="text-lg text-muted-foreground">
                Learn at your own pace with technology that understands you
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className={`mx-auto mb-4 inline-flex rounded-lg bg-${feature.color} p-3 text-white`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Available Tutors
              </h2>
              <p className="text-lg text-muted-foreground">
                Choose from multiple accents and teaching styles
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {tutors.map((tutor) => (
                <Card key={tutor.name} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-2xl mb-2">{tutor.name}</CardTitle>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-white">
                            {tutor.accent}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-gradient-secondary px-3 py-1 text-xs font-semibold text-white">
                            {tutor.gender}
                          </span>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      <strong>Specialty:</strong> {tutor.specialty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{tutor.description}</p>
                    <Link
                      href="/onboarding/avatar"
                      className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                    >
                      Start Learning with {tutor.name} →
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-primary text-white">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Join thousands of learners improving their English with AI tutors
            </p>
            <Link
              href="/auth/signup"
              className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors"
            >
              Get Started Free
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
