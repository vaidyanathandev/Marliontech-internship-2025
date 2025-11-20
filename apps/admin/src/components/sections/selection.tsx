'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Badge,
  Avatar,
  AvatarFallback,
  Progress,
  Textarea,
} from '@marlion/ui';
import { Check, X, Eye } from 'lucide-react';

export function SelectionSection() {
  // In production, fetch from Firebase
  const candidates = [
    {
      id: '1',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      college: 'TCE',
      stream: 'Full Stack',
      interviewScore: 88,
      technicalScore: 85,
      psychologicalScore: 90,
      aiSummary: 'Strong problem-solving skills and excellent communication. Shows genuine passion for assistive technologies.',
      recommendation: 'strong-yes',
    },
    {
      id: '2',
      name: 'Tom Brown',
      email: 'tom@example.com',
      college: 'KCE',
      stream: 'Agentic AI',
      interviewScore: 72,
      technicalScore: 68,
      psychologicalScore: 76,
      aiSummary: 'Good foundational knowledge but needs more hands-on experience. Enthusiastic about learning.',
      recommendation: 'maybe',
    },
    {
      id: '3',
      name: 'Emily Davis',
      email: 'emily@example.com',
      college: 'Anna University',
      stream: 'Data Science',
      interviewScore: 95,
      technicalScore: 92,
      psychologicalScore: 98,
      aiSummary: 'Exceptional candidate with strong analytical skills and clear vision for the project.',
      recommendation: 'strong-yes',
    },
  ];

  const getRecommendationBadge = (rec: string) => {
    switch (rec) {
      case 'strong-yes':
        return <Badge variant="success">Strong Yes</Badge>;
      case 'yes':
        return <Badge variant="info">Yes</Badge>;
      case 'maybe':
        return <Badge variant="warning">Maybe</Badge>;
      case 'no':
        return <Badge variant="destructive">No</Badge>;
      default:
        return <Badge>{rec}</Badge>;
    }
  };

  const handleSelect = (id: string) => {
    // In production, update Firebase and send email
    console.log('Selected:', id);
  };

  const handleReject = (id: string) => {
    // In production, update Firebase and send email
    console.log('Rejected:', id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Student Selection</h2>
        <p className="text-muted-foreground">Review AI assessments and make selection decisions</p>
      </div>

      <div className="space-y-4">
        {candidates.map((candidate) => (
          <Card key={candidate.id}>
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Candidate Info */}
                <div className="flex items-start gap-4 flex-1">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{candidate.name}</h3>
                    <p className="text-sm text-muted-foreground">{candidate.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline">{candidate.college}</Badge>
                      <Badge variant="secondary">{candidate.stream}</Badge>
                    </div>
                  </div>
                </div>

                {/* Scores */}
                <div className="grid grid-cols-3 gap-4 flex-1">
                  <div>
                    <p className="text-sm text-muted-foreground">Overall</p>
                    <p className="text-2xl font-bold">{candidate.interviewScore}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Technical</p>
                    <Progress value={candidate.technicalScore} className="mt-2" />
                    <p className="text-xs text-right">{candidate.technicalScore}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Psychological</p>
                    <Progress value={candidate.psychologicalScore} className="mt-2" />
                    <p className="text-xs text-right">{candidate.psychologicalScore}%</p>
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">AI Assessment Summary</p>
                  {getRecommendationBadge(candidate.recommendation)}
                </div>
                <p className="text-sm text-muted-foreground">{candidate.aiSummary}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  View Full Interview
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleReject(candidate.id)}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleSelect(candidate.id)}
                  >
                    <Check className="mr-2 h-4 w-4" />
                    Select
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
