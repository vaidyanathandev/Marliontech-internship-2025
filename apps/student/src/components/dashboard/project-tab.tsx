'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Badge,
  Textarea,
  FileUpload,
  Checklist,
} from '@marlion/ui';
import { ExternalLink, Upload, CheckCircle, Clock } from 'lucide-react';

export function ProjectTab() {
  const [showProposal, setShowProposal] = useState(false);
  const [proposalDescription, setProposalDescription] = useState('');

  // In production, fetch from Firebase
  const project = {
    title: 'Assistive Learning App for Neurodiverse Children',
    description: 'Build a mobile-responsive web application that helps children with learning differences track their progress and engage with educational content in a personalized way.',
    stream: 'Full Stack Apps',
    difficulty: 'Intermediate',
    techStack: ['React', 'Next.js', 'Firebase', 'Tailwind CSS'],
    prerequisites: ['JavaScript basics', 'React fundamentals', 'Git knowledge'],
    objectives: [
      'Create an accessible UI following WCAG guidelines',
      'Implement personalized learning paths',
      'Build progress tracking with visual feedback',
      'Integrate with AI for adaptive content',
    ],
    milestones: [
      { id: '1', title: 'Project Setup & Planning', completed: true, description: 'Initialize project and create wireframes' },
      { id: '2', title: 'Core UI Components', completed: true, description: 'Build reusable accessible components' },
      { id: '3', title: 'Authentication & User Profiles', completed: false, description: 'Implement auth and profile management' },
      { id: '4', title: 'Learning Module System', completed: false, description: 'Create module viewer and progress tracking' },
      { id: '5', title: 'AI Integration', completed: false, description: 'Add adaptive content recommendations' },
      { id: '6', title: 'Testing & Documentation', completed: false, description: 'Write tests and documentation' },
    ],
    resources: [
      { title: 'WCAG Guidelines', url: 'https://www.w3.org/WAI/WCAG21/quickref/' },
      { title: 'React Documentation', url: 'https://react.dev' },
      { title: 'Firebase Guide', url: 'https://firebase.google.com/docs' },
    ],
  };

  const completedMilestones = project.milestones.filter(m => m.completed).length;
  const totalMilestones = project.milestones.length;

  return (
    <div className="space-y-6">
      {/* Project Overview */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription className="mt-2">{project.description}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge>{project.stream}</Badge>
              <Badge variant="secondary">{project.difficulty}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">Milestones Progress</span>
              <span>{completedMilestones}/{totalMilestones} completed</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${(completedMilestones / totalMilestones) * 100}%` }}
              />
            </div>
          </div>

          {/* Objectives */}
          <div>
            <h4 className="font-semibold mb-3">Objectives</h4>
            <ul className="space-y-2">
              {project.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack & Prerequisites */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline">{tech}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Prerequisites</h4>
              <div className="flex flex-wrap gap-2">
                {project.prerequisites.map((prereq) => (
                  <Badge key={prereq} variant="secondary">{prereq}</Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <div className="space-y-2">
              {project.resources.map((resource) => (
                <a
                  key={resource.title}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  {resource.title}
                </a>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Milestones Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Project Milestones</CardTitle>
          <CardDescription>Track your progress through the project</CardDescription>
        </CardHeader>
        <CardContent>
          <Checklist
            items={project.milestones}
            onToggle={(id) => {
              // In production, update Firebase
              console.log('Toggle milestone:', id);
            }}
            readOnly={false}
          />
        </CardContent>
      </Card>

      {/* Custom Proposal */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Submit Your Own Proposal</CardTitle>
          <CardDescription>
            Have a unique project idea? Submit it for review
          </CardDescription>
        </CardHeader>
        {showProposal ? (
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Describe your project idea, objectives, and how it aligns with the internship theme..."
              value={proposalDescription}
              onChange={(e) => setProposalDescription(e.target.value)}
              rows={6}
            />
            <FileUpload
              accept=".pdf,.doc,.docx"
              onUpload={(files) => {
                console.log('Uploaded files:', files);
              }}
            />
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  // Submit proposal to Firebase
                  setShowProposal(false);
                }}
                disabled={!proposalDescription}
              >
                Submit Proposal
              </Button>
              <Button variant="outline" onClick={() => setShowProposal(false)}>
                Cancel
              </Button>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Review typically takes 24 hours
            </p>
          </CardContent>
        ) : (
          <CardFooter>
            <Button variant="outline" onClick={() => setShowProposal(true)}>
              <Upload className="mr-2 h-4 w-4" />
              Submit Proposal
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
