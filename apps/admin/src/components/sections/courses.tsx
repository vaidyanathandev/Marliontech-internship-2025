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
  Label,
  Textarea,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@marlion/ui';
import { Plus, Edit, Trash2, Video, BookOpen, GripVertical } from 'lucide-react';
import { INTERNSHIP_STREAMS } from '@marlion/config';

interface CourseModule {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
}

interface Course {
  id: string;
  title: string;
  stream: string;
  modules: CourseModule[];
  isPublished: boolean;
}

export function CoursesSection() {
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // In production, fetch from Firebase
  const courses: Course[] = [
    {
      id: '1',
      title: 'Full Stack Fundamentals',
      stream: 'full-stack',
      modules: [
        { id: '1', title: 'Introduction', videoUrl: '', duration: 15 },
        { id: '2', title: 'React Basics', videoUrl: '', duration: 45 },
        { id: '3', title: 'Node.js Backend', videoUrl: '', duration: 60 },
      ],
      isPublished: true,
    },
    {
      id: '2',
      title: 'AI Agent Development',
      stream: 'agentic-ai',
      modules: [
        { id: '1', title: 'LLM Fundamentals', videoUrl: '', duration: 30 },
        { id: '2', title: 'Prompt Engineering', videoUrl: '', duration: 45 },
      ],
      isPublished: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Course Management</h2>
          <p className="text-muted-foreground">Manage bootcamp courses and modules</p>
        </div>
        <Button onClick={() => setShowAddCourse(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Course
        </Button>
      </div>

      {/* Courses Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{course.title}</CardTitle>
                  <CardDescription>
                    {INTERNSHIP_STREAMS.find(s => s.id === course.stream)?.name}
                  </CardDescription>
                </div>
                <Badge variant={course.isPublished ? 'success' : 'secondary'}>
                  {course.isPublished ? 'Published' : 'Draft'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Video className="h-4 w-4" />
                  <span>{course.modules.length} modules</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.modules.reduce((acc, m) => acc + m.duration, 0)} min total</span>
                </div>
              </div>

              {/* Module List */}
              <div className="space-y-2 mb-4">
                {course.modules.slice(0, 3).map((module) => (
                  <div key={module.id} className="flex items-center gap-2 text-sm">
                    <GripVertical className="h-3 w-3 text-muted-foreground" />
                    <span className="truncate">{module.title}</span>
                  </div>
                ))}
                {course.modules.length > 3 && (
                  <p className="text-xs text-muted-foreground pl-5">
                    +{course.modules.length - 3} more modules
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setSelectedCourse(course)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Course Dialog */}
      <Dialog open={showAddCourse || !!selectedCourse} onOpenChange={() => {
        setShowAddCourse(false);
        setSelectedCourse(null);
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedCourse ? 'Edit Course' : 'Add New Course'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Course Title</Label>
              <Input placeholder="e.g., React Fundamentals" defaultValue={selectedCourse?.title} />
            </div>
            <div className="space-y-2">
              <Label>Stream</Label>
              <Select defaultValue={selectedCourse?.stream}>
                <SelectTrigger>
                  <SelectValue placeholder="Select stream" />
                </SelectTrigger>
                <SelectContent>
                  {INTERNSHIP_STREAMS.map((stream) => (
                    <SelectItem key={stream.id} value={stream.id}>
                      {stream.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Course description..." rows={3} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Modules</Label>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Module
                </Button>
              </div>
              <div className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 p-2 bg-muted rounded">
                  <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                  <Input placeholder="Module title" className="flex-1" />
                  <Input placeholder="Video URL" className="flex-1" />
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center py-2">
                  Drag to reorder modules
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddCourse(false);
              setSelectedCourse(null);
            }}>
              Cancel
            </Button>
            <Button>Save Course</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
