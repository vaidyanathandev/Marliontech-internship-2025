'use client';

import { INTERNSHIP_STREAMS } from '@marlion/config';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Badge } from '@marlion/ui';
import { Glasses, Code, Bot, Brain, Play, CheckCircle } from 'lucide-react';

const iconMap = {
  Glasses: Glasses,
  Code: Code,
  Bot: Bot,
  Brain: Brain,
};

export function StreamsSection() {
  return (
    <section id="streams" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Stream</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer four cutting-edge domains for you to explore and master.
            Click on each stream to learn more about what you'll experience.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {INTERNSHIP_STREAMS.map((stream) => {
              const IconComponent = iconMap[stream.icon as keyof typeof iconMap];

              return (
                <AccordionItem
                  key={stream.id}
                  value={stream.id}
                  className="border rounded-xl px-6 overflow-hidden"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${stream.color}20` }}
                      >
                        <IconComponent className="h-6 w-6" style={{ color: stream.color }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{stream.name}</h3>
                        <p className="text-sm text-muted-foreground">{stream.description}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="space-y-6">
                      {/* Video Placeholder */}
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                        <div
                          className="absolute inset-0 flex items-center justify-center"
                          style={{
                            background: `linear-gradient(135deg, ${stream.color}40, ${stream.color}20)`,
                          }}
                        >
                          <div className="text-center">
                            <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                              <Play className="h-6 w-6 text-white" />
                            </div>
                            <p className="text-sm font-medium text-white">
                              Watch: What to expect in {stream.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Topics covered */}
                      <div>
                        <h4 className="font-semibold mb-3">Topics Covered</h4>
                        <div className="flex flex-wrap gap-2">
                          {stream.topics.map((topic) => (
                            <Badge key={topic} variant="secondary" className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
