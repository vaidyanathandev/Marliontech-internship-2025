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
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@marlion/ui';
import { Plus, Users, Eye, Edit } from 'lucide-react';
import { INTERNSHIP_STREAMS } from '@marlion/config';

export function ProjectsSection() {
  const [showAssign, setShowAssign] = useState(false);

  // In production, fetch from Firebase
  const projects = [
    {
      id: '1',
      title: 'Assistive Learning App',
      stream: 'full-stack',
      assignedCount: 15,
      difficulty: 'Intermediate',
    },
    {
      id: '2',
      title: 'AI Tutor Chatbot',
      stream: 'agentic-ai',
      assignedCount: 12,
      difficulty: 'Advanced',
    },
    {
      id: '3',
      title: 'VR Learning Environment',
      stream: 'immersive-tech',
      assignedCount: 8,
      difficulty: 'Advanced',
    },
    {
      id: '4',
      title: 'Student Analytics Dashboard',
      stream: 'data-science',
      assignedCount: 10,
      difficulty: 'Intermediate',
    },
  ];

  const proposals = [
    {
      id: '1',
      title: 'Speech Therapy Assistant',
      student: 'John Doe',
      status: 'pending',
      submittedAt: '2025-12-05',
    },
    {
      id: '2',
      title: 'Visual Learning Aid',
      student: 'Jane Smith',
      status: 'pending',
      submittedAt: '2025-12-04',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Project Management</h2>
          <p className="text-muted-foreground">Manage projects and student assignments</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>
                    {INTERNSHIP_STREAMS.find(s => s.id === project.stream)?.name}
                  </CardDescription>
                </div>
                <Badge variant="outline">{project.difficulty}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{project.assignedCount} assigned</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setShowAssign(true)}>
                    <Users className="mr-2 h-4 w-4" />
                    Assign
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Proposals */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Proposals</CardTitle>
          <CardDescription>Student-submitted project proposals awaiting review</CardDescription>
        </CardHeader>
        <CardContent>
          {proposals.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">No pending proposals</p>
          ) : (
            <div className="space-y-3">
              {proposals.map((proposal) => (
                <div key={proposal.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{proposal.title}</p>
                    <p className="text-sm text-muted-foreground">
                      by {proposal.student} • {proposal.submittedAt}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Review</Button>
                    <Button size="sm" variant="default">Approve</Button>
                    <Button size="sm" variant="destructive">Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Assign Dialog */}
      <Dialog open={showAssign} onOpenChange={setShowAssign}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Students to Project</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Students</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose students to assign" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">John Doe</SelectItem>
                  <SelectItem value="2">Jane Smith</SelectItem>
                  <SelectItem value="3">Mike Johnson</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full">Assign Selected</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
