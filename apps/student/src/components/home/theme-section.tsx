import { APP_CONFIG } from '@marlion/config';
import { Heart, Brain, Users, Lightbulb } from 'lucide-react';

export function ThemeSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Winter Internship 2025 Theme</h2>
          <div className="inline-flex items-center rounded-full bg-primary/10 px-6 py-2 text-primary">
            <Heart className="mr-2 h-5 w-5" />
            <span className="font-semibold">{APP_CONFIG.theme}</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground text-center mb-12">
            This winter, we're focusing on creating technology that makes a real difference.
            You'll work on projects that help neurodiverse children learn, communicate, and
            thrive through innovative assistive technologies and Individualized Education Programs (IEP).
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-background border">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30 mb-4">
                <Brain className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Assistive Technology</h3>
              <p className="text-sm text-muted-foreground">
                Build AR/VR experiences, AI assistants, and apps that support learning differences
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-background border">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">IEP Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Create tools to help educators design and track individualized learning plans
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-background border">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                <Lightbulb className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Real Impact</h3>
              <p className="text-sm text-muted-foreground">
                Your work will directly help children and families in their educational journey
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
