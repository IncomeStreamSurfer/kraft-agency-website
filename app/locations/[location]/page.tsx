import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { getAllLocations, getLocationBySlug, getServicePagesByLocation } from '@/lib/data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ location: string }>;
};

export async function generateStaticParams() {
  const locations = getAllLocations();
  return locations.map((location: any) => ({
    location: location.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location: locationSlug } = await params;
  const location = getLocationBySlug(locationSlug);

  if (!location) {
    return {
      title: 'Location Not Found',
    };
  }

  return {
    title: `Digital Marketing Services in ${location.name}, Galway | Kraft Agency`,
    description: `Expert AI digital marketing, SEO, and web design services in ${location.name}, County Galway. Local expertise, proven results. Contact Kraft Agency today.`,
    keywords: `digital marketing ${location.name}, SEO ${location.name}, web design ${location.name}, marketing agency Galway`,
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { location: locationSlug } = await params;
  const location = getLocationBySlug(locationSlug);

  if (!location) {
    notFound();
  }

  const servicePages = getServicePagesByLocation(locationSlug);

  // Group services by unique service name
  const uniqueServices = servicePages.reduce((acc: any[], page) => {
    if (!acc.find(s => s.serviceSlug === page.serviceSlug)) {
      acc.push({
        serviceSlug: page.serviceSlug,
        service: page.service,
        shortDescription: page.shortDescription,
        page: page,
      });
    }
    return acc;
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="mb-16">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Link href="/locations" className="hover:text-kraft-accent">Locations</Link>
          <span>/</span>
          <span>{location.name}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Digital Marketing Services in {location.name}
        </h1>

        <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-kraft-accent" />
            <span>{location.county}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-kraft-accent" />
            <span>{location.distanceFromMain.value}km from Galway City</span>
          </div>
          {location.population && (
            <div className="flex items-center gap-2">
              <span className="text-kraft-accent">Population:</span>
              <span>{location.population}</span>
            </div>
          )}
        </div>

        <p className="text-lg text-gray-600 max-w-3xl">
          Kraft Agency provides expert AI-powered digital marketing services to businesses in {location.name}.
          With {servicePages.length > 0 ? uniqueServices.length : '12'} specialized services available, we help local businesses
          grow through strategic SEO, web development, and innovative marketing solutions.
        </p>
      </div>

      {/* Services Available */}
      {uniqueServices.length > 0 ? (
        <>
          <h2 className="text-2xl font-bold mb-8">
            Our Services in {location.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {uniqueServices.map((service) => (
              <Link
                key={service.serviceSlug}
                href={`/services/${service.serviceSlug}/${locationSlug}`}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-kraft-accent transition-colors">
                    {service.service}
                  </h3>
                  <ArrowRight className="text-kraft-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" size={20} />
                </div>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-kraft-cream p-12 rounded-xl text-center mb-16">
          <h2 className="text-2xl font-bold mb-4">All Services Available</h2>
          <p className="text-gray-600 mb-8">
            We provide all our digital marketing services to businesses in {location.name}.
            Contact us to discuss your specific needs.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      )}

      {/* Why Choose Us for Location */}
      <section className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 mb-16">
        <h2 className="text-2xl font-bold mb-8">
          Why Choose Kraft Agency in {location.name}?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-3 text-kraft-accent">Local Expertise</h3>
            <p className="text-gray-700">
              We understand the {location.name} market and know how to help local businesses succeed online.
              Our team has extensive experience serving businesses across County Galway.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-kraft-accent">Proven Results</h3>
            <p className="text-gray-700">
              9 years of delivering measurable results including 44% revenue increases and 237% traffic growth
              for our clients across Ireland.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-kraft-accent">AI-Powered Solutions</h3>
            <p className="text-gray-700">
              We leverage the latest AI technology to give {location.name} businesses a competitive advantage
              in search engines and digital marketing.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-kraft-accent">Dedicated Support</h3>
            <p className="text-gray-700">
              Every client gets a dedicated account manager and on-demand support. We're here when you need us,
              whether you're in {location.name} or anywhere in Ireland.
            </p>
          </div>
        </div>
      </section>

      {/* Service Area Info */}
      {location.distanceFromMain.value <= 15 && (
        <section className="bg-kraft-accent/10 p-8 rounded-xl mb-16">
          <h2 className="text-xl font-bold mb-4">Convenient Location</h2>
          <p className="text-gray-700">
            Located just {location.distanceFromMain.value}km from Galway City, {location.name} is in our core
            service area. We can provide in-person consultations, on-site visits, and rapid response when needed.
          </p>
        </section>
      )}

      {/* CTA */}
      <div className="bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Grow Your {location.name} Business?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Get a free consultation and discover how we can help your business succeed online
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/quote"
            className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Request a Free Quote
          </Link>
          <a
            href="tel:+353891234567"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            Call Us Now
          </a>
        </div>
      </div>

      {/* Nearby Locations */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Nearby Locations We Serve</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {getAllLocations()
            .filter((loc: any) =>
              loc.id !== location.id &&
              Math.abs(loc.distanceFromMain.value - location.distanceFromMain.value) <= 15
            )
            .slice(0, 8)
            .map((loc: any) => (
              <Link
                key={loc.id}
                href={`/locations/${loc.slug}`}
                className="bg-white p-4 rounded-lg text-center hover:shadow-lg transition-shadow border border-gray-100"
              >
                <h3 className="font-semibold text-kraft-brown hover:text-kraft-accent transition-colors">
                  {loc.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{loc.distanceFromMain.value}km</p>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
