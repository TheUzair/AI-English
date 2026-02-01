"use client"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon
} from "@heroicons/react/24/outline"
import { toast } from "sonner"

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast.success("Message sent! We'll get back to you soon.")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-hero opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                Get in <span className="gradient-text">Touch</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Contact Form */}
              <div>
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="text-2xl">Send us a message</CardTitle>
                    <CardDescription className="text-base">
                      Fill out the form below and we&apos;ll get back to you within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          placeholder="How can we help?"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <textarea
                          id="message"
                          rows={6}
                          className="flex min-h-30 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Tell us more about your inquiry..."
                          required
                        />
                      </div>
                      <Button type="submit" size="lg" className="w-full gradient-primary text-white">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight mb-6">
                    Contact Information
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    We&apos;re here to help with any questions about our AI English learning platform.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="rounded-lg bg-gradient-primary p-3 text-white">
                        <EnvelopeIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle>Email</CardTitle>
                        <CardDescription className="text-base text-foreground">
                          support@aienglish.com
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="rounded-lg bg-gradient-secondary p-3 text-white">
                        <PhoneIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle>Phone</CardTitle>
                        <CardDescription className="text-base text-foreground">
                          +1 (555) 123-4567
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="rounded-lg bg-gradient-accent p-3 text-white">
                        <MapPinIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle>Office</CardTitle>
                        <CardDescription className="text-base text-foreground">
                          123 Tech Street, San Francisco, CA 94102
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="rounded-lg bg-gradient-success p-3 text-white">
                        <ClockIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle>Business Hours</CardTitle>
                        <CardDescription className="text-base text-foreground">
                          Monday - Friday: 9:00 AM - 6:00 PM (PST)
                        </CardDescription>
                      </div>
                    </CardHeader>
                  </Card>
                </div>

                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle>Need Immediate Help?</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Check out our Help Center for instant answers to common questions,
                      tutorials, and troubleshooting guides.
                    </p>
                    <Button variant="outline" className="w-full">
                      Visit Help Center
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Quick Links */}
        <section className="py-24 sm:py-32 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Common Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Quick answers to questions you might have
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">How does billing work?</CardTitle>
                  <CardDescription>
                    Learn about our pricing plans and payment options
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">AI Tutor Features</CardTitle>
                  <CardDescription>
                    Discover what our AI avatars can do for you
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">Technical Support</CardTitle>
                  <CardDescription>
                    Get help with technical issues and bugs
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
