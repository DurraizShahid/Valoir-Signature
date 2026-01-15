'use client';

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem as CartItemType } from '@/types/product';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/ui/button';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex items-center gap-6 border-b border-gray-200 bg-white py-6">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden bg-gray-50">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-light text-black">
          {item.name}
        </h3>
        <p className="mt-1 text-xs font-light text-gray-500">
          PKR {item.price.toLocaleString('en-US')} each
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1 border border-gray-200">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="h-8 w-8 rounded-none hover:bg-gray-50 text-gray-400 hover:text-black"
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="w-8 text-center text-sm font-light text-black">
            {item.quantity}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="h-8 w-8 rounded-none hover:bg-gray-50 text-gray-400 hover:text-black"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>

        <div className="w-24 text-right">
          <p className="font-light text-black">
            PKR {(item.price * item.quantity).toLocaleString('en-US')}
          </p>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => removeItem(item.id)}
          className="h-8 w-8 rounded-none text-gray-300 hover:text-black hover:bg-transparent"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
