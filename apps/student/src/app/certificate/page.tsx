'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Textarea,
  Label,
  Badge,
} from '@marlion/ui';
import { Download, Award, QrCode, ArrowLeft, Star, Send } from 'lucide-react';

export default function CertificatePage() {
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // In production, fetch from Firebase
  const journeySummary = {
    studentName: 'Student Name',
    stream: 'Full Stack Apps',
    duration: '8 weeks',
    startDate: 'December 2, 2025',
    endDate: 'January 27, 2026',
    projectTitle: 'Assistive Learning App for Neurodiverse Children',
    achievements: [
      'Completed all 10 bootcamp modules with 95% average score',
      'Successfully delivered project with all milestones completed',
      'Demonstrated excellent problem-solving skills',
      'Showed strong collaboration and communication abilities',
    ],
    skills: ['React', 'Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'Git'],
    futureDirections: [
      'Continue exploring advanced React patterns and state management',
      'Consider contributing to open-source assistive technology projects',
      'Explore mobile development with React Native',
      'Build more projects to strengthen your portfolio',
    ],
    certificateNumber: 'MINT-2025-12345',
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    // In production, generate and download QR-verifiable PDF
    setTimeout(() => {
      setIsDownloading(false);
    }, 2000);
  };

  const handleSubmitFeedback = () => {
    // In production, save to Firebase
    console.log({ rating, feedback });
    setFeedbackSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background p-4">
      <div className="container max-w-4xl py-8">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Certificate Preview */}
        <Card className="mb-6 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white text-center">
            <Award className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Certificate of Completion</h1>
            <p className="text-white/90">Marlion Winter Internship 2025</p>
          </div>

          <CardContent className="p-8">
            <div className="text-center mb-8">
              <p className="text-lg mb-2">This is to certify that</p>
              <h2 className="text-3xl font-bold text-primary mb-2">{journeySummary.studentName}</h2>
              <p className="text-muted-foreground">
                has successfully completed the {journeySummary.stream} internship program
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-semibold mb-2">Duration</h4>
                <p className="text-sm text-muted-foreground">
                  {journeySummary.duration} ({journeySummary.startDate} - {journeySummary.endDate})
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Project</h4>
                <p className="text-sm text-muted-foreground">{journeySummary.projectTitle}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 pt-6 border-t">
              <div className="text-center">
                <QrCode className="h-20 w-20 mx-auto text-muted-foreground" />
                <p className="text-xs text-muted-foreground mt-2">
                  Certificate #{journeySummary.certificateNumber}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Journey Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your Journey Summary</CardTitle>
            <CardDescription>AI-generated summary of your internship experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Achievements */}
            <div>
              <h4 className="font-semibold mb-3">Key Achievements</h4>
              <ul className="space-y-2">
                {journeySummary.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Badge variant="success" className="mt-0.5 h-5 w-5 p-0 shrink-0 flex items-center justify-center">
                      ✓
                    </Badge>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h4 className="font-semibold mb-3">Skills Acquired</h4>
              <div className="flex flex-wrap gap-2">
                {journeySummary.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </div>

            {/* Future Directions */}
            <div>
              <h4 className="font-semibold mb-3">Recommended Future Directions</h4>
              <ul className="space-y-2">
                {journeySummary.futureDirections.map((direction, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary">→</span>
                    {direction}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Download Button */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={handleDownload}
              isLoading={isDownloading}
            >
              <Download className="mr-2 h-5 w-5" />
              {isDownloading ? 'Generating Certificate...' : 'Download QR-Verifiable Certificate'}
            </Button>
          </CardContent>
        </Card>

        {/* Feedback Section */}
        <Card>
          <CardHeader>
            <CardTitle>Share Your Feedback</CardTitle>
            <CardDescription>Help us improve the internship program</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!feedbackSubmitted ? (
              <>
                {/* Rating */}
                <div className="space-y-2">
                  <Label>Overall Experience</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className={`p-1 ${star <= rating ? 'text-yellow-500' : 'text-muted-foreground'}`}
                      >
                        <Star className="h-6 w-6" fill={star <= rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Written Feedback */}
                <div className="space-y-2">
                  <Label>Your Feedback</Label>
                  <Textarea
                    placeholder="Share your thoughts about the internship program..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button
                  onClick={handleSubmitFeedback}
                  disabled={rating === 0 || !feedback}
                >
                  <Send className="mr-2 h-4 w-4" />
                  Submit Feedback
                </Button>
              </>
            ) : (
              <div className="text-center py-4">
                <Badge variant="success" className="mb-2">Feedback Submitted</Badge>
                <p className="text-sm text-muted-foreground">
                  Thank you for your valuable feedback!
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
