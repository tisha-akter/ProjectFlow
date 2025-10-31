import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, Paperclip, MessageSquare } from 'lucide-react';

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

interface DraggableCardProps {
  card: CardData;
  onClick: () => void;
}

export function DraggableCard({ card, onClick }: DraggableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-pointer hover:shadow-md transition-shadow bg-white ${
        isDragging ? 'opacity-50 shadow-lg' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-3">
        {/* Labels */}
        {card.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {card.labels.map((label) => (
              <Badge
                key={label.id}
                variant="secondary"
                className="text-xs"
                style={{ backgroundColor: label.color, color: 'white' }}
              >
                {label.name}
              </Badge>
            ))}
          </div>
        )}
        
        <h4 className="font-medium text-gray-900 text-sm mb-2">
          {card.title}
        </h4>
        
        {/* Card Metadata */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            {card.dueDate && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(card.dueDate).toLocaleDateString()}</span>
              </div>
            )}
            {card.description && (
              <MessageSquare className="w-3 h-3" />
            )}
            {card._count.attachments > 0 && (
              <div className="flex items-center space-x-1">
                <Paperclip className="w-3 h-3" />
                <span>{card._count.attachments}</span>
              </div>
            )}
          </div>
          
          {/* Assignees */}
          {card.assignees.length > 0 && (
            <div className="flex -space-x-1">
              {card.assignees.slice(0, 2).map((assignee) => (
                <Avatar key={assignee.id} className="w-6 h-6 border-2 border-white">
                  <AvatarImage src={assignee.avatar} />
                  <AvatarFallback className="text-xs">
                    {assignee.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ))}
              {card.assignees.length > 2 && (
                <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                  +{card.assignees.length - 2}
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}