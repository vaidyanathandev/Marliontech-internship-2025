'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Input,
  Badge,
  Avatar,
  AvatarFallback,
} from '@marlion/ui';
import { Search, Star, MessageSquare, TrendingUp } from 'lucide-react';

export function FeedbackSection() {
  const [searchQuery, setSearchQuery] = useState('');

  // In production, fetch from Firebase with semantic search
  const feedbacks = [
    {
      id: '1',
      studentName: 'John Doe',
      rating: 5,
      content: 'Amazing experience! The bootcamp modules were very well structured and the AI assistant was incredibly helpful. Would highly recommend to others.',
      submittedAt: '2025-01-25',
      sentiment: 'positive',
    },
    {
      id: '2',
      studentName: 'Jane Smith',
      rating: 4,
      content: 'Great learning experience overall. The project was challenging but rewarding. Only suggestion would be more live Q&A sessions.',
      submittedAt: '2025-01-24',
      sentiment: 'positive',
    },
    {
      id: '3',
      studentName: 'Mike Johnson',
      rating: 5,
      content: 'The theme of building assistive technologies was very meaningful. I learned so much about accessibility and inclusive design.',
      submittedAt: '2025-01-23',
      sentiment: 'positive',
    },
  ];

  const averageRating = feedbacks.reduce((acc, f) => acc + f.rating, 0) / feedbacks.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Student Feedback</h2>
        <p className="text-muted-foreground">View and analyze feedback with AI-powered insights</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                <Star className="h-6 w-6 text-yellow-500" fill="currentColor" />
              </div>
              <div>
                <p className="text-2xl font-bold">{averageRating.toFixed(1)}</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-sm text-muted-foreground">Positive Sentiment</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <MessageSquare className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{feedbacks.length}</p>
                <p className="text-sm text-muted-foreground">Total Feedbacks</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Semantic Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search feedback semantically (e.g., 'mentions of AI assistant')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="h-4 w-4" />}
              />
            </div>
            <Button>Search</Button>
          </div>
        </CardContent>
      </Card>

      {/* Feedback List */}
      <Card>
        <CardHeader>
          <CardTitle>All Feedback</CardTitle>
          <CardDescription>Student feedback sorted by date</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedbacks.map((feedback) => (
              <div key={feedback.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{feedback.studentName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{feedback.studentName}</p>
                      <p className="text-xs text-muted-foreground">{feedback.submittedAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < feedback.rating ? 'text-yellow-500' : 'text-gray-200'
                        }`}
                        fill={i < feedback.rating ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{feedback.content}</p>
                <div className="mt-2">
                  <Badge variant="success">{feedback.sentiment}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
