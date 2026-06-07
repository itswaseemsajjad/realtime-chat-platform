import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const channels = await prisma.channel.findMany({
      orderBy: { createdAt: 'asc' },
      include: { _count: { select: { members: true } } },
    })
    return NextResponse.json({ channels })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const userId = (session.user as any).id
    const { name, description, isPrivate } = await req.json()

    if (!name) return NextResponse.json({ error: 'Channel name required' }, { status: 400 })

    const channel = await prisma.channel.create({
      data: {
        name,
        description: description || null,
        isPrivate: isPrivate || false,
        members: { create: { userId } },
      },
    })
    return NextResponse.json(channel, { status: 201 })
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Channel name already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}