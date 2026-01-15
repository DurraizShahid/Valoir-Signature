'use client';

import { useCartStore } from '@/store/cart-store';
import CartItem from '@/components/CartItem';
import CustomPerfumeItem from '@/components/CustomPerfumeItem';
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const customPerfumes = useCartStore((state) => state.customPerfumes);
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const clearCart = useCartStore((state) => state.clearCart);

  const isEmpty = items.length === 0 && customPerfumes.length === 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-extralight tracking-wide text-black">
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm font-light text-gray-500">
              Review your luxury selection
            </p>
          </div>
          {!isEmpty && (
            <Button
              variant="ghost"
              onClick={clearCart}
              className="text-xs font-light uppercase tracking-widest text-gray-400 hover:text-black rounded-none"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Empty Cart
            </Button>
          )}
        </div>

        {isEmpty ? (
          <Card className="rounded-none border-gray-200 border-dashed bg-gray-50/30 p-16 text-center">
            <CardContent className="pt-6">
              <ShoppingBag className="mx-auto h-16 w-16 text-gray-200" />
              <h2 className="mt-6 text-2xl font-light text-black">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm font-light text-gray-500">
                Start adding perfumes to your cart
              </p>
              <Link href="/">
                <Button className="mt-8 rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-xs px-8 h-12">
                  Continue Shopping
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="space-y-8">
              {/* Regular Products */}
              {items.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-[10px] font-light uppercase tracking-[0.3em] text-gray-400">
                    Signature Collection
                  </h2>
                  <div className="border border-gray-100 divide-y divide-gray-100">
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Perfumes */}
              {customPerfumes.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-[10px] font-light uppercase tracking-[0.3em] text-gray-400">
                    Bespoke Creations
                  </h2>
                  <div className="border border-gray-100 divide-y divide-gray-100">
                    {customPerfumes.map((perfume) => (
                      <CustomPerfumeItem key={perfume.id} perfume={perfume} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <Card className="rounded-none border-gray-200 bg-white ml-auto w-full sm:w-80 overflow-hidden shadow-sm">
              <CardHeader className="p-6">
                <CardTitle className="text-sm font-light uppercase tracking-widest text-black">Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-light text-gray-500">Subtotal</span>
                    <span className="text-sm font-light text-black">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-light text-gray-500">Shipping</span>
                    <span className="text-xs font-light text-black uppercase tracking-widest">Calculated at checkout</span>
                  </div>
                  <Separator className="bg-gray-100" />
                  <div className="flex items-center justify-between">
                    <span className="text-base font-light text-black">Total</span>
                    <span className="text-2xl font-light tracking-tight text-black">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <Link href="/checkout" className="block mt-6">
                    <Button
                      className="w-full rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-xs h-14 group"
                    >
                      Check Out
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
