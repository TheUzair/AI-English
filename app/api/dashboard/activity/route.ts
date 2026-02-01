import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const user = await prisma.user.findFirst()

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get recent submissions
    const submissions = await prisma.submission.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 2,
    })

    // Get recent audio records
    const audioRecords = await prisma.audioRecord.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 1,
    })

    const activity = [
      ...submissions.map(s => ({
        type: 'grammar' as const,
        title: 'Completed Grammar Exercise',
        description: `${s.originalText.substring(0, 30)}... - ${s.score}% accuracy`,
        time: getRelativeTime(s.createdAt),
      })),
      ...audioRecords.map(a => ({
        type: 'pronunciation' as const,
        title: 'Pronunciation Session',
        description: 'Practice session completed',
        time: getRelativeTime(a.createdAt),
      })),
    ]

    return NextResponse.json(activity.slice(0, 3))
  } catch (error) {
    console.error('Error fetching activity:', error)
    return NextResponse.json({ error: 'Failed to fetch activity' }, { status: 500 })
  }
}

function getRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - new Date(date).getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 60) return `${diffMins} minutes ago`
  if (diffHours < 24) return `${diffHours} hours ago`
  if (diffDays === 1) return 'Yesterday'
  return `${diffDays} days ago`
}
