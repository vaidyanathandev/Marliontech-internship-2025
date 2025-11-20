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
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Avatar,
  AvatarFallback,
  Progress,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@marlion/ui';
import { Search, Filter, Eye, Mail, Ban, Award, MoreHorizontal } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  college: string;
  stream: string;
  status: 'active' | 'completed' | 'banned';
  interviewScore: number;
  bootcampProgress: number;
  projectProgress: number;
  overallProgress: number;
}

export function StudentsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [selectedStream, setSelectedStream] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // In production, fetch from Firebase
  const students: Student[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      college: 'TCE',
      stream: 'Full Stack',
      status: 'active',
      interviewScore: 85,
      bootcampProgress: 80,
      projectProgress: 45,
      overallProgress: 62,
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      college: 'KCE',
      stream: 'Agentic AI',
      status: 'active',
      interviewScore: 92,
      bootcampProgress: 100,
      projectProgress: 70,
      overallProgress: 85,
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      college: 'SRM',
      stream: 'Data Science',
      status: 'completed',
      interviewScore: 78,
      bootcampProgress: 100,
      projectProgress: 100,
      overallProgress: 100,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'completed':
        return <Badge variant="info">Completed</Badge>;
      case 'banned':
        return <Badge variant="destructive">Banned</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="h-4 w-4" />}
              />
            </div>
            <Select value={selectedCollege} onValueChange={setSelectedCollege}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="College" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colleges</SelectItem>
                <SelectItem value="tce">TCE</SelectItem>
                <SelectItem value="kce">KCE</SelectItem>
                <SelectItem value="srm">SRM</SelectItem>
                <SelectItem value="anna">Anna University</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStream} onValueChange={setSelectedStream}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Stream" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Streams</SelectItem>
                <SelectItem value="full-stack">Full Stack</SelectItem>
                <SelectItem value="agentic-ai">Agentic AI</SelectItem>
                <SelectItem value="immersive">Immersive Tech</SelectItem>
                <SelectItem value="data-science">Data Science</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Students</CardTitle>
          <CardDescription>{students.length} students found</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Student</th>
                  <th className="text-left py-3 px-4 font-medium">College</th>
                  <th className="text-left py-3 px-4 font-medium">Stream</th>
                  <th className="text-left py-3 px-4 font-medium">Score</th>
                  <th className="text-left py-3 px-4 font-medium">Progress</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{student.name}</p>
                          <p className="text-xs text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm">{student.college}</td>
                    <td className="py-3 px-4 text-sm">{student.stream}</td>
                    <td className="py-3 px-4">
                      <span className="font-medium">{student.interviewScore}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="w-24">
                        <Progress value={student.overallProgress} className="h-2" />
                        <span className="text-xs text-muted-foreground">{student.overallProgress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{getStatusBadge(student.status)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setSelectedStudent(student)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Student Detail Dialog */}
      <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
            <DialogDescription>View and manage student information</DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-xl">{selectedStudent.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{selectedStudent.name}</h3>
                  <p className="text-muted-foreground">{selectedStudent.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Interview Score</label>
                  <p className="font-medium">{selectedStudent.interviewScore}/100</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Bootcamp Progress</label>
                  <Progress value={selectedStudent.bootcampProgress} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Project Progress</label>
                  <Progress value={selectedStudent.projectProgress} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Overall Progress</label>
                  <Progress value={selectedStudent.overallProgress} className="mt-1" />
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                {selectedStudent.overallProgress >= 100 && (
                  <Button>
                    <Award className="mr-2 h-4 w-4" />
                    Issue Certificate
                  </Button>
                )}
                <Button variant="destructive">
                  <Ban className="mr-2 h-4 w-4" />
                  Remove
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
