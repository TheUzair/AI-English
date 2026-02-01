import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const positions = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote / San Francisco, CA",
    type: "Full-time",
  },
  {
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Remote / San Francisco, CA",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote / San Francisco, CA",
    type: "Full-time",
  },
]

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                Join Our <span className="gradient-text">Team</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Help us democratize English learning through AI technology
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Open Positions
              </h2>
              <p className="text-lg text-muted-foreground">
                We&apos;re looking for talented individuals to join our mission
              </p>
            </div>

            <div className="mx-auto max-w-3xl space-y-6">
              {positions.map((position) => (
                <Card key={position.title}>
                  <CardHeader>
                    <CardTitle className="text-2xl">{position.title}</CardTitle>
                    <CardDescription className="flex flex-wrap gap-4 mt-2">
                      <span className="text-sm">{position.department}</span>
                      <span>•</span>
                      <span className="text-sm">{position.location}</span>
                      <span>•</span>
                      <span className="text-sm">{position.type}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="gradient-primary text-white">Apply Now</Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-muted-foreground mb-6">
                Don&apos;t see a perfect fit? Send us your resume anyway!
              </p>
              <Button asChild variant="outline">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
