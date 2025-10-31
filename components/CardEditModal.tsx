'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { 
  Calendar, 
  Tag, 
  Users, 
  Paperclip, 
  Trash, 
  Plus, 
  X,
  Save
} from 'lucide-react';
import { format } from 'date-fns';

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

interface Card {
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

interface CardEditModalProps {
  card: Card | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (card: Card) => void;
  onDelete?: (cardId: string) => void;
  boardLabels: Label[];
  boardMembers: User[];
}

const labelColors = [
  '#EF4444', '#F97316', '#EAB308', '#22C55E', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899'
];

export function CardEditModal({ 
  card, 
  isOpen, 
  onClose, 
  onSave, 
  onDelete,
  boardLabels, 
  boardMembers 
}: CardEditModalProps) {
  const [editedCard, setEditedCard] = useState<Card | null>(null);
  const [isAddingLabel, setIsAddingLabel] = useState(false);
  const [newLabelName, setNewLabelName] = useState('');
  const [newLabelColor, setNewLabelColor] = useState(labelColors[0]);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  useEffect(() => {
    if (card) {
      setEditedCard({ ...card });
      setSelectedDate(card.dueDate ? new Date(card.dueDate) : undefined);
    }
  }, [card]);

  if (!card || !editedCard) return null;

  const handleSave = () => {
    if (editedCard) {
      const updatedCard = {
        ...editedCard,
        dueDate: selectedDate ? selectedDate.toISOString() : undefined
      };
      onSave(updatedCard);
      onClose();
    }
  };

  const handleAddLabel = () => {
    if (!newLabelName.trim()) return;
    
    const newLabel: Label = {
      id: `label-${Date.now()}`,
      name: newLabelName,
      color: newLabelColor
    };
    
    setEditedCard({
      ...editedCard,
      labels: [...editedCard.labels, newLabel]
    });
    
    setNewLabelName('');
    setIsAddingLabel(false);
  };

  const handleRemoveLabel = (labelId: string) => {
    setEditedCard({
      ...editedCard,
      labels: editedCard.labels.filter(label => label.id !== labelId)
    });
  };

  const handleToggleAssignee = (user: User) => {
    const isAssigned = editedCard.assignees.some(assignee => assignee.id === user.id);
    
    if (isAssigned) {
      setEditedCard({
        ...editedCard,
        assignees: editedCard.assignees.filter(assignee => assignee.id !== user.id)
      });
    } else {
      setEditedCard({
        ...editedCard,
        assignees: [...editedCard.assignees, user]
      });
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setShowDatePicker(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Card</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Card Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={editedCard.title}
              onChange={(e) => setEditedCard({ ...editedCard, title: e.target.value })}
              placeholder="Enter card title..."
            />
          </div>

          {/* Card Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={editedCard.description || ''}
              onChange={(e) => setEditedCard({ ...editedCard, description: e.target.value })}
              placeholder="Add a description..."
              rows={4}
            />
          </div>

          {/* Labels Section */}
          <div className="space-y-3">
            <Label>Labels</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {editedCard.labels.map((label) => (
                <Badge
                  key={label.id}
                  variant="secondary"
                  style={{ backgroundColor: label.color, color: 'white' }}
                  className="flex items-center gap-1"
                >
                  {label.name}
                  <button
                    onClick={() => handleRemoveLabel(label.id)}
                    className="ml-1 hover:bg-black/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
            
            {isAddingLabel ? (
              <div className="flex items-center gap-2 p-3 border rounded-lg">
                <Input
                  value={newLabelName}
                  onChange={(e) => setNewLabelName(e.target.value)}
                  placeholder="Label name..."
                  className="flex-1"
                />
                <div className="flex gap-1">
                  {labelColors.map((color) => (
                    <button
                      key={color}
                      className={`w-6 h-6 rounded-full border-2 ${
                        newLabelColor === color ? 'border-gray-900' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setNewLabelColor(color)}
                    />
                  ))}
                </div>
                <Button size="sm" onClick={handleAddLabel}>
                  Add
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setIsAddingLabel(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsAddingLabel(true)}
                className="w-fit"
              >
                <Tag className="w-4 h-4 mr-2" />
                Add Label
              </Button>
            )}
          </div>

          {/* Due Date Section */}
          <div className="space-y-3">
            <Label>Due Date</Label>
            <div className="flex items-center gap-2">
              {selectedDate ? (
                <Badge variant="secondary" className="flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  {format(selectedDate, 'MMM dd, yyyy')}
                  <button
                    onClick={() => setSelectedDate(undefined)}
                    className="hover:bg-black/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ) : null}
              
              <Popover open={showDatePicker} onOpenChange={setShowDatePicker}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    {selectedDate ? 'Change Date' : 'Set Due Date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Assignees Section */}
          <div className="space-y-3">
            <Label>Members</Label>
            <div className="flex flex-wrap gap-2 mb-3">
              {editedCard.assignees.map((assignee) => (
                <div key={assignee.id} className="flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={assignee.avatar} />
                    <AvatarFallback className="text-xs">
                      {assignee.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{assignee.name}</span>
                  <button
                    onClick={() => handleToggleAssignee(assignee)}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="w-fit">
                  <Users className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Board Members</h4>
                  {boardMembers.map((member) => {
                    const isAssigned = editedCard.assignees.some(assignee => assignee.id === member.id);
                    return (
                      <button
                        key={member.id}
                        onClick={() => handleToggleAssignee(member)}
                        className={`w-full flex items-center gap-2 p-2 rounded-lg text-left hover:bg-gray-100 ${
                          isAssigned ? 'bg-blue-50' : ''
                        }`}
                      >
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="text-xs">
                            {member.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-gray-500">{member.email}</p>
                        </div>
                        {isAssigned && (
                          <Badge variant="secondary" className="text-xs">Assigned</Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Attachments Section */}
          <div className="space-y-3">
            <Label>Attachments</Label>
            <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
              <Paperclip className="w-8 h-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-500">Attachment functionality coming soon!</p>
              <Button variant="outline" size="sm" className="mt-2" disabled>
                <Plus className="w-4 h-4 mr-2" />
                Add Attachment
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <div className="flex gap-2">
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => {
                  if (onDelete && card) {
                    onDelete(card.id);
                  }
                }}
              >
                <Trash className="w-4 h-4 mr-2" />
                Delete Card
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}