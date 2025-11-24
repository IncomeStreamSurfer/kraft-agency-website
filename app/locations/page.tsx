import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { getAllLocations, getServicePagesByLocation } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Marketing Services in 48 Galway Locations | Kraft Agency',
  description: 'Expert AI digital marketing services across 48 locations in Galway and surrounding areas. SEO, web design, and marketing solutions near you.',
  keywords: 'digital marketing Galway, SEO services near me, web design Galway locations, local marketing',
};

export default function LocationsPage() {
  const allLocations = getAllLocations();

  // Group locations by type
  const locationsByType = allLocations.reduce((acc: any, location: any) => {
    if (!acc[location.type]) {
      acc[location.type] = [];
    }
    acc[location.type].push(location);
    return acc;
  }, {});

  // Sort types by importance
  const typeOrder = ['city', 'town', 'suburb', 'village', 'area'];
  const sortedTypes = Object.keys(locationsByType).sort((a, b) => {
    return typeOrder.indexOf(a) - typeOrder.indexOf(b);
  });

  // Get page count for each location
  const locationPageCounts = allLocations.map((loc: any) => {
    const pages = getServicePagesByLocation(loc.slug);
    return {
      ...loc,
      pageCount: pages.length,
    };
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Serving 48 Locations Across Galway
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Professional AI-powered digital marketing services throughout the Galway region. From Galway City
          to Clifden, we help businesses grow with expert SEO, web development, and marketing solutions.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        <div className="bg-white p-6 rounded-xl text-center border border-gray-100">
          <div className="text-3xl font-bold text-kraft-accent mb-2">48</div>
          <div className="text-sm text-gray-600">Locations Served</div>
        </div>
        <div className="bg-white p-6 rounded-xl text-center border border-gray-100">
          <div className="text-3xl font-bold text-kraft-accent mb-2">60km</div>
          <div className="text-sm text-gray-600">Service Radius</div>
        </div>
        <div className="bg-white p-6 rounded-xl text-center border border-gray-100">
          <div className="text-3xl font-bold text-kraft-accent mb-2">12</div>
          <div className="text-sm text-gray-600">Services Available</div>
        </div>
        <div className="bg-white p-6 rounded-xl text-center border border-gray-100">
          <div className="text-3xl font-bold text-kraft-accent mb-2">9+</div>
          <div className="text-sm text-gray-600">Years Experience</div>
        </div>
      </div>

      {/* Locations by Type */}
      {sortedTypes.map((type) => (
        <section key={type} className="mb-16">
          <h2 className="text-2xl font-bold mb-6 capitalize flex items-center gap-2">
            <MapPin className="text-kraft-accent" size={24} />
            {type === 'area' ? 'Business Areas' : `${type}s`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {locationsByType[type]
              .sort((a: any, b: any) => a.name.localeCompare(b.name))
              .map((location: any) => {
                const locationWithCount = locationPageCounts.find((l: any) => l.id === location.id);
                const hasPages = locationWithCount && locationWithCount.pageCount > 0;

                return (
                  <Link
                    key={location.id}
                    href={`/locations/${location.slug}`}
                    className="bg-white p-4 rounded-lg hover:shadow-xl transition-all border border-gray-100 group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-kraft-brown group-hover:text-kraft-accent transition-colors">
                        {location.name}
                      </h3>
                      <ArrowRight className="text-kraft-accent opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" size={16} />
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {location.distanceFromMain.value}km from Galway
                    </p>
                    {hasPages && (
                      <p className="text-xs text-kraft-accent font-medium">
                        {locationWithCount.pageCount} services available
                      </p>
                    )}
                    {location.population && (
                      <p className="text-xs text-gray-400 mt-1">Pop: {location.population}</p>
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
          Don't See Your Location?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          We serve businesses throughout Ireland. Contact us to discuss your specific location and needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Contact Us
          </Link>
          <a
            href="tel:+353891234567"
            className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors"
          >
            Call Now
          </a>
        </div>
      </div>
    </main>
  );
}
