'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Board {
  id: string;
  title: string;
  description?: string;
  color?: string;
  isPublic: boolean;
  owner: {
    id: string;
    name: string;
    email: string;
  };
  members: Array<{
    id: string;
    name: string;
    email: string;
  }>;
  _count: {
    lists: number;
  };
  createdAt: string;
  updatedAt: string;
}

interface CreateBoardData {
  title: string;
  description: string;
  color: string;
  isPublic: boolean;
}

export default function BoardsList() {
  const { user } = useAuth();
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [formData, setFormData] = useState<CreateBoardData>({
    title: '',
    description: '',
    color: '#3B82F6',
    isPublic: false
  });

  const colors = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B',
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
  ];

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      // Get boards from localStorage first
      const storedBoards = localStorage.getItem('boards');
      let boards: Board[] = [];

      if (storedBoards) {
        boards = JSON.parse(storedBoards);
      } else {
        // If no boards in localStorage, create initial mock boards
        boards = [
          {
            id: '1',
            title: 'Project Planning',
            description: 'Plan and organize project tasks',
            color: '#3B82F6',
            isPublic: false,
            owner: {
              id: user?.id || '1',
              name: user?.name || 'John Doe',
              email: user?.email || 'john@example.com'
            },
            members: [
              {
                id: '2',
                name: 'Jane Smith', 
                email: 'jane@example.com'
              }
            ],
            _count: {
              lists: 3
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Marketing Campaign',
            description: 'Manage marketing initiatives and campaigns',
            color: '#10B981',
            isPublic: true,
            owner: {
              id: user?.id || '1',
              name: user?.name || 'John Doe',
              email: user?.email || 'john@example.com'
            },
            members: [],
            _count: {
              lists: 2
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ];
        // Save initial boards to localStorage
        localStorage.setItem('boards', JSON.stringify(boards));
      }
      
      setBoards(boards);
    } catch (error) {
      console.error('Failed to fetch boards:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      // Create board locally and store in localStorage
      const newBoard: Board = {
        id: Date.now().toString(), // Simple ID generation
        title: formData.title,
        description: formData.description,
        color: formData.color,
        isPublic: formData.isPublic,
        owner: {
          id: user?.id || '1',
          name: user?.name || 'John Doe',
          email: user?.email || 'john@example.com'
        },
        members: [],
        _count: {
          lists: 0
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const updatedBoards = [newBoard, ...boards];
      setBoards(updatedBoards);
      
      // Save to localStorage so it persists across pages
      localStorage.setItem('boards', JSON.stringify(updatedBoards));
      
      setShowCreateDialog(false);
      setFormData({
        title: '',
        description: '',
        color: '#3B82F6',
        isPublic: false
      });
    } catch (error) {
      console.error('Failed to create board:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 min-h-full p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-48 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-full p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Boards</h1>
            <p className="text-gray-600 mt-2">
              {boards.length > 0 
                ? `Manage your ${boards.length} project boards`
                : 'Create your first project board to get started'
              }
            </p>
          </div>
          
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Board
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New Board</DialogTitle>
                <DialogDescription>
                  Create a new project board to organize your tasks and collaborate with your team.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleCreateBoard} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium">
                    Board Title
                  </label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter board title"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium">
                    Description (Optional)
                  </label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe your board"
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Board Color</label>
                  <div className="flex space-x-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        className={`w-8 h-8 rounded-full border-2 ${
                          formData.color === color ? 'border-gray-900' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setFormData(prev => ({ ...prev, color }))}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isPublic"
                    name="isPublic"
                    checked={formData.isPublic}
                    onChange={handleInputChange}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="isPublic" className="text-sm">
                    Make this board public
                  </label>
                </div>
                
                <DialogFooter>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowCreateDialog(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isCreating}>
                    {isCreating ? 'Creating...' : 'Create Board'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Boards Grid */}
        {boards.length === 0 ? (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Plus className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No boards yet</h3>
              <p className="text-gray-600 mb-6">
                Create your first board to start organizing your projects and tasks.
              </p>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Board
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boards.map((board) => (
              <Link key={board.id} href={`/boards/${board.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{board.title}</CardTitle>
                        <div 
                          className="w-full h-2 rounded-full mt-2"
                          style={{ backgroundColor: board.color }}
                        />
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    {board.description && (
                      <CardDescription className="line-clamp-3 mb-4">
                        {board.description}
                      </CardDescription>
                    )}
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{board._count.lists} lists</span>
                      <span>{board.members.length + 1} members</span>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="pt-0">
                    <div className="w-full text-xs text-gray-500">
                      Updated {new Date(board.updatedAt).toLocaleDateString()}
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}