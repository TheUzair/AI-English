"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FireIcon,
  ClockIcon,
  CheckCircleIcon,
  BookOpenIcon,
  ChartBarIcon,
  TrophyIcon
} from "@heroicons/react/24/outline"
import Link from "next/link"

const stats = [
  { label: "Current Streak", value: "7", unit: "days", icon: FireIcon, color: "text-orange-500" },
  { label: "Total Time", value: "24", unit: "hours", icon: ClockIcon, color: "text-blue-500" },
  { label: "Lessons Completed", value: "42", unit: "", icon: CheckCircleIcon, color: "text-green-500" },
  { label: "Words Learned", value: "380", unit: "", icon: BookOpenIcon, color: "text-purple-500" },
]

const skillProgress = [
  { skill: "Grammar", current: 75, goal: 100, color: "bg-gradient-primary" },
  { skill: "Pronunciation", current: 60, goal: 100, color: "bg-gradient-secondary" },
  { skill: "Vocabulary", current: 85, goal: 100, color: "bg-gradient-accent" },
  { skill: "Conversation", current: 55, goal: 100, color: "bg-gradient-success" },
]

const weeklyActivity = [
  { day: "Mon", minutes: 45 },
  { day: "Tue", minutes: 30 },
  { day: "Wed", minutes: 60 },
  { day: "Thu", minutes: 25 },
  { day: "Fri", minutes: 50 },
  { day: "Sat", minutes: 40 },
  { day: "Sun", minutes: 35 },
]

const achievements = [
  { title: "7-Day Streak", description: "Studied for 7 days in a row", icon: "🔥", unlocked: true },
  { title: "100 Words", description: "Learned 100 vocabulary words", icon: "📚", unlocked: true },
  { title: "First Lesson", description: "Completed your first lesson", icon: "🎓", unlocked: true },
  { title: "Grammar Master", description: "Scored 90%+ on 10 grammar exercises", icon: "✍️", unlocked: false },
  { title: "Pronunciation Pro", description: "Achieved 95%+ on 5 recordings", icon: "🎤", unlocked: false },
  { title: "30-Day Streak", description: "Study for 30 consecutive days", icon: "🏆", unlocked: false },
]

const recentSessions = [
  { type: "Video Tutor", tutor: "Emma", duration: "25 min", score: 92, timestamp: "2 hours ago" },
  { type: "Grammar", topic: "Past Perfect", duration: "15 min", score: 88, timestamp: "Yesterday" },
  { type: "Pronunciation", topic: "TH Sounds", duration: "20 min", score: 85, timestamp: "Yesterday" },
  { type: "Vocabulary", topic: "Business English", duration: "30 min", score: 95, timestamp: "2 days ago" },
]

export default function ProgressPageDashboard() {
  const maxMinutes = Math.max(...weeklyActivity.map(d => d.minutes))
  const totalWeekMinutes = weeklyActivity.reduce((sum, d) => sum + d.minutes, 0)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Progress & Analytics</h1>
          <p className="text-muted-foreground">
            Track your learning journey and achievements
          </p>
        </div>
        <Link href="/progress">
          <Button variant="outline">View Public Progress</Button>
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {stat.value}
                {stat.unit && <span className="text-lg font-normal text-muted-foreground"> {stat.unit}</span>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Weekly Activity Chart */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>This Week&apos;s Activity</CardTitle>
                <CardDescription>
                  Total: {totalWeekMinutes} minutes • Average: {Math.round(totalWeekMinutes / 7)} min/day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-48 gap-4">
                  {weeklyActivity.map((day) => (
                    <div key={day.day} className="flex flex-col items-center flex-1 gap-2">
                      <div className="w-full bg-muted rounded-t relative flex-1 flex items-end">
                        <div
                          className="w-full bg-gradient-primary rounded-t transition-all hover:opacity-80"
                          style={{ height: `${(day.minutes / maxMinutes) * 100}%` }}
                          title={`${day.minutes} minutes`}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">{day.day}</span>
                      <span className="text-xs text-muted-foreground">{day.minutes}m</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Progress */}
            {skillProgress.map((item) => (
              <Card key={item.skill}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{item.skill}</CardTitle>
                    <span className="text-2xl font-bold">{item.current}%</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Progress value={item.current} className="h-3" />
                  <p className="text-xs text-muted-foreground">
                    {item.goal - item.current}% to mastery
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {skillProgress.map((skill) => (
              <Card key={skill.skill} className="border-2">
                <CardHeader>
                  <CardTitle>{skill.skill}</CardTitle>
                  <CardDescription>Current proficiency level</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-5xl font-bold gradient-text mb-2">{skill.current}%</p>
                    <p className="text-sm text-muted-foreground">
                      {skill.current < 50 ? 'Beginner' : skill.current < 75 ? 'Intermediate' : 'Advanced'}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Progress value={skill.current} className="h-3" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>Beginner</span>
                      <span>Intermediate</span>
                      <span>Advanced</span>
                      <span>100%</span>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    <ChartBarIcon className="h-4 w-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className={`${achievement.unlocked ? 'border-2 border-primary' : 'opacity-60'}`}
              >
                <CardHeader>
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {achievement.unlocked ? (
                    <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-semibold">
                      <CheckCircleIcon className="h-5 w-5" />
                      Unlocked!
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <TrophyIcon className="h-5 w-5" />
                      Keep going!
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
              <CardDescription>Your latest learning activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSessions.map((session, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="font-semibold">{session.type}</span>
                        <span className="text-sm text-muted-foreground">
                          {session.tutor || session.topic}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <ClockIcon className="h-4 w-4" />
                        {session.duration}
                      </div>
                      <div className="text-center">
                        <p className="text-lg font-bold text-green-600 dark:text-green-400">
                          {session.score}%
                        </p>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                      <span className="text-muted-foreground">{session.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
