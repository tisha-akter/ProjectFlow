import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { updateBoardSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// GET /api/boards/[id] - Get board details
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUserFromRequest(req);
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const board = await prisma.board.findFirst({
      where: {
        id,
        OR: [
          { ownerId: user.id },
          { members: { some: { id: user.id } } },
          { isPublic: true }
        ]
      },
      include: {
        owner: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        members: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        lists: {
          include: {
            cards: {
              include: {
                assignees: {
                  select: { id: true, name: true, email: true, avatar: true }
                },
                labels: true,
                attachments: {
                  select: { id: true, name: true, url: true, mimeType: true }
                },
                _count: {
                  select: { attachments: true }
                }
              },
              orderBy: { position: 'asc' }
            }
          },
          orderBy: { position: 'asc' }
        },
        labels: true
      }
    });

    if (!board) {
      return NextResponse.json({ error: 'Board not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: board
    });
  } catch (error) {
    console.error('Error fetching board:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/boards/[id] - Update board
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUserFromRequest(req);
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is the owner
    const existingBoard = await prisma.board.findFirst({
      where: { id, ownerId: user.id }
    });

    if (!existingBoard) {
      return NextResponse.json({ error: 'Board not found or access denied' }, { status: 404 });
    }

    const body = await req.json();
    const validatedData = updateBoardSchema.parse(body);

    const updatedBoard = await prisma.board.update({
      where: { id },
      data: validatedData,
      include: {
        owner: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        members: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        _count: {
          select: { lists: true }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: updatedBoard
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error updating board:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/boards/[id] - Delete board
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getCurrentUserFromRequest(req);
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is the owner
    const existingBoard = await prisma.board.findFirst({
      where: { id, ownerId: user.id }
    });

    if (!existingBoard) {
      return NextResponse.json({ error: 'Board not found or access denied' }, { status: 404 });
    }

    await prisma.board.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'Board deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting board:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}