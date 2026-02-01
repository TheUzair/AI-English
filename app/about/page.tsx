import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  UserGroupIcon,
  LightBulbIcon,
  HeartIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline"

const values = [
  {
    name: "Student-First",
    description: "Everything we build is designed with learners in mind. Your success is our success.",
    icon: HeartIcon,
  },
  {
    name: "Innovation",
    description: "We leverage cutting-edge AI technology to create the most effective learning experience.",
    icon: LightBulbIcon,
  },
  {
    name: "Accessibility",
    description: "Quality English education should be available to everyone, everywhere.",
    icon: GlobeAltIcon,
  },
  {
    name: "Community",
    description: "We believe in the power of learning together and supporting each other's growth.",
    icon: UserGroupIcon,
  },
]

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Co-Founder",
    bio: "Former educator with 15+ years of experience in language teaching and EdTech.",
  },
  {
    name: "Michael Chen",
    role: "CTO & Co-Founder",
    bio: "AI researcher specializing in natural language processing and speech recognition.",
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Curriculum",
    bio: "Linguistics PhD with expertise in second language acquisition and CEFR standards.",
  },
  {
    name: "David Kim",
    role: "Lead AI Engineer",
    bio: "Machine learning expert focused on pronunciation analysis and adaptive learning.",
  },
]

export default function AboutPage() {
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
                About <span className="gradient-text">AI English</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                We&apos;re on a mission to make high-quality English education accessible to everyone
                through the power of artificial intelligence.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-center">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                We believe that everyone deserves access to world-class English education. Traditional
                language learning can be expensive, time-consuming, and often lacks personalized feedback.
                That&apos;s why we created AI English - to democratize language learning through AI technology.
              </p>
              <div className="prose prose-lg dark:prose-invert mx-auto">
                <p>
                  Our platform combines advanced AI models with proven pedagogical methods to provide
                  instant, personalized feedback on grammar, pronunciation, and vocabulary. Whether you&apos;re
                  a beginner or advanced learner, our adaptive AI tutors meet you where you are and help
                  you reach your goals.
                </p>
                <p>
                  We started this journey because we saw too many talented individuals held back by
                  language barriers. Now, thousands of learners worldwide use AI English every day to
                  improve their communication skills, advance their careers, and connect with people
                  across cultures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
              {values.map((value) => (
                <Card key={value.name} className="border-2">
                  <CardHeader>
                    <div className="mb-4 inline-flex rounded-lg bg-gradient-primary p-3 text-white w-fit">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{value.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Meet Our Team
              </h2>
              <p className="text-lg text-muted-foreground">
                Passionate educators and technologists working together
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <Card key={member.name} className="text-center">
                  <CardHeader>
                    <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-primary" />
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription className="text-sm font-medium text-primary">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Our Impact
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">50K+</div>
                <div className="text-lg text-muted-foreground">Active Learners</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">2M+</div>
                <div className="text-lg text-muted-foreground">Corrections Made</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">150+</div>
                <div className="text-lg text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
