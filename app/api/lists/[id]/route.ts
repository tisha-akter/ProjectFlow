import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { updateListSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// PATCH /api/lists/[id] - Update list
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

    // Check if user has access to the list
    const existingList = await prisma.list.findFirst({
      where: {
        id,
        board: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } }
          ]
        }
      }
    });

    if (!existingList) {
      return NextResponse.json({ error: 'List not found or access denied' }, { status: 404 });
    }

    const body = await req.json();
    const validatedData = updateListSchema.parse(body);

    const updatedList = await prisma.list.update({
      where: { id },
      data: validatedData,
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
      data: updatedList
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error updating list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/lists/[id] - Delete list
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

    // Check if user has access to the list
    const existingList = await prisma.list.findFirst({
      where: {
        id,
        board: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } }
          ]
        }
      }
    });

    if (!existingList) {
      return NextResponse.json({ error: 'List not found or access denied' }, { status: 404 });
    }

    await prisma.list.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'List deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting list:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}