import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { avatarId, avatarName, avatarGender } = body

    // Get the demo user
    const user = await prisma.user.findFirst()

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Update or create profile
    const profile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: {
        avatarId,
        avatarName,
        avatarGender,
      },
      create: {
        userId: user.id,
        avatarId,
        avatarName,
        avatarGender,
      },
    })

    return NextResponse.json(profile)
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}
