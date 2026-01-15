import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-extralight tracking-tight text-black">
          Product Not Found
        </h1>
        <p className="mb-8 text-sm font-light text-gray-600">
          The product you're looking for doesn't exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-black bg-black px-6 py-3 text-sm font-light uppercase tracking-wider text-white transition-all hover:bg-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Link>
      </div>
    </div>
  );
}

