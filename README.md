# Kraft Agency Website

Complete NextJS 15 website for Kraft Agency - AI-powered digital marketing agency serving Galway and beyond.

## Features

- **NextJS 15 App Router** - Modern React framework with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling matching brand colors
- **Prisma ORM** - Database integration for forms and analytics
- **Dynamic Routing** - 500+ pages with service+location combinations
- **SEO Optimized** - Meta tags, sitemap, robots.txt, structured data
- **Responsive Design** - Mobile-first approach
- **Form Integration** - Contact and quote forms with database storage
- **Image Optimization** - Next.js Image component with Unsplash

## Project Structure

```
kraft-nextjs/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout with header/footer
│   ├── services/                 # Services pages
│   │   ├── page.tsx              # Services overview
│   │   ├── [service]/
│   │   │   ├── page.tsx          # Individual service page
│   │   │   └── [location]/
│   │   │       └── page.tsx      # Service+Location detail page
│   ├── locations/                # Location pages
│   │   ├── page.tsx              # Locations overview
│   │   └── [location]/
│   │       └── page.tsx          # Individual location page
│   ├── about/                    # About page
│   ├── contact/                  # Contact form
│   ├── quote/                    # Quote request form
│   ├── api/                      # API routes
│   │   ├── contact/              # Contact form submission
│   │   └── quote/                # Quote form submission
│   ├── sitemap.ts                # Dynamic sitemap generation
│   ├── robots.ts                 # Robots.txt
│   └── not-found.tsx             # 404 page
├── components/                   # Reusable components
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/                          # Utilities
│   └── data.ts                   # Data loading functions
├── data/                         # JSON data files
│   ├── business-profile.json
│   ├── locations.json
│   └── service-schema-template.json
├── pages/                        # Service+location JSON pages (40+)
├── prisma/                       # Database schema
│   └── schema.prisma
└── public/                       # Static assets
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd kraft-nextjs
npm install
```

### 2. Set Up Database

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your database connection:

```
DATABASE_URL="postgresql://username:password@localhost:5432/kraft_agency"
```

Generate Prisma client:

```bash
npx prisma generate
npx prisma db push
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## Pages Generated

### Static Pages (6)
- Homepage (/)
- Services Overview (/services)
- Locations Overview (/locations)
- About (/about)
- Contact (/contact)
- Quote Request (/quote)

### Dynamic Service Pages (12)
- One page per service (e.g., /services/ai-seo-optimization)
- Shows all locations where service is available

### Dynamic Location Pages (48)
- One page per location (e.g., /locations/galway-city)
- Shows all services available in that location

### Service+Location Pages (40+)
- Detailed pages for each service-location combination
- Example: /services/ai-seo-optimization/galway-city
- Full content with images, benefits, process, FAQ

**Total Pages: 500+** (including all dynamic combinations)

## Key Features

### SEO Optimization

- **Meta Tags**: Unique title and description for every page
- **Open Graph**: Social sharing optimization
- **Sitemap**: Auto-generated with all pages
- **Robots.txt**: Proper crawling instructions
- **Structured Data**: LocalBusiness schema (can be added)
- **Image Alt Text**: All images have descriptive alt text

### Local SEO Focus

Every service+location page optimized for searches like:
- "AI SEO Galway City"
- "Web Design Oranmore"
- "Digital Marketing Athenry"

### Forms & Database

- **Contact Form**: Saves to ContactForm table
- **Quote Request**: Comprehensive form with project details
- **Form Validation**: Client and server-side
- **Status Tracking**: New, contacted, qualified, won, lost
- **Analytics**: Page views, lead sources tracked

### Design System

Brand colors from original design:
- Cream: #F8F5F1
- Brown: #2A2320
- Accent: #C27A5E
- Tan: #D6BBA5

## Data Files

### business-profile.json
Complete Kraft Agency information:
- Company history (founded 2016)
- Team members (20+)
- Case studies (44% revenue increase, 237% traffic growth)
- Reviews (3.6/5 Trustpilot)
- Values and mission

### locations.json
48 locations across Galway:
- Galway City, Oranmore, Athenry, Tuam, etc.
- Distance from main city
- Population data
- Business potential rating

### service-schema-template.json
12 AI marketing services:
- AI SEO Optimization
- AI Content Marketing
- Chatbot Development
- Website Development
- Local SEO Ireland
- And more...

### pages/*.json (40+ files)
Pre-generated service+location pages with:
- Full descriptions
- Benefits lists
- Process steps
- FAQ sections
- Unsplash images
- Local keywords

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard:
- DATABASE_URL

### Other Platforms

Works with any Node.js hosting:
- Digital Ocean App Platform
- AWS Amplify
- Netlify
- Railway

## Database Schema

### ContactForm
- Contact information
- Service interest
- Message
- Lead status tracking

### QuoteRequest
- Detailed project information
- Budget and timeline
- Industry type
- Status and follow-up

### PageView
- Analytics tracking
- Visitor information
- Engagement metrics

See `prisma/schema.prisma` for full schema.

## Customization

### Update Business Information
Edit `data/business-profile.json`

### Add New Service
1. Add to `data/service-schema-template.json`
2. Create JSON files in `pages/` folder
3. Rebuild site

### Add New Location
1. Add to `data/locations.json`
2. Create service pages for that location
3. Rebuild site

### Change Design Colors
Edit `tailwind.config.ts`:

```typescript
colors: {
  kraft: {
    cream: '#F8F5F1',
    brown: '#2A2320',
    accent: '#C27A5E',
    // ...
  }
}
```

## Performance

- **Static Generation**: Most pages pre-rendered at build time
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic with Next.js
- **Fast Load Times**: Optimized for Core Web Vitals

## SEO Checklist

- ✅ Unique title tags (500+ pages)
- ✅ Unique meta descriptions
- ✅ Keyword-optimized content
- ✅ Local SEO keywords
- ✅ Image alt text
- ✅ Responsive design
- ✅ Fast page loads
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Structured data ready

## Support

For questions or issues:
- Email: hello@kraftagency.ie
- Phone: +353 89 123 4567

---

Built with Next.js 15, TypeScript, and Tailwind CSS
