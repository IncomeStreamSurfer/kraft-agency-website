import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16 min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-kraft-accent mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. It may have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-kraft-accent text-white px-8 py-4 rounded-lg hover:bg-kraft-accent/90 transition-colors"
          >
            <Home size={20} />
            Go to Homepage
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-kraft-cream text-kraft-brown px-8 py-4 rounded-lg hover:bg-kraft-tan transition-colors"
          >
            <ArrowLeft size={20} />
            View Services
          </Link>
        </div>
      </div>
    </main>
  );
}
