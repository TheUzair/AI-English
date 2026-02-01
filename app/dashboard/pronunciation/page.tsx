"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MicrophoneIcon, PlayIcon, StopIcon } from "@heroicons/react/24/outline"
import { Progress } from "@/components/ui/progress"

const soundPractice = [
  { sound: "TH", example: "think, this, weather", difficulty: "Common" },
  { sound: "R", example: "red,erry, car", difficulty: "Common" },
  { sound: "L", example: "light, feel, little", difficulty: "Medium" },
  { sound: "V vs W", example: "very, west, vine", difficulty: "Medium" },
]

const recentRecordings = [
  {
    phrase: "The weather is beautiful today",
    score: 85,
    clarity: 90,
    accent: 80,
    fluency: 85,
    timestamp: "1 hour ago",
  },
  {
    phrase: "I think this is the right way",
    score: 92,
    clarity: 95,
    accent: 90,
    fluency: 91,
    timestamp: "Yesterday",
  },
  {
    phrase: "Red lorry, yellow lorry",
    score: 78,
    clarity: 75,
    accent: 80,
    fluency: 80,
    timestamp: "2 days ago",
  },
]

export default function PronunciationPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [selectedPhrase, setSelectedPhrase] = useState("Click record and speak clearly")

  const handleRecord = () => {
    setIsRecording(!isRecording)
    // TODO: Implement actual recording logic
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Pronunciation Practice</h1>
        <p className="text-muted-foreground">
          Perfect your accent with AI-powered pronunciation analysis
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Record Your Pronunciation</CardTitle>
            <CardDescription>
              Speak the phrase below and get instant feedback
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-8 bg-muted/50 rounded-lg">
              <p className="text-2xl font-semibold mb-2">{selectedPhrase}</p>
              <p className="text-sm text-muted-foreground">Practice this phrase</p>
            </div>

            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={handleRecord}
                className={`w-32 h-32 rounded-full ${isRecording
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-gradient-primary'
                  } text-white`}
              >
                {isRecording ? (
                  <StopIcon className="h-12 w-12" />
                ) : (
                  <MicrophoneIcon className="h-12 w-12" />
                )}
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {isRecording ? "Recording... Click to stop" : "Click to start recording"}
              </p>
            </div>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-bold mb-4">Practice Sounds</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {soundPractice.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{item.sound}</CardTitle>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                      {item.difficulty}
                    </span>
                  </div>
                  <CardDescription>Examples: {item.example}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <PlayIcon className="h-4 w-4 mr-2" />
                    Practice This Sound
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Recordings</h2>
          <div className="space-y-4">
            {recentRecordings.map((recording, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">&quot;{recording.phrase}&quot;</CardTitle>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {recording.score}%
                      </p>
                      <p className="text-xs text-muted-foreground">{recording.timestamp}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Clarity</span>
                      <span className="font-semibold">{recording.clarity}%</span>
                    </div>
                    <Progress value={recording.clarity} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Accent</span>
                      <span className="font-semibold">{recording.accent}%</span>
                    </div>
                    <Progress value={recording.accent} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Fluency</span>
                      <span className="font-semibold">{recording.fluency}%</span>
                    </div>
                    <Progress value={recording.fluency} className="h-2" />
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
