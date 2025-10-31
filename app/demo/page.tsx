'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CalendarIcon, MessageCircle, Paperclip, User, Lock, Eye } from 'lucide-react';
import Link from 'next/link';

// Static demo data
const demoBoardData = {
  id: 'demo-board',
  title: 'Sample Project Board',
  description: 'This is a demonstration of our project management features',
  lists: [
    {
      id: 'todo',
      title: 'To Do',
      cards: [
        {
          id: 'task-1',
          title: 'Design user interface mockups',
          description: 'Create wireframes and mockups for the new dashboard',
          labels: [
            { name: 'Design', color: '#FF6B6B' },
            { name: 'High Priority', color: '#4ECDC4' }
          ],
          assignee: { name: 'Sarah Johnson', initials: 'SJ' },
          dueDate: '2025-10-20',
          attachments: 2,
          comments: 3
        },
        {
          id: 'task-2',
          title: 'Research competitor features',
          description: 'Analyze similar tools in the market',
          labels: [
            { name: 'Research', color: '#45B7D1' }
          ],
          assignee: { name: 'Mike Chen', initials: 'MC' },
          attachments: 1,
          comments: 1
        }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      cards: [
        {
          id: 'task-3',
          title: 'Implement authentication system',
          description: 'Set up user login and registration with JWT tokens',
          labels: [
            { name: 'Backend', color: '#96CEB4' },
            { name: 'Security', color: '#FFEAA7' }
          ],
          assignee: { name: 'Alex Rodriguez', initials: 'AR' },
          dueDate: '2025-10-18',
          attachments: 0,
          comments: 5
        },
        {
          id: 'task-4',
          title: 'Database schema optimization',
          description: 'Improve query performance for large datasets',
          labels: [
            { name: 'Database', color: '#DDA0DD' }
          ],
          assignee: { name: 'Emma Wilson', initials: 'EW' },
          comments: 2
        }
      ]
    },
    {
      id: 'review',
      title: 'Ready to Review',
      cards: [
        {
          id: 'task-5',
          title: 'User profile page components',
          description: 'Built reusable profile components with editing capabilities',
          labels: [
            { name: 'Frontend', color: '#74B9FF' },
            { name: 'Components', color: '#A29BFE' }
          ],
          assignee: { name: 'David Park', initials: 'DP' },
          attachments: 3,
          comments: 4
        }
      ]
    },
    {
      id: 'done',
      title: 'Done',
      cards: [
        {
          id: 'task-6',
          title: 'Project setup and configuration',
          description: 'Initial Next.js setup with TypeScript and Tailwind CSS',
          labels: [
            { name: 'Setup', color: '#00B894' },
            { name: 'Configuration', color: '#FDCB6E' }
          ],
          assignee: { name: 'Lisa Thompson', initials: 'LT' },
          attachments: 1,
          comments: 2
        },
        {
          id: 'task-7',
          title: 'Team onboarding documentation',
          description: 'Created comprehensive setup guides for new developers',
          labels: [
            { name: 'Documentation', color: '#E17055' }
          ],
          assignee: { name: 'John Smith', initials: 'JS' },
          attachments: 4,
          comments: 1
        }
      ]
    }
  ]
};

export default function DemoPage() {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto p-6">
        {/* Demo Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Eye className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              ProjectFlow Demo
            </h1>
          </div>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            Experience our project management platform with this interactive demo. 
            Sign up to create your own boards and collaborate with your team!
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Login to Your Account
              </Button>
            </Link>
          </div>
        </div>

        {/* Demo Notice */}
        <Card className="mb-6 bg-yellow-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center text-yellow-800">
              <Lock className="w-5 h-5 mr-2" />
              <span className="font-medium">Demo Mode:</span>
              <span className="ml-2">This is a read-only demonstration. Sign in to create and edit your own boards!</span>
            </div>
          </CardContent>
        </Card>

        {/* Board Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            {demoBoardData.title}
          </h2>
          <p className="text-gray-600">{demoBoardData.description}</p>
        </div>

        {/* Board Lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {demoBoardData.lists.map((list) => (
            <div key={list.id} className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800 text-lg">
                  {list.title}
                </h3>
                <Badge variant="secondary" className="text-sm">
                  {list.cards.length}
                </Badge>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {list.cards.map((card) => (
                  <Card 
                    key={card.id} 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedCard === card.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-gray-800">
                        {card.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      {card.description && (
                        <p className="text-xs text-gray-600 mb-3">
                          {card.description}
                        </p>
                      )}

                      {/* Labels */}
                      {card.labels && card.labels.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {card.labels.map((label, index) => (
                            <Badge 
                              key={index}
                              style={{ backgroundColor: label.color }}
                              className="text-xs text-white"
                            >
                              {label.name}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Card Footer */}
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-2">
                          {card.dueDate && (
                            <div className="flex items-center">
                              <CalendarIcon className="w-3 h-3 mr-1" />
                              <span>{new Date(card.dueDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          {card.attachments && card.attachments > 0 && (
                            <div className="flex items-center">
                              <Paperclip className="w-3 h-3 mr-1" />
                              <span>{card.attachments}</span>
                            </div>
                          )}
                          {card.comments > 0 && (
                            <div className="flex items-center">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              <span>{card.comments}</span>
                            </div>
                          )}
                        </div>
                        
                        {card.assignee && (
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
                              {card.assignee.initials}
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>

                      {/* Expanded Card Details */}
                      {selectedCard === card.id && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="space-y-2">
                            {card.assignee && (
                              <div className="flex items-center text-xs text-gray-600">
                                <User className="w-3 h-3 mr-2" />
                                <span>Assigned to {card.assignee.name}</span>
                              </div>
                            )}
                            <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                              💡 <strong>Try it yourself!</strong> Sign up to create, edit, and manage your own tasks with drag-and-drop functionality!
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Demo Features Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎯 Full Board Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Create unlimited boards, organize with lists and cards, 
                drag-and-drop to reorganize tasks effortlessly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                👥 Team Collaboration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Invite team members, assign tasks, add comments, 
                and collaborate in real-time on shared projects.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📊 Progress Tracking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Track progress with custom columns, due dates, 
                labels, and detailed activity monitoring.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
            <CardContent className="pt-8">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">
                Ready to Create Your Own Boards?
              </h3>
              <p className="text-blue-700 mb-6">
                Sign up now to unlock all features including board creation, 
                team collaboration, task management, and much more!
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/register">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}