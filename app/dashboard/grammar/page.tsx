"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircleIcon, LightBulbIcon } from "@heroicons/react/24/outline"

const exercises = [
  {
    id: 1,
    title: "Present Perfect Tense",
    description: "Practice using the present perfect tense correctly",
    prompt: "Complete the sentence: I ___ (live) in London for five years.",
    difficulty: "Intermediate",
  },
  {
    id: 2,
    title: "Conditional Sentences",
    description: "Practice conditional sentence structures",
    prompt: "Rewrite: If I have time, I will help you.",
    difficulty: "Advanced",
  },
  {
    id: 3,
    title: "Passive Voice",
    description: "Convert active voice to passive voice",
    prompt: "Change to passive: The chef prepared the meal.",
    difficulty: "Intermediate",
  },
]

const recentSubmissions = [
  {
    text: "I have been living in London for five years.",
    score: 95,
    corrections: ["Perfect! Great use of present perfect continuous."],
    timestamp: "2 hours ago",
  },
  {
    text: "The meal was prepared by the chef.",
    score: 100,
    corrections: ["Excellent passive voice construction!"],
    timestamp: "Yesterday",
  },
  {
    text: "If I had time, I would help you.",
    score: 90,
    corrections: ["Good! This is a second conditional. Consider using 'were to have' for more formal writing."],
    timestamp: "2 days ago",
  },
]

export default function GrammarPage() {
  const [userText, setUserText] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleSubmit = async () => {
    setIsAnalyzing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
    // TODO: Implement actual grammar checking API
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Grammar Practice</h1>
        <p className="text-muted-foreground">
          Improve your grammar with AI-powered corrections and exercises
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Check Your Grammar</CardTitle>
            <CardDescription>
              Write or paste your text below for instant grammar feedback
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Type or paste your text here..."
              value={userText}
              onChange={(e) => setUserText(e.target.value)}
              className="min-h-50"
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setUserText("")}>
                Clear
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!userText || isAnalyzing}
                className="bg-gradient-primary text-white"
              >
                {isAnalyzing ? "Analyzing..." : "Check Grammar"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Practice Exercises</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {exercises.map((exercise) => (
              <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-lg">{exercise.title}</CardTitle>
                    <span className={`text-xs px-2 py-1 rounded-full ${exercise.difficulty === 'Advanced'
                      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                      }`}>
                      {exercise.difficulty}
                    </span>
                  </div>
                  <CardDescription>{exercise.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-4 italic text-muted-foreground">{exercise.prompt}</p>
                  <Button className="w-full" variant="outline">
                    Start Exercise
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Recent Submissions</h2>
          <div className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`mt-1 ${submission.score >= 90 ? 'text-green-500' : 'text-yellow-500'}`}>
                      {submission.score >= 90 ? (
                        <CheckCircleIcon className="h-6 w-6" />
                      ) : (
                        <LightBulbIcon className="h-6 w-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium mb-2">&quot;{submission.text}&quot;</p>
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          Score: {submission.score}%
                        </span>
                        <span className="text-xs text-muted-foreground">{submission.timestamp}</span>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-3">
                        {submission.corrections.map((correction, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">{correction}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
