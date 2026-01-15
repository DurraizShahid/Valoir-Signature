'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cart-store';
import { useParams } from 'next/navigation';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const product = products.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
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

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-light text-gray-600 transition-colors hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <p className="mb-2 text-xs font-light uppercase tracking-wider text-gray-500">
                {product.category}
              </p>
              <h1 className="mb-4 text-4xl font-extralight tracking-tight text-black sm:text-5xl">
                {product.name}
              </h1>
              <p className="text-2xl font-light tracking-tight text-black">
                PKR {product.price.toLocaleString('en-US')}
              </p>
            </div>

            <div>
              <p className="text-base font-light leading-relaxed text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Fragrance Notes */}
            <div className="space-y-6 border-t border-gray-200 pt-8">
              <h2 className="text-sm font-light uppercase tracking-wider text-black">
                Fragrance Notes
              </h2>
              
              {product.notes.top.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-light uppercase tracking-wider text-gray-500">
                    Top Notes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.top.map((note) => (
                      <span
                        key={note}
                        className="border border-gray-200 bg-white px-3 py-1 text-xs font-light uppercase tracking-wider text-gray-600"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.notes.middle.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-light uppercase tracking-wider text-gray-500">
                    Middle Notes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.middle.map((note) => (
                      <span
                        key={note}
                        className="border border-gray-200 bg-white px-3 py-1 text-xs font-light uppercase tracking-wider text-gray-600"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.notes.base.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-light uppercase tracking-wider text-gray-500">
                    Base Notes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.notes.base.map((note) => (
                      <span
                        key={note}
                        className="border border-gray-200 bg-white px-3 py-1 text-xs font-light uppercase tracking-wider text-gray-600"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <div className="pt-4">
              <button
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center gap-2 border border-black bg-black px-8 py-4 text-sm font-light uppercase tracking-wider text-white transition-all hover:bg-gray-900"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

