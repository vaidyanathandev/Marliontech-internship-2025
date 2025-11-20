'use client';

import * as React from 'react';
import { Send, Mic, MicOff, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';
import { Textarea } from './textarea';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isVoice?: boolean;
}

interface AIChatProps {
  messages: ChatMessage[];
  onSendMessage: (message: string, isVoice?: boolean) => void;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
  showVoiceInput?: boolean;
  onVoiceStart?: () => void;
  onVoiceEnd?: (transcript: string) => void;
  contextLabel?: string;
}

export function AIChat({
  messages,
  onSendMessage,
  isLoading = false,
  placeholder = 'Type your message...',
  className,
  showVoiceInput = true,
  onVoiceStart,
  onVoiceEnd,
  contextLabel,
}: AIChatProps) {
  const [input, setInput] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      // In production, this would stop recording and get transcript
      onVoiceEnd?.('');
    } else {
      setIsRecording(true);
      onVoiceStart?.();
      // In production, this would start voice recording
    }
  };

  return (
    <div className={cn('flex h-full flex-col', className)}>
      {contextLabel && (
        <div className="border-b bg-muted/50 px-4 py-2">
          <span className="text-sm text-muted-foreground">{contextLabel}</span>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <Bot className="h-12 w-12 mb-4 opacity-50" />
            <p className="text-lg font-medium">How can I help you?</p>
            <p className="text-sm">Ask me anything about the internship program</p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex gap-3',
              message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted'
              )}
            >
              {message.role === 'user' ? (
                <User className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>

            <div
              className={cn(
                'flex max-w-[80%] flex-col gap-1 rounded-lg px-4 py-2',
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted'
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <span
                className={cn(
                  'text-xs',
                  message.role === 'user'
                    ? 'text-primary-foreground/70'
                    : 'text-muted-foreground'
                )}
              >
                {message.isVoice && '🎤 '}
                {new Date(message.timestamp).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-sm">Thinking...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="min-h-[44px] max-h-[120px] resize-none pr-12"
              rows={1}
              disabled={isLoading || isRecording}
            />
            {showVoiceInput && (
              <Button
                type="button"
                size="icon"
                variant={isRecording ? 'destructive' : 'ghost'}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={toggleRecording}
                disabled={isLoading}
              >
                {isRecording ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isLoading}
            className="h-[44px] w-[44px]"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        {isRecording && (
          <p className="mt-2 text-center text-sm text-destructive animate-pulse">
            Recording... Click the microphone to stop
          </p>
        )}
      </div>
    </div>
  );
}
