import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { getAllServices, getServicePagesByService } from '@/lib/data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ service: string }>;
};

export async function generateStaticParams() {
  const services = getAllServices();
  return services.map((service: any) => ({
    service: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const services = getAllServices();
  const service = services.find((s: any) => s.slug === serviceSlug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.name} Services in Galway | Kraft Agency`,
    description: `Expert ${service.name} services across Galway and surrounding areas. ${service.description} Contact Kraft Agency today.`,
    keywords: `${service.name}, ${service.name} Galway, ${service.category}, digital marketing`,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { service: serviceSlug } = await params;
  const services = getAllServices();
  const service = services.find((s: any) => s.slug === serviceSlug);

  if (!service) {
    notFound();
  }

  const servicePages = getServicePagesByService(serviceSlug);

  // Sort by location name
  const sortedPages = servicePages.sort((a, b) => a.location.localeCompare(b.location));

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="mb-16">
        <div className="inline-block bg-kraft-accent/10 text-kraft-accent px-4 py-1 rounded-full text-sm font-medium mb-4">
          {service.category}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.name}</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          {service.description}
        </p>

        {servicePages.length > 0 && (
          <div className="mt-8">
            <p className="text-sm text-gray-600">
              Available in <span className="font-bold text-kraft-accent">{servicePages.length}</span> locations
              across the Galway region
            </p>
          </div>
        )}
      </div>

      {/* Locations Grid */}
      {servicePages.length > 0 ? (
        <>
          <h2 className="text-2xl font-bold mb-8">Choose Your Location</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedPages.map((page) => (
              <Link
                key={page.id}
                href={`/services/${page.serviceSlug}/${page.locationSlug}`}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-kraft-accent transition-colors mb-2">
                      {page.location}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {page.shortDescription}
                    </p>
                  </div>
                  <ArrowRight className="text-kraft-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2" size={20} />
                </div>
                <div className="mt-4 flex items-center text-xs text-gray-500">
                  <MapPin size={14} className="mr-1" />
                  <span>{page.serviceArea}</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-kraft-cream p-12 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">Service Available on Request</h2>
          <p className="text-gray-600 mb-8">
            We provide {service.name} services across all Galway locations. Contact us to discuss your specific needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      )}

      {/* CTA */}
      <div className="mt-16 bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Get Started with {service.name}?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Request a free quote and discover how we can help your business grow
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Get Your Free Quote
          </Link>
          <a
            href="tel:+353891234567"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors"
          >
            Call Us Now
          </a>
        </div>
      </div>
    </main>
  );
}
