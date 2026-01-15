'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, CheckCircle2, Upload, ExternalLink, Info, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type PaymentMethod = 'jazzcash' | 'easypaisa' | 'cc';

export default function CheckoutPage() {
    const items = useCartStore((state) => state.items);
    const customPerfumes = useCartStore((state) => state.customPerfumes);
    const totalPrice = useCartStore((state) => state.getTotalPrice());
    const clearCart = useCartStore((state) => state.clearCart);

    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('jazzcash');
    const [screenshot, setScreenshot] = useState<File | null>(null);
    const [isOrdering, setIsOrdering] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);

    // Manual payment details (You can later allow the user to change these)
    const paymentDetails = {
        jazzcash: {
            accountName: "VALOIR SIGNATURE",
            accountNumber: "0300 1234567",
            title: "JazzCash"
        },
        easypaisa: {
            accountName: "VALOIR SIGNATURE",
            accountNumber: "0311 7654321",
            title: "EasyPaisa"
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setScreenshot(e.target.files[0]);
        }
    };

    const handlePlaceOrder = () => {
        if ((paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && !screenshot) {
            alert('Please upload a screenshot of your transaction proof.');
            return;
        }

        setIsOrdering(true);

        // Simulate API call
        setTimeout(() => {
            setIsOrdering(false);
            setOrderComplete(true);
            clearCart();
        }, 2000);
    };

    if (orderComplete) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <Card className="max-w-md w-full rounded-none border-gray-200 text-center p-8">
                    <CardContent className="space-y-6 pt-6">
                        <div className="flex justify-center">
                            <CheckCircle2 className="h-16 w-16 text-green-500" />
                        </div>
                        <h1 className="text-3xl font-extralight text-black">Order Placed!</h1>
                        <p className="text-sm font-light text-gray-500 leading-relaxed">
                            Your order for **PKR {totalPrice.toLocaleString('en-US')}** has been received.
                            Our team will verify your payment screenshot and process your shipment shortly.
                        </p>
                        <div className="pt-4">
                            <Link href="/">
                                <Button className="w-full rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-xs h-12">
                                    Return to Home
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (items.length === 0 && customPerfumes.length === 0) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <div className="text-center">
                    <ShoppingBag className="mx-auto h-12 w-12 text-gray-200 mb-4" />
                    <h2 className="text-xl font-light text-black">Your cart is empty</h2>
                    <Link href="/" className="mt-4 block text-xs font-light uppercase tracking-widest text-gray-400 hover:text-black">
                        Go back to shop
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="mb-12 text-4xl font-extralight tracking-wide text-black text-center sm:text-left">
                    Checkout
                </h1>

                <div className="grid gap-12 lg:grid-cols-12 items-start">
                    {/* Main Column - Payment */}
                    <div className="lg:col-span-12 xl:col-span-8 space-y-8">
                        <Card className="rounded-none border-gray-200 shadow-none">
                            <CardHeader className="p-8 border-b border-gray-100">
                                <CardTitle className="text-sm font-light uppercase tracking-[0.2em] text-black">Payment Method</CardTitle>
                                <p className="text-xs font-light text-gray-500 mt-1 uppercase tracking-widest">Select your preferred way to pay</p>
                            </CardHeader>
                            <CardContent className="p-8 space-y-8">
                                <RadioGroup
                                    defaultValue="jazzcash"
                                    onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                                >
                                    <Label
                                        htmlFor="jazzcash"
                                        className={`flex items-center justify-between border p-6 cursor-pointer rounded-none transition-all ${paymentMethod === 'jazzcash' ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <RadioGroupItem value="jazzcash" id="jazzcash" className="sr-only" />
                                            <div className="space-y-1">
                                                <span className="text-sm font-light uppercase tracking-widest text-black">JazzCash</span>
                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Mobile Wallet</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="rounded-none border-gray-200 text-[9px] uppercase tracking-widest font-light">PK</Badge>
                                    </Label>

                                    <Label
                                        htmlFor="easypaisa"
                                        className={`flex items-center justify-between border p-6 cursor-pointer rounded-none transition-all ${paymentMethod === 'easypaisa' ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-200'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <RadioGroupItem value="easypaisa" id="easypaisa" className="sr-only" />
                                            <div className="space-y-1">
                                                <span className="text-sm font-light uppercase tracking-widest text-black">EasyPaisa</span>
                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Mobile Wallet</p>
                                            </div>
                                        </div>
                                        <Badge variant="outline" className="rounded-none border-gray-200 text-[9px] uppercase tracking-widest font-light">PK</Badge>
                                    </Label>
                                </RadioGroup>

                                {(paymentMethod === 'jazzcash' || paymentMethod === 'easypaisa') && (
                                    <div className="space-y-6 pt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                        <div className="bg-gray-50 p-8 space-y-4 border border-gray-100">
                                            <div className="flex items-center gap-2 mb-4">
                                                <Info className="h-4 w-4 text-gray-400" />
                                                <h3 className="text-xs font-light uppercase tracking-[0.2em] text-gray-600">Transfer Instructions</h3>
                                            </div>
                                            <div className="grid gap-4 sm:grid-cols-2">
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-light uppercase tracking-widest text-gray-400">Account Holder</p>
                                                    <p className="text-sm font-light text-black tracking-wide">{paymentDetails[paymentMethod].accountName}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] font-light uppercase tracking-widest text-gray-400">Account Number</p>
                                                    <p className="text-sm font-light text-black tracking-widest flex items-center">
                                                        {paymentDetails[paymentMethod].accountNumber}
                                                        <ExternalLink className="h-3 w-3 ml-2 text-gray-300" />
                                                    </p>
                                                </div>
                                            </div>
                                            <Separator className="bg-gray-200" />
                                            <p className="text-xs font-light leading-relaxed text-gray-500 max-w-lg italic">
                                                Please open your {paymentDetails[paymentMethod].title} app, transfer the exact amount of **PKR {totalPrice.toLocaleString('en-US')}**, and upload the confirmation screenshot below.
                                            </p>
                                        </div>

                                        <div className="space-y-4">
                                            <Label htmlFor="screenshot" className="text-xs font-light uppercase tracking-widest text-black">Upload Proof of Transaction</Label>
                                            <div className="relative group">
                                                <Input
                                                    id="screenshot"
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileChange}
                                                    className="hidden"
                                                />
                                                <Label
                                                    htmlFor="screenshot"
                                                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 p-12 cursor-pointer hover:border-black transition-colors rounded-none bg-white"
                                                >
                                                    <Upload className="h-8 w-8 text-gray-300 mb-4 group-hover:text-black transition-colors" />
                                                    <span className="text-xs font-light uppercase tracking-widest text-gray-500 group-hover:text-black">
                                                        {screenshot ? screenshot.name : "Click to select or drag screenshot here"}
                                                    </span>
                                                    <span className="mt-2 text-[10px] font-light text-gray-400 italic">Only visible to Valoir Signature Team</span>
                                                </Label>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar - Order Summary */}
                    <div className="lg:col-span-12 xl:col-span-4 sticky top-28">
                        <Card className="rounded-none border-gray-200 bg-white shadow-xl">
                            <CardHeader className="p-8">
                                <CardTitle className="text-sm font-light uppercase tracking-[0.2em] text-black">Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0 space-y-6">
                                <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-xs font-light">
                                            <span className="text-gray-500 uppercase tracking-widest truncate max-w-[150px]">{item.name} x {item.quantity}</span>
                                            <span className="text-black tracking-wide">PKR {(item.price * item.quantity).toLocaleString('en-US')}</span>
                                        </div>
                                    ))}
                                    {customPerfumes.map((perfume) => (
                                        <div key={perfume.id} className="flex justify-between text-xs font-light">
                                            <span className="text-gray-500 uppercase tracking-widest truncate max-w-[150px]">{perfume.name} (Custom)</span>
                                            <span className="text-black tracking-wide">PKR {perfume.price.toLocaleString('en-US')}</span>
                                        </div>
                                    ))}
                                </div>

                                <Separator className="bg-gray-100" />

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-light text-gray-400">
                                        <span className="uppercase tracking-widest">Subtotal</span>
                                        <span>PKR {totalPrice.toLocaleString('en-US')}</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-light text-gray-400">
                                        <span className="uppercase tracking-widest">Shipping</span>
                                        <span className="uppercase tracking-[0.2em] text-[10px]">Complimentary</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-light text-black pt-2">
                                        <span className="uppercase tracking-[0.1em]">Total</span>
                                        <span className="tracking-tighter">PKR {totalPrice.toLocaleString('en-US')}</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="p-8 pt-0">
                                <Button
                                    onClick={handlePlaceOrder}
                                    disabled={isOrdering}
                                    className="w-full rounded-none bg-black text-white hover:bg-gray-900 font-light uppercase tracking-widest text-xs h-14 group transition-all"
                                >
                                    {isOrdering ? (
                                        "Processing Luxury Order..."
                                    ) : (
                                        <>
                                            Place Order
                                            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                                        </>
                                    )}
                                </Button>
                            </CardFooter>
                        </Card>
                        <p className="mt-4 text-[9px] text-center font-light text-gray-400 uppercase tracking-[0.3em] px-8">
                            Secured Checkout • Valoir Signature Essence of Legacy
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
