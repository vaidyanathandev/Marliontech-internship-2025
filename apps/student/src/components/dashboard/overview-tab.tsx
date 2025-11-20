'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Progress,
  Badge,
} from '@marlion/ui';
import { BookOpen, Code, Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export function OverviewTab() {
  // In production, fetch this data from Firebase
  const stats = {
    bootcampProgress: 60,
    projectProgress: 20,
    daysRemaining: 45,
    completedModules: 6,
    totalModules: 10,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-2">Welcome back, Student!</h2>
          <p className="text-white/90">
            You're making great progress. Keep up the good work!
          </p>
        </CardContent>
      </Card>

      {/* Progress Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bootcamp Progress</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.bootcampProgress}%</div>
            <Progress value={stats.bootcampProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {stats.completedModules}/{stats.totalModules} modules completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Project Progress</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.projectProgress}%</div>
            <Progress value={stats.projectProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              2 milestones completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Days Remaining</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.daysRemaining}</div>
            <p className="text-xs text-muted-foreground mt-2">
              Until internship ends
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">35%</div>
            <Progress value={35} className="mt-2" indicatorClassName="bg-gradient-to-r from-purple-500 to-blue-500" />
            <p className="text-xs text-muted-foreground mt-2">
              To unlock certificate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Action Items */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Next Steps</CardTitle>
            <CardDescription>Tasks to complete</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="font-medium text-sm">Complete Module 7</p>
                  <p className="text-xs text-muted-foreground">React State Management</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="font-medium text-sm">Submit Daily Log</p>
                  <p className="text-xs text-muted-foreground">Today's progress update</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <div>
                  <p className="font-medium text-sm line-through text-muted-foreground">Complete Module 6</p>
                  <p className="text-xs text-muted-foreground">React Fundamentals</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Announcements</CardTitle>
            <CardDescription>Latest updates</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="border-l-2 border-primary pl-3">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-sm">Weekly Review Session</p>
                  <Badge variant="info">New</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Join us this Saturday at 11 AM for project reviews
                </p>
                <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
              </li>
              <li className="border-l-2 border-muted pl-3">
                <p className="font-medium text-sm">New Resources Added</p>
                <p className="text-xs text-muted-foreground">
                  Check out the new AI/ML tutorials in bootcamp
                </p>
                <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
