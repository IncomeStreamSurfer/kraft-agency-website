import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllServices, getAvailableServices } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Digital Marketing Services Galway | SEO, Web Design & More - Kraft Agency',
  description: '12 AI-powered digital marketing services in Galway. Expert SEO, web development, social media marketing, chatbots, and more. Get results with Kraft Agency.',
  keywords: 'digital marketing services Galway, SEO services, web design, AI marketing, social media marketing',
};

export default function ServicesPage() {
  const allServices = getAllServices();
  const availableServices = getAvailableServices();

  // Group services by category
  const servicesByCategory = allServices.reduce((acc: any, service: any) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {});

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          AI-Powered Digital Marketing Services
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Comprehensive marketing solutions designed to grow your business. From AI SEO to chatbot development,
          we combine cutting-edge technology with proven strategies to deliver measurable results across
          Galway and beyond.
        </p>
      </div>

      {/* Services by Category */}
      {Object.keys(servicesByCategory).map((category) => (
        <section key={category} className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-kraft-accent">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesByCategory[category].map((service: any) => {
              const availableService = availableServices.find((s: any) => s.slug === service.slug);

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold group-hover:text-kraft-accent transition-colors">
                      {service.name}
                    </h3>
                    <ArrowRight className="text-kraft-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" size={20} />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                  {availableService && (
                    <span className="text-xs text-kraft-accent font-medium">
                      Available in {availableService.count} locations
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      {/* CTA */}
      <div className="mt-16 bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Not Sure Which Service You Need?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Get a free consultation and we'll create a custom strategy for your business
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Request a Free Quote
          </Link>
          <Link
            href="/contact"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors"
          >
            Schedule a Call
          </Link>
        </div>
      </div>
    </main>
  );
}
