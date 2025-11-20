import { APP_CONFIG } from '@marlion/config';
import { Button } from '@marlion/ui';
import { Mail, Phone, MapPin, ExternalLink, Clock } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have questions or need assistance? Reach out to us through any of
            the channels below or visit our office during working hours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="rounded-xl border bg-card p-6">
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${APP_CONFIG.contact.email}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">{APP_CONFIG.contact.email}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${APP_CONFIG.contact.phone}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">{APP_CONFIG.contact.phone}</p>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Office Hours</p>
                      <p className="font-medium">
                        {APP_CONFIG.officeHours.start} - {APP_CONFIG.officeHours.end}
                      </p>
                      <p className="text-xs text-muted-foreground">Monday - Saturday</p>
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t">
                <a
                  href={APP_CONFIG.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full">
                    Visit Corporate Site
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Map and Address */}
          <div className="rounded-xl border bg-card overflow-hidden">
            {/* Map Embed */}
            <div className="aspect-video bg-muted relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.3089!2d78.1234!3d9.9234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnMjQuMiJOIDc4wrAwNyczMi40IkU!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>

            {/* Address */}
            <div className="p-4">
              <a
                href={APP_CONFIG.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Office Address</p>
                  <p className="text-sm font-medium text-foreground">
                    {APP_CONFIG.contact.address}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
