'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/layout';
import { OverviewTab } from '@/components/dashboard/overview-tab';
import { BootcampTab } from '@/components/dashboard/bootcamp-tab';
import { ProjectTab } from '@/components/dashboard/project-tab';
import { TrackerTab } from '@/components/dashboard/tracker-tab';
import { HelpTab } from '@/components/dashboard/help-tab';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@marlion/ui';
import { Home, BookOpen, Briefcase, ListTodo, HelpCircle } from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DashboardLayout>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="overflow-x-auto">
          <TabsList className="inline-flex w-auto min-w-full sm:w-auto">
            <TabsTrigger value="overview" className="gap-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="bootcamp" className="gap-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Bootcamp</span>
            </TabsTrigger>
            <TabsTrigger value="project" className="gap-2">
              <Briefcase className="h-4 w-4" />
              <span className="hidden sm:inline">Project</span>
            </TabsTrigger>
            <TabsTrigger value="tracker" className="gap-2">
              <ListTodo className="h-4 w-4" />
              <span className="hidden sm:inline">Tracker</span>
            </TabsTrigger>
            <TabsTrigger value="help" className="gap-2">
              <HelpCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Help</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="bootcamp">
          <BootcampTab />
        </TabsContent>

        <TabsContent value="project">
          <ProjectTab />
        </TabsContent>

        <TabsContent value="tracker">
          <TrackerTab />
        </TabsContent>

        <TabsContent value="help">
          <HelpTab />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
