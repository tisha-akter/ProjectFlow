'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Plus, Users } from 'lucide-react';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'meeting' | 'deadline' | 'milestone' | 'other';
  boardId?: string;
  boardTitle?: string;
}

export default function CalendarPage() {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  
  // Mock events for demonstration
  const [events] = useState<CalendarEvent[]>([
    {
      id: '1',
      title: 'Project Planning Meeting',
      date: new Date(),
      type: 'meeting',
      boardId: '1',
      boardTitle: 'Project Planning'
    },
    {
      id: '2',
      title: 'Marketing Campaign Deadline',
      date: new Date(Date.now() + 86400000), // Tomorrow
      type: 'deadline',
      boardId: '2',
      boardTitle: 'Marketing Campaign'
    },
    {
      id: '3',
      title: 'Sprint Review',
      date: new Date(Date.now() + 172800000), // Day after tomorrow
      type: 'milestone'
    }
  ]);

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'deadline': return 'bg-red-100 text-red-800';
      case 'milestone': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'meeting': return Users;
      case 'deadline': return Clock;
      case 'milestone': return Calendar;
      default: return Calendar;
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendar</h1>
        <p className="text-gray-600">
          Manage your project deadlines, meetings, and milestones
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Project Calendar</CardTitle>
                  <CardDescription>
                    View and manage your project timeline
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>

        {/* Events Sidebar */}
        <div className="space-y-6">
          {/* Today's Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {selectedDate 
                  ? `Events for ${selectedDate.toLocaleDateString()}`
                  : 'Select a date'
                }
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedDateEvents.length === 0 ? (
                <div className="text-center py-6 text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No events for this date</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateEvents.map((event) => {
                    const IconComponent = getEventTypeIcon(event.type);
                    return (
                      <div key={event.id} className="p-3 border rounded-lg">
                        <div className="flex items-start space-x-3">
                          <div className={`p-1 rounded ${getEventTypeColor(event.type)}`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm">{event.title}</h4>
                            {event.boardTitle && (
                              <p className="text-xs text-gray-500 mt-1">
                                Board: {event.boardTitle}
                              </p>
                            )}
                            <Badge 
                              variant="secondary" 
                              className={`mt-2 text-xs ${getEventTypeColor(event.type)}`}
                            >
                              {event.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {events.slice(0, 5).map((event) => {
                  const IconComponent = getEventTypeIcon(event.type);
                  return (
                    <div key={event.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                      <div className={`p-1 rounded ${getEventTypeColor(event.type)}`}>
                        <IconComponent className="w-3 h-3" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-sm truncate">{event.title}</h5>
                        <p className="text-xs text-gray-500">
                          {event.date.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Events</span>
                  <Badge variant="secondary">{events.length}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Meetings</span>
                  <Badge variant="secondary">
                    {events.filter(e => e.type === 'meeting').length}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Deadlines</span>
                  <Badge variant="secondary">
                    {events.filter(e => e.type === 'deadline').length}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}