import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { UserGroupIcon, ChatBubbleLeftEllipsisIcon, TrophyIcon, SparklesIcon } from "@heroicons/react/24/outline"

const communityStats = [
  { label: "Active Learners", value: "50K+", icon: UserGroupIcon },
  { label: "Languages Practiced", value: "120+", icon: ChatBubbleLeftEllipsisIcon },
  { label: "Daily Conversations", value: "10K+", icon: SparklesIcon },
  { label: "Achievements Unlocked", value: "500K+", icon: TrophyIcon },
]

const discussions = [
  {
    title: "Tips for improving pronunciation",
    author: "Sarah M.",
    replies: 24,
    likes: 156,
    category: "Pronunciation",
    time: "2 hours ago",
  },
  {
    title: "Best conversation starters for video sessions",
    author: "John D.",
    replies: 18,
    likes: 92,
    category: "Practice Tips",
    time: "5 hours ago",
  },
  {
    title: "How I achieved a 30-day streak",
    author: "Maria G.",
    replies: 45,
    likes: 234,
    category: "Success Stories",
    time: "1 day ago",
  },
  {
    title: "Grammar practice techniques that work",
    author: "David L.",
    replies: 31,
    likes: 178,
    category: "Grammar",
    time: "2 days ago",
  },
]

const topContributors = [
  { name: "Emma Wilson", contributions: 342, level: "Expert" },
  { name: "James Chen", contributions: 298, level: "Expert" },
  { name: "Sofia Rodriguez", contributions: 256, level: "Advanced" },
  { name: "Michael Brown", contributions: 214, level: "Advanced" },
]

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="absolute inset-0 -z-10 bg-gradient-success opacity-10" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                <span className="gradient-text">Join Our Community</span>
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Connect with learners worldwide, share experiences, and grow together
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {communityStats.map((stat) => (
                <Card key={stat.label} className="text-center">
                  <CardHeader>
                    <div className="mx-auto mb-2 inline-flex rounded-lg bg-gradient-primary p-3 text-white">
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-3xl font-bold">{stat.value}</CardTitle>
                    <CardDescription>{stat.label}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold tracking-tight mb-4">Recent Discussions</h2>
                  <p className="text-muted-foreground">Join the conversation and learn from others</p>
                </div>

                <div className="space-y-4">
                  {discussions.map((discussion, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="inline-flex items-center rounded-full bg-gradient-primary px-3 py-1 text-xs font-semibold text-white">
                                {discussion.category}
                              </span>
                              <span className="text-xs text-muted-foreground">{discussion.time}</span>
                            </div>
                            <CardTitle className="text-xl mb-2">{discussion.title}</CardTitle>
                            <CardDescription>by {discussion.author}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>💬 {discussion.replies} replies</span>
                          <span>❤️ {discussion.likes} likes</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold tracking-tight mb-4">Top Contributors</h2>
                  <p className="text-sm text-muted-foreground">Community members helping others succeed</p>
                </div>

                <div className="space-y-4">
                  {topContributors.map((contributor, index) => (
                    <Card key={index}>
                      <CardContent className="flex items-center gap-4 p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-gradient-primary text-white">
                            {contributor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-semibold">{contributor.name}</p>
                          <p className="text-sm text-muted-foreground">{contributor.level}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">{contributor.contributions}</p>
                          <p className="text-xs text-muted-foreground">posts</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="mt-8 bg-gradient-secondary text-white">
                  <CardHeader>
                    <CardTitle>Join the Discussion</CardTitle>
                    <CardDescription className="text-white/80">
                      Share your experiences and help others learn
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <button className="w-full rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100 transition-colors">
                      Start a Topic
                    </button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
