import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createCardSchema, moveCardSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// GET /api/cards - Get cards for a list
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const listId = searchParams.get('listId');

    if (!listId) {
      return NextResponse.json({ error: 'List ID is required' }, { status: 400 });
    }

    // Check if user has access to the list
    const list = await prisma.list.findFirst({
      where: {
        id: listId,
        board: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } },
            { isPublic: true }
          ]
        }
      }
    });

    if (!list) {
      return NextResponse.json({ error: 'List not found or access denied' }, { status: 404 });
    }

    const cards = await prisma.card.findMany({
      where: { listId },
      include: {
        assignees: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        labels: true,
        attachments: {
          select: { id: true, name: true, url: true, mimeType: true, size: true }
        },
        _count: {
          select: { attachments: true }
        }
      },
      orderBy: { position: 'asc' }
    });

    return NextResponse.json({
      success: true,
      data: cards
    });
  } catch (error) {
    console.error('Error fetching cards:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/cards - Create a new card
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = createCardSchema.parse(body);

    // Check if user has access to the list
    const list = await prisma.list.findFirst({
      where: {
        id: validatedData.listId,
        board: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } }
          ]
        }
      }
    });

    if (!list) {
      return NextResponse.json({ error: 'List not found or access denied' }, { status: 404 });
    }

    // Get the next position
    const lastCard = await prisma.card.findFirst({
      where: { listId: validatedData.listId },
      orderBy: { position: 'desc' }
    });

    const position = lastCard ? lastCard.position + 1 : 0;

    const newCard = await prisma.card.create({
      data: {
        ...validatedData,
        position,
        createdById: user.id,
      },
      include: {
        assignees: {
          select: { id: true, name: true, email: true, avatar: true }
        },
        labels: true,
        attachments: {
          select: { id: true, name: true, url: true, mimeType: true, size: true }
        },
        _count: {
          select: { attachments: true }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: newCard
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error creating card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

