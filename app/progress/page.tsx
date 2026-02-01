"use client"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FireIcon, ClockIcon, CheckCircleIcon, BookOpenIcon, MicrophoneIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function ProgressPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual auth check (NextAuth session or API call)
    const checkAuth = async () => {
      // Simulating auth check - replace with actual logic
      const hasSession = false // Check if user is logged in

      if (!hasSession) {
        router.push("/auth/signin?callbackUrl=/progress")
      } else {
        setIsAuthenticated(true)
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect
  }

  const stats = [
    { label: "Current Streak", value: "7 days", icon: FireIcon, color: "text-orange-500" },
    { label: "Total Time", value: "24 hrs", icon: ClockIcon, color: "text-blue-500" },
    { label: "Lessons Completed", value: "42", icon: CheckCircleIcon, color: "text-green-500" },
    { label: "Words Learned", value: "380", icon: BookOpenIcon, color: "text-purple-500" },
  ]

  const skillProgress = [
    { skill: "Grammar", progress: 75, color: "gradient-primary" },
    { skill: "Pronunciation", progress: 60, color: "gradient-secondary" },
    { skill: "Vocabulary", progress: 85, color: "gradient-accent" },
    { skill: "Conversation", progress: 55, color: "gradient-success" },
  ]

  const recentActivity = [
    { type: "lesson", title: "Past Tense Review", time: "2 hours ago", icon: BookOpenIcon },
    { type: "pronunciation", title: "TH Sounds Practice", time: "Yesterday", icon: MicrophoneIcon },
    { type: "conversation", title: "Video Session with Emma", time: "2 days ago", icon: ChatBubbleBottomCenterTextIcon },
    { type: "lesson", title: "Prepositions Mastery", time: "3 days ago", icon: BookOpenIcon },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-success opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">Your Progress</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Track your learning journey and celebrate your achievements
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.label}
                    </CardTitle>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Skill Progress</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {skillProgress.map((item) => (
                <Card key={item.skill}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle>{item.skill}</CardTitle>
                      <span className="text-2xl font-bold">{item.progress}%</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-${item.color} transition-all duration-500`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight mb-8">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <Card key={index}>
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="shrink-0">
                      <div className="inline-flex rounded-lg bg-gradient-primary p-3 text-white">
                        <activity.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                    <div className="text-green-500">
                      <CheckCircleIcon className="h-6 w-6" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-primary text-white">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Keep Up the Great Work!
            </h2>
            <p className="text-lg mb-8 text-white/90">
              You&apos;re making excellent progress. Let&apos;s continue your streak!
            </p>
            <a
              href="/dashboard/tutor"
              className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors"
            >
              Start Today&apos;s Lesson
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
