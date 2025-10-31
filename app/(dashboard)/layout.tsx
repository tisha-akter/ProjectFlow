'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If not loading and not authenticated, redirect to demo
    if (!isLoading && !isAuthenticated) {
      console.log('Dashboard Layout - Not authenticated, redirecting to demo');
      router.push('/demo');
    } else if (!isLoading && isAuthenticated) {
      console.log('Dashboard Layout - User authenticated:', user?.email);
    }
  }, [isLoading, isAuthenticated, router, user]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex h-screen">
        <div className="w-64 bg-gray-200 animate-pulse"></div>
        <div className="flex-1 bg-gray-50 animate-pulse"></div>
      </div>
    );
  }

  // If no user, show demo redirect message
  if (!isAuthenticated) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-4">Please log in to access boards.</p>
          <button 
            onClick={() => router.push('/login')}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}