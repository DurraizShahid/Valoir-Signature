'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { perfumeNotes, bottleSizes } from '@/data/perfume-notes';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function CustomPerfumePage() {
  const [perfumeName, setPerfumeName] = useState('');
  const [selectedTopNotes, setSelectedTopNotes] = useState<string[]>([]);
  const [selectedMiddleNotes, setSelectedMiddleNotes] = useState<string[]>([]);
  const [selectedBaseNotes, setSelectedBaseNotes] = useState<string[]>([]);
  const [selectedBottleSize, setSelectedBottleSize] = useState<'30ml' | '50ml' | '100ml'>('50ml');
  const addCustomPerfume = useCartStore((state) => state.addCustomPerfume);

  const toggleNote = (
    note: string,
    category: 'top' | 'middle' | 'base'
  ) => {
    if (category === 'top') {
      setSelectedTopNotes((prev) =>
        prev.includes(note)
          ? prev.filter((n) => n !== note)
          : [...prev, note]
      );
    } else if (category === 'middle') {
      setSelectedMiddleNotes((prev) =>
        prev.includes(note)
          ? prev.filter((n) => n !== note)
          : [...prev, note]
      );
    } else {
      setSelectedBaseNotes((prev) =>
        prev.includes(note)
          ? prev.filter((n) => n !== note)
          : [...prev, note]
      );
    }
  };

  const calculatePrice = () => {
    const basePrice = bottleSizes.find((b) => b.size === selectedBottleSize)?.price || 119.99;
    const noteCount = selectedTopNotes.length + selectedMiddleNotes.length + selectedBaseNotes.length;
    const additionalCost = noteCount > 3 ? (noteCount - 3) * 5 : 0;
    return basePrice + additionalCost;
  };

  const handleAddToCart = () => {
    if (!perfumeName.trim()) {
      alert('Please enter a name for your custom perfume');
      return;
    }

    if (selectedTopNotes.length === 0 && selectedMiddleNotes.length === 0 && selectedBaseNotes.length === 0) {
      alert('Please select at least one note');
      return;
    }

    addCustomPerfume({
      name: perfumeName,
      notes: {
        top: selectedTopNotes,
        middle: selectedMiddleNotes,
        base: selectedBaseNotes,
      },
      bottleSize: selectedBottleSize,
      price: calculatePrice(),
    });

    // Reset form
    setPerfumeName('');
    setSelectedTopNotes([]);
    setSelectedMiddleNotes([]);
    setSelectedBaseNotes([]);
    setSelectedBottleSize('50ml');

    alert('Custom perfume added to cart!');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/logo.svg"
              alt="Valoir Signature Logo"
              width={99}
              height={50}
              className="h-10 w-auto"
              priority
            />
          </div>
          <h1 className="mb-2 text-4xl font-extralight tracking-wide text-black sm:text-5xl">
            Create Your Custom Perfume
          </h1>
          <p className="mb-4 text-xs font-light tracking-[0.2em] uppercase text-gray-500">
            Essence of Legacy
          </p>
          <p className="mx-auto max-w-2xl text-sm font-light leading-relaxed text-gray-600">
            Craft a unique fragrance that reflects your personality. Select your favorite notes
            and choose your perfect bottle size.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Customization */}
          <div className="lg:col-span-2 space-y-8">
            {/* Perfume Name */}
            <Card className="rounded-none border-gray-200">
              <CardContent className="p-6">
                <Label htmlFor="perfume-name" className="mb-3 block text-xs font-light uppercase tracking-wider text-gray-500">
                  Perfume Name
                </Label>
                <Input
                  id="perfume-name"
                  type="text"
                  value={perfumeName}
                  onChange={(e) => setPerfumeName(e.target.value)}
                  placeholder="My Signature Scent"
                  className="rounded-none border-gray-200 focus:border-black focus-visible:ring-0 placeholder:font-light"
                />
              </CardContent>
            </Card>

            {/* Notes Selection with Tabs */}
            <Card className="rounded-none border-gray-200">
              <CardContent className="p-6">
                <Tabs defaultValue="top" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 rounded-none bg-gray-50 p-1 mb-6">
                    <TabsTrigger value="top" className="rounded-none text-xs font-light uppercase tracking-wider data-[state=active]:bg-white data-[state=active]:shadow-sm">Top</TabsTrigger>
                    <TabsTrigger value="middle" className="rounded-none text-xs font-light uppercase tracking-wider data-[state=active]:bg-white data-[state=active]:shadow-sm">Heart</TabsTrigger>
                    <TabsTrigger value="base" className="rounded-none text-xs font-light uppercase tracking-wider data-[state=active]:bg-white data-[state=active]:shadow-sm">Base</TabsTrigger>
                  </TabsList>

                  <TabsContent value="top" className="space-y-4">
                    <p className="text-[10px] font-light uppercase tracking-widest text-gray-400 mb-2">First Impressions</p>
                    <div className="flex flex-wrap gap-2">
                      {perfumeNotes.top.map((note) => (
                        <Button
                          key={note}
                          variant={selectedTopNotes.includes(note) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleNote(note, 'top')}
                          className={`rounded-none font-light uppercase tracking-wider text-[10px] px-4 h-9 ${selectedTopNotes.includes(note) ? "bg-black hover:bg-black/90" : "border-gray-200 hover:border-black hover:bg-white"
                            }`}
                        >
                          {note}
                        </Button>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="middle" className="space-y-4">
                    <p className="text-[10px] font-light uppercase tracking-widest text-gray-400 mb-2">The Heart of the Scent</p>
                    <div className="flex flex-wrap gap-2">
                      {perfumeNotes.middle.map((note) => (
                        <Button
                          key={note}
                          variant={selectedMiddleNotes.includes(note) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleNote(note, 'middle')}
                          className={`rounded-none font-light uppercase tracking-wider text-[10px] px-4 h-9 ${selectedMiddleNotes.includes(note) ? "bg-black hover:bg-black/90" : "border-gray-200 hover:border-black hover:bg-white"
                            }`}
                        >
                          {note}
                        </Button>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="base" className="space-y-4">
                    <p className="text-[10px] font-light uppercase tracking-widest text-gray-400 mb-2">Long-lasting Foundation</p>
                    <div className="flex flex-wrap gap-2">
                      {perfumeNotes.base.map((note) => (
                        <Button
                          key={note}
                          variant={selectedBaseNotes.includes(note) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleNote(note, 'base')}
                          className={`rounded-none font-light uppercase tracking-wider text-[10px] px-4 h-9 ${selectedBaseNotes.includes(note) ? "bg-black hover:bg-black/90" : "border-gray-200 hover:border-black hover:bg-white"
                            }`}
                        >
                          {note}
                        </Button>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Summary & Bottle Size */}
          <div className="space-y-6">
            <Card className="rounded-none border-gray-200 shadow-none">
              <CardHeader className="p-6 pb-0">
                <CardTitle className="text-sm font-light uppercase tracking-wider text-black">Bottle Size</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-2">
                {bottleSizes.map((bottle) => (
                  <Button
                    key={bottle.size}
                    variant={selectedBottleSize === bottle.size ? "default" : "outline"}
                    onClick={() => setSelectedBottleSize(bottle.size)}
                    className={`w-full h-auto p-4 justify-between rounded-none text-left ${selectedBottleSize === bottle.size ? "bg-black hover:bg-black" : "border-gray-200 hover:border-black hover:bg-white text-black"
                      }`}
                  >
                    <span className="text-sm font-light">{bottle.label}</span>
                    <span className="text-sm font-light">PKR {bottle.price.toLocaleString('en-US')}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-none border-gray-200 shadow-sm">
              <CardHeader className="p-6 pb-0">
                <CardTitle className="text-sm font-light uppercase tracking-wider text-black">Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-light text-gray-600">Base Price:</span>
                    <span className="font-light text-black">
                      PKR {bottleSizes.find((b) => b.size === selectedBottleSize)?.price.toLocaleString('en-US') || '0.00'}
                    </span>
                  </div>
                  {selectedTopNotes.length + selectedMiddleNotes.length + selectedBaseNotes.length > 3 && (
                    <div className="flex justify-between">
                      <span className="font-light text-gray-600">Extra Notes:</span>
                      <span className="font-light text-black">
                        +PKR {((selectedTopNotes.length + selectedMiddleNotes.length + selectedBaseNotes.length - 3) * 5).toLocaleString('en-US')}
                      </span>
                    </div>
                  )}
                  <div className="border-t border-gray-100 pt-3">
                    <div className="flex justify-between items-end">
                      <span className="font-light text-black">Total:</span>
                      <span className="text-2xl font-light tracking-tight text-black">
                        PKR {calculatePrice().toLocaleString('en-US')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <Button
                    onClick={handleAddToCart}
                    className="w-full rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-xs h-12"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>

                  <Link href="/cart" className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-none border-gray-200 hover:border-black text-black hover:bg-gray-50 font-light uppercase tracking-widest text-xs h-12"
                    >
                      View Cart
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
