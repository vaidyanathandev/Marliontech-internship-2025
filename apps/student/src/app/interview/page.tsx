'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  CardContent,
  Progress,
  CircularProgress,
  VoiceRecorder,
  Textarea,
} from '@marlion/ui';
import { INTERVIEW_CONFIG } from '@marlion/config';
import { Mic, Type, Send, CheckCircle, Clock, ArrowRight } from 'lucide-react';

interface InterviewMessage {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
}

export default function InterviewPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [messages, setMessages] = useState<InterviewMessage[]>([
    {
      id: '1',
      role: 'ai',
      content: "Welcome to the Marlion Internship AI Interview! I'm here to learn about your passion for technology and assess your fit for our program. This will take about 5 minutes. You can speak your answers or type them. Let's begin!\n\nTell me, what excites you most about technology and why do you want to join this internship?",
      timestamp: new Date(),
    },
  ]);
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice');
  const [textInput, setTextInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const totalQuestions = INTERVIEW_CONFIG.totalQuestions;
  const progress = (currentQuestion / totalQuestions) * 100;

  const handleResponse = async (response: string, isVoice: boolean = false) => {
    if (!response.trim()) return;

    // Add user message
    const userMessage: InterviewMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: response,
      timestamp: new Date(),
      isVoice,
    };
    setMessages((prev) => [...prev, userMessage]);
    setTextInput('');
    setIsProcessing(true);

    // Simulate AI processing and next question
    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;

      if (nextQuestion >= totalQuestions) {
        // Interview complete
        const aiMessage: InterviewMessage = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          content: "Thank you for completing the interview! I've gathered all the information I need. Let me process your responses and generate a summary.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
        setIsComplete(true);

        // Generate mock score
        setTimeout(() => {
          setScore(Math.floor(Math.random() * 30) + 70); // 70-100
        }, 2000);
      } else {
        // Next question
        const questions = [
          "Great answer! Now, can you tell me about a technical project you've worked on or would like to work on?",
          "Interesting! How do you approach learning new technologies or solving problems you haven't encountered before?",
          "I see. Our theme is assistive technology for neurodiverse children. What ideas do you have for this space?",
          "Good thinking! Can you describe a challenge you faced and how you overcame it?",
          "Thank you for sharing. How would you rate your current skills in your chosen stream on a scale of 1-10?",
          "I appreciate your honesty. What do you hope to gain from this internship experience?",
          "Looking ahead, where do you see yourself in the tech industry in 5 years?",
          "Great vision! Can you work independently as well as in a team? Give me an example.",
          "Finally, is there anything else you'd like me to know about you?",
        ];

        const aiMessage: InterviewMessage = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          content: questions[nextQuestion - 1] || "Thank you for your response. Let me process that.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
        setCurrentQuestion(nextQuestion);
      }
      setIsProcessing(false);
    }, 2000);
  };

  const handleVoiceRecording = (audioBlob: Blob) => {
    // In production, send to speech-to-text service
    // For demo, simulate transcription
    const mockTranscript = "This is a simulated voice response transcription. In production, this would be the actual speech-to-text output.";
    handleResponse(mockTranscript, true);
  };

  if (isComplete && score !== null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background p-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8">
            <div className="mb-6">
              <CircularProgress value={score} size={150} />
            </div>
            <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Interview Complete!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for completing the AI interview. Your responses have been submitted for review.
            </p>

            <div className="bg-muted rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold mb-2">What's Next?</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <Clock className="h-4 w-4 mt-0.5" />
                  <span>Please check back in 24 hours for your results</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 mt-0.5" />
                  <span>If selected, you'll be able to download your offer letter</span>
                </li>
              </ul>
            </div>

            <Button
              variant="gradient"
              className="w-full"
              onClick={() => router.push('/')}
            >
              Return to Home
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
      <div className="container max-w-4xl py-8">
        {/* Header with Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl font-bold">AI Interview</h1>
            <span className="text-sm text-muted-foreground">
              Question {Math.min(currentQuestion + 1, totalQuestions)} of {totalQuestions}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Chat Interface */}
        <Card className="mb-6">
          <CardContent className="p-4 h-[400px] overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    {message.isVoice && (
                      <span className="text-xs opacity-70 flex items-center gap-1 mt-2">
                        <Mic className="h-3 w-3" /> Voice response
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                      <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Input Area */}
        {!isComplete && (
          <Card>
            <CardContent className="p-4">
              {/* Mode Toggle */}
              <div className="flex justify-center gap-2 mb-4">
                <Button
                  variant={inputMode === 'voice' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setInputMode('voice')}
                >
                  <Mic className="mr-2 h-4 w-4" />
                  Voice
                </Button>
                <Button
                  variant={inputMode === 'text' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setInputMode('text')}
                >
                  <Type className="mr-2 h-4 w-4" />
                  Text
                </Button>
              </div>

              {inputMode === 'voice' ? (
                <VoiceRecorder
                  onRecordingComplete={handleVoiceRecording}
                  isProcessing={isProcessing}
                  maxDuration={60}
                />
              ) : (
                <div className="space-y-4">
                  <Textarea
                    placeholder="Type your answer here..."
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    rows={4}
                    disabled={isProcessing}
                  />
                  <Button
                    className="w-full"
                    onClick={() => handleResponse(textInput)}
                    disabled={!textInput.trim() || isProcessing}
                    isLoading={isProcessing}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Submit Answer
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
