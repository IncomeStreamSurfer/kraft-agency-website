'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    additionalServices: [] as string[],
    location: '',
    budget: '',
    urgency: 'flexible',
    projectScope: '',
    currentWebsite: '',
    industryType: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to submit request. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (service: string) => {
    const current = formData.additionalServices;
    const updated = current.includes(service)
      ? current.filter(s => s !== service)
      : [...current, service];
    setFormData({ ...formData, additionalServices: updated });
  };

  if (status === 'success') {
    return (
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
          <div className="text-6xl mb-6">✅</div>
          <h1 className="text-3xl font-bold mb-4">Quote Request Received!</h1>
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your quote request. Our team will review your requirements and contact you
            within 24 hours with a detailed proposal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/services"
              className="bg-kraft-cream text-kraft-brown px-8 py-4 rounded-lg hover:bg-kraft-tan transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-kraft-accent hover:text-kraft-accent/80 mb-8">
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Request a Free Quote</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Tell us about your project and we'll provide a detailed proposal with pricing
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        {status === 'error' && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact Information */}
          <div>
            <h2 className="text-xl font-bold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Service Selection */}
          <div>
            <h2 className="text-xl font-bold mb-4">Services Required</h2>
            <div>
              <label htmlFor="service" className="block text-sm font-medium mb-2">
                Primary Service *
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
              >
                <option value="">Select a primary service</option>
                <option value="AI SEO Optimization">AI SEO Optimization</option>
                <option value="AI Content Marketing">AI Content Marketing</option>
                <option value="Website Development">Website Development</option>
                <option value="Chatbot Development">Chatbot Development</option>
                <option value="Local SEO">Local SEO Ireland</option>
                <option value="Social Media Marketing">Social Media Marketing</option>
                <option value="PPC Management">PPC Management</option>
                <option value="Technical SEO">Technical SEO Audits</option>
                <option value="Marketing Automation">Marketing Automation</option>
              </select>
            </div>
          </div>

          {/* Project Details */}
          <div>
            <h2 className="text-xl font-bold mb-4">Project Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="location" className="block text-sm font-medium mb-2">
                  Your Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g., Galway City"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium mb-2">
                  Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                >
                  <option value="">Select budget range</option>
                  <option value="under-2500">Under €2,500</option>
                  <option value="2500-5000">€2,500 - €5,000</option>
                  <option value="5000-10000">€5,000 - €10,000</option>
                  <option value="10000-25000">€10,000 - €25,000</option>
                  <option value="25000-plus">€25,000+</option>
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>

              <div>
                <label htmlFor="urgency" className="block text-sm font-medium mb-2">
                  Project Urgency
                </label>
                <select
                  id="urgency"
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                >
                  <option value="flexible">Flexible timeline</option>
                  <option value="this-month">Within this month</option>
                  <option value="this-week">Within this week</option>
                  <option value="immediate">Immediate/Urgent</option>
                </select>
              </div>

              <div>
                <label htmlFor="industryType" className="block text-sm font-medium mb-2">
                  Industry/Business Type
                </label>
                <input
                  type="text"
                  id="industryType"
                  name="industryType"
                  value={formData.industryType}
                  onChange={handleChange}
                  placeholder="e.g., E-commerce, Restaurant, SaaS"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="currentWebsite" className="block text-sm font-medium mb-2">
                  Current Website (if applicable)
                </label>
                <input
                  type="url"
                  id="currentWebsite"
                  name="currentWebsite"
                  value={formData.currentWebsite}
                  onChange={handleChange}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="projectScope" className="block text-sm font-medium mb-2">
                  Project Description *
                </label>
                <textarea
                  id="projectScope"
                  name="projectScope"
                  value={formData.projectScope}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kraft-accent focus:border-transparent"
                  placeholder="Tell us about your project goals, challenges, and what you hope to achieve..."
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-kraft-accent text-white px-8 py-4 rounded-lg font-medium hover:bg-kraft-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {status === 'loading' ? (
              'Submitting...'
            ) : (
              <>
                <Send size={20} />
                Request Quote
              </>
            )}
          </button>

          <p className="text-sm text-gray-600 text-center">
            We respect your privacy and will never share your information. You'll receive a response within 24 hours.
          </p>
        </form>
      </div>
    </main>
  );
}
