'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Checkbox,
  Label,
} from '@marlion/ui';
import { INTERNSHIP_RULES } from '@marlion/config';
import { Download, CheckCircle, XCircle, FileText, ArrowRight } from 'lucide-react';

export default function OfferLetterPage() {
  const router = useRouter();
  const [isSelected] = useState(true); // In production, fetch from Firebase
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    // In production, generate and download PDF offer letter
    setTimeout(() => {
      setIsDownloading(false);
      // After download, redirect to dashboard
      router.push('/dashboard');
    }, 2000);
  };

  if (!isSelected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-50 to-white dark:from-red-950/20 dark:to-background p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8">
            <XCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
            <h2 className="text-2xl font-bold mb-2">Application Not Selected</h2>
            <p className="text-muted-foreground mb-6">
              We appreciate your interest in the Marlion Winter Internship 2025.
              Unfortunately, we were unable to select your application at this time.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              This doesn't reflect your potential. We encourage you to continue
              learning and apply again for future opportunities.
            </p>
            <Button variant="outline" onClick={() => router.push('/')}>
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-green-950/20 dark:to-background p-4">
      <div className="container max-w-3xl py-8">
        <Card>
          <CardHeader className="text-center">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
            <CardTitle className="text-2xl">Congratulations!</CardTitle>
            <CardDescription>
              You have been selected for the Marlion Winter Internship 2025
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Rules and Best Practices */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Internship Rules & Best Practices
              </h3>
              <div className="bg-muted rounded-lg p-4 max-h-60 overflow-y-auto">
                <ol className="space-y-2 text-sm">
                  {INTERNSHIP_RULES.map((rule, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="font-medium text-primary">{index + 1}.</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Additional Information */}
            <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 text-sm">
              <h4 className="font-semibold mb-2">Important Information</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Your internship starts on December 2, 2025</li>
                <li>• Office hours: 10 AM - 5 PM (Monday - Saturday)</li>
                <li>• Complete the bootcamp modules before your first day</li>
                <li>• Bring your laptop and any required equipment</li>
              </ul>
            </div>

            {/* Agreement Checkbox */}
            <div className="flex items-start space-x-3 p-4 border rounded-lg">
              <Checkbox
                id="agree"
                checked={agreedToRules}
                onCheckedChange={(checked) => setAgreedToRules(checked as boolean)}
              />
              <Label htmlFor="agree" className="text-sm leading-relaxed cursor-pointer">
                I have read and agree to follow all the rules and best practices
                mentioned above during my internship at Marlion Technologies.
              </Label>
            </div>

            {/* Download Button */}
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              disabled={!agreedToRules || isDownloading}
              onClick={handleDownload}
              isLoading={isDownloading}
            >
              <Download className="mr-2 h-5 w-5" />
              {isDownloading ? 'Generating Offer Letter...' : 'Download Offer Letter & Continue'}
              {!isDownloading && <ArrowRight className="ml-2 h-5 w-5" />}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
