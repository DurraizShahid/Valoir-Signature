'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TiltedCard from './TiltedCard';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <Card className="overflow-hidden border-gray-200 bg-white transition-all duration-300 hover:shadow-lg rounded-none border-none">
        <div className="relative aspect-square w-full bg-gray-50 overflow-visible">
          <TiltedCard
            imageSrc={product.image}
            altText={product.name}
            captionText={product.name}
            containerHeight="100%"
            containerWidth="100%"
            imageHeight="100%"
            imageWidth="100%"
            rotateAmplitude={19}
            scaleOnHover={1.05}
            showMobileWarning={false}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={
              <div className="p-2">
                <Badge className="rounded-none bg-black/50 backdrop-blur-sm text-white border-none text-[10px] uppercase tracking-widest">
                  Valoir
                </Badge>
              </div>
            }
          />
        </div>

        <CardHeader className="p-6 pb-0 space-y-1">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-light tracking-wide text-black">
              {product.name}
            </h3>
            <Badge variant="secondary" className="font-light text-[10px] uppercase tracking-widest rounded-none bg-gray-100 text-gray-600 hover:bg-gray-100">
              {product.category}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-6 pt-2">
          <p className="line-clamp-2 text-sm font-light leading-relaxed text-gray-600">
            {product.description}
          </p>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex items-center justify-between border-t border-gray-100 mt-4">
          <span className="text-xl font-light tracking-tight text-black">
            PKR {product.price.toLocaleString('en-US')}
          </span>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-wider text-[10px] px-6 h-9"
          >
            <ShoppingCart className="h-3.5 w-3.5 mr-2" />
            Add
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
