import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createListSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// GET /api/lists - Get lists for a board
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const boardId = searchParams.get('boardId');

    if (!boardId) {
      return NextResponse.json({ error: 'Board ID is required' }, { status: 400 });
    }

    // Check if user has access to the board
    const board = await prisma.board.findFirst({
      where: {
        id: boardId,
        OR: [
          { ownerId: user.id },
          { members: { some: { id: user.id } } },
          { isPublic: true }
        ]
      }
    });

    if (!board) {
      return NextResponse.json({ error: 'Board not found or access denied' }, { status: 404 });
    }

    const lists = await prisma.list.findMany({
      where: { boardId },
      include: {
        cards: {
          include: {
            assignees: {
              select: { id: true, name: true, email: true, avatar: true }
            },
            labels: true,
            _count: {
              select: { attachments: true }
            }
          },
          orderBy: { position: 'asc' }
        }
      },
      orderBy: { position: 'asc' }
    });

    return NextResponse.json({
      success: true,
      data: lists
    });
  } catch (error) {
    console.error('Error fetching lists:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/lists - Create a new list
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = createListSchema.parse(body);

    // Check if user has access to the board
    const board = await prisma.board.findFirst({
      where: {
        id: validatedData.boardId,
        OR: [
          { ownerId: user.id },
          { members: { some: { id: user.id } } }
        ]
      }
    });

    if (!board) {
      return NextResponse.json({ error: 'Board not found or access denied' }, { status: 404 });
    }

    // Get the next position
    const lastList = await prisma.list.findFirst({
      where: { boardId: validatedData.boardId },
      orderBy: { position: 'desc' }
    });

    const position = lastList ? lastList.position + 1 : 0;

    const newList = await prisma.list.create({
      data: {
        ...validatedData,
        position,
        createdById: user.id,
      },
      include: {
        cards: {
          include: {
            assignees: {
              select: { id: true, name: true, email: true, avatar: true }
            },
            labels: true,
            _count: {
              select: { attachments: true }
            }
          },
          orderBy: { position: 'asc' }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: newList
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error creating list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}