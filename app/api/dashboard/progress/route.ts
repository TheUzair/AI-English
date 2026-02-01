import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const user = await prisma.user.findFirst()

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const latestMetric = await prisma.userMetric.findFirst({
      where: { userId: user.id },
      orderBy: { date: 'desc' },
    })

    const progress = {
      grammar: latestMetric?.grammarScore || 0,
      pronunciation: latestMetric?.pronunciationScore || 0,
      vocabulary: latestMetric?.vocabScore || 0,
      overall: latestMetric ?
        Math.round(((latestMetric.grammarScore || 0) + (latestMetric.pronunciationScore || 0) + (latestMetric.vocabScore || 0)) / 3) : 0,
    }

    return NextResponse.json(progress)
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json({ error: 'Failed to fetch progress' }, { status: 500 })
  }
}
