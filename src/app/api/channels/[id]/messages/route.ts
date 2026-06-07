import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const messages = await prisma.message.findMany({
      where: { channelId: params.id },
      orderBy: { createdAt: 'asc' },
      take: 50,
      include: { user: { select: { id: true, name: true } } },
    })
    return NextResponse.json({ messages })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const userId = (session.user as any).id
    const { content } = await req.json()
    if (!content?.trim()) return NextResponse.json({ error: 'Content required' }, { status: 400 })

    // Auto-join channel if not member
    await prisma.channelMember.upsert({
      where: { userId_channelId: { userId, channelId: params.id } },
      update: {},
      create: { userId, channelId: params.id },
    })

    const message = await prisma.message.create({
      data: { content: content.trim(), userId, channelId: params.id },
      include: { user: { select: { id: true, name: true } } },
    })
    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}