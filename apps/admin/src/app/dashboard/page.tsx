'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { OverviewSection } from '@/components/sections/overview';
import { StudentsSection } from '@/components/sections/students';
import { CoursesSection } from '@/components/sections/courses';
import { ProjectsSection } from '@/components/sections/projects';
import { SelectionSection } from '@/components/sections/selection';
import { AnnouncementsSection } from '@/components/sections/announcements';
import { FeedbackSection } from '@/components/sections/feedback';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@marlion/ui';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FolderKanban,
  UserCheck,
  Megaphone,
  MessageSquare,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <AdminLayout>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="overflow-x-auto border-b pb-2">
          <TabsList className="inline-flex w-auto min-w-full lg:w-auto bg-transparent gap-1">
            <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="students" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Users className="h-4 w-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="courses" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="h-4 w-4" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="projects" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <FolderKanban className="h-4 w-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="selection" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <UserCheck className="h-4 w-4" />
              Selection
            </TabsTrigger>
            <TabsTrigger value="announcements" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Megaphone className="h-4 w-4" />
              Announcements
            </TabsTrigger>
            <TabsTrigger value="feedback" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <MessageSquare className="h-4 w-4" />
              Feedback
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview"><OverviewSection /></TabsContent>
        <TabsContent value="students"><StudentsSection /></TabsContent>
        <TabsContent value="courses"><CoursesSection /></TabsContent>
        <TabsContent value="projects"><ProjectsSection /></TabsContent>
        <TabsContent value="selection"><SelectionSection /></TabsContent>
        <TabsContent value="announcements"><AnnouncementsSection /></TabsContent>
        <TabsContent value="feedback"><FeedbackSection /></TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
