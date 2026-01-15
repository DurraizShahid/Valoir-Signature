'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/ui/button';

export default function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <Image
              src="/logo.svg"
              alt="Valoir Signature Logo"
              width={79}
              height={40}
              className="h-8 w-auto"
              priority
            />
            <span className="text-2xl font-light tracking-tight text-black">Valoir Signature</span>
          </Link>

          <nav className="flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-light text-gray-600 transition-colors hover:text-black"
            >
              Shop
            </Link>
            <Link
              href="/custom-perfume"
              className="text-sm font-light text-gray-600 transition-colors hover:text-black"
            >
              Custom Perfume
            </Link>
            <Link href="/cart">
              <Button size="sm" className="relative gap-2 rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-[11px] h-10 px-6">
                <ShoppingBag className="h-4 w-4" />
                Cart
                {totalItems > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-white border border-black text-[10px] font-medium text-black">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
