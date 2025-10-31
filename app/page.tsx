import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Organize Anything, Together
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            ProjectFlow helps teams move work forward with boards, lists, and cards. 
            Collaborate in real-time with AI-powered features for smart organization and productivity.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="default" className="bg-blue-600 hover:bg-blue-700">
                Get Started - It's Free!
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎯 Task Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Organize tasks with boards, lists, and cards. Drag and drop to reorganize 
                and prioritize your work effortlessly.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🤖 AI-Powered
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Smart tagging, automatic categorization, and intelligent search across 
                all your content and attachments.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                ⚡ Real-time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Collaborate live with your team. See updates instantly as they happen 
                with real-time synchronization.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📎 File Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Attach files to cards with secure upload, preview generation, 
                and metadata extraction for better organization.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🔒 Secure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Enterprise-grade security with user authentication, data validation, 
                and secure file handling.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📱 Responsive
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Works seamlessly across desktop, tablet, and mobile devices 
                for productivity anywhere.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to Get Started?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-6">
                Join thousands of teams already using our platform to manage 
                their projects more efficiently.
              </CardDescription>
              <div className="flex gap-4 justify-center">
                <Link href="/register">
                  <Button size="lg">
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline">
                    View Demo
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