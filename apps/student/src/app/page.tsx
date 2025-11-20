import { HeroSection } from '@/components/home/hero-section';
import { CountdownSection } from '@/components/home/countdown-section';
import { VideoSection } from '@/components/home/video-section';
import { ThemeSection } from '@/components/home/theme-section';
import { StreamsSection } from '@/components/home/streams-section';
import { AskAISection } from '@/components/home/ask-ai-section';
import { ContactSection } from '@/components/home/contact-section';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CountdownSection />
        <VideoSection />
        <ThemeSection />
        <StreamsSection />
        <AskAISection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
