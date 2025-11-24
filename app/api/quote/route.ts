import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      company,
      service,
      additionalServices,
      location,
      budget,
      urgency,
      projectScope,
      currentWebsite,
      industryType,
      targetAudience,
      currentMarketing,
    } = body;

    // Basic validation
    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { error: 'Name, email, phone, and service are required' },
        { status: 400 }
      );
    }

    // Get request metadata
    const sourceUrl = request.headers.get('referer') || '';
    const userAgent = request.headers.get('user-agent') || '';
    const ipAddress = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '';

    // Create quote request entry
    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        name,
        email,
        phone,
        company: company || null,
        service,
        additionalServices: additionalServices || [],
        location: location || 'Unknown',
        budget: budget || null,
        urgency: urgency || 'flexible',
        projectScope: projectScope || null,
        currentWebsite: currentWebsite || null,
        industryType: industryType || null,
        targetAudience: targetAudience || null,
        currentMarketing: currentMarketing || null,
        sourceUrl,
        userAgent,
        ipAddress,
        status: 'pending',
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your quote request. We will contact you within 24 hours!',
        id: quoteRequest.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Quote request error:', error);
    return NextResponse.json(
      { error: 'Failed to submit quote request. Please try again.' },
      { status: 500 }
    );
  }
}
