'use client';

import { CountdownTimer } from '@marlion/ui';
import { APP_CONFIG } from '@marlion/config';
import { Calendar, Clock } from 'lucide-react';

export function CountdownSection() {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Registration Closes In</h2>
          <p className="text-muted-foreground">
            Last date to apply: November 30, 2025
          </p>
        </div>

        <CountdownTimer
          targetDate={APP_CONFIG.registrationDeadline}
          className="mb-8"
          onComplete={() => {
            // Handle registration closed
          }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Internship starts: December 2, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>Office hours: 10 AM - 5 PM (Mon-Sat)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
