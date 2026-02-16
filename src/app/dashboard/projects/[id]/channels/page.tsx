'use client';

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import {
    ChevronLeft,
    Smartphone,
    CreditCard,
    QrCode,
    Wallet,
    ShieldCheck,
    Zap,
    Banknote,
    ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const CHANNELS = [
    {
        id: 'QR_PROMPTPAY',
        name: 'QR PromptPay',
        description: 'รับชำระผ่านไทยควอาร์โค้ด ทุกแอปธนาคาร',
        icon: QrCode,
        color: 'text-blue-600',
        bg: 'bg-blue-50'
    },
    {
        id: 'MOBILE_BANKING',
        name: 'Mobile Banking',
        description: 'K PLUS, SCB Easy, Krungthai NEXT, และอื่นๆ',
        icon: Smartphone,
        color: 'text-emerald-600',
        bg: 'bg-emerald-50'
    },
    {
        id: 'CREDIT_CARD',
        name: 'Credit & Debit Card',
        description: 'Visa, Mastercard, JCB, และ UnionPay',
        icon: CreditCard,
        color: 'text-orange-600',
        bg: 'bg-orange-50'
    },
    {
        id: 'TRUEMONEY',
        name: 'TrueMoney Wallet',
        description: 'รับรำชำระผ่านวอลเล็ตยอดนิยมอันดับ 1',
        icon: Wallet,
        color: 'text-orange-500',
        bg: 'bg-orange-100/50'
    },
    {
        id: 'BILL_PAYMENT',
        name: 'Bill Payment',
        description: 'ชำระผ่านเคาน์เตอร์เซอร์วิส และตู้บุญเติม',
        icon: Banknote,
        color: 'text-zinc-600',
        bg: 'bg-zinc-100'
    }
]

export default function ProjectChannelsPage() {
    const { id } = useParams()
    const router = useRouter()
    const [project, setProject] = useState<any>(null)
    const [enabledChannels, setEnabledChannels] = useState<string[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        fetchProject()
    }, [id])

    const fetchProject = async () => {
        try {
            const res = await fetch(`/api/projects/${id}`)
            if (res.ok) {
                const data = await res.json()
                setProject(data)
                setEnabledChannels(data.enabledChannels || [])
            } else {
                router.push('/dashboard/projects')
            }
        } catch (error) {
            console.error('Failed to fetch project')
        } finally {
            setIsLoading(false)
        }
    }

    const toggleChannel = (channelId: string) => {
        setEnabledChannels(prev =>
            prev.includes(channelId)
                ? prev.filter(c => c !== channelId)
                : [...prev, channelId]
        )
    }

    const handleSave = async () => {
        setIsSaving(true)
        try {
            const res = await fetch(`/api/projects/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ enabledChannels })
            })
            if (res.ok) {
                // Success notification or feedback
                setTimeout(() => setIsSaving(false), 500)
            }
        } catch (error) {
            console.error('Failed to save channels')
            setIsSaving(false)
        }
    }

    if (isLoading) {
        return <div className="p-8 text-center animate-pulse text-zinc-400">Loading configurations...</div>
    }

    return (
        <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/projects">
                        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-zinc-100">
                            <ChevronLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Payment Gateway Config</span>
                        </div>
                        <h2 className="text-2xl font-black tracking-tight text-zinc-900">
                            ตั้งค่าช่องทางชำระเงิน <span className="text-zinc-400 font-medium">/ {project?.name}</span>
                        </h2>
                    </div>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-black text-white hover:bg-zinc-800 rounded-xl px-8 h-12 font-black text-xs uppercase tracking-widest shadow-xl shadow-black/10 transition-all active:scale-95"
                >
                    {isSaving ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า'}
                </Button>
            </div>

            <div className="grid gap-8 md:grid-cols-12">
                {/* Channels List */}
                <div className="md:col-span-8 space-y-4">
                    <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100 flex items-center gap-3 mb-6">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        <p className="text-xs font-bold text-zinc-600">ช่องทางที่เลือกจะปรากฏในหน้า Checkout สำหรับลูกค้าของโปรเจกต์นี้ทันที</p>
                    </div>

                    <div className="grid gap-3">
                        {CHANNELS.map((channel) => {
                            const isEnabled = enabledChannels.includes(channel.id)
                            const Icon = channel.icon

                            return (
                                <div
                                    key={channel.id}
                                    className={cn(
                                        "group flex items-center justify-between p-5 rounded-2xl border-2 transition-all duration-300",
                                        isEnabled
                                            ? "bg-white border-black shadow-lg shadow-zinc-100"
                                            : "bg-zinc-50/50 border-zinc-100 hover:border-zinc-200"
                                    )}
                                >
                                    <div className="flex gap-5">
                                        <div className={cn(
                                            "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500",
                                            isEnabled ? channel.bg : "bg-white border border-zinc-100"
                                        )}>
                                            <Icon className={cn("w-6 h-6", isEnabled ? channel.color : "text-zinc-400")} />
                                        </div>
                                        <div>
                                            <h4 className={cn(
                                                "font-black tracking-tight",
                                                isEnabled ? "text-zinc-900" : "text-zinc-500"
                                            )}>
                                                {channel.name}
                                            </h4>
                                            <p className="text-xs font-medium text-zinc-400">{channel.description}</p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={isEnabled}
                                        onCheckedChange={() => toggleChannel(channel.id)}
                                        className="data-[state=checked]:bg-black"
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Info Card */}
                <div className="md:col-span-4 space-y-6">
                    <Card className="rounded-2xl border-zinc-100 bg-zinc-50/50 p-6 space-y-6 sticky top-8">
                        <div>
                            <h4 className="text-sm font-black text-zinc-900 uppercase tracking-widest mb-4">สรุปการตั้งค่า</h4>
                            <div className="space-y-3">
                                {enabledChannels.length > 0 ? (
                                    enabledChannels.map(id => {
                                        const c = CHANNELS.find(ch => ch.id === id)
                                        return (
                                            <div key={id} className="flex items-center gap-2 text-xs font-bold text-zinc-600 bg-white p-2 rounded-lg border border-zinc-100">
                                                <div className={cn("w-1.5 h-1.5 rounded-full", c?.color.replace('text', 'bg'))} />
                                                {c?.name}
                                            </div>
                                        )
                                    })
                                ) : (
                                    <p className="text-xs italic text-zinc-400">ยังไม่ได้เลือกช่องทางชำระเงิน</p>
                                )}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-zinc-200">
                            <h4 className="text-sm font-black text-zinc-900 uppercase tracking-widest mb-3">Live Checkout</h4>
                            <p className="text-[10px] font-medium text-zinc-500 mb-4 italic">
                                พัฒนาหน้าการชำระเงินของคุณได้ทันทีโดยใช้ API Endpoint ของโปรเจกต์นี้
                            </p>
                            <Link href={`/pay/test?projectId=${id}`} target="_blank">
                                <Button variant="outline" className="w-full rounded-xl border-zinc-200 hover:bg-zinc-100 text-[10px] font-black uppercase tracking-widest h-10">
                                    ดูตัวอย่างหน้าชำระเงิน <ArrowRight className="w-3 h-3 ml-2" />
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
