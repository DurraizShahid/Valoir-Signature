'use client';

import { X } from 'lucide-react';
import { CustomPerfume } from '@/types/product';
import { useCartStore } from '@/store/cart-store';

interface CustomPerfumeItemProps {
  perfume: CustomPerfume;
}

export default function CustomPerfumeItem({ perfume }: CustomPerfumeItemProps) {
  const removeCustomPerfume = useCartStore((state) => state.removeCustomPerfume);

  return (
    <div className="border-b border-gray-200 bg-white py-6">
      <div className="flex items-start gap-6">
        <div className="flex h-20 w-20 items-center justify-center bg-gray-50 text-2xl font-extralight text-gray-400">
          ✨
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-light text-black">
                {perfume.name}
              </h3>
              <p className="mt-1 text-xs font-light uppercase tracking-wider text-gray-500">
                Custom Perfume • {perfume.bottleSize}
              </p>
            </div>
            <button
              onClick={() => removeCustomPerfume(perfume.id)}
              className="p-2 text-gray-400 transition-colors hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            {perfume.notes.top.length > 0 && (
              <div>
                <span className="text-xs font-light text-gray-500">
                  Top: 
                </span>
                <span className="ml-2 text-xs font-light text-gray-600">
                  {perfume.notes.top.join(', ')}
                </span>
              </div>
            )}
            {perfume.notes.middle.length > 0 && (
              <div>
                <span className="text-xs font-light text-gray-500">
                  Middle: 
                </span>
                <span className="ml-2 text-xs font-light text-gray-600">
                  {perfume.notes.middle.join(', ')}
                </span>
              </div>
            )}
            {perfume.notes.base.length > 0 && (
              <div>
                <span className="text-xs font-light text-gray-500">
                  Base: 
                </span>
                <span className="ml-2 text-xs font-light text-gray-600">
                  {perfume.notes.base.join(', ')}
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 text-right">
            <p className="font-light text-black">
              PKR {perfume.price.toLocaleString('en-US')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

