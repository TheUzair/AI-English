"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import {
  VideoCameraIcon,
  MicrophoneIcon,
  SpeakerWaveIcon,
  StopIcon,
  PlayIcon,
  VideoCameraSlashIcon,
  CogIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline"

export default function AITutorPage() {
  const [mode, setMode] = useState<"video" | "audio">("video")
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [streamError, setStreamError] = useState<string | null>(null)

  // Sample conversation starters
  const conversationStarters = [
    "Let's practice introducing yourself",
    "Describe your daily routine",
    "Talk about your hobbies and interests",
    "Practice ordering at a restaurant",
    "Discuss current events",
  ]

  const startSession = async () => {
    try {
      if (mode === "video") {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
        setStreamError(null)
      } else {
        // Audio only mode
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        })
        setStreamError(null)
      }
      setIsSessionActive(true)
      toast.success(`${mode === "video" ? "Video" : "Audio"} session started!`)
    } catch (error) {
      console.error("Error accessing media devices:", error)
      setStreamError("Could not access camera/microphone. Please check permissions.")
      toast.error("Failed to start session. Check camera/microphone permissions.")
    }
  }

  const endSession = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach((track) => track.stop())
      videoRef.current.srcObject = null
    }
    setIsSessionActive(false)
    toast.success("Session ended")
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    toast.info(isMuted ? "Microphone unmuted" : "Microphone muted")
  }

  const toggleVideo = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      const videoTrack = stream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
        setIsVideoOn(videoTrack.enabled)
        toast.info(videoTrack.enabled ? "Camera on" : "Camera off")
      }
    }
  }

  useEffect(() => {
    const currentVideo = videoRef.current
    return () => {
      // Cleanup on unmount
      if (currentVideo?.srcObject) {
        const stream = currentVideo.srcObject as MediaStream
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          AI Tutor <span className="gradient-text">Session</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Practice speaking with your AI tutor via video or audio
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Video/Audio Area */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs value={mode} onValueChange={(v) => setMode(v as "video" | "audio")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="video" className="flex items-center gap-2">
                <VideoCameraIcon className="h-5 w-5" />
                Video Session
              </TabsTrigger>
              <TabsTrigger value="audio" className="flex items-center gap-2">
                <MicrophoneIcon className="h-5 w-5" />
                Audio Only
              </TabsTrigger>
            </TabsList>

            <TabsContent value="video" className="mt-6">
              <Card>
                <CardContent className="p-0">
                  <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
                    {/* AI Avatar Video */}
                    <div className="absolute inset-0 bg-gradient-hero flex items-center justify-center">
                      <div className="text-center">
                        <div className="rounded-full bg-gradient-primary p-8 text-white inline-block mb-4">
                          <UserCircleIcon className="h-32 w-32" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Emma - Your AI Tutor</h3>
                        {!isSessionActive && (
                          <p className="text-white/80">Click &quot;Start Session&quot; to begin</p>
                        )}
                      </div>
                    </div>

                    {/* User Video (Picture-in-Picture) */}
                    {isSessionActive && (
                      <div className="absolute bottom-4 right-4 w-48 h-36 rounded-lg overflow-hidden border-4 border-white shadow-xl">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover bg-black"
                        />
                        {!isVideoOn && (
                          <div className="absolute inset-0 bg-black flex items-center justify-center">
                            <VideoCameraSlashIcon className="h-12 w-12 text-white" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Controls */}
                  <div className="p-6 bg-card">
                    {streamError && (
                      <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <p className="text-sm text-destructive">{streamError}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-4">
                      {!isSessionActive ? (
                        <Button
                          size="lg"
                          className="gradient-primary text-white"
                          onClick={startSession}
                        >
                          <PlayIcon className="h-5 w-5 mr-2" />
                          Start Video Session
                        </Button>
                      ) : (
                        <>
                          <Button
                            size="lg"
                            variant={isMuted ? "destructive" : "outline"}
                            onClick={toggleMute}
                          >
                            <MicrophoneIcon className="h-5 w-5 mr-2" />
                            {isMuted ? "Unmute" : "Mute"}
                          </Button>
                          <Button
                            size="lg"
                            variant={!isVideoOn ? "destructive" : "outline"}
                            onClick={toggleVideo}
                          >
                            <VideoCameraIcon className="h-5 w-5 mr-2" />
                            {isVideoOn ? "Turn Off Camera" : "Turn On Camera"}
                          </Button>
                          <Button
                            size="lg"
                            variant="destructive"
                            onClick={endSession}
                          >
                            <StopIcon className="h-5 w-5 mr-2" />
                            End Session
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audio" className="mt-6">
              <Card>
                <CardContent className="p-12">
                  <div className="text-center space-y-8">
                    <div className="rounded-full bg-gradient-accent p-12 text-white inline-block">
                      <SpeakerWaveIcon className="h-32 w-32" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Audio-Only Mode</h3>
                      <p className="text-muted-foreground mb-8">
                        Practice speaking without video for a distraction-free experience
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                      {!isSessionActive ? (
                        <Button
                          size="lg"
                          className="gradient-accent text-white"
                          onClick={startSession}
                        >
                          <PlayIcon className="h-5 w-5 mr-2" />
                          Start Audio Session
                        </Button>
                      ) : (
                        <>
                          <Button
                            size="lg"
                            variant={isMuted ? "destructive" : "outline"}
                            onClick={toggleMute}
                          >
                            <MicrophoneIcon className="h-5 w-5 mr-2" />
                            {isMuted ? "Unmute" : "Mute"}
                          </Button>
                          <Button
                            size="lg"
                            variant="destructive"
                            onClick={endSession}
                          >
                            <StopIcon className="h-5 w-5 mr-2" />
                            End Session
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Live Transcript */}
          {isSessionActive && (
            <Card>
              <CardHeader>
                <CardTitle>Live Transcript</CardTitle>
                <CardDescription>Real-time conversation transcription</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-gradient-primary p-2 text-white">
                      <UserCircleIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Emma (AI Tutor)</p>
                      <p className="text-sm text-muted-foreground">
                        Hello! I&apos;m ready to help you practice your English. What would you like to talk about today?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-muted p-2">
                      <UserCircleIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">You</p>
                      <p className="text-sm text-muted-foreground italic">
                        [Your speech will appear here...]
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - Conversation Starters & Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Conversation Starters</CardTitle>
              <CardDescription>Click to begin a topic</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {conversationStarters.map((starter, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full text-left justify-start h-auto py-3 px-4"
                    onClick={() => toast.info(`Starting topic: ${starter}`)}
                  >
                    {starter}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CogIcon className="h-5 w-5" />
                Session Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="mb-2 block">Current Tutor</Label>
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="rounded-full bg-gradient-secondary p-2 text-white">
                    <UserCircleIcon className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="font-semibold">Emma</p>
                    <p className="text-xs text-muted-foreground">British Accent</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full" asChild>
                <a href="/onboarding/avatar">Change AI Tutor</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-primary text-white">
            <CardContent className="p-6">
              <h3 className="font-bold mb-2">Pro Tip</h3>
              <p className="text-sm text-white/90">
                The AI tutor analyzes your facial expressions and gestures in video mode to provide more natural conversations!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
