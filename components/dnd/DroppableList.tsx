import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MoreHorizontal } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface Label {
  id: string;
  name: string;
  color: string;
}

interface CardData {
  id: string;
  title: string;
  description?: string;
  position: number;
  dueDate?: string;
  assignees: User[];
  labels: Label[];
  attachments: any[];
  _count: {
    attachments: number;
  };
}

interface ListData {
  id: string;
  title: string;
  position: number;
  cards: CardData[];
}

interface DroppableListProps {
  list: ListData;
  onAddCard?: () => void;
  children?: React.ReactNode;
}

export function DroppableList({
  list,
  onAddCard,
  children,
}: DroppableListProps) {
  const { setNodeRef } = useDroppable({
    id: list.id,
  });

  return (
    <div className="flex-shrink-0 w-80">
      <Card className="bg-white/90 backdrop-blur-sm border-white/20">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">{list.title}</h3>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-48">
                <div className="space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Copy list
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-red-600">
                    Delete list
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-3" ref={setNodeRef}>
          <SortableContext items={list.cards.map(card => card.id)} strategy={verticalListSortingStrategy}>
            {children}
          </SortableContext>
        </CardContent>
      </Card>
    </div>
  );
}