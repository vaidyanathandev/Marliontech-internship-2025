import Link from 'next/link';
import { Button } from '@marlion/ui';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-purple-200/50 blur-3xl dark:bg-purple-900/30" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-900/30" />
      </div>

      <div className="container relative py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
            <Sparkles className="mr-2 h-4 w-4 text-primary" />
            <span>Winter Internship 2025</span>
          </div>

          {/* Main heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Launch Your Career in
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {' '}
              Cutting-Edge Tech
            </span>
          </h1>

          {/* Subheading */}
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            Join Marlion Technologies for an immersive internship experience in
            AR/VR, Full Stack Development, Agentic AI, and Data Science.
            Build assistive technologies for neurodiverse children.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="xl" variant="gradient" className="w-full sm:w-auto">
                Register Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="#streams">
              <Button size="xl" variant="outline" className="w-full sm:w-auto">
                Explore Topics
              </Button>
            </Link>
          </div>

          {/* Key highlights */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Free Internship', value: 'No Fees' },
              { label: 'Duration', value: '2-12 Weeks' },
              { label: 'Streams', value: '4 Domains' },
              { label: 'Certificate', value: 'QR Verified' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border bg-background/80 p-4 backdrop-blur">
                <p className="text-2xl font-bold text-primary">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
