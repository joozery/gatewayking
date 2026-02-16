'use client';

import { useState, useEffect, use } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CreditCard, ShieldCheck, CheckCircle2 } from "lucide-react"

export default function PaymentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);
    const [success, setSuccess] = useState(false);
    const [transaction, setTransaction] = useState<any>(null);

    useEffect(() => {
        // In reality, we'd fetch transaction details from an API
        // For now, let's mock the loading of transaction info
        setTimeout(() => {
            setTransaction({
                id: id,
                amount: 1999.00,
                merchant: 'Test Merchant',
                description: 'Premium Subscription'
            });
            setLoading(false);
        }, 1000);
    }, [id]);

    const handlePay = () => {
        setPaying(true);
        // Mock payment process
        setTimeout(() => {
            setPaying(false);
            setSuccess(true);
        }, 2000);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
            </div>
        );
    }

    if (success) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <Card className="w-full max-w-md bg-zinc-900/50 border-zinc-800 text-center p-8">
                    <div className="flex justify-center mb-6">
                        <div className="h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
                            <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl text-white mb-2">Payment Successful</CardTitle>
                    <p className="text-zinc-400 mb-8">Your payment has been processed and confirmed.</p>
                    <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white">
                        Return to Merchant
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
            {/* Ambience */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

            <Card className="w-full max-w-lg bg-zinc-900 border-zinc-800 shadow-2xl overflow-hidden">
                <div className="bg-indigo-600 p-6 text-white text-center">
                    <p className="text-sm opacity-80 mb-1">Paying to {transaction?.merchant}</p>
                    <h2 className="text-4xl font-bold">${transaction?.amount.toLocaleString()}</h2>
                </div>

                <CardContent className="p-8 space-y-6">
                    <div className="flex justify-between items-center text-sm border-b border-zinc-800 pb-4">
                        <span className="text-zinc-400 font-medium tracking-tight uppercase">Description</span>
                        <span className="text-white">{transaction?.description}</span>
                    </div>

                    <div className="space-y-4">
                        <Label className="text-zinc-400">Select Payment Method</Label>
                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-indigo-500 bg-indigo-500/10 text-white transition-all">
                                <span className="mb-2">QR Code</span>
                                <div className="w-6 h-6 rounded-full border-4 border-indigo-500" />
                            </button>
                            <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-zinc-700 bg-black/50 text-zinc-400 hover:border-zinc-500 hover:text-white transition-all">
                                <span className="mb-2">Bank Transfer</span>
                                <div className="w-6 h-6 rounded-full border-4 border-zinc-800" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl flex items-center justify-center aspect-square max-w-[200px] mx-auto opacity-90 grayscale hover:grayscale-0 transition-all cursor-pointer">
                        {/* Placeholder for QR Code */}
                        <div className="w-full h-full bg-zinc-100 flex items-center justify-center border-2 border-dashed border-zinc-300">
                            <span className="text-zinc-400 text-xs">QR PROMPTPAY</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        Secure Payment Powered by GatewayKing
                    </div>
                </CardContent>

                <CardFooter className="p-8 pt-0">
                    <Button
                        onClick={handlePay}
                        disabled={paying}
                        className="w-full h-14 text-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl"
                    >
                        {paying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "I Have Paid"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

function Label({ children, className }: any) {
    return <span className={`text-xs font-bold uppercase tracking-widest block mb-2 ${className}`}>{children}</span>
}
