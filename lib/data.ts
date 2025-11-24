import businessProfile from '../data/business-profile.json';
import locations from '../data/locations.json';
import serviceSchema from '../data/service-schema-template.json';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

export interface ServicePage {
  id: string;
  service: string;
  serviceSlug: string;
  location: string;
  locationSlug: string;
  pageTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  description: string;
  shortDescription: string;
  benefits: string[];
  process: Array<{
    step: number;
    title: string;
    description: string;
  }>;
  pricingInfo: string;
  serviceArea: string;
  availability: string;
  qualifications: string[];
  yearsExperience: string;
  guarantees: string[];
  emergencyAvailable: boolean;
  images: {
    heroImage: {
      url: string;
      alt: string;
      caption: string;
    };
    gallery: Array<{
      url: string;
      alt: string;
      caption: string;
    }>;
  };
  h2Headings: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
  keywords: string[];
  localKeywords: string[];
  ctaPhone: string;
  ctaText: string;
  ctaSecondary: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  type: string;
  distanceFromMain: {
    value: number;
    unit: string;
  };
  county: string;
  businessPotential: string;
  population?: string;
  urbanRural?: string;
  notes?: string;
}

export function getBusinessProfile() {
  return businessProfile;
}

export function getAllLocations(): Location[] {
  return locations.locations;
}

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.locations.find((loc: any) => loc.slug === slug);
}

export function getAllServices() {
  return serviceSchema.services;
}

export function getServiceBySlug(slug: string) {
  return serviceSchema.services.find((service: any) => service.slug === slug);
}

// Load all service pages from JSON files
export function getAllServicePages(): ServicePage[] {
  try {
    const pagesDir = join(process.cwd(), '../pages');
    const files = readdirSync(pagesDir).filter(file => file.endsWith('.json'));

    const pages: ServicePage[] = files.map(file => {
      const content = readFileSync(join(pagesDir, file), 'utf-8');
      return JSON.parse(content);
    });

    return pages;
  } catch (error) {
    console.error('Error loading service pages:', error);
    return [];
  }
}

// Get service page by service slug and location slug
export function getServicePage(serviceSlug: string, locationSlug: string): ServicePage | undefined {
  const pages = getAllServicePages();
  return pages.find(page =>
    page.serviceSlug === serviceSlug && page.locationSlug === locationSlug
  );
}

// Get all pages for a specific service
export function getServicePagesByService(serviceSlug: string): ServicePage[] {
  const pages = getAllServicePages();
  return pages.filter(page => page.serviceSlug === serviceSlug);
}

// Get all pages for a specific location
export function getServicePagesByLocation(locationSlug: string): ServicePage[] {
  const pages = getAllServicePages();
  return pages.filter(page => page.locationSlug === locationSlug);
}

// Get unique services that have generated pages
export function getAvailableServices() {
  const pages = getAllServicePages();
  const serviceMap = new Map();

  pages.forEach(page => {
    if (!serviceMap.has(page.serviceSlug)) {
      serviceMap.set(page.serviceSlug, {
        slug: page.serviceSlug,
        name: page.service,
        count: 0
      });
    }
    serviceMap.get(page.serviceSlug).count++;
  });

  return Array.from(serviceMap.values());
}

// Get unique locations that have generated pages
export function getAvailableLocations() {
  const pages = getAllServicePages();
  const locationMap = new Map();

  pages.forEach(page => {
    if (!locationMap.has(page.locationSlug)) {
      locationMap.set(page.locationSlug, {
        slug: page.locationSlug,
        name: page.location,
        count: 0
      });
    }
    locationMap.get(page.locationSlug).count++;
  });

  return Array.from(locationMap.values());
}

// Stats for homepage
export function getStats() {
  const pages = getAllServicePages();
  const services = getAvailableServices();
  const locs = getAvailableLocations();

  return {
    totalPages: pages.length,
    totalServices: services.length,
    totalLocations: locs.length,
    yearsInBusiness: businessProfile.stats.yearsInBusiness,
    teamSize: businessProfile.stats.teamSize,
    trustpilotRating: businessProfile.stats.trustpilotRating,
  };
}
