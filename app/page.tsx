import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Users, Trophy, TrendingUp, Phone, Mail } from 'lucide-react';
import { getStats, getAllServices, getAllLocations, getBusinessProfile } from '@/lib/data';

export default function HomePage() {
  const stats = getStats();
  const services = getAllServices();
  const business = getBusinessProfile();
  const locations = getAllLocations();

  // Get high-potential locations for display
  const featuredLocations = locations
    .filter((loc: any) => loc.businessPotential === 'high')
    .slice(0, 12);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 pt-12 pb-24 md:pb-32 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] h-[400px] md:h-[500px] bg-gradient-to-b from-[#C9A690] to-[#A67F68] opacity-90 blur-3xl rounded-[100px] transform rotate-[-5deg]"></div>
          <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[85%] md:w-[75%] h-[400px] bg-gradient-to-tr from-[#8E6E5D] via-[#B58E77] to-[#C9A690] shadow-2xl rounded-3xl z-10 opacity-90"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-col justify-center items-start h-full pt-20 md:pt-32 px-4 md:px-12 text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight max-w-4xl drop-shadow-sm">
            AI-Powered Digital Marketing<br />
            That Grows Your Revenue
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl opacity-95">
            Expert SEO, web development, and AI marketing solutions serving Galway and beyond. {stats.yearsInBusiness} years of proven results.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/quote"
              className="bg-kraft-accent hover:bg-kraft-accent/90 text-white px-8 py-4 rounded-lg text-sm font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
            >
              Get Your Free Quote
            </Link>
            <a
              href="tel:+353891234567"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg text-sm font-medium transition-all border border-white/30 flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              Call Us Now
            </a>
          </div>

          {/* Trust Signals */}
          <div className="mt-12 flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Star className="text-yellow-300" size={20} fill="currentColor" />
              <span>{stats.trustpilotRating}/5 on Trustpilot</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={20} />
              <span>{stats.teamSize} Expert Team</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy size={20} />
              <span>{stats.yearsInBusiness} Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{stats.totalServices}</div>
            <div className="text-sm text-gray-600">AI Marketing Services</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{stats.totalLocations}</div>
            <div className="text-sm text-gray-600">Locations Served</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{stats.teamSize}</div>
            <div className="text-sm text-gray-600">Team Members</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{stats.yearsInBusiness}+</div>
            <div className="text-sm text-gray-600">Years in Business</div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our AI-Powered Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions powered by cutting-edge AI technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service: any) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold group-hover:text-kraft-accent transition-colors">
                  {service.name}
                </h3>
                <ArrowRight className="text-kraft-accent opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
              </div>
              <p className="text-sm text-gray-600 mb-4">{service.description}</p>
              <span className="text-xs uppercase tracking-wide text-kraft-accent font-medium">
                {service.category}
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven Results</h2>
            <p className="text-lg text-gray-600">Real success stories from our clients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.caseStudies.map((study: any, index: number) => (
              <div key={index} className="bg-kraft-cream p-6 rounded-xl">
                <TrendingUp className="text-kraft-accent mb-4" size={32} />
                <h3 className="font-semibold mb-2">{study.client}</h3>
                <div className="text-2xl font-bold text-kraft-accent mb-2">{study.result}</div>
                <p className="text-sm text-gray-600">{study.service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Serving Galway & Beyond</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional digital marketing services across {stats.totalLocations} locations in the Galway region
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredLocations.map((location: any) => (
            <Link
              key={location.id}
              href={`/locations/${location.slug}`}
              className="bg-white p-4 rounded-lg text-center hover:shadow-lg transition-shadow border border-gray-100"
            >
              <h3 className="font-semibold text-kraft-brown hover:text-kraft-accent transition-colors">
                {location.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">{location.distanceFromMain.value}km from Galway</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
          >
            View All Locations
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-kraft-brown text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <div className="flex items-center justify-center gap-2 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
              <span className="ml-2 text-white">{stats.trustpilotRating}/5 on Trustpilot</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {business.reviews.testimonials.slice(0, 3).map((testimonial: any, index: number) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm mb-4 opacity-90">{testimonial.text}</p>
                <p className="text-sm font-semibold">{testimonial.author}</p>
                <p className="text-xs opacity-70">{testimonial.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Get a free consultation and discover how AI-powered marketing can transform your results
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
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
