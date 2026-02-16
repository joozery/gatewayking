'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Building2,
    Plus,
    Trash2,
    ShieldCheck,
    CreditCard,
    AlertCircle,
    CheckCircle2,
    Loader2,
    X
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function BanksPage() {
    const [banks, setBanks] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isAdding, setIsAdding] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Form states
    const [bankName, setBankName] = useState('')
    const [accountNumber, setAccountNumber] = useState('')
    const [accountName, setAccountName] = useState('')

    useEffect(() => {
        fetchBanks()
    }, [])

    const fetchBanks = async () => {
        try {
            const res = await fetch('/api/banks')
            if (res.ok) {
                const data = await res.json()
                setBanks(data)
            }
        } catch (error) {
            console.error('Failed to fetch banks')
        } finally {
            setIsLoading(false)
        }
    }

    const handleAddBank = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            const res = await fetch('/api/banks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bankName, accountNumber, accountName })
            })
            if (res.ok) {
                const newBank = await res.json()
                setBanks([newBank, ...banks])
                setIsAdding(false)
                setBankName('')
                setAccountNumber('')
                setAccountName('')
            }
        } catch (error) {
            console.error('Failed to add bank')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleDeleteBank = async (id: string) => {
        if (!confirm('ยืนยันการลบบัญชีธนาคารนี้?')) return;

        try {
            const res = await fetch(`/api/banks/${id}`, { method: 'DELETE' })
            if (res.ok) {
                setBanks(banks.filter(b => b._id !== id))
            }
        } catch (error) {
            console.error('Failed to delete bank')
        }
    }

    return (
        <div className="max-w-[1200px] mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Secure Settlement</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-zinc-900">จัดการบัญชีรับเงิน</h2>
                    <p className="text-zinc-500 mt-1 max-w-md text-xs font-medium">เพิ่มและจัดการบัญชีธนาคารสำหรับรับเงินจากการเบิกถอน</p>
                </div>
                {!isAdding && (
                    <Button
                        onClick={() => setIsAdding(true)}
                        className="rounded-xl bg-black hover:bg-zinc-800 text-white shadow-xl transition-all active:scale-95 px-6 h-10 font-black text-[10px] uppercase tracking-widest"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        เพิ่มบัญชีใหม่
                    </Button>
                )}
            </div>

            <div className="grid gap-8 lg:grid-cols-12 items-start">
                {/* Banks List or Form */}
                <div className="lg:col-span-8 space-y-4">
                    {isAdding ? (
                        <Card className="rounded-2xl border-2 border-black shadow-xl animate-in zoom-in-95 duration-200">
                            <CardHeader className="p-6 pb-2 flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="text-xl font-black">ระบุข้อมูลบัญชี</CardTitle>
                                    <CardDescription className="text-xs font-medium">กรุณาตรวจสอบข้อมูลให้ถูกต้องก่อนบันทึก</CardDescription>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setIsAdding(false)} className="rounded-full">
                                    <X className="w-5 h-5" />
                                </Button>
                            </CardHeader>
                            <CardContent className="p-6 pt-4">
                                <form onSubmit={handleAddBank} className="space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">ธนาคาร</Label>
                                            <Input
                                                placeholder="เช่น กสิกรไทย, ไทยพาณิชย์"
                                                value={bankName}
                                                onChange={e => setBankName(e.target.value)}
                                                required
                                                className="h-11 rounded-xl font-bold border-zinc-200 focus:ring-black"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">เลขที่บัญชี</Label>
                                            <Input
                                                placeholder="000-0-00000-0"
                                                value={accountNumber}
                                                onChange={e => setAccountNumber(e.target.value)}
                                                required
                                                className="h-11 rounded-xl font-bold border-zinc-200 focus:ring-black"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">ชื่อบัญชี</Label>
                                        <Input
                                            placeholder="ชื่อ-นามสกุล (ภาษาไทยหรืออังกฤษ ตามหน้าบุ๊คแบงค์)"
                                            value={accountName}
                                            onChange={e => setAccountName(e.target.value)}
                                            required
                                            className="h-11 rounded-xl font-bold border-zinc-200 focus:ring-black"
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => setIsAdding(false)}
                                            className="flex-1 h-11 rounded-xl font-black text-[10px] uppercase tracking-widest border-zinc-200"
                                        >
                                            ยกเลิก
                                        </Button>
                                        <Button
                                            disabled={isSubmitting}
                                            className="flex-1 h-11 rounded-xl bg-black text-white font-black text-[10px] uppercase tracking-widest shadow-lg shadow-black/10"
                                        >
                                            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'บันทึกบัญชี'}
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    ) : isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="w-8 h-8 animate-spin text-zinc-300" />
                        </div>
                    ) : banks.length === 0 ? (
                        <Card className="border-2 border-dashed border-zinc-200 bg-zinc-50/50 rounded-2xl">
                            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center mb-4 shadow-sm">
                                    <Building2 className="w-8 h-8 text-zinc-300" />
                                </div>
                                <h3 className="text-lg font-black text-zinc-900 italic">ยังไม่มีบัญชีรับเงิน</h3>
                                <p className="text-[10px] text-zinc-400 mt-1 max-w-[280px] font-medium leading-relaxed">กรุณาเพิ่มบัญชีธนาคารเพื่อให้ระบบสามารถโอนเงินจากการเบิกถอนให้คุณได้</p>
                                <Button
                                    variant="outline"
                                    onClick={() => setIsAdding(true)}
                                    className="mt-6 rounded-xl border-zinc-200 hover:bg-zinc-100 text-[10px] font-black uppercase tracking-widest h-10"
                                >
                                    เพิ่มบัญชีแรกของคุณ
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-3">
                            {banks.map((bank) => (
                                <Card key={bank._id} className="rounded-2xl border-zinc-200 bg-white overflow-hidden hover:border-black transition-all group border-2">
                                    <div className="p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-11 h-11 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                                                <Building2 className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h4 className="font-black text-zinc-900">{bank.bankName}</h4>
                                                    {bank.isPrimary && (
                                                        <span className="text-[8px] font-black uppercase bg-zinc-100 px-2 py-0.5 rounded-full text-zinc-500 border border-zinc-200">Primary</span>
                                                    )}
                                                </div>
                                                <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest leading-none mt-1">
                                                    {bank.accountNumber} • {bank.accountName}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            onClick={() => handleDeleteBank(bank._id)}
                                            variant="ghost"
                                            size="icon"
                                            className="rounded-xl hover:bg-red-50 hover:text-red-600 h-9 w-9"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>

                {/* Information Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="rounded-2xl bg-black text-white border-zinc-800 p-6 overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-800/50 rounded-full -mr-16 -mt-16 blur-3xl" />
                        <div className="relative space-y-4">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                <h4 className="text-xs font-black uppercase tracking-widest">Bank Verification</h4>
                            </div>
                            <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">
                                ทุกบัญชีธนาคารที่คุณเพิ่มต้องมี "ชื่อบัญชี" ตรงกับข้อมูลที่ใช้ยืนยันตัวตน (KYC) เพื่อความรวดเร็วในการตรวจสอบและโอนเงิน
                            </p>
                            <div className="pt-2 space-y-2">
                                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-tighter text-emerald-400">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Encrypted Data Storage
                                </div>
                                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-tighter text-emerald-400">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Instant Settlement Support
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="rounded-2xl border-zinc-100 bg-zinc-50 p-6">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-zinc-400 mt-0.5" />
                            <div>
                                <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-widest mb-1">ต้องการความช่วยเหลือ?</h4>
                                <p className="text-[10px] text-zinc-500 font-medium leading-normal">
                                    หากคุณมีปัญหาในการเพิ่มบัญชีธนาคาร กรุณาติดต่อฝ่ายสนับสนุนที่ <span className="font-bold text-black underline">@gatewayking_support</span>
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
