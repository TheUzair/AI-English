"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { UserCircleIcon, CheckCircleIcon } from "@heroicons/react/24/solid"

const avatars = [
  {
    id: "female-1",
    gender: "female",
    name: "Emma",
    description: "Professional British accent, warm and encouraging",
    voice: "Professional, clear",
    accent: "British (RP)",
  },
  {
    id: "female-2",
    gender: "female",
    name: "Sophia",
    description: "American accent, friendly and patient",
    voice: "Friendly, casual",
    accent: "American (General)",
  },
  {
    id: "male-1",
    gender: "male",
    name: "James",
    description: "British accent, formal and precise",
    voice: "Clear, articulate",
    accent: "British (RP)",
  },
  {
    id: "male-2",
    gender: "male",
    name: "Michael",
    description: "American accent, enthusiastic and supportive",
    voice: "Energetic, warm",
    accent: "American (General)",
  },
]

export default function AvatarSelectionPage() {
  const router = useRouter()
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSaveSelection = async () => {
    if (!selectedAvatar) {
      toast.error("Please select an AI tutor")
      return
    }

    setIsLoading(true)

    try {
      const avatar = avatars.find(a => a.id === selectedAvatar)
      if (!avatar) return

      const response = await fetch('/api/profile/update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          avatarId: avatar.id,
          avatarName: avatar.name,
          avatarGender: avatar.gender,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save selection')
      }

      toast.success(`${avatar.name} selected as your AI tutor!`)
      router.push('/dashboard')
    } catch (error) {
      console.error('Error saving avatar selection:', error)
      toast.error('Failed to save selection. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-5" />

      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Choose Your <span className="gradient-text">AI Tutor</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Select an AI avatar that will guide you through your English learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {avatars.map((avatar) => {
            const isSelected = selectedAvatar === avatar.id

            return (
              <Card
                key={avatar.id}
                className={`relative cursor-pointer transition-all ${isSelected
                  ? "border-4 border-primary shadow-xl scale-105"
                  : "border-2 hover:border-primary/50 hover:shadow-lg"
                  }`}
                onClick={() => setSelectedAvatar(avatar.id)}
              >
                {isSelected && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <div className="rounded-full bg-gradient-primary p-1">
                      <CheckCircleIcon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                )}

                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`rounded-full p-4 ${avatar.gender === "female" ? "bg-gradient-secondary" : "bg-gradient-primary"
                      } text-white`}>
                      <UserCircleIcon className="h-16 w-16" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{avatar.name}</CardTitle>
                      <p className="text-sm text-muted-foreground capitalize">
                        {avatar.gender} • {avatar.accent}
                      </p>
                    </div>
                  </div>
                  <CardDescription className="text-base">
                    {avatar.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Voice Style:</span>
                      <span className="font-medium">{avatar.voice}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Accent:</span>
                      <span className="font-medium">{avatar.accent}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-4"
                      onClick={(e) => {
                        e.stopPropagation()
                        toast.info("Playing sample voice...")
                      }}
                    >
                      Preview Voice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="bg-muted/50 border-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-2">Ready to start learning?</h3>
                <p className="text-sm text-muted-foreground">
                  You can change your AI tutor anytime in settings
                </p>
              </div>
              <Button
                size="lg"
                className="gradient-primary text-white"
                onClick={handleSaveSelection}
                disabled={!selectedAvatar || isLoading}
              >
                {isLoading ? "Saving..." : "Continue"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
