import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBracketIcon, KeyIcon, ServerIcon, CpuChipIcon } from "@heroicons/react/24/outline"

const apiEndpoints = [
  {
    method: "POST",
    endpoint: "/api/auth/register",
    description: "Create a new user account",
    category: "Authentication",
  },
  {
    method: "POST",
    endpoint: "/api/auth/login",
    description: "Authenticate user and receive access token",
    category: "Authentication",
  },
  {
    method: "GET",
    endpoint: "/api/user/profile",
    description: "Get authenticated user's profile",
    category: "User",
  },
  {
    method: "PUT",
    endpoint: "/api/user/profile",
    description: "Update user profile information",
    category: "User",
  },
  {
    method: "GET",
    endpoint: "/api/lessons",
    description: "Get list of available lessons",
    category: "Lessons",
  },
  {
    method: "POST",
    endpoint: "/api/submissions",
    description: "Submit text for grammar correction",
    category: "Grammar",
  },
  {
    method: "POST",
    endpoint: "/api/audio/analyze",
    description: "Analyze pronunciation from audio recording",
    category: "Audio",
  },
  {
    method: "GET",
    endpoint: "/api/progress",
    description: "Get user's learning progress and statistics",
    category: "Progress",
  },
]

const features = [
  {
    title: "RESTful API",
    description: "Clean and intuitive REST endpoints for all platform features",
    icon: ServerIcon,
    color: "gradient-primary",
  },
  {
    title: "Authentication",
    description: "Secure JWT-based authentication with OAuth2 support",
    icon: KeyIcon,
    color: "gradient-secondary",
  },
  {
    title: "AI Integration",
    description: "Access our AI models for grammar, pronunciation, and conversational analysis",
    icon: CpuChipIcon,
    color: "gradient-accent",
  },
  {
    title: "Webhooks",
    description: "Real-time notifications for important events",
    icon: CodeBracketIcon,
    color: "gradient-success",
  },
]

export default function ApiDocsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">API Documentation</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Build powerful integrations with our comprehensive API
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className={`mx-auto mb-4 inline-flex rounded-lg bg-${feature.color} p-3 text-white`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">API Endpoints</h2>
              <p className="text-lg text-muted-foreground">
                All endpoints require authentication unless otherwise specified
              </p>
            </div>

            <div className="space-y-8">
              {["Authentication", "User", "Lessons", "Grammar", "Audio", "Progress"].map((category) => (
                <div key={category}>
                  <h3 className="text-2xl font-bold mb-4">{category}</h3>
                  <div className="space-y-4">
                    {apiEndpoints
                      .filter((endpoint) => endpoint.category === category)
                      .map((endpoint, index) => (
                        <Card key={index}>
                          <CardHeader>
                            <div className="flex items-center gap-4">
                              <span className={`inline-flex items-center rounded px-3 py-1 text-xs font-semibold ${endpoint.method === 'GET'
                                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                                  : endpoint.method === 'POST'
                                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                                    : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                                }`}>
                                {endpoint.method}
                              </span>
                              <code className="flex-1 text-sm font-mono">{endpoint.endpoint}</code>
                            </div>
                            <CardDescription className="mt-2">{endpoint.description}</CardDescription>
                          </CardHeader>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Getting Started</CardTitle>
                <CardDescription>Follow these steps to start using our API</CardDescription>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <ol className="space-y-4">
                  <li>
                    <strong>Get your API key:</strong> Sign up for an account and generate your API key from the dashboard
                  </li>
                  <li>
                    <strong>Make your first request:</strong> Include your API key in the Authorization header
                  </li>
                  <li>
                    <strong>Handle responses:</strong> All responses are in JSON format
                  </li>
                  <li>
                    <strong>Rate limits:</strong> Free tier: 100 requests/hour, Pro: 1000 requests/hour, Premium: Unlimited
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
