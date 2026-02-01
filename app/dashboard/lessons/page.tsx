import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { PlayIcon, LockClosedIcon, CheckCircleIcon } from "@heroicons/react/24/outline"

const lessons = [
  {
    id: 1,
    title: "Introduction to English Grammar",
    description: "Learn the fundamentals of English grammar",
    duration: "30 min",
    level: "Beginner",
    progress: 100,
    status: "completed",
    exercises: 12,
  },
  {
    id: 2,
    title: "Present Tenses Mastery",
    description: "Master all present tense forms and usage",
    duration: "45 min",
    level: "Intermediate",
    progress: 65,
    status: "in-progress",
    exercises: 15,
  },
  {
    id: 3,
    title: "Past Tenses Deep Dive",
    description: "Understand past simple, continuous, and perfect",
    duration: "50 min",
    level: "Intermediate",
    progress: 30,
    status: "in-progress",
    exercises: 18,
  },
  {
    id: 4,
    title: "Future Forms",
    description: "Learn different ways to express future",
    duration: "40 min",
    level: "Intermediate",
    progress: 0,
    status: "locked",
    exercises: 14,
  },
  {
    id: 5,
    title: "Conditionals and Wishes",
    description: "Master conditional sentences and wish structures",
    duration: "60 min",
    level: "Advanced",
    progress: 0,
    status: "locked",
    exercises: 20,
  },
  {
    id: 6,
    title: "Passive Voice",
    description: "Learn to use passive constructions correctly",
    duration: "35 min",
    level: "Intermediate",
    progress: 0,
    status: "locked",
    exercises: 16,
  },
]

const stats = [
  { label: "Lessons Completed", value: "1", total: "6" },
  { label: "Total Study Time", value: "2.5 hrs", total: "" },
  { label: "Exercises Done", value: "27", total: "95" },
  { label: "Current Level", value: "Intermediate", total: "" },
]

export default function LessonsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Lessons</h1>
        <p className="text-muted-foreground">
          Structured learning path to improve your English
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <CardDescription className="text-xs">{stat.label}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">
                {stat.value}
                {stat.total && <span className="text-sm font-normal text-muted-foreground"> / {stat.total}</span>}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Your Learning Path</h2>
        <div className="space-y-4">
          {lessons.map((lesson) => (
            <Card
              key={lesson.id}
              className={`${lesson.status === 'locked' ? 'opacity-60' : 'hover:shadow-lg'} transition-all`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{lesson.title}</CardTitle>
                      {lesson.status === 'completed' && (
                        <CheckCircleIcon className="h-5 w-5 text-green-500" />
                      )}
                      {lesson.status === 'locked' && (
                        <LockClosedIcon className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <CardDescription>{lesson.description}</CardDescription>
                    <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                      <span>⏱️ {lesson.duration}</span>
                      <span>📝 {lesson.exercises} exercises</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${lesson.level === 'Beginner'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : lesson.level === 'Intermediate'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                          : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        }`}>
                        {lesson.level}
                      </span>
                    </div>
                  </div>
                  <Button
                    disabled={lesson.status === 'locked'}
                    className={lesson.status === 'locked' ? '' : 'bg-gradient-primary text-white'}
                  >
                    {lesson.status === 'completed' ? 'Review' :
                      lesson.status === 'locked' ? 'Locked' : 'Continue'}
                    {lesson.status !== 'locked' && <PlayIcon className="ml-2 h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>
              {lesson.progress > 0 && (
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{lesson.progress}%</span>
                    </div>
                    <Progress value={lesson.progress} className="h-2" />
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>

      <Card className="bg-gradient-primary text-white">
        <CardHeader>
          <CardTitle>Need a Custom Learning Plan?</CardTitle>
          <CardDescription className="text-white/80">
            Take our placement test to get personalized lesson recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="bg-white text-gray-900 hover:bg-gray-100">
            Take Placement Test
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
