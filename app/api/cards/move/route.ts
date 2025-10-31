import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { moveCardSchema } from '@/lib/validations';
import { getCurrentUserFromRequest } from '@/lib/auth/session';
import { prisma } from '@/lib/database';

// POST /api/cards/move - Move card between lists
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { cardId, sourceListId, destinationListId, destinationIndex } = moveCardSchema.parse(body);

    // Check if user has access to both lists
    const [sourceList, destinationList] = await Promise.all([
      prisma.list.findFirst({
        where: {
          id: sourceListId,
          board: {
            OR: [
              { ownerId: user.id },
              { members: { some: { id: user.id } } }
            ]
          }
        }
      }),
      prisma.list.findFirst({
        where: {
          id: destinationListId,
          board: {
            OR: [
              { ownerId: user.id },
              { members: { some: { id: user.id } } }
            ]
          }
        }
      })
    ]);

    if (!sourceList || !destinationList) {
      return NextResponse.json({ error: 'Lists not found or access denied' }, { status: 404 });
    }

    // Use transaction to ensure consistency
    await prisma.$transaction(async (tx) => {
      // If moving within the same list, just update positions
      if (sourceListId === destinationListId) {
        const cards = await tx.card.findMany({
          where: { listId: sourceListId },
          orderBy: { position: 'asc' }
        });

        const cardToMove = cards.find(c => c.id === cardId);
        if (!cardToMove) throw new Error('Card not found');

        const filteredCards = cards.filter(c => c.id !== cardId);
        filteredCards.splice(destinationIndex, 0, cardToMove);

        // Update positions
        for (let i = 0; i < filteredCards.length; i++) {
          await tx.card.update({
            where: { id: filteredCards[i].id },
            data: { position: i }
          });
        }
      } else {
        // Moving between different lists
        // Update the card's list and position
        await tx.card.update({
          where: { id: cardId },
          data: {
            listId: destinationListId,
            position: destinationIndex
          }
        });

        // Reorder cards in destination list
        const destinationCards = await tx.card.findMany({
          where: { 
            listId: destinationListId,
            id: { not: cardId }
          },
          orderBy: { position: 'asc' }
        });

        for (let i = 0; i < destinationCards.length; i++) {
          const newPosition = i >= destinationIndex ? i + 1 : i;
          await tx.card.update({
            where: { id: destinationCards[i].id },
            data: { position: newPosition }
          });
        }

        // Reorder cards in source list
        const sourceCards = await tx.card.findMany({
          where: { listId: sourceListId },
          orderBy: { position: 'asc' }
        });

        for (let i = 0; i < sourceCards.length; i++) {
          await tx.card.update({
            where: { id: sourceCards[i].id },
            data: { position: i }
          });
        }
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Card moved successfully'
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error moving card:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}