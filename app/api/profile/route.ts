import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const user = await prisma.user.findFirst({
      include: {
        profile: true,
        metrics: {
          orderBy: { date: 'desc' },
          take: 1,
        },
        _count: {
          select: {
            lessons: true,
            vocabEntries: true,
            tutorSessions: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { firstName, lastName, email } = body

    const user = await prisma.user.findFirst()

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Update user
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
        email: email || undefined,
      },
    })

    // Update or create profile
    const profile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: {
        firstName,
        lastName,
      },
      create: {
        userId: user.id,
        firstName,
        lastName,
      },
    })

    return NextResponse.json({ user, profile })
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
