import Link from 'next/link';
import { Users, Award, TrendingUp, Heart, ArrowRight } from 'lucide-react';
import { getBusinessProfile } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Kraft Agency - AI Digital Marketing Experts in Galway Since 2016',
  description: 'Founded in 2016, Kraft Agency is an AI-powered digital marketing agency in Galway, Ireland. Meet our team of 20+ specialists delivering proven results.',
  keywords: 'about Kraft Agency, digital marketing Galway, SEO agency Ireland, marketing team',
};

export default function AboutPage() {
  const business = getBusinessProfile();

  return (
    <main>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Crafting Digital Excellence Since 2016
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {business.about.story}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{business.stats.yearsInBusiness}</div>
            <div className="text-sm text-gray-600">Years in Business</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{business.stats.teamSize}</div>
            <div className="text-sm text-gray-600">Team Members</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">{business.stats.trustpilotRating}</div>
            <div className="text-sm text-gray-600">Trustpilot Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-kraft-accent mb-2">915+</div>
            <div className="text-sm text-gray-600">LinkedIn Followers</div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Mission & Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-kraft-accent">Our Mission</h3>
              <p className="text-gray-700">
                {business.values.mission}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-kraft-accent">Our Vision</h3>
              <p className="text-gray-700">
                {business.values.vision}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {business.values.coreValues.map((value: string, index: number) => {
              const [title, description] = value.split(' - ');
              return (
                <div key={index} className="bg-kraft-cream p-6 rounded-xl">
                  <h4 className="font-semibold mb-2 text-kraft-brown">{title}</h4>
                  <p className="text-sm text-gray-700">{description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Organic First Approach</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-kraft-accent text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold mb-3">{business.process.step1.title}</h3>
            <p className="text-gray-700">{business.process.step1.description}</p>
          </div>
          <div className="text-center">
            <div className="bg-kraft-accent text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold mb-3">{business.process.step2.title}</h3>
            <p className="text-gray-700">{business.process.step2.description}</p>
          </div>
          <div className="text-center">
            <div className="bg-kraft-accent text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold mb-3">{business.process.step3.title}</h3>
            <p className="text-gray-700">{business.process.step3.description}</p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-kraft-brown text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Proven Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.caseStudies.map((study: any, index: number) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <TrendingUp className="text-kraft-accent mb-4" size={32} />
                <h3 className="font-semibold mb-2">{study.client}</h3>
                <div className="text-2xl font-bold text-kraft-accent mb-2">{study.result}</div>
                <p className="text-sm opacity-90">{study.service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {business.team
            .filter((member: any) => ['CEO', 'Chief'].some(keyword => member.role.includes(keyword)))
            .map((member: any, index: number) => (
              <div key={index} className="bg-white p-6 rounded-xl text-center shadow-sm border border-gray-100">
                <div className="w-20 h-20 bg-kraft-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-kraft-accent" size={32} />
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-kraft-accent mb-2">{member.role}</p>
                <p className="text-xs text-gray-600">{member.specialization}</p>
              </div>
            ))}
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Plus {business.team.length - 4} more talented specialists on our team
          </p>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Award className="text-kraft-accent" size={24} />
                Certifications
              </h3>
              <ul className="space-y-2">
                {business.qualifications.certifications.map((cert: string, index: number) => (
                  <li key={index} className="text-gray-700 flex items-start gap-2">
                    <span className="text-kraft-accent">•</span>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="text-kraft-accent" size={24} />
                Specializations
              </h3>
              <ul className="space-y-2">
                {business.qualifications.specializations.map((spec: string, index: number) => (
                  <li key={index} className="text-gray-700 flex items-start gap-2">
                    <span className="text-kraft-accent">•</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Heart className="text-kraft-accent" size={24} />
                Guarantees
              </h3>
              <ul className="space-y-2">
                {business.qualifications.guarantees.map((guarantee: string, index: number) => (
                  <li key={index} className="text-gray-700 flex items-start gap-2">
                    <span className="text-kraft-accent">•</span>
                    {guarantee}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Commitment */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-green-50 p-12 rounded-2xl text-center">
          <div className="text-6xl mb-4">🌳</div>
          <h2 className="text-3xl font-bold mb-4">Environmental Commitment</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We plant 1 tree daily per customer through OneTreePlanted.org. Our commitment to sustainability
            means your success helps reforest our planet.
          </p>
        </div>
      </section>

      {/* Company Info */}
      <section className="bg-kraft-cream py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">Company Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="font-semibold mb-2">Founded</p>
              <p className="text-gray-700">{business.established}</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Company Type</p>
              <p className="text-gray-700">{business.about.companyType}</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Company Number</p>
              <p className="text-gray-700">{business.about.companyNumber}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-kraft-accent to-kraft-darkTan text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Work with Us?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join the businesses we've helped achieve remarkable growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-white text-kraft-accent px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Request a Quote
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
