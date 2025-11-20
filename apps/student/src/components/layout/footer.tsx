import Link from 'next/link';
import { APP_CONFIG } from '@marlion/config';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
                <span className="text-lg font-bold text-white">M</span>
              </div>
              <span className="font-bold">Marlion Technologies</span>
            </div>
            <p className="text-sm text-muted-foreground">
              An AI and XR company building the future of assistive technologies
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#streams" className="text-muted-foreground hover:text-primary">
                  Internship Streams
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-muted-foreground hover:text-primary">
                  Register Now
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary">
                  Student Login
                </Link>
              </li>
              <li>
                <a
                  href={APP_CONFIG.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary inline-flex items-center"
                >
                  Corporate Site
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  className="text-muted-foreground hover:text-primary inline-flex items-center"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {APP_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${APP_CONFIG.contact.phone}`}
                  className="text-muted-foreground hover:text-primary inline-flex items-center"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  {APP_CONFIG.contact.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-semibold mb-4">Office</h3>
            <a
              href={APP_CONFIG.contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary inline-flex items-start"
            >
              <MapPin className="mr-2 h-4 w-4 mt-0.5 shrink-0" />
              <span>{APP_CONFIG.contact.address}</span>
            </a>
            <p className="mt-2 text-xs text-muted-foreground">
              Office Hours: {APP_CONFIG.officeHours.start} - {APP_CONFIG.officeHours.end}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Marlion Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
