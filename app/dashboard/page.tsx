"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import {
  ChatBubbleBottomCenterTextIcon,
  MicrophoneIcon,
  BookOpenIcon,
  VideoCameraIcon,
  ChartBarIcon,
  FireIcon,
  TrophyIcon,
  ClockIcon,
} from "@heroicons/react/24/outline"

const quickActions = [
  {
    name: "Start AI Tutor Session",
    description: "Video chat with your AI tutor",
    icon: VideoCameraIcon,
    href: "/dashboard/tutor",
    gradient: "gradient-primary",
  },
  {
    name: "Practice Grammar",
    description: "Get instant corrections",
    icon: ChatBubbleBottomCenterTextIcon,
    href: "/dashboard/grammar",
    gradient: "gradient-secondary",
  },
  {
    name: "Pronunciation Check",
    description: "Record and improve",
    icon: MicrophoneIcon,
    href: "/dashboard/pronunciation",
    gradient: "gradient-accent",
  },
  {
    name: "Learn Vocabulary",
    description: "Expand your word bank",
    icon: BookOpenIcon,
    href: "/dashboard/vocabulary",
    gradient: "gradient-success",
  },
]

interface DashboardStats {
  streak: number
  totalTime: number
  lessonsCompleted: number
  wordsLearned: number
  corrections: number
}

interface ProgressData {
  grammar: number
  pronunciation: number
  vocabulary: number
  overall: number
}

interface Activity {
  type: 'grammar' | 'pronunciation' | 'vocabulary'
  title: string
  description: string
  time: string
}

interface User {
  name: string | null
  profile?: {
    firstName?: string | null
  } | null
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [progress, setProgress] = useState<ProgressData | null>(null)
  const [activity, setActivity] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [userRes, statsRes, progressRes, activityRes] = await Promise.all([
          fetch('/api/user'),
          fetch('/api/dashboard/stats'),
          fetch('/api/dashboard/progress'),
          fetch('/api/dashboard/activity'),
        ])

        const userData = await userRes.json()
        const statsData = await statsRes.json()
        const progressData = await progressRes.json()
        const activityData = await activityRes.json()

        setUser(userData)
        setStats(statsData)
        setProgress(progressData)
        setActivity(activityData)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  const displayName = user?.profile?.firstName || user?.name || 'There'

  const statsDisplay = [
    {
      name: "Current Streak",
      value: `${stats?.streak || 0} days`,
      icon: FireIcon,
      color: "text-orange-500",
    },
    {
      name: "Total Practice Time",
      value: `${stats?.totalTime || 0} hrs`,
      icon: ClockIcon,
      color: "text-blue-500",
    },
    {
      name: "Corrections Made",
      value: `${stats?.corrections || 0}`,
      icon: ChatBubbleBottomCenterTextIcon,
      color: "text-purple-500",
    },
    {
      name: "Words Mastered",
      value: `${stats?.wordsLearned || 0}`,
      icon: TrophyIcon,
      color: "text-yellow-500",
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          Welcome back, <span className="gradient-text">{displayName}</span>!
        </h1>
        <p className="text-lg text-muted-foreground">
          Ready to continue your English learning journey?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsDisplay.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href}>
              <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-2 hover:border-primary/50">
                <CardHeader>
                  <div className={`mb-4 inline-flex rounded-lg ${action.gradient} p-3 text-white w-fit`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{action.name}</CardTitle>
                  <CardDescription>{action.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity & Progress Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest learning sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activity.length > 0 ? activity.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 pb-4 border-b last:border-0">
                  <div className="rounded-lg bg-gradient-primary p-2 text-white">
                    {item.type === "grammar" && <ChatBubbleBottomCenterTextIcon className="h-5 w-5" />}
                    {item.type === "pronunciation" && <MicrophoneIcon className="h-5 w-5" />}
                    {item.type === "vocabulary" && <BookOpenIcon className="h-5 w-5" />}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No recent activity yet. Start learning to see your progress here!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Progress Overview */}
        <Card>
          <CardHeader>
            <CardTitle>This Week&apos;s Progress</CardTitle>
            <CardDescription>Your performance across different areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Grammar</span>
                  <span className="text-sm text-muted-foreground">{(progress?.grammar || 0).toFixed(2)}%</span>
                </div>
                <Progress value={progress?.grammar || 0} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Pronunciation</span>
                  <span className="text-sm text-muted-foreground">{(progress?.pronunciation || 0).toFixed(2)}%</span>
                </div>
                <Progress value={progress?.pronunciation || 0} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Vocabulary</span>
                  <span className="text-sm text-muted-foreground">{(progress?.vocabulary || 0).toFixed(2)}%</span>
                </div>
                <Progress value={progress?.vocabulary || 0} className="h-3" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">{(progress?.overall || 0).toFixed(2)}%</span>
                </div>
                <Progress value={progress?.overall || 0} className="h-3" />
              </div>
            </div>
            <div className="mt-6">
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/progress">
                  <ChartBarIcon className="h-5 w-5 mr-2" />
                  View Detailed Analytics
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
