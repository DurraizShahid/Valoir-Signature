import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200">
        {/* Static Background Image */}
        <div className="relative h-[90vh] min-h-[600px] w-full">
          <Image
            src="/Backgrounds/IMG-20260112-WA0014.jpg"
            alt="Valoir Signature Background"
            fill
            className="object-cover"
            priority
            quality={90}
          />

          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

          {/* Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-8">
              <div className="mb-6">
                <Image
                  src="/logo.svg"
                  alt="Valoir Signature Logo"
                  width={119}
                  height={60}
                  className="h-10 w-auto"
                  priority
                />
              </div>

              <h1 className="text-5xl font-extralight tracking-tight text-black sm:text-6xl lg:text-7xl">
                Valoir Signature
              </h1>

              <p className="text-lg font-light tracking-[0.3em] uppercase text-gray-600">
                Essence of Legacy
              </p>

              <p className="text-lg font-light leading-relaxed text-gray-800">
                Discover exquisite fragrances crafted with the finest ingredients from around the world.
                Each scent in our collection tells a story of elegance, sophistication, and timeless beauty.
              </p>

              <div className="pt-4">
                <a
                  href="#collection"
                  className="inline-block border border-black bg-black px-8 py-3 text-sm font-light uppercase tracking-wider text-white transition-all hover:bg-gray-900"
                >
                  Explore Collection
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="collection" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-extralight tracking-wide text-black sm:text-4xl">
            Our Collection
          </h2>
          <p className="mt-4 text-sm font-light uppercase tracking-wider text-gray-500">
            Curated fragrances for every occasion
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
