import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get the demo user
    const user = await prisma.user.findFirst()

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Get latest metrics
    const latestMetric = await prisma.userMetric.findFirst({
      where: { userId: user.id },
      orderBy: { date: 'desc' },
    })

    // Get lesson progress
    const lessonProgress = await prisma.lessonProgress.findMany({
      where: { userId: user.id },
    })

    // Get vocabulary count
    const vocabCount = await prisma.vocabEntry.count({
      where: { userId: user.id },
    })

    // Calculate total time from tutor sessions
    const tutorSessions = await prisma.tutorSession.findMany({
      where: { userId: user.id },
    })
    const totalMinutes = tutorSessions.reduce((sum, session) => sum + (session.duration || 0), 0)

    const stats = {
      streak: latestMetric?.streakDays || 0,
      totalTime: Math.round(totalMinutes / 60), // Convert to hours
      lessonsCompleted: lessonProgress.filter(p => p.completed).length,
      wordsLearned: vocabCount,
      corrections: await prisma.submission.count({
        where: { userId: user.id },
      }),
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
