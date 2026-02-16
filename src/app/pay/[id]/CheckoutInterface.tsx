'use client';

import { useState, useEffect } from "react";
import { Loader2, CheckCircle2, XCircle, ArrowLeft, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function CheckoutInterface({ transaction }: { transaction: any }) {
    const [status, setStatus] = useState(transaction.status);
    const [isProcessing, setIsProcessing] = useState(false);
    const [timeLeft, setTimeLeft] = useState(900); // 15 mins

    // Merchant Name: Prefer Project Name -> Merchant Name -> 'Merchant'
    const merchantName = transaction.projectId?.name || transaction.merchantId?.name || "Merchant";

    useEffect(() => {
        if (status === 'SUCCESS' && transaction.redirectUrl) {
            // Auto redirect after 3 seconds
            const timer = setTimeout(() => {
                window.location.href = transaction.redirectUrl;
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [status, transaction.redirectUrl]);

    const handleSimulate = async (action: 'success' | 'fail') => {
        setIsProcessing(true);
        try {
            const res = await fetch(`/api/v1/charge/${transaction._id}/simulate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action })
            });
            const data = await res.json();
            if (data.success) {
                setStatus(action === 'success' ? 'SUCCESS' : 'FAILED');
                if (action === 'success' && data.redirectUrl) {
                    // Force redirect immediately or let effect handle it
                }
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsProcessing(false);
        }
    };

    if (status === 'SUCCESS') {
        return (
            <Card className="w-full max-w-md bg-white shadow-xl border-emerald-100">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-emerald-900">ชำระเงินสำเร็จ!</h2>
                    <p className="text-emerald-700">ขอบคุณที่ชำระเงินกับ {merchantName}</p>
                    <div className="text-sm text-zinc-500 mt-4">
                        คุณกำลังถูกส่งกลับไปยังหน้าร้านค้า...
                    </div>
                    {transaction.redirectUrl && (
                        <Button
                            variant="outline"
                            className="mt-6 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            onClick={() => window.location.href = transaction.redirectUrl}
                        >
                            กลับสู่ร้านค้าทันที
                        </Button>
                    )}
                </CardContent>
            </Card>
        );
    }

    if (status === 'FAILED') {
        return (
            <Card className="w-full max-w-md bg-white shadow-xl border-red-100">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-2">
                        <XCircle className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-red-900">การชำระเงินล้มเหลว</h2>
                    <p className="text-red-700">กรุณาลองใหม่อีกครั้ง หรือติดต่อร้านค้า</p>
                    <Button
                        onClick={() => window.location.reload()}
                        className="mt-6 bg-red-600 hover:bg-red-700 text-white"
                    >
                        ลองใหม่อีกครั้ง
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-md bg-white shadow-xl border-zinc-200 overflow-hidden">
            <div className="bg-zinc-900 px-6 py-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-2">
                    <div className="font-bold tracking-tight">GatewayKing</div>
                    <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">SECURE</span>
                </div>
                <div className="text-xs text-zinc-400 font-mono">ID: {transaction._id.substring(0, 8)}</div>
            </div>

            <CardHeader className="text-center pb-2">
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider mb-1">ชำระเงินให้แก่</div>
                <CardTitle className="text-2xl font-bold text-zinc-900">{merchantName}</CardTitle>
                <CardDescription className="text-zinc-600">{transaction.description}</CardDescription>
            </CardHeader>

            <div className="px-6 py-2">
                <div className="flex flex-col items-center justify-center p-6 bg-zinc-50 rounded-2xl border border-zinc-200 mb-6">
                    <div className="text-4xl font-bold text-zinc-900 mb-1">
                        ฿{transaction.amount.toLocaleString('th-TH', { minimumFractionDigits: 2 })}
                    </div>
                    <div className="text-sm text-zinc-500 mb-6">สแกน QR PromptPay เพื่อชำระเงิน</div>

                    {/* Simulated QR */}
                    <div className="w-48 h-48 bg-white p-2 rounded-xl shadow-sm border border-zinc-200 mb-4 flex items-center justify-center relative group overflow-hidden">
                        <QrCode className="w-full h-full text-zinc-900" strokeWidth={1} />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm cursor-help">
                            <span className="text-white font-medium text-xs">Simulated QR</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>กำลังรอการชำระเงิน... ({Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')})</span>
                    </div>
                </div>

                <div className="space-y-3">
                    {/* Simulation Buttons (Only for Dev/Demo) */}
                    <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-200/50">
                        <div className="text-xs font-bold text-yellow-800 uppercase mb-2 flex items-center gap-1">
                            ⚡ Sandbox Mode
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                onClick={() => handleSimulate('success')}
                                disabled={isProcessing}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white h-9 text-xs"
                            >
                                {isProcessing ? <Loader2 className="w-3 h-3 animate-spin" /> : 'จำลอง: จ่ายสำเร็จ'}
                            </Button>
                            <Button
                                onClick={() => handleSimulate('fail')}
                                disabled={isProcessing}
                                variant="outline"
                                className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 h-9 text-xs"
                            >
                                จำลอง: จ่ายไม่ผ่าน
                            </Button>
                        </div>
                    </div>

                    <Separator className="my-4" />

                    <Button
                        variant="ghost"
                        className="w-full text-zinc-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => transaction.cancelUrl ? window.location.href = transaction.cancelUrl : window.history.back()}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        ยกเลิกรายการ
                    </Button>
                </div>
            </div>

            <CardFooter className="bg-zinc-50 border-t border-zinc-100 py-3 flex justify-center">
                <div className="flex gap-4 text-zinc-400">
                    <div className="w-8 h-5 bg-zinc-200 rounded"></div>
                    <div className="w-8 h-5 bg-zinc-200 rounded"></div>
                    <div className="w-8 h-5 bg-zinc-200 rounded"></div>
                </div>
            </CardFooter>
        </Card>
    );
}
