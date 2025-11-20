'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Textarea,
  Input,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Badge,
  AIChat,
  type ChatMessage,
} from '@marlion/ui';
import { Send, MessageSquare, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export function HelpTab() {
  const [ticketType, setTicketType] = useState('');
  const [ticketTitle, setTicketTitle] = useState('');
  const [ticketDescription, setTicketDescription] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm here to help with any issues or questions during your internship. You can ask me anything or create a support ticket below.",
      timestamp: new Date(),
    },
  ]);

  // In production, fetch from Firebase
  const tickets = [
    {
      id: '1',
      type: 'blocker',
      title: 'Cannot access Firebase console',
      status: 'resolved',
      createdAt: '2025-12-04',
    },
    {
      id: '2',
      type: 'question',
      title: 'How to implement real-time updates?',
      status: 'in-progress',
      createdAt: '2025-12-05',
    },
  ];

  const handleSendMessage = (message: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I understand your concern. Let me help you with that. If this is a blocking issue, please create a support ticket below so our team can assist you directly.",
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  const handleSubmitTicket = () => {
    // In production, save to Firebase
    console.log({ ticketType, ticketTitle, ticketDescription });
    setTicketType('');
    setTicketTitle('');
    setTicketDescription('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'resolved':
        return <Badge variant="success"><CheckCircle className="h-3 w-3 mr-1" />Resolved</Badge>;
      case 'in-progress':
        return <Badge variant="warning"><Clock className="h-3 w-3 mr-1" />In Progress</Badge>;
      default:
        return <Badge variant="secondary">Open</Badge>;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* AI Support Chat */}
      <Card className="lg:row-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            AI Support
          </CardTitle>
          <CardDescription>Get instant help with common issues</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <AIChat
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              placeholder="Describe your issue..."
              showVoiceInput={false}
            />
          </div>
        </CardContent>
      </Card>

      {/* Create Ticket */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Create Support Ticket
          </CardTitle>
          <CardDescription>Log blockers or feedback for admin review</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Ticket Type</Label>
            <Select value={ticketType} onValueChange={setTicketType}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blocker">Blocker</SelectItem>
                <SelectItem value="question">Question</SelectItem>
                <SelectItem value="feedback">Feedback</SelectItem>
                <SelectItem value="bug">Bug Report</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Title</Label>
            <Input
              placeholder="Brief description of the issue"
              value={ticketTitle}
              onChange={(e) => setTicketTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              placeholder="Provide details about your issue..."
              value={ticketDescription}
              onChange={(e) => setTicketDescription(e.target.value)}
              rows={4}
            />
          </div>

          <Button
            className="w-full"
            onClick={handleSubmitTicket}
            disabled={!ticketType || !ticketTitle || !ticketDescription}
          >
            <Send className="mr-2 h-4 w-4" />
            Submit Ticket
          </Button>
        </CardContent>
      </Card>

      {/* My Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>My Tickets</CardTitle>
          <CardDescription>Track your support requests</CardDescription>
        </CardHeader>
        <CardContent>
          {tickets.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No tickets submitted yet
            </p>
          ) : (
            <div className="space-y-3">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium text-sm">{ticket.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {ticket.type} • {ticket.createdAt}
                    </p>
                  </div>
                  {getStatusBadge(ticket.status)}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
