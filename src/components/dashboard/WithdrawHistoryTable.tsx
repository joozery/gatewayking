'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Clock, CheckCircle2, XCircle, RefreshCw, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"

export function WithdrawHistoryTable() {
    const [withdrawals, setWithdrawals] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchWithdrawals = async () => {
        setIsLoading(true)
        try {
            const res = await fetch('/api/merchant/transactions?type=WITHDRAWAL&limit=10')
            const data = await res.json()
            if (data.transactions) {
                setWithdrawals(data.transactions)
            }
        } catch (error) {
            console.error('Failed to fetch withdrawals')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchWithdrawals()
    }, [])

    return (
        <Card className="md:col-span-2 bg-white border-zinc-200 shadow-sm rounded-2xl overflow-hidden flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-50 pb-6">
                <div>
                    <CardTitle className="text-xl font-black text-zinc-900">ประวัติการถอนเงิน</CardTitle>
                    <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-bold">Withdrawal Registry</p>
                </div>
                <button
                    onClick={fetchWithdrawals}
                    className="p-2 hover:bg-zinc-50 rounded-xl transition-colors group"
                >
                    <RefreshCw className={cn("w-4 h-4 text-zinc-400 group-hover:text-black", isLoading && "animate-spin")} />
                </button>
            </CardHeader>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-100 bg-zinc-50/50 hover:bg-transparent">
                            <TableHead className="text-zinc-500 font-bold h-12 px-6 uppercase text-[10px] tracking-[0.2em]">วัน-เวลา</TableHead>
                            <TableHead className="text-zinc-500 font-bold h-12 uppercase text-[10px] tracking-[0.2em]">ยอดถอน (THB)</TableHead>
                            <TableHead className="text-zinc-500 font-bold h-12 uppercase text-[10px] tracking-[0.2em]">ธนาคารปลายทาง</TableHead>
                            <TableHead className="text-zinc-500 font-bold h-12 text-center px-6 uppercase text-[10px] tracking-[0.2em]">สถานะ</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <TableRow key={i} className="animate-pulse">
                                    <TableCell colSpan={4} className="h-16 bg-zinc-50/50" />
                                </TableRow>
                            ))
                        ) : withdrawals.length > 0 ? (
                            withdrawals.map((w) => (
                                <TableRow key={w.id} className="border-zinc-100 hover:bg-zinc-50/10 transition-colors">
                                    <TableCell className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-zinc-900">{new Date(w.timestamp).toLocaleDateString('th-TH')}</span>
                                            <span className="text-[10px] text-zinc-400">{new Date(w.timestamp).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-zinc-900 font-black text-sm">฿{w.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center">
                                                <Wallet className="w-4 h-4 text-zinc-400" />
                                            </div>
                                            <span className="text-[11px] font-bold text-zinc-600 uppercase">BANK TRANSFER</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center px-6">
                                        <StatusBadge status={w.status} />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="h-40 text-center py-10">
                                    <p className="text-zinc-400 text-sm italic">ไม่มีประวัติการแจ้งถอนเงิน</p>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function StatusBadge({ status }: { status: string }) {
    switch (status) {
        case 'SUCCESS':
            return (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-600 border border-emerald-100 uppercase tracking-tighter">
                    <CheckCircle2 className="w-3 h-3" /> สำเร็จ
                </span>
            );
        case 'FAILED':
            return (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[9px] font-black text-red-600 border border-red-100 uppercase tracking-tighter">
                    <XCircle className="w-3 h-3" /> ล้มเหลว
                </span>
            );
        default:
            return (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-[9px] font-black text-orange-600 border border-orange-100 uppercase tracking-tighter animate-pulse">
                    <Clock className="w-3 h-3" /> รออนุมัติ
                </span>
            );
    }
}
