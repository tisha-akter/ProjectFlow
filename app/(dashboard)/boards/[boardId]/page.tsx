'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Plus, MoreHorizontal, Calendar, Paperclip, Users, Eye, Edit3, Trash, X, Save, Lock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { CardEditModal } from '@/components/CardEditModal';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { DroppableList } from '@/components/dnd/DroppableList';
import { DraggableCard } from '@/components/dnd/DraggableCard';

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

interface List {
  id: string;
  title: string;
  position: number;
  cards: Card[];
}

interface Board {
  id: string;
  title: string;
  description?: string;
  color?: string;
  lists: List[];
  owner: User;
  members: User[];
  labels: Label[];
}

export default function BoardPage() {
  const params = useParams();
  const boardId = params.boardId as string;
  
  const [board, setBoard] = useState<Board | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [addingCardToList, setAddingCardToList] = useState<string | null>(null);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [showBoardSettings, setShowBoardSettings] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [editingBoard, setEditingBoard] = useState(false);
  const [boardForm, setBoardForm] = useState({
    title: '',
    description: '',
    color: '#3B82F6',
    isPrivate: false
  });
  const [inviteEmail, setInviteEmail] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    if (boardId) {
      fetchBoard();
    }
  }, [boardId]);

  const fetchBoard = async () => {
    try {
      // First check localStorage for persisted board data
      const storedBoards = localStorage.getItem('boards');
      if (storedBoards) {
        const boards = JSON.parse(storedBoards);
        const foundBoard = boards.find((b: any) => b.id === boardId);
        
        if (foundBoard && foundBoard.lists) {
          // Board found in localStorage with full structure
          setBoard(foundBoard);
          setIsLoading(false);
          return;
        }
      }

      // Fallback to mock data for initial load
      const mockBoards: { [key: string]: Board } = {
        '1': {
          id: '1',
          title: 'Project Planning',
          description: 'Plan and organize project tasks',
          color: '#3B82F6',
          owner: {
            id: 'user1',
            name: 'John Doe',
            email: 'john@example.com',
            avatar: ''
          },
          members: [
            {
              id: 'user2',
              name: 'Jane Smith',
              email: 'jane@example.com',
              avatar: ''
            }
          ],
          labels: [
            { id: 'label1', name: 'High Priority', color: '#EF4444' },
            { id: 'label2', name: 'Feature', color: '#10B981' },
            { id: 'label3', name: 'Bug', color: '#F59E0B' }
          ],
          lists: [
            {
              id: 'list1',
              title: 'To Do',
              position: 0,
              cards: [
                {
                  id: 'card1',
                  title: 'Setup project structure',
                  description: 'Create initial project folders and configuration files',
                  position: 0,
                  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                  assignees: [
                    {
                      id: 'user1',
                      name: 'John Doe',
                      email: 'john@example.com',
                      avatar: ''
                    }
                  ],
                  labels: [
                    { id: 'label2', name: 'Feature', color: '#10B981' }
                  ],
                  attachments: [],
                  _count: { attachments: 0 }
                },
                {
                  id: 'card2',
                  title: 'Design database schema',
                  description: 'Plan the database structure for the application',
                  position: 1,
                  assignees: [],
                  labels: [
                    { id: 'label1', name: 'High Priority', color: '#EF4444' }
                  ],
                  attachments: [],
                  _count: { attachments: 0 }
                }
              ]
            },
            {
              id: 'list2',
              title: 'In Progress',
              position: 1,
              cards: [
                {
                  id: 'card3',
                  title: 'Implement authentication',
                  description: 'Add user login and registration functionality',
                  position: 0,
                  assignees: [
                    {
                      id: 'user2',
                      name: 'Jane Smith',
                      email: 'jane@example.com',
                      avatar: ''
                    }
                  ],
                  labels: [
                    { id: 'label2', name: 'Feature', color: '#10B981' }
                  ],
                  attachments: [],
                  _count: { attachments: 0 }
                }
              ]
            },
            {
              id: 'list3',
              title: 'Done',
              position: 2,
              cards: [
                {
                  id: 'card4',
                  title: 'Project initialization',
                  description: 'Initial setup and configuration completed',
                  position: 0,
                  assignees: [
                    {
                      id: 'user1',
                      name: 'John Doe',
                      email: 'john@example.com',
                      avatar: ''
                    }
                  ],
                  labels: [
                    { id: 'label2', name: 'Feature', color: '#10B981' }
                  ],
                  attachments: [],
                  _count: { attachments: 0 }
                }
              ]
            }
          ]
        },
        '2': {
          id: '2',
          title: 'Marketing Campaign',
          description: 'Manage marketing initiatives and campaigns',
          color: '#10B981',
          owner: {
            id: 'user1',
            name: 'John Doe',
            email: 'john@example.com',
            avatar: ''
          },
          members: [],
          labels: [
            { id: 'label4', name: 'Content', color: '#8B5CF6' },
            { id: 'label5', name: 'Design', color: '#EC4899' }
          ],
          lists: [
            {
              id: 'list4',
              title: 'Ideas',
              position: 0,
              cards: [
                {
                  id: 'card5',
                  title: 'Social media strategy',
                  description: 'Plan social media content and posting schedule',
                  position: 0,
                  assignees: [],
                  labels: [
                    { id: 'label4', name: 'Content', color: '#8B5CF6' }
                  ],
                  attachments: [],
                  _count: { attachments: 0 }
                }
              ]
            },
            {
              id: 'list5',
              title: 'In Review',
              position: 1,
              cards: []
            }
          ]
        }
      };

      // First check hardcoded mock boards
      let boardData = mockBoards[boardId];
      
      // If not found in mock boards, check localStorage for user-created boards
      if (!boardData) {
        const storedBoards = localStorage.getItem('boards');
        if (storedBoards) {
          const boards = JSON.parse(storedBoards);
          const foundBoard = boards.find((b: any) => b.id === boardId);
          
          if (foundBoard) {
            // Create board data with mock lists for user-created boards
            boardData = {
              ...foundBoard,
              owner: foundBoard.owner || {
                id: 'user1',
                name: 'John Doe',
                email: 'john@example.com',
                avatar: ''
              },
              members: foundBoard.members || [],
              labels: [
                { id: 'label1', name: 'High Priority', color: '#EF4444' },
                { id: 'label2', name: 'Feature', color: '#10B981' },
                { id: 'label3', name: 'Bug', color: '#F59E0B' }
              ],
              lists: [
                {
                  id: `list1-${boardId}`,
                  title: 'To Do',
                  position: 0,
                  cards: [
                    {
                      id: `card1-${boardId}`,
                      title: 'Get started',
                      description: 'Welcome to your new board! Add your first task here.',
                      position: 0,
                      assignees: [],
                      labels: [{ id: 'label2', name: 'Feature', color: '#10B981' }],
                      attachments: [],
                      _count: { attachments: 0 }
                    }
                  ]
                },
                {
                  id: `list2-${boardId}`,
                  title: 'In Progress',
                  position: 1,
                  cards: []
                },
                {
                  id: `list3-${boardId}`,
                  title: 'Done',
                  position: 2,
                  cards: []
                }
              ]
            };
          }
        }
      }
      
      // Get the board data (either from localStorage or mock)
      let finalBoardData = mockBoards[boardId];
      
      if (finalBoardData) {
        // Save initial mock data to localStorage if not already saved
        const existingBoards = localStorage.getItem('boards');
        let boards = [];
        
        if (existingBoards) {
          boards = JSON.parse(existingBoards);
          // Check if this specific board already exists in localStorage
          const existingBoardIndex = boards.findIndex((b: any) => b.id === boardId);
          if (existingBoardIndex === -1) {
            // Add the mock board to localStorage
            boards.push(finalBoardData);
            localStorage.setItem('boards', JSON.stringify(boards));
          }
        } else {
          // No boards in localStorage, create new array with this board
          boards = [finalBoardData];
          localStorage.setItem('boards', JSON.stringify(boards));
        }

        setBoard(finalBoardData);
        setBoardForm({
          title: finalBoardData.title,
          description: finalBoardData.description || '',
          color: finalBoardData.color || '#3B82F6',
          isPrivate: false
        });
      }
    } catch (error) {
      console.error('Failed to fetch board:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateList = async () => {
    if (!newListTitle.trim() || !board) return;

    try {
      const response = await fetch('/api/lists', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newListTitle,
          boardId: board.id,
          position: board.lists.length,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setBoard({
          ...board,
          lists: [...board.lists, data.data]
        });
        setNewListTitle('');
        setIsAddingList(false);
      }
    } catch (error) {
      console.error('Failed to create list:', error);
    }
  };

  const openCardModal = (card: Card) => {
    setSelectedCard(card);
    setShowCardModal(true);
  };

  const closeCardModal = () => {
    setSelectedCard(null);
    setShowCardModal(false);
  };

  const updateCard = (updatedCard: Card) => {
    if (!board) return;
    
    setBoard({
      ...board,
      lists: board.lists.map(list => ({
        ...list,
        cards: list.cards.map(card => 
          card.id === updatedCard.id ? updatedCard : card
        )
      }))
    });
    
    // Save to localStorage
    const existingBoards = localStorage.getItem('boards');
    if (existingBoards) {
      const boards = JSON.parse(existingBoards);
      const updatedBoards = boards.map((b: any) => 
        b.id === board.id ? {
          ...b,
          lists: board.lists.map(list => ({
            ...list,
            cards: list.cards.map(card => 
              card.id === updatedCard.id ? updatedCard : card
            )
          }))
        } : b
      );
      localStorage.setItem('boards', JSON.stringify(updatedBoards));
    }
  };

  const deleteCard = (cardId: string) => {
    if (!board) return;
    
    const updatedBoard = {
      ...board,
      lists: board.lists.map(list => ({
        ...list,
        cards: list.cards.filter(card => card.id !== cardId)
      }))
    };

    setBoard(updatedBoard);
    
    // Save to localStorage
    const existingBoards = localStorage.getItem('boards');
    if (existingBoards) {
      const boards = JSON.parse(existingBoards);
      const updatedBoards = boards.map((b: any) => 
        b.id === board.id ? updatedBoard : b
      );
      localStorage.setItem('boards', JSON.stringify(updatedBoards));
    }
    
    // Close modal if the deleted card was being edited
    if (selectedCard && selectedCard.id === cardId) {
      closeCardModal();
    }
  };

  const handleCreateCard = async (listId: string, title?: string) => {
    const cardTitle = title || newCardTitle;
    if (!cardTitle.trim() || !board) return;

    try {
      // Create new card for simplified authentication system
      const newCard: Card = {
        id: `card-${Date.now()}`,
        title: cardTitle,
        description: '',
        position: 0,
        dueDate: undefined,
        assignees: [],
        labels: [],
        attachments: [],
        _count: { attachments: 0 }
      };

      // Update board state
      const updatedBoard = {
        ...board,
        lists: board.lists.map(list =>
          list.id === listId
            ? { ...list, cards: [...list.cards, newCard] }
            : list
        )
      };

      setBoard(updatedBoard);

      // Save to localStorage
      const existingBoards = localStorage.getItem('boards');
      if (existingBoards) {
        const boards = JSON.parse(existingBoards);
        const updatedBoards = boards.map((b: any) => 
          b.id === board.id ? updatedBoard : b
        );
        localStorage.setItem('boards', JSON.stringify(updatedBoards));
      }

      setNewCardTitle('');
      setAddingCardToList(null);
    } catch (error) {
      console.error('Failed to create card:', error);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = board?.lists
      .flatMap(list => list.cards)
      .find(card => card.id === active.id);
    
    if (card) {
      setActiveCard(card);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || !board) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the active card and its container
    const activeList = board.lists.find(list => 
      list.cards.some(card => card.id === activeId)
    );
    const activeCard = activeList?.cards.find(card => card.id === activeId);

    if (!activeList || !activeCard) return;

    // Find the over container (either a list or a card)
    let overList = board.lists.find(list => list.id === overId);
    if (!overList) {
      overList = board.lists.find(list =>
        list.cards.some(card => card.id === overId)
      );
    }

    if (!overList) return;

    // If moving to a different list
    if (activeList.id !== overList.id) {
      setBoard({
        ...board,
        lists: board.lists.map(list => {
          if (list.id === activeList.id) {
            return {
              ...list,
              cards: list.cards.filter(card => card.id !== activeId)
            };
          }
          if (list.id === overList.id) {
            return {
              ...list,
              cards: [...list.cards, activeCard]
            };
          }
          return list;
        })
      });
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);

    if (!over || !board) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the active card and its current list
    let sourceList = board.lists.find(list => 
      list.cards.some(card => card.id === activeId)
    );
    
    if (!sourceList) return;

    // Find the target list
    let targetList = board.lists.find(list => list.id === overId);
    if (!targetList) {
      targetList = board.lists.find(list =>
        list.cards.some(card => card.id === overId)
      );
    }

    if (!targetList) return;

    const activeCard = sourceList.cards.find(card => card.id === activeId);
    if (!activeCard) return;

    // If moving within the same list
    if (sourceList.id === targetList.id) {
      const oldIndex = sourceList.cards.findIndex(card => card.id === activeId);
      let newIndex = oldIndex;

      if (overId !== activeId) {
        const overCard = sourceList.cards.find(card => card.id === overId);
        if (overCard) {
          newIndex = sourceList.cards.findIndex(card => card.id === overId);
        }
      }

      if (oldIndex !== newIndex) {
        const newCards = arrayMove(sourceList.cards, oldIndex, newIndex);
        
        setBoard({
          ...board,
          lists: board.lists.map(list =>
            list.id === sourceList.id
              ? { ...list, cards: newCards }
              : list
          )
        });

        // Call API to update positions
        try {
          await fetch('/api/cards/move', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              cardId: activeId,
              sourceListId: sourceList.id,
              destinationListId: targetList.id,
              destinationIndex: newIndex,
            }),
          });
        } catch (error) {
          console.error('Failed to move card:', error);
          // Revert on error
          fetchBoard();
        }
      }
    } else {
      // Moving between different lists
      const newCards = targetList.cards.concat(activeCard);
      
      setBoard({
        ...board,
        lists: board.lists.map(list => {
          if (list.id === sourceList.id) {
            return {
              ...list,
              cards: list.cards.filter(card => card.id !== activeId)
            };
          }
          if (list.id === targetList.id) {
            return {
              ...list,
              cards: newCards
            };
          }
          return list;
        })
      });

      // Call API to update the card's list
      try {
        await fetch('/api/cards/move', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            cardId: activeId,
            sourceListId: sourceList.id,
            destinationListId: targetList.id,
            destinationIndex: targetList.cards.length,
          }),
        });
      } catch (error) {
        console.error('Failed to move card:', error);
        // Revert on error
        fetchBoard();
      }
    }
  };

  const handleUpdateBoard = async () => {
    if (!board) return;

    try {
      const response = await fetch(`/api/boards/${board.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: boardForm.title,
          description: boardForm.description,
          color: boardForm.color,
          isPublic: !boardForm.isPrivate,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setBoard(data.data);
        setEditingBoard(false);
      }
    } catch (error) {
      console.error('Failed to update board:', error);
    }
  };

  const handleDeleteBoard = async () => {
    if (!board) return;

    try {
      // For simplified authentication, remove board from localStorage
      const existingBoards = localStorage.getItem('boards');
      if (existingBoards) {
        const boards = JSON.parse(existingBoards);
        const updatedBoards = boards.filter((b: any) => b.id !== board.id);
        localStorage.setItem('boards', JSON.stringify(updatedBoards));
      }

      // Redirect to boards page after deletion
      window.location.href = '/boards';
    } catch (error) {
      console.error('Failed to delete board:', error);
    }
  };

  const handleInviteMember = async () => {
    if (!inviteEmail.trim() || !board) return;

    try {
      const response = await fetch(`/api/boards/${board.id}/members`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: inviteEmail,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setBoard({
          ...board,
          members: [...board.members, data.member]
        });
        setInviteEmail('');
        setShowInviteDialog(false);
      }
    } catch (error) {
      console.error('Failed to invite member:', error);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!board) return;

    try {
      const response = await fetch(`/api/boards/${board.id}/members/${memberId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setBoard({
          ...board,
          members: board.members.filter(member => member.id !== memberId)
        });
      }
    } catch (error) {
      console.error('Failed to remove member:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="flex space-x-6 overflow-x-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-80">
                <div className="h-10 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-3">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="h-24 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Board not found</h1>
          <p className="text-gray-600">The board you're looking for doesn't exist or you don't have access to it.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-full">
      {/* Board Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 p-6">
        <div className="max-w-none">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div 
                className="w-6 h-6 rounded"
                style={{ backgroundColor: board.color }}
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{board.title}</h1>
                {board.description && (
                  <p className="text-gray-600 mt-1">{board.description}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Board Members */}
              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={board.owner.avatar} />
                  <AvatarFallback>
                    {board.owner.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {board.members.slice(0, 3).map((member) => (
                  <Avatar key={member.id} className="w-8 h-8">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>
                      {member.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                ))}
                {board.members.length > 3 && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                    +{board.members.length - 3}
                  </div>
                )}
                <Button variant="outline" size="sm" onClick={() => setShowInviteDialog(true)}>
                  <Users className="w-4 h-4 mr-2" />
                  Invite
                </Button>
              </div>
              
              <Button variant="outline" size="sm" onClick={() => setShowInviteDialog(true)}>
                <Eye className="w-4 h-4 mr-2" />
                Share
              </Button>

              {/* Board Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setEditingBoard(true)}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Board
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setShowInviteDialog(true)}>
                    <Users className="w-4 h-4 mr-2" />
                    Manage Members
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={() => setShowDeleteDialog(true)}
                    className="text-red-600"
                  >
                    <Trash className="w-4 h-4 mr-2" />
                    Delete Board
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="p-6">
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex space-x-6 overflow-x-auto pb-6">
            {/* Lists */}
            {board.lists.map((list) => (
              <DroppableList
                key={list.id}
                list={list}
                onAddCard={() => setAddingCardToList(list.id)}
              >
                {list.cards.map((card) => (
                  <DraggableCard 
                    key={card.id} 
                    card={card}
                    onClick={() => openCardModal(card)}
                  />
                ))}
                
                {/* Add New Card Form */}
                {addingCardToList === list.id ? (
                  <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                    <Input
                      placeholder="Enter card title..."
                      value={newCardTitle}
                      onChange={(e) => setNewCardTitle(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleCreateCard(list.id);
                        }
                      }}
                      className="mb-2"
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleCreateCard(list.id)}
                      >
                        Add Card
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setAddingCardToList(null);
                          setNewCardTitle('');
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-gray-500 hover:text-gray-700"
                    onClick={() => setAddingCardToList(list.id)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add a card
                  </Button>
                )}
              </DroppableList>
            ))}
          
          {/* Add List */}
          <div className="flex-shrink-0 w-80">
            {isAddingList ? (
              <Card className="bg-white/90 backdrop-blur-sm border-white/20">
                <CardContent className="p-4 space-y-3">
                  <Input
                    placeholder="Enter list title..."
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    autoFocus
                  />
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={handleCreateList}>
                      Add list
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setIsAddingList(false);
                        setNewListTitle('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Button
                variant="ghost"
                className="w-full h-12 bg-white/50 hover:bg-white/70 border border-white/20 text-gray-700"
                onClick={() => setIsAddingList(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add another list
              </Button>
            )}
          </div>
        </div>

          {/* Drag Overlay */}
          <DragOverlay>
            {activeCard ? (
              <DraggableCard 
                card={activeCard}
                onClick={() => {}}
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Card Detail Modal */}
      {selectedCard && (
        <Dialog open={showCardModal} onOpenChange={setShowCardModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedCard.title}</DialogTitle>
            </DialogHeader>
            
            <div className="grid grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="col-span-2 space-y-6">
                {/* Labels */}
                {selectedCard.labels.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Labels</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCard.labels.map((label) => (
                        <Badge
                          key={label.id}
                          variant="secondary"
                          style={{ backgroundColor: label.color, color: 'white' }}
                        >
                          {label.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Description */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Description</h4>
                  {selectedCard.description ? (
                    <div className="prose prose-sm max-w-none">
                      <p>{selectedCard.description}</p>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">Add a more detailed description...</p>
                  )}
                </div>
                
                {/* Attachments */}
                {selectedCard.attachments.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Attachments</h4>
                    <div className="space-y-2">
                      {selectedCard.attachments.map((attachment) => (
                        <div key={attachment.id} className="flex items-center space-x-2 p-2 border rounded">
                          <Paperclip className="w-4 h-4" />
                          <span className="text-sm">{attachment.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Sidebar */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Add to card</h4>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Members
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Badge className="w-4 h-4 mr-2" />
                      Labels
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Calendar className="w-4 h-4 mr-2" />
                      Due Date
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Paperclip className="w-4 h-4 mr-2" />
                      Attachment
                    </Button>
                  </div>
                </div>
                
                {/* Assignees */}
                {selectedCard.assignees.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Members</h4>
                    <div className="space-y-2">
                      {selectedCard.assignees.map((assignee) => (
                        <div key={assignee.id} className="flex items-center space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={assignee.avatar} />
                            <AvatarFallback className="text-xs">
                              {assignee.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{assignee.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Due Date */}
                {selectedCard.dueDate && (
                  <div>
                    <h4 className="text-sm font-medium mb-2">Due Date</h4>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">
                        {new Date(selectedCard.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Board Edit Modal */}
      {editingBoard && (
        <Dialog open={editingBoard} onOpenChange={setEditingBoard}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Board</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="board-title">Board Title</Label>
                <Input
                  id="board-title"
                  value={boardForm.title}
                  onChange={(e) => setBoardForm({ ...boardForm, title: e.target.value })}
                  placeholder="Enter board title"
                />
              </div>
              
              <div>
                <Label htmlFor="board-description">Description</Label>
                <Textarea
                  id="board-description"
                  value={boardForm.description}
                  onChange={(e) => setBoardForm({ ...boardForm, description: e.target.value })}
                  placeholder="Enter board description"
                  rows={3}
                />
              </div>
              
              <div>
                <Label>Board Color</Label>
                <div className="flex space-x-2 mt-2">
                  {['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-full border-2 ${
                        boardForm.color === color ? 'border-gray-900' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setBoardForm({ ...boardForm, color })}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="board-private"
                  checked={boardForm.isPrivate}
                  onChange={(e) => setBoardForm({ ...boardForm, isPrivate: e.target.checked })}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="board-private" className="flex items-center space-x-2">
                  {boardForm.isPrivate ? (
                    <Lock className="w-4 h-4" />
                  ) : (
                    <Globe className="w-4 h-4" />
                  )}
                  <span>Private Board</span>
                </Label>
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button onClick={handleUpdateBoard} className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setEditingBoard(false)}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Board</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{board?.title}"? This action cannot be undone.
              All lists, cards, and attachments will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteBoard}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Board
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Invite Members Dialog */}
      {showInviteDialog && (
        <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Manage Board Members</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              {/* Current Members */}
              <div>
                <h4 className="text-sm font-medium mb-3">Current Members ({board?.members.length || 0})</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {/* Board Owner */}
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={board?.owner.avatar} />
                        <AvatarFallback>
                          {board?.owner.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{board?.owner.name}</p>
                        <p className="text-xs text-gray-500">{board?.owner.email}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Owner</Badge>
                  </div>
                  
                  {/* Members */}
                  {board?.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>
                            {member.name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-gray-500">{member.email}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveMember(member.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Add New Member */}
              <div>
                <h4 className="text-sm font-medium mb-3">Invite New Member</h4>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter email address"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleInviteMember();
                      }
                    }}
                  />
                  <Button onClick={handleInviteMember}>
                    Invite
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Card Edit Modal */}
      <CardEditModal
        card={selectedCard}
        isOpen={showCardModal}
        onClose={closeCardModal}
        onSave={updateCard}
        onDelete={deleteCard}
        boardLabels={board?.labels || []}
        boardMembers={[...(board?.members || []), ...(board?.owner ? [board.owner] : [])]}
      />
    </div>
  );
}