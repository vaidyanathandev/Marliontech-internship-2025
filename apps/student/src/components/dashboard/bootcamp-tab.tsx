'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Progress,
  Badge,
  AIChat,
  VideoPlayer,
  type ChatMessage,
} from '@marlion/ui';
import { Play, CheckCircle, Lock, MessageSquare } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  videoUrl: string;
  status: 'completed' | 'in-progress' | 'locked';
  progress: number;
}

export function BootcampTab() {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [showAIChat, setShowAIChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "I'm your AI learning assistant. Ask me anything about the current module!",
      timestamp: new Date(),
    },
  ]);

  // In production, fetch from Firebase
  const modules: Module[] = [
    {
      id: '1',
      title: 'Introduction to the Program',
      description: 'Overview of the internship and what to expect',
      duration: '15 min',
      videoUrl: '/videos/intro.mp4',
      status: 'completed',
      progress: 100,
    },
    {
      id: '2',
      title: 'Development Environment Setup',
      description: 'Setting up your tools and workspace',
      duration: '30 min',
      videoUrl: '/videos/setup.mp4',
      status: 'completed',
      progress: 100,
    },
    {
      id: '3',
      title: 'Git & Version Control',
      description: 'Learn collaborative development with Git',
      duration: '45 min',
      videoUrl: '/videos/git.mp4',
      status: 'in-progress',
      progress: 60,
    },
    {
      id: '4',
      title: 'JavaScript Fundamentals',
      description: 'Core JavaScript concepts and ES6+',
      duration: '60 min',
      videoUrl: '/videos/js.mp4',
      status: 'locked',
      progress: 0,
    },
    {
      id: '5',
      title: 'React Basics',
      description: 'Introduction to React and components',
      duration: '60 min',
      videoUrl: '/videos/react.mp4',
      status: 'locked',
      progress: 0,
    },
  ];

  const handleSendMessage = (message: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `That's a great question about ${selectedModule?.title}! Let me help you understand this concept better...`,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  const getStatusIcon = (status: Module['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'in-progress':
        return <Play className="h-5 w-5 text-primary" />;
      case 'locked':
        return <Lock className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Module List */}
      <div className="lg:col-span-1 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Bootcamp Modules</CardTitle>
            <CardDescription>Complete all modules to proceed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {modules.map((module) => (
              <button
                key={module.id}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedModule?.id === module.id
                    ? 'border-primary bg-primary/5'
                    : 'hover:bg-muted'
                } ${module.status === 'locked' ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => module.status !== 'locked' && setSelectedModule(module)}
                disabled={module.status === 'locked'}
              >
                <div className="flex items-start gap-3">
                  {getStatusIcon(module.status)}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{module.title}</p>
                    <p className="text-xs text-muted-foreground">{module.duration}</p>
                    {module.status !== 'locked' && (
                      <Progress value={module.progress} className="h-1 mt-2" />
                    )}
                  </div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Video Player & Content */}
      <div className="lg:col-span-2 space-y-4">
        {selectedModule ? (
          <>
            <Card>
              <CardContent className="p-0">
                <VideoPlayer
                  src={selectedModule.videoUrl}
                  title={selectedModule.title}
                  className="aspect-video"
                  onProgress={(progress) => {
                    // Update progress in Firebase
                    console.log('Video progress:', progress);
                  }}
                  onComplete={() => {
                    // Mark module as complete, trigger AI quiz
                    console.log('Video complete');
                  }}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{selectedModule.title}</CardTitle>
                    <CardDescription>{selectedModule.description}</CardDescription>
                  </div>
                  <Button
                    variant={showAIChat ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setShowAIChat(!showAIChat)}
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    AI Help
                  </Button>
                </div>
              </CardHeader>
              {showAIChat && (
                <CardContent className="border-t">
                  <div className="h-[300px]">
                    <AIChat
                      messages={chatMessages}
                      onSendMessage={handleSendMessage}
                      placeholder="Ask about this module..."
                      showVoiceInput={false}
                      contextLabel={`Module: ${selectedModule.title}`}
                    />
                  </div>
                </CardContent>
              )}
            </Card>
          </>
        ) : (
          <Card className="h-[400px] flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Play className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select a module to start learning</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
