'use client';

import * as React from 'react';
import { Mic, MicOff, Loader2, Volume2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob, transcript?: string) => void;
  onTranscript?: (transcript: string) => void;
  isProcessing?: boolean;
  className?: string;
  maxDuration?: number; // in seconds
  showWaveform?: boolean;
}

export function VoiceRecorder({
  onRecordingComplete,
  onTranscript,
  isProcessing = false,
  className,
  maxDuration = 60,
  showWaveform = true,
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const [audioLevel, setAudioLevel] = React.useState(0);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<Blob[]>([]);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  const animationRef = React.useRef<number | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Set up audio analysis for waveform
      if (showWaveform) {
        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        analyserRef.current = analyser;

        const updateLevel = () => {
          if (analyserRef.current) {
            const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
            analyserRef.current.getByteFrequencyData(dataArray);
            const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
            setAudioLevel(average / 255);
          }
          animationRef.current = requestAnimationFrame(updateLevel);
        };
        updateLevel();
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });

        // In production, send to speech-to-text service
        // For now, we'll just pass the blob
        onRecordingComplete(audioBlob);

        // Clean up
        stream.getTracks().forEach(track => track.stop());
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);

      // Start duration timer
      timerRef.current = setInterval(() => {
        setDuration((prev) => {
          if (prev >= maxDuration) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);

    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setAudioLevel(0);

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      {/* Waveform visualization */}
      {showWaveform && (
        <div className="flex h-16 w-full items-center justify-center gap-1">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'w-1 rounded-full bg-primary transition-all duration-75',
                isRecording ? 'animate-pulse' : ''
              )}
              style={{
                height: isRecording
                  ? `${Math.max(4, audioLevel * 64 * (0.5 + Math.random() * 0.5))}px`
                  : '4px',
              }}
            />
          ))}
        </div>
      )}

      {/* Recording button */}
      <div className="flex flex-col items-center gap-2">
        <Button
          size="lg"
          variant={isRecording ? 'destructive' : 'default'}
          className={cn(
            'h-16 w-16 rounded-full',
            isRecording && 'animate-pulse'
          )}
          onClick={toggleRecording}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : isRecording ? (
            <MicOff className="h-6 w-6" />
          ) : (
            <Mic className="h-6 w-6" />
          )}
        </Button>

        <div className="text-center">
          {isProcessing ? (
            <p className="text-sm text-muted-foreground">Processing...</p>
          ) : isRecording ? (
            <>
              <p className="text-sm font-medium text-destructive">Recording</p>
              <p className="text-xs text-muted-foreground">
                {formatDuration(duration)} / {formatDuration(maxDuration)}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Click to start recording
            </p>
          )}
        </div>
      </div>

      {/* Duration progress */}
      {isRecording && (
        <div className="w-full max-w-xs">
          <div className="h-1 w-full rounded-full bg-secondary">
            <div
              className="h-1 rounded-full bg-destructive transition-all"
              style={{ width: `${(duration / maxDuration) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
