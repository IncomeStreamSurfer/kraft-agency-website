import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Check, ArrowRight } from 'lucide-react';
import { getAllServicePages, getServicePage } from '@/lib/data';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ service: string; location: string }>;
};

export async function generateStaticParams() {
  const pages = getAllServicePages();
  return pages.map((page) => ({
    service: page.serviceSlug,
    location: page.locationSlug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, location } = await params;
  const page = getServicePage(service, location);

  if (!page) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: page.pageTitle,
    description: page.metaDescription,
    keywords: [...page.keywords, ...page.localKeywords].join(', '),
    openGraph: {
      title: page.pageTitle,
      description: page.metaDescription,
      images: [page.images.heroImage.url],
      type: 'website',
    },
  };
}

export default async function ServiceLocationPage({ params }: Props) {
  const { service, location } = await params;
  const page = getServicePage(service, location);

  if (!page) {
    notFound();
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[500px] md:h-[600px]">
        <Image
          src={page.images.heroImage.url}
          alt={page.images.heroImage.alt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-kraft-brown/90 to-kraft-brown/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{page.heroHeadline}</h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">{page.heroSubheadline}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${page.ctaPhone}`}
                className="bg-kraft-accent hover:bg-kraft-accent/90 text-white px-8 py-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                {page.ctaText}
              </a>
              <Link
                href="/contact"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors text-center"
              >
                {page.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Description */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6">{page.h2Headings[0]}</h2>
              <div className="prose prose-lg max-w-none">
                {page.description.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Benefits */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6">{page.h2Headings[1]}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {page.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="text-kraft-accent flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Process */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6">{page.h2Headings[2]}</h2>
              <div className="space-y-6">
                {page.process.map((step) => (
                  <div key={step.step} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-start gap-4">
                      <div className="bg-kraft-accent text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-gray-700">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Gallery */}
            {page.images.gallery.length > 0 && (
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6">Our Work</h2>
                <div className="grid grid-cols-2 gap-4">
                  {page.images.gallery.map((image, index) => (
                    <div key={index} className="relative h-64 rounded-xl overflow-hidden">
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ */}
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6">{page.h2Headings[4]}</h2>
              <div className="space-y-4">
                {page.faq.map((item, index) => (
                  <details
                    key={index}
                    className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm group"
                  >
                    <summary className="font-semibold text-lg cursor-pointer list-none flex justify-between items-center">
                      {item.question}
                      <ArrowRight className="text-kraft-accent group-open:rotate-90 transition-transform" size={20} />
                    </summary>
                    <p className="mt-4 text-gray-700">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              {/* Contact Card */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
                <div className="space-y-4">
                  <a
                    href={`tel:${page.ctaPhone}`}
                    className="flex items-center gap-3 text-gray-700 hover:text-kraft-accent transition-colors"
                  >
                    <Phone size={20} className="text-kraft-accent" />
                    <span>{page.ctaPhone}</span>
                  </a>
                  <a
                    href="mailto:hello@kraftagency.ie"
                    className="flex items-center gap-3 text-gray-700 hover:text-kraft-accent transition-colors"
                  >
                    <Mail size={20} className="text-kraft-accent" />
                    <span>hello@kraftagency.ie</span>
                  </a>
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin size={20} className="text-kraft-accent flex-shrink-0 mt-1" />
                    <span>{page.serviceArea}</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    href="/quote"
                    className="block w-full bg-kraft-accent text-white text-center px-6 py-3 rounded-lg hover:bg-kraft-accent/90 transition-colors font-medium"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>

              {/* Service Details */}
              <div className="bg-kraft-cream p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-4">Service Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-kraft-brown">Service Area:</p>
                    <p className="text-gray-700">{page.serviceArea}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-kraft-brown">Availability:</p>
                    <p className="text-gray-700">{page.availability}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-kraft-brown">Experience:</p>
                    <p className="text-gray-700">{page.yearsExperience}</p>
                  </div>
                </div>
              </div>

              {/* Qualifications */}
              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Our Credentials</h3>
                <ul className="space-y-2 text-sm">
                  {page.qualifications.map((qual, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="text-kraft-accent flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-gray-700">{qual}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Guarantees */}
              <div className="bg-kraft-accent/10 p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-4 text-kraft-brown">Our Guarantees</h3>
                <ul className="space-y-2 text-sm">
                  {page.guarantees.map((guarantee, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Check className="text-kraft-accent flex-shrink-0 mt-0.5" size={16} />
                      <span className="text-gray-700">{guarantee}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing Info */}
              {page.pricingInfo && (
                <div className="bg-white p-6 rounded-xl border border-gray-100">
                  <h3 className="text-lg font-bold mb-3">Pricing</h3>
                  <p className="text-sm text-gray-700">{page.pricingInfo}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{page.h2Headings[5]}</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact Kraft Agency today for expert {page.service} in {page.location}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${page.ctaPhone}`}
              className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              {page.ctaText}
            </a>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors"
            >
              {page.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
