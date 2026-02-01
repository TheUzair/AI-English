"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { CameraIcon, PencilIcon } from "@heroicons/react/24/outline"
import { toast } from "sonner"
import Link from "next/link"

interface UserProfile {
  name: string | null
  email: string
  profile?: {
    firstName?: string | null
    lastName?: string | null
    avatarName?: string | null
    avatarGender?: string | null
  } | null
  metrics?: Array<{
    streakDays: number
  }>
  _count?: {
    lessons: number
    vocabEntries: number
    tutorSessions: number
  }
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  })

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch('/api/profile')
        const data = await response.json()
        setProfile(data)
        setFormData({
          firstName: data.profile?.firstName || '',
          lastName: data.profile?.lastName || '',
          email: data.email || '',
        })
      } catch (error) {
        console.error('Error fetching profile:', error)
        toast.error('Failed to load profile')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const handleSave = async () => {
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to update')

      toast.success('Profile updated successfully!')
      setIsEditing(false)

      // Refresh profile data
      const updatedProfile = await response.json()
      setProfile(updatedProfile.user)
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Failed to update profile')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  const getInitials = () => {
    if (profile?.profile?.firstName && profile?.profile?.lastName) {
      return `${profile.profile.firstName[0]}${profile.profile.lastName[0]}`
    }
    if (profile?.name) {
      const parts = profile.name.split(' ')
      return parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : parts[0][0]
    }
    return 'U'
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Profile</h1>
          <p className="text-muted-foreground">
            Manage your personal information and preferences
          </p>
        </div>
        <Button
          variant={isEditing ? "outline" : "default"}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? (
            "Cancel"
          ) : (
            <>
              <PencilIcon className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Picture */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Profile Picture</CardTitle>
            <CardDescription>Update your profile photo</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <div className="relative group">
              <Avatar className="h-32 w-32">
                <AvatarFallback className="bg-gradient-primary text-white text-4xl">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <CameraIcon className="h-8 w-8 text-white" />
                </button>
              )}
            </div>
            {isEditing && (
              <div className="w-full space-y-2">
                <Button variant="outline" className="w-full">
                  <CameraIcon className="h-4 w-4 mr-2" />
                  Upload Photo
                </Button>
                <Button variant="ghost" className="w-full text-destructive">
                  Remove Photo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your basic account details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                defaultValue="+91 (555) 123-4567"
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                defaultValue="Delhi, India"
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>

        {/* Bio */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Bio</CardTitle>
            <CardDescription>Tell us a little about yourself and your learning goals</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Share your learning journey, goals, and what you hope to achieve..."
              defaultValue="I&apos;m learning English to advance my career and connect with people worldwide."
              disabled={!isEditing}
              className="min-h-30"
            />
          </CardContent>
        </Card>

        {/* Learning Stats */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Learning Journey</CardTitle>
            <CardDescription>Your English learning milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-4">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold gradient-text mb-1">{profile?.metrics?.[0]?.streakDays || 0}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold gradient-text mb-1">{profile?._count?.lessons || 0}</p>
                <p className="text-sm text-muted-foreground">Lessons Completed</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold gradient-text mb-1">{profile?._count?.vocabEntries || 0}</p>
                <p className="text-sm text-muted-foreground">Words Learned</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-3xl font-bold gradient-text mb-1">{profile?._count?.tutorSessions || 0}</p>
                <p className="text-sm text-muted-foreground">Tutor Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Tutor Preference */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Your AI Tutor</CardTitle>
            <CardDescription>Currently learning with your selected tutor</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-gradient-primary text-white text-xl">
                    {profile?.profile?.avatarName?.[0]?.toUpperCase() || 'AI'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-lg">{profile?.profile?.avatarName || 'Not Selected'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {profile?.profile?.avatarGender === 'female' ? 'Female' : profile?.profile?.avatarGender === 'male' ? 'Male' : 'AI Tutor'}
                  </p>
                  {profile?.profile?.avatarName && (
                    <p className="text-xs text-muted-foreground mt-1">Your AI English Tutor</p>
                  )}
                </div>
              </div>
              <Link href="/onboarding/avatar">
                <Button variant="outline">
                  Change Tutor
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Account Settings Link */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
            <CardDescription>Manage your account preferences, privacy, and security</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Link href="/dashboard/settings">
              <Button variant="outline">Go to Settings</Button>
            </Link>
            <Button variant="ghost">Change Password</Button>
            <Button variant="ghost">Two-Factor Authentication</Button>
          </CardContent>
        </Card>
      </div>

      {isEditing && (
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => setIsEditing(false)}>
            Cancel
          </Button>
          <Button className="bg-gradient-primary text-white" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      )}
    </div>
  )
}
