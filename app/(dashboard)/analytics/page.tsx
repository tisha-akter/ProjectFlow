'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  TrendingUp, 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Target,
  Activity,
  Zap,
  Award
} from 'lucide-react';

interface AnalyticsData {
  totalBoards: number;
  totalCards: number;
  completedCards: number;
  totalMembers: number;
  thisWeekActivity: number;
  productivity: number;
  boardsData: Array<{
    name: string;
    cards: number;
    completed: number;
    progress: number;
  }>;
  weeklyActivity: Array<{
    day: string;
    activities: number;
  }>;
}

export default function AnalyticsPage() {
  const { user } = useAuth();
  
  // Mock analytics data
  const [analyticsData] = useState<AnalyticsData>({
    totalBoards: 5,
    totalCards: 47,
    completedCards: 32,
    totalMembers: 8,
    thisWeekActivity: 23,
    productivity: 78,
    boardsData: [
      { name: 'Project Planning', cards: 15, completed: 12, progress: 80 },
      { name: 'Marketing Campaign', cards: 12, completed: 8, progress: 67 },
      { name: 'Development Sprint', cards: 20, completed: 12, progress: 60 },
    ],
    weeklyActivity: [
      { day: 'Mon', activities: 5 },
      { day: 'Tue', activities: 8 },
      { day: 'Wed', activities: 3 },
      { day: 'Thu', activities: 7 },
      { day: 'Fri', activities: 6 },
      { day: 'Sat', activities: 2 },
      { day: 'Sun', activities: 1 },
    ]
  });

  const completionRate = Math.round((analyticsData.completedCards / analyticsData.totalCards) * 100);

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">
          Track your project progress and team productivity
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{analyticsData.totalBoards}</p>
                <p className="text-sm text-gray-600">Active Boards</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{analyticsData.completedCards}</p>
                <p className="text-sm text-gray-600">Completed Cards</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{analyticsData.totalMembers}</p>
                <p className="text-sm text-gray-600">Team Members</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completionRate}%</p>
                <p className="text-sm text-gray-600">Completion Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="boards">Board Analytics</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Project Progress</CardTitle>
                <CardDescription>Overall completion status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Total Progress</span>
                  <span className="text-sm text-gray-600">{completionRate}%</span>
                </div>
                <Progress value={completionRate} className="h-2" />
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{analyticsData.completedCards}</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-600">
                      {analyticsData.totalCards - analyticsData.completedCards}
                    </p>
                    <p className="text-sm text-gray-600">Remaining</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Activity</CardTitle>
                <CardDescription>Your activity this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analyticsData.weeklyActivity.map((day, index) => (
                    <div key={day.day} className="flex items-center space-x-3">
                      <span className="text-sm font-medium w-10">{day.day}</span>
                      <div className="flex-1">
                        <Progress value={(day.activities / 10) * 100} className="h-2" />
                      </div>
                      <span className="text-sm text-gray-600 w-8">{day.activities}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Total Activities</span>
                    <Badge variant="secondary">{analyticsData.thisWeekActivity}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Board Analytics Tab */}
        <TabsContent value="boards" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Board Performance</CardTitle>
              <CardDescription>Progress by board</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.boardsData.map((board, index) => (
                  <div key={board.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">{board.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">
                          {board.completed}/{board.cards} cards
                        </span>
                        <Badge variant={board.progress >= 75 ? 'default' : 'secondary'}>
                          {board.progress}%
                        </Badge>
                      </div>
                    </div>
                    <Progress value={board.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent actions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center py-8 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Activity tracking coming soon!</p>
                  <p className="text-sm">We'll show your recent actions and team activity here.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Productivity Tab */}
        <TabsContent value="productivity" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Productivity Score</CardTitle>
                <CardDescription>Based on completed tasks and activity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                    <div className="absolute inset-0 rounded-full bg-gray-200"></div>
                    <div 
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                      style={{
                        background: `conic-gradient(from 0deg, #3b82f6 0%, #3b82f6 ${analyticsData.productivity}%, #e5e7eb ${analyticsData.productivity}%, #e5e7eb 100%)`
                      }}
                    ></div>
                    <div className="relative flex items-center justify-center w-24 h-24 bg-white rounded-full">
                      <span className="text-2xl font-bold">{analyticsData.productivity}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium">High Productivity</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Your recent milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Award className="w-6 h-6 text-yellow-600" />
                    <div>
                      <h4 className="font-medium">Task Master</h4>
                      <p className="text-sm text-gray-600">Completed 30+ tasks this month</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <Target className="w-6 h-6 text-blue-600" />
                    <div>
                      <h4 className="font-medium">Goal Achiever</h4>
                      <p className="text-sm text-gray-600">Met all deadlines this week</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                    <div>
                      <h4 className="font-medium">Team Player</h4>
                      <p className="text-sm text-gray-600">Collaborated on 5 boards</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}