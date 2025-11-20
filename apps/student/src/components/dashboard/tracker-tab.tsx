'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Textarea,
  Input,
  Label,
  KanbanBoard,
  type KanbanColumn,
  type KanbanTask,
  FileUpload,
  Badge,
} from '@marlion/ui';
import { Plus, Calendar, Clock, Github } from 'lucide-react';

export function TrackerTab() {
  const [showLogForm, setShowLogForm] = useState(false);
  const [logDescription, setLogDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [hoursWorked, setHoursWorked] = useState('');

  // In production, fetch from Firebase
  const kanbanColumns: KanbanColumn[] = [
    {
      id: 'todo',
      title: 'To Do',
      color: '#6B7280',
      tasks: [
        {
          id: '1',
          title: 'Implement user profile page',
          description: 'Create the profile editing functionality',
          status: 'todo',
          priority: 'medium',
          tags: ['frontend'],
        },
        {
          id: '2',
          title: 'Add form validation',
          description: 'Validate all input fields',
          status: 'todo',
          priority: 'low',
          tags: ['frontend'],
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: '#3B82F6',
      tasks: [
        {
          id: '3',
          title: 'Build authentication flow',
          description: 'Google and email/OTP auth',
          status: 'in-progress',
          priority: 'high',
          tags: ['auth', 'backend'],
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      color: '#F59E0B',
      tasks: [
        {
          id: '4',
          title: 'Database schema design',
          description: 'Firestore collections structure',
          status: 'review',
          priority: 'high',
          tags: ['backend'],
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      color: '#10B981',
      tasks: [
        {
          id: '5',
          title: 'Project setup',
          description: 'Initialize Next.js project',
          status: 'done',
          priority: 'high',
          tags: ['setup'],
        },
      ],
    },
  ];

  const dailyLogs = [
    {
      id: '1',
      date: '2025-12-05',
      description: 'Completed the authentication module and started working on the user profile page. Faced some issues with Firebase configuration but resolved them.',
      hoursWorked: 6,
      githubUrl: 'https://github.com/user/project/commit/abc123',
    },
    {
      id: '2',
      date: '2025-12-04',
      description: 'Set up the project structure and configured Tailwind CSS. Created initial component library.',
      hoursWorked: 5,
      githubUrl: 'https://github.com/user/project/commit/def456',
    },
  ];

  const handleTaskMove = (taskId: string, fromColumn: string, toColumn: string) => {
    // In production, update Firebase
    console.log(`Move task ${taskId} from ${fromColumn} to ${toColumn}`);
  };

  const handleSubmitLog = () => {
    // In production, save to Firebase
    console.log({ logDescription, githubUrl, hoursWorked });
    setShowLogForm(false);
    setLogDescription('');
    setGithubUrl('');
    setHoursWorked('');
  };

  return (
    <div className="space-y-6">
      {/* Kanban Board */}
      <Card>
        <CardHeader>
          <CardTitle>Project Tracker</CardTitle>
          <CardDescription>Drag and drop tasks to update their status</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <KanbanBoard
            columns={kanbanColumns}
            onTaskMove={handleTaskMove}
            onTaskClick={(task) => console.log('Task clicked:', task)}
          />
        </CardContent>
      </Card>

      {/* Daily Logs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Daily Progress Logs</CardTitle>
            <CardDescription>Document your work every day</CardDescription>
          </div>
          <Button onClick={() => setShowLogForm(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Log
          </Button>
        </CardHeader>
        <CardContent>
          {showLogForm && (
            <Card className="mb-4 border-primary">
              <CardContent className="pt-4 space-y-4">
                <div className="space-y-2">
                  <Label>What did you work on today?</Label>
                  <Textarea
                    placeholder="Describe your progress, challenges, and achievements..."
                    value={logDescription}
                    onChange={(e) => setLogDescription(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>GitHub URL (Optional)</Label>
                    <Input
                      placeholder="https://github.com/..."
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      icon={<Github className="h-4 w-4" />}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Hours Worked</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 6"
                      value={hoursWorked}
                      onChange={(e) => setHoursWorked(e.target.value)}
                      icon={<Clock className="h-4 w-4" />}
                    />
                  </div>
                </div>

                <FileUpload
                  accept="image/*,.pdf,.zip"
                  multiple
                  onUpload={(files) => console.log('Files:', files)}
                />

                <div className="flex gap-2">
                  <Button onClick={handleSubmitLog} disabled={!logDescription}>
                    Submit Log
                  </Button>
                  <Button variant="outline" onClick={() => setShowLogForm(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Log History */}
          <div className="space-y-4">
            {dailyLogs.map((log) => (
              <div key={log.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">{log.date}</span>
                  </div>
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    {log.hoursWorked}h
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{log.description}</p>
                {log.githubUrl && (
                  <a
                    href={log.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                  >
                    <Github className="h-3 w-3" />
                    View Commit
                  </a>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
