'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
    QrCode,
    Smartphone,
    CreditCard,
    Wallet,
    Banknote,
    ShieldCheck,
    Zap,
    ExternalLink,
    Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"

const METHOD_RESOURCES = [
    {
        id: 'QR_PROMPTPAY',
        name: 'QR PromptPay',
        description: 'Thai QR Payment (ทุกธนาคาร)',
        icon: QrCode,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
    },
    {
        id: 'CREDIT_CARD',
        name: 'Credit & Debit Card',
        description: 'Visa, Mastercard, JCB, UnionPay',
        icon: CreditCard,
        color: 'text-zinc-900',
        bg: 'bg-zinc-100',
    },
    {
        id: 'MOBILE_BANKING',
        name: 'Mobile Banking',
        description: 'K PLUS, SCB Easy, Krungthai NEXT',
        icon: Smartphone,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50',
    },
    {
        id: 'TRUEMONEY',
        name: 'TrueMoney Wallet',
        description: 'ชำระผ่านแอป TrueMoney',
        icon: Wallet,
        color: 'text-orange-500',
        bg: 'bg-orange-50',
    },
    {
        id: 'BILL_PAYMENT',
        name: 'Bill Payment',
        description: 'Counter Service, 7-Eleven',
        icon: Banknote,
        color: 'text-zinc-500',
        bg: 'bg-zinc-100',
    }
]

export default function MethodsPage() {
    const [enabledMethods, setEnabledMethods] = useState<string[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        fetchMethods()
    }, [])

    const fetchMethods = async () => {
        try {
            const res = await fetch('/api/merchant/methods')
            if (res.ok) {
                const data = await res.json()
                setEnabledMethods(data)
            }
        } catch (error) {
            console.error('Failed to fetch methods')
        } finally {
            setIsLoading(false)
        }
    }

    const toggleMethod = (id: string) => {
        setEnabledMethods(prev =>
            prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
        )
    }

    const handleSave = async () => {
        setIsSaving(true)
        try {
            const res = await fetch('/api/merchant/methods', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ allowedMethods: enabledMethods })
            })
            if (res.ok) {
                // Success feedback
                setTimeout(() => setIsSaving(false), 500)
            }
        } catch (error) {
            console.error('Failed to save')
            setIsSaving(false)
        }
    }

    const resetToDefault = () => {
        setEnabledMethods(['QR_PROMPTPAY', 'MOBILE_BANKING', 'TRUEMONEY'])
    }

    if (isLoading) {
        return <div className="p-20 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-zinc-300" /></div>
    }

    return (
        <div className="max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Global Payment Gateways</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-zinc-900">ช่องทางชำระเงินหลัก</h2>
                    <p className="text-zinc-500 mt-1 max-w-md text-xs font-medium">สวิตช์เปิด-ปิดช่องทางชำระเงินสำหรับทุกเว็บไซต์ในบัญชีของคุณ</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        onClick={resetToDefault}
                        className="rounded-xl border-zinc-200 text-[10px] font-bold h-10 px-4"
                    >
                        คืนค่าเริ่มต้น
                    </Button>
                    <Button
                        disabled={isSaving}
                        onClick={handleSave}
                        className="rounded-xl bg-black text-white hover:bg-zinc-800 shadow-xl h-10 px-6 font-black text-[10px] uppercase tracking-widest min-w-[130px]"
                    >
                        {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'บันทึกการตั้งค่า'}
                    </Button>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                {/* Method Toggles */}
                <div className="lg:col-span-8 space-y-3">
                    {METHOD_RESOURCES.map((method) => {
                        const Icon = method.icon
                        const isActive = enabledMethods.includes(method.id)
                        return (
                            <div
                                key={method.id}
                                className={cn(
                                    "group flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-300",
                                    isActive
                                        ? "bg-white border-black shadow-lg shadow-zinc-100"
                                        : "bg-zinc-50/50 border-zinc-100 opacity-60 hover:opacity-100"
                                )}
                            >
                                <div className="flex gap-4 items-center">
                                    <div className={cn(
                                        "w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500",
                                        isActive ? method.bg : "bg-white border border-zinc-100"
                                    )}>
                                        <Icon className={cn("w-5 h-5", isActive ? method.color : "text-zinc-300")} />
                                    </div>
                                    <div>
                                        <h4 className={cn(
                                            "font-black tracking-tight",
                                            isActive ? "text-zinc-900" : "text-zinc-400"
                                        )}>
                                            {method.name}
                                        </h4>
                                        <p className="text-[10px] font-medium text-zinc-400">{method.description}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    {isActive && (
                                        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                                            Available
                                        </span>
                                    )}
                                    <Switch
                                        checked={isActive}
                                        onCheckedChange={() => toggleMethod(method.id)}
                                        className="h-5 w-9 [&>span]:h-4 [&>span]:w-4 [&>span]:data-[state=checked]:translate-x-4"
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Preview / Tips Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="rounded-3xl border-zinc-200 bg-white overflow-hidden shadow-xl shadow-zinc-200/50 border-2">
                        <CardHeader className="p-6 border-b border-zinc-50 bg-zinc-50/30">
                            <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                                <ExternalLink className="w-4 h-4" />
                                Live Impact
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                            <p className="text-[11px] font-medium text-zinc-500 leading-relaxed italic">
                                "การปิดช่องทางที่นี่ จะทำให้ออฟชั่นนั้นหายไปจากเว็บไซต์ของคุณ <span className="text-black font-black underline">ทั้งหมด</span> ทันที แม้ว่าจะเปิดไว้ในหน้าตั้งค่ารายเว็บก็ตาม"
                            </p>
                            <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100 space-y-3">
                                <h5 className="text-[10px] font-black uppercase text-zinc-400">ช่องทางที่เปิดอยู่ ({enabledMethods.length})</h5>
                                <div className="flex flex-wrap gap-2">
                                    {enabledMethods.map(id => {
                                        const res = METHOD_RESOURCES.find(m => m.id === id)
                                        return (
                                            <div key={id} className="text-[9px] font-bold bg-white px-2 py-1 rounded-lg border border-zinc-200">
                                                {res?.name}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl bg-zinc-900 text-white p-6 border-none shadow-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <ShieldCheck className="w-5 h-5 text-emerald-400" />
                            <h4 className="text-xs font-black uppercase tracking-widest">Master Switch</h4>
                        </div>
                        <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">
                            หากมีเหตุขัดข้องทางเทคนิคจากผู้ให้บริการ (เช่น บัตรเครดิตล่ม) คุณสามารถมาปิดการรับชำระเงินที่นี่เพื่อรักษาประสบการณ์ที่ดีของลูกค้าได้ทันที
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    )
}
