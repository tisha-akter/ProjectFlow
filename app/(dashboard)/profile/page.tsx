'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Link as LinkIcon, 
  Edit3, 
  Save, 
  X, 
  Settings, 
  Shield, 
  Bell,
  Briefcase,
  Users,
  Activity,
  Award
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  company?: string;
  title?: string;
  createdAt: string;
  updatedAt: string;
}

interface Board {
  id: string;
  title: string;
  description?: string;
  color: string;
  isPrivate: boolean;
  _count: {
    lists: number;
  };
  updatedAt: string;
}

interface ProfileStats {
  totalBoards: number;
  totalCards: number;
  totalLists: number;
  recentActivity: number;
}

export default function ProfilePage() {
  const router = useRouter();
  const { user: authUser, isAuthenticated } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [boards, setBoards] = useState<Board[]>([]);
  const [stats, setStats] = useState<ProfileStats>({
    totalBoards: 0,
    totalCards: 0,
    totalLists: 0,
    recentActivity: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    location: '',
    website: '',
    company: '',
    title: ''
  });

  useEffect(() => {
    if (!isAuthenticated || !authUser) {
      router.push('/login');
      return;
    }

    // Use the user from AuthContext and create extended user object for local state
    const extendedUser = {
      ...authUser,
      bio: '', // These would come from a full profile API call or database
      location: '',
      website: '',
      company: '',
      title: '',
      createdAt: new Date().toISOString(), // Default values for now
      updatedAt: new Date().toISOString()
    };
    
    setUser(extendedUser);
    setFormData({
      name: authUser.name || '',
      bio: extendedUser.bio || '',
      location: extendedUser.location || '',
      website: extendedUser.website || '',
      company: extendedUser.company || '',
      title: extendedUser.title || ''
    });

    fetchUserBoards();
  }, [authUser, isAuthenticated, router]);

  const fetchUserProfile = async () => {
    // This function is no longer needed since we get user from AuthContext
    // Keeping for potential future use if we need to fetch extended profile data
  };

  const fetchUserBoards = async () => {
    try {
      // For now, use mock data since we simplified authentication
      // TODO: Update this to work with the new authentication system
      const mockBoards: Board[] = [
        {
          id: '1',
          title: 'Project Planning',
          description: 'Plan and organize project tasks',
          color: '#3B82F6',
          isPrivate: false,
          _count: {
            lists: 3
          },
          updatedAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Marketing Campaign',
          description: 'Manage marketing initiatives and campaigns', 
          color: '#10B981',
          isPrivate: true,
          _count: {
            lists: 2
          },
          updatedAt: new Date().toISOString()
        }
      ];
      
      setBoards(mockBoards);
      
      // Calculate stats
      const totalBoards = mockBoards.length;
      const totalLists = mockBoards.reduce((sum: number, board: Board) => sum + board._count.lists, 0);
      
      setStats({
        totalBoards,
        totalLists,
        totalCards: 8, // Mock data
        recentActivity: 5 // Mock data
      });
    } catch (error) {
      console.error('Failed to fetch user boards:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      // For now, just update local state since we simplified authentication
      // TODO: Update this to work with the new authentication system or backend
      if (user) {
        const updatedUser = {
          ...user,
          name: formData.name,
          bio: formData.bio,
          location: formData.location,
          website: formData.website,
          company: formData.company,
          title: formData.title,
          updatedAt: new Date().toISOString()
        };
        setUser(updatedUser);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        company: user.company || '',
        title: user.title || ''
      });
    }
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-8">
        <div className="animate-pulse space-y-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
            <div className="space-y-3">
              <div className="h-8 bg-gray-200 rounded w-48"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Profile Header */}
      <div className="mb-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-2xl">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-2">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="text-lg font-semibold"
                      />
                    </div>
                    <div>
                      <Label htmlFor="title">Job Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Project Manager"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </div>
                    {user.title && (
                      <p className="text-lg text-gray-600">{user.title}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-4 h-4" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </>
                )}
                
                {isEditing && (
                  <div className="flex space-x-2 pt-4">
                    <Button onClick={handleSaveProfile}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={handleCancelEdit}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalBoards}</p>
                <p className="text-sm text-gray-600">Boards</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalLists}</p>
                <p className="text-sm text-gray-600">Lists</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalCards}</p>
                <p className="text-sm text-gray-600">Cards</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.recentActivity}</p>
                <p className="text-sm text-gray-600">Recent Activity</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Tabs */}
      <Tabs defaultValue="about" className="space-y-6">
        <TabsList>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="boards">My Boards</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* About Tab */}
        <TabsContent value="about">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Your personal details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        placeholder="Tell us about yourself..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Your company name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g. San Francisco, CA"
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://your-website.com"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {user.bio && (
                      <div>
                        <h4 className="font-semibold mb-2">About</h4>
                        <p className="text-gray-600">{user.bio}</p>
                      </div>
                    )}
                    
                    <div className="space-y-3">
                      {user.company && (
                        <div className="flex items-center space-x-2">
                          <Briefcase className="w-4 h-4 text-gray-400" />
                          <span>{user.company}</span>
                        </div>
                      )}
                      {user.location && (
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{user.location}</span>
                        </div>
                      )}
                      {user.website && (
                        <div className="flex items-center space-x-2">
                          <LinkIcon className="w-4 h-4 text-gray-400" />
                          <a
                            href={user.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {user.website}
                          </a>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
                <CardDescription>
                  Your activity overview
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Member since</span>
                    <Badge variant="secondary">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total boards</span>
                    <Badge variant="secondary">{stats.totalBoards}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Profile updated</span>
                    <Badge variant="secondary">
                      {new Date(user.updatedAt).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Boards Tab */}
        <TabsContent value="boards">
          <Card>
            <CardHeader>
              <CardTitle>My Boards ({boards.length})</CardTitle>
              <CardDescription>
                All boards you own or are a member of
              </CardDescription>
            </CardHeader>
            <CardContent>
              {boards.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No boards yet. Create your first board to get started!</p>
                  <Button className="mt-4" onClick={() => router.push('/boards')}>
                    Go to Boards
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {boards.map((board) => (
                    <Card key={board.id} className="cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => router.push(`/boards/${board.id}`)}>
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div 
                            className="w-4 h-4 rounded mt-1"
                            style={{ backgroundColor: board.color }}
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold truncate">{board.title}</h3>
                            {board.description && (
                              <p className="text-sm text-gray-600 truncate">{board.description}</p>
                            )}
                            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                              <span>{board._count.lists} lists</span>
                              <span>{board.isPrivate ? 'Private' : 'Public'}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your recent actions across all boards
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center py-8 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Activity tracking coming soon!</p>
                  <p className="text-sm">We'll show your recent actions here.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Account Settings</span>
                </CardTitle>
                <CardDescription>
                  Manage your account preferences and security
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Email Notifications</h4>
                    <p className="text-sm text-gray-600">Receive updates about your boards and cards</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Privacy Settings</h4>
                    <p className="text-sm text-gray-600">Control who can see your profile and boards</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Manage
                  </Button>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Change Password</h4>
                    <p className="text-sm text-gray-600">Update your password for better security</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Update
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}