"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BookOpenIcon, CheckCircleIcon, ClockIcon } from "@heroicons/react/24/outline"

const wordSets = [
  {
    id: 1,
    title: "Business English",
    words: 45,
    mastered: 28,
    learning: 12,
    new: 5,
    level: "Advanced",
  },
  {
    id: 2,
    title: "Academic Vocabulary",
    words: 60,
    mastered: 35,
    learning: 20,
    new: 5,
    level: "Advanced",
  },
  {
    id: 3,
    title: "Everyday Conversation",
    words: 80,
    mastered: 65,
    learning: 10,
    new: 5,
    level: "Intermediate",
  },
]

const todayWords = [
  {
    word: "meticulous",
    definition: "Showing great attention to detail; very careful and precise",
    example: "She was meticulous in her research.",
    nextReview: "Ready now",
    difficulty: "Advanced",
  },
  {
    word: "ubiquitous",
    definition: "Present, appearing, or found everywhere",
    example: "Smartphones have become ubiquitous in modern society.",
    nextReview: "In 2 hours",
    difficulty: "Advanced",
  },
  {
    word: "pragmatic",
    definition: "Dealing with things sensibly and realistically",
    example: "We need a pragmatic approach to this problem.",
    nextReview: "In 4 hours",
    difficulty: "Intermediate",
  },
]

const recentActivity = [
  { word: "eloquent", status: "mastered", time: "2 hours ago" },
  { word: "resilient", status: "mastered", time: "Yesterday" },
  { word: "ambiguous", status: "learning", time: "Yesterday" },
  { word: "comprehensive", status: "mastered", time: "2 days ago" },
]

export default function VocabularyPage() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [currentWord, setCurrentWord] = useState(0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Vocabulary Builder</h1>
        <p className="text-muted-foreground">
          Expand your vocabulary with spaced repetition learning
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Today&apos;s Flashcard</CardTitle>
            <CardDescription>
              {todayWords.length} words ready for review
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="min-h-75 bg-gradient-primary rounded-lg p-8 flex flex-col items-center justify-center text-white cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {!isFlipped ? (
                <div className="text-center">
                  <h3 className="text-4xl font-bold mb-4">
                    {todayWords[currentWord].word}
                  </h3>
                  <p className="text-sm opacity-80">Click to see definition</p>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <p className="text-lg mb-4">{todayWords[currentWord].definition}</p>
                  <p className="text-sm italic opacity-90">
                    &quot;{todayWords[currentWord].example}&quot;
                  </p>
                  <p className="text-xs opacity-80">Click to flip back</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Card {currentWord + 1} of {todayWords.length}
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Hard</Button>
                <Button variant="outline" size="sm">Good</Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                  Easy
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Today&apos;s Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{todayWords.length}</p>
                <p className="text-sm text-muted-foreground">Words to review</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">15</p>
                <p className="text-sm text-muted-foreground">Words mastered today</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">185</p>
                <p className="text-sm text-muted-foreground">Total words learned</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Study Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <p className="text-4xl font-bold gradient-text mb-2">12 🔥</p>
                <p className="text-sm text-muted-foreground">Days in a row</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-2xl font-bold mb-4">Your Word Sets</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {wordSets.map((set) => (
              <Card key={set.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{set.title}</CardTitle>
                  <CardDescription>{set.words} words • {set.level}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-semibold">
                        {Math.round((set.mastered / set.words) * 100)}%
                      </span>
                    </div>
                    <Progress value={(set.mastered / set.words) * 100} className="h-2" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-sm">
                    <div>
                      <p className="font-semibold text-green-600 dark:text-green-400">{set.mastered}</p>
                      <p className="text-xs text-muted-foreground">Mastered</p>
                    </div>
                    <div>
                      <p className="font-semibold text-blue-600 dark:text-blue-400">{set.learning}</p>
                      <p className="text-xs text-muted-foreground">Learning</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-600 dark:text-gray-400">{set.new}</p>
                      <p className="text-xs text-muted-foreground">New</p>
                    </div>
                  </div>

                  <Button className="w-full" variant="outline">
                    <BookOpenIcon className="h-4 w-4 mr-2" />
                    Study Set
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`${activity.status === 'mastered' ? 'text-green-500' : 'text-blue-500'
                        }`}>
                        {activity.status === 'mastered' ? (
                          <CheckCircleIcon className="h-5 w-5" />
                        ) : (
                          <ClockIcon className="h-5 w-5" />
                        )}
                      </div>
                      <span className="font-medium">{activity.word}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${activity.status === 'mastered'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        }`}>
                        {activity.status}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
