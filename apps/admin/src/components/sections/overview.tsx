'use client';

import { Card, CardHeader, CardTitle, CardContent, Badge } from '@marlion/ui';
import { Users, UserCheck, UserX, GraduationCap, BookOpen, FolderKanban, Award, TrendingUp } from 'lucide-react';

export function OverviewSection() {
  // In production, fetch from Firebase
  const stats = {
    totalRegistered: 156,
    interviewed: 142,
    selected: 98,
    rejected: 44,
    active: 82,
    completed: 16,
    certificatesIssued: 12,
  };

  const recentActivity = [
    { id: 1, action: 'New registration', user: 'John Doe', time: '5 min ago' },
    { id: 2, action: 'Interview completed', user: 'Jane Smith', time: '15 min ago' },
    { id: 3, action: 'Certificate issued', user: 'Mike Johnson', time: '1 hour ago' },
    { id: 4, action: 'Project submitted', user: 'Sarah Wilson', time: '2 hours ago' },
    { id: 5, action: 'Daily log added', user: 'Tom Brown', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Registered</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRegistered}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              +12 this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selected</CardTitle>
            <UserCheck className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.selected}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.selected / stats.interviewed) * 100)}% acceptance rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Interns</CardTitle>
            <GraduationCap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">
              Currently in program
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificates Issued</CardTitle>
            <Award className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.certificatesIssued}</div>
            <p className="text-xs text-muted-foreground">
              {stats.completed} completed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Stream Distribution & Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stream Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Full Stack', count: 42, color: 'bg-blue-500' },
                { name: 'Agentic AI', count: 28, color: 'bg-green-500' },
                { name: 'Immersive Tech', count: 18, color: 'bg-purple-500' },
                { name: 'Data Science', count: 10, color: 'bg-yellow-500' },
              ].map((stream) => (
                <div key={stream.name} className="flex items-center">
                  <div className="w-32 text-sm">{stream.name}</div>
                  <div className="flex-1 mx-4">
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full ${stream.color}`}
                        style={{ width: `${(stream.count / 98) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-12 text-right text-sm font-medium">{stream.count}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <UserCheck className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="font-medium">14 Interviews</p>
                <p className="text-xs text-muted-foreground">Awaiting evaluation</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <FolderKanban className="h-8 w-8 text-blue-500" />
              <div>
                <p className="font-medium">8 Proposals</p>
                <p className="text-xs text-muted-foreground">Need review</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <BookOpen className="h-8 w-8 text-green-500" />
              <div>
                <p className="font-medium">3 Milestones</p>
                <p className="text-xs text-muted-foreground">Ready for approval</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
