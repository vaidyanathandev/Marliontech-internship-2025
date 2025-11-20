'use client';

import { Play } from 'lucide-react';

export function VideoSection() {
  // YouTube video ID would come from configuration/CMS
  const videoId = 'YOUR_VIDEO_ID'; // Replace with actual CEO message video ID

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Message from the CEO</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our CEO about the vision behind this internship program and
            how you can be part of building transformative assistive technologies.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-muted shadow-2xl">
            {/* YouTube Embed Placeholder - In production, use actual video */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900">
              <div className="text-center text-white">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  <Play className="h-8 w-8" />
                </div>
                <p className="text-lg font-semibold">CEO Message Video</p>
                <p className="text-sm text-white/70">YouTube video will be embedded here</p>
              </div>
            </div>

            {/* Actual YouTube embed would look like this:
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="Message from the CEO"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
