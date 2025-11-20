'use client';

import { useState } from 'react';
import { AIChat, type ChatMessage } from '@marlion/ui';
import { Bot } from 'lucide-react';

export function AskAISection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm here to help answer any questions about the Marlion Winter Internship 2025. Ask me about registration, streams, duration, or anything else you'd like to know!",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (message: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // In production, this would call an AI API
    // For now, simulate a response
    setTimeout(() => {
      const responses: Record<string, string> = {
        default: "Thank you for your question! Our team will review this and provide you with accurate information. In the meantime, feel free to explore our website for more details about the internship program.",
        registration: "To register, click the 'Register Now' button. You'll need to provide your personal details, select your college, year of study, and choose your preferred internship stream. The last date to register is November 30, 2025.",
        duration: "The internship duration is flexible, ranging from 2 to 12 weeks based on your availability. The program starts on December 2, 2025. Office hours are 10 AM to 5 PM, Monday through Saturday.",
        fees: "This is a completely FREE internship program! We don't charge any fees for participation. You'll gain hands-on experience and receive a QR-verified certificate upon completion.",
        streams: "We offer four streams: 1) Immersive Tech (AR/VR), 2) Full Stack Apps (Web & Mobile), 3) Agentic AI, and 4) Data Science (AI & ML). Each stream focuses on building assistive technologies for neurodiverse children.",
      };

      const lowerMessage = message.toLowerCase();
      let response = responses.default;

      if (lowerMessage.includes('register') || lowerMessage.includes('apply') || lowerMessage.includes('sign up')) {
        response = responses.registration;
      } else if (lowerMessage.includes('duration') || lowerMessage.includes('long') || lowerMessage.includes('weeks')) {
        response = responses.duration;
      } else if (lowerMessage.includes('fee') || lowerMessage.includes('cost') || lowerMessage.includes('pay') || lowerMessage.includes('free')) {
        response = responses.fees;
      } else if (lowerMessage.includes('stream') || lowerMessage.includes('domain') || lowerMessage.includes('track') || lowerMessage.includes('topic')) {
        response = responses.streams;
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Ask AI</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions about the internship? Our AI assistant is here to help.
            Get instant answers to your queries about registration, streams, duration, and more.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="rounded-xl border bg-background shadow-lg h-[500px]">
            <AIChat
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              placeholder="Ask about registration, streams, fees..."
              showVoiceInput={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
