import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(req: Request, { params }: { params: { userId: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const currentUserId = (session.user as any).id
    const otherUserId = params.userId

    const dms = await prisma.directMessage.findMany({
      where: {
        OR: [
          { fromId: currentUserId, toId: otherUserId },
          { fromId: otherUserId, toId: currentUserId },
        ],
      },
      orderBy: { createdAt: 'asc' },
      include: { from: { select: { id: true, name: true } } },
    })

    const messages = dms.map((dm) => ({
      id: dm.id,
      content: dm.content,
      createdAt: dm.createdAt,
      user: { id: dm.from.id, name: dm.from.name },
    }))

    return NextResponse.json({ messages })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request, { params }: { params: { userId: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const fromId = (session.user as any).id
    const toId = params.userId
    const { content } = await req.json()

    if (!content?.trim()) return NextResponse.json({ error: 'Content required' }, { status: 400 })

    const dm = await prisma.directMessage.create({
      data: { content: content.trim(), fromId, toId },
      include: { from: { select: { id: true, name: true } } },
    })

    return NextResponse.json({
      id: dm.id,
      content: dm.content,
      createdAt: dm.createdAt,
      user: { id: dm.from.id, name: dm.from.name },
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}