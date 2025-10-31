import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createBoardSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// GET /api/boards - Get user's boards
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    // Get boards where user is owner or member
    const [boards, total] = await Promise.all([
      prisma.board.findMany({
        where: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } }
          ]
        },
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
        },
        orderBy: { updatedAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.board.count({
        where: {
          OR: [
            { ownerId: user.id },
            { members: { some: { id: user.id } } }
          ]
        }
      })
    ]);

    return NextResponse.json({
      success: true,
      data: boards,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching boards:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/boards - Create a new board
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = createBoardSchema.parse(body);

    const newBoard = await prisma.board.create({
      data: {
        ...validatedData,
        ownerId: user.id,
        createdById: user.id,
      },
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
      data: newBoard
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error creating board:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}