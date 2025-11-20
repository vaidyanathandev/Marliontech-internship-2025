'use client';

import * as React from 'react';
import { cn } from '../lib/utils';

interface CountdownTimerProps {
  targetDate: Date;
  className?: string;
  onComplete?: () => void;
}

interface TimeUnit {
  value: number;
  label: string;
}

export function CountdownTimer({ targetDate, className, onComplete }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = React.useState<TimeUnit[]>([]);
  const [isComplete, setIsComplete] = React.useState(false);

  React.useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference <= 0) {
        setIsComplete(true);
        onComplete?.();
        return [
          { value: 0, label: 'Days' },
          { value: 0, label: 'Hours' },
          { value: 0, label: 'Minutes' },
          { value: 0, label: 'Seconds' },
        ];
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return [
        { value: days, label: 'Days' },
        { value: hours, label: 'Hours' },
        { value: minutes, label: 'Minutes' },
        { value: seconds, label: 'Seconds' },
      ];
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  return (
    <div className={cn('flex items-center justify-center gap-2 sm:gap-4', className)}>
      {timeLeft.map((unit, index) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 text-2xl font-bold text-white shadow-lg sm:h-20 sm:w-20 sm:text-3xl">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="absolute -bottom-1 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-black/20" />
            </div>
            <span className="mt-2 text-xs font-medium text-muted-foreground sm:text-sm">
              {unit.label}
            </span>
          </div>
          {index < timeLeft.length - 1 && (
            <span className="text-2xl font-bold text-muted-foreground sm:text-3xl">:</span>
          )}
        </React.Fragment>
      ))}
      {isComplete && (
        <div className="mt-4 text-center text-lg font-semibold text-destructive">
          Registration Closed
        </div>
      )}
    </div>
  );
}
