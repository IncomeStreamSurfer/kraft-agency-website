import Link from 'next/link';
import { Phone, Mail, MapPin, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-kraft-brown text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">KRAFT AGENCY</h3>
            <p className="text-gray-300 text-sm mb-4">
              AI-powered digital marketing agency crafting strategies that grow your revenue.
            </p>
            <div className="flex gap-4">
              <a
                href="https://ie.linkedin.com/company/kraft-web-agency"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-kraft-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.facebook.com/kraftagencylimited/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-kraft-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/ai-seo-optimization" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  AI SEO Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/ai-content-marketing" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  AI Content Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/chatbot-development" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Chatbot Development
                </Link>
              </li>
              <li>
                <Link href="/services/ai-website-development" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/local-seo-ireland" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  Local SEO Ireland
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-kraft-accent" />
                <span className="text-gray-300">Galway, Galway H91 FR3W, Ireland</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0 text-kraft-accent" />
                <a href="tel:+353891234567" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  +353 89 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0 text-kraft-accent" />
                <a href="mailto:hello@kraftagency.ie" className="text-gray-300 hover:text-kraft-accent transition-colors">
                  hello@kraftagency.ie
                </a>
              </li>
            </ul>
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-medium text-gray-300 mb-1">Business Hours:</p>
              <p>Monday - Friday: 9am - 6pm</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            © {currentYear} Kraft Agency. All rights reserved. | Company No. 681636
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-kraft-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-kraft-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center gap-2">
            🌳 Environmental Commitment: 1 tree planted daily per customer via OneTreePlanted.org
          </p>
        </div>
      </div>
    </footer>
  );
}
