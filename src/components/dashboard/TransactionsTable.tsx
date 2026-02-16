'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Search, Filter, ChevronLeft, ChevronRight, RefreshCw, Clock, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function TransactionsTable() {
    const [transactions, setTransactions] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [pagination, setPagination] = useState({
        currentPage: 1,
        pages: 1,
        total: 0
    })

    const fetchTransactions = async (page = 1) => {
        setIsLoading(true)
        try {
            const res = await fetch(`/api/merchant/transactions?page=${page}&search=${search}`)
            const data = await res.json()
            if (data.transactions) {
                setTransactions(data.transactions)
                setPagination(data.pagination)
            }
        } catch (error) {
            console.error('Failed to fetch transactions')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchTransactions(1)
        }, 500)
        return () => clearTimeout(timer)
    }, [search])

    return (
        <Card className="bg-white border-zinc-200 shadow-sm rounded-2xl overflow-hidden animate-in fade-in duration-500">
            <CardHeader className="border-b border-zinc-100 bg-zinc-50/20 px-6 py-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-2xl font-black text-zinc-900">บันทึกธุรกรรม</CardTitle>
                        <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-bold">Transaction Ledger</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative w-full md:w-72 group">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-black transition-colors" />
                            <Input
                                placeholder="ค้นหา REF หรือ รายละเอียด..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-11 bg-white border-zinc-200 text-zinc-900 focus-visible:ring-black rounded-xl h-11 border-2"
                            />
                        </div>
                        <Button
                            onClick={() => fetchTransactions(pagination.currentPage)}
                            variant="outline"
                            className="rounded-xl h-11 border-2 border-zinc-100 px-4 hover:bg-zinc-100"
                        >
                            <RefreshCw className={cn("h-4 w-4 text-zinc-500", isLoading && "animate-spin")} />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-zinc-100 bg-zinc-50/50 hover:bg-transparent">
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em] px-8">รายการ</TableHead>
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em]">ประเภท</TableHead>
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em]">โครงการ</TableHead>
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em]">วัน-เวลา</TableHead>
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em] text-right">จำนวนเงิน (THB)</TableHead>
                                <TableHead className="text-zinc-500 font-bold h-14 uppercase text-[10px] tracking-[0.2em] text-center px-8">สถานะ</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <TableRow key={i} className="animate-pulse">
                                        <TableCell colSpan={6} className="h-16 bg-zinc-50/30" />
                                    </TableRow>
                                ))
                            ) : transactions.length > 0 ? (
                                transactions.map((tx) => (
                                    <TableRow key={tx.id} className="border-zinc-100 hover:bg-zinc-50/50 transition-all group">
                                        <TableCell className="px-8">
                                            <div className="flex flex-col">
                                                <span className="text-[11px] font-black text-zinc-900 font-mono">#{tx.refId || tx.id.substring(0, 10)}</span>
                                                <span className="text-[10px] text-zinc-400 line-clamp-1">{tx.description || '-'}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className={cn(
                                                "text-[10px] font-bold px-2 py-0.5 rounded-md",
                                                tx.type === 'DEPOSIT' ? "text-emerald-600 bg-emerald-50" : "text-orange-600 bg-orange-50"
                                            )}>
                                                {tx.type === 'DEPOSIT' ? 'DEP' : 'WDL'}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-xs font-bold text-zinc-700">{tx.projectName}</span>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="text-xs text-zinc-900 font-medium">{new Date(tx.timestamp).toLocaleDateString('th-TH')}</span>
                                                <span className="text-[10px] text-zinc-400">{new Date(tx.timestamp).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <span className={cn(
                                                "text-sm font-black",
                                                tx.type === 'DEPOSIT' ? "text-zinc-900" : "text-zinc-900"
                                            )}>
                                                {tx.type === 'DEPOSIT' ? '+' : '-'} {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-center px-8">
                                            <StatusBadge status={tx.status} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-60 text-center py-20">
                                        <div className="flex flex-col items-center justify-center text-zinc-400">
                                            <Search className="w-10 h-10 mb-2 opacity-20" />
                                            <p className="text-sm font-medium">ไม่พบรายการธุรกรรมที่ตรงตามเงื่อนไข</p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination Footer */}
                <div className="px-8 py-6 border-t border-zinc-100 flex items-center justify-between bg-zinc-50/30">
                    <p className="text-xs text-zinc-500 font-medium">
                        Showing <span className="text-zinc-900 font-bold">{transactions.length}</span> of <span className="text-zinc-900 font-bold">{pagination.total}</span> records
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => fetchTransactions(pagination.currentPage - 1)}
                            disabled={pagination.currentPage === 1 || isLoading}
                            className="h-8 w-8 p-0 rounded-lg border-2 border-zinc-100"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: Math.min(pagination.pages, 5) }).map((_, i) => (
                                <Button
                                    key={i}
                                    variant={pagination.currentPage === i + 1 ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => fetchTransactions(i + 1)}
                                    className={cn(
                                        "h-8 w-8 p-0 rounded-lg font-bold text-xs",
                                        pagination.currentPage === i + 1 ? "bg-black text-white" : "border-2 border-zinc-100"
                                    )}
                                >
                                    {i + 1}
                                </Button>
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => fetchTransactions(pagination.currentPage + 1)}
                            disabled={pagination.currentPage === pagination.pages || isLoading}
                            className="h-8 w-8 p-0 rounded-lg border-2 border-zinc-100"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

function StatusBadge({ status }: { status: string }) {
    switch (status) {
        case 'SUCCESS':
            return (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[10px] font-black text-emerald-600 border border-emerald-100 uppercase tracking-tighter shadow-sm">
                    <CheckCircle2 className="w-3 h-3" /> SUCCESS
                </span>
            );
        case 'FAILED':
            return (
                <span className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-[10px] font-black text-red-600 border border-red-100 uppercase tracking-tighter shadow-sm">
                    <XCircle className="w-3 h-3" /> FAILED
                </span>
            );
        case 'EXPIRED':
            return (
                <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2.5 py-1 text-[10px] font-black text-zinc-500 border border-zinc-200 uppercase tracking-tighter shadow-sm">
                    <Clock className="w-3 h-3" /> EXPIRED
                </span>
            );
        default:
            return (
                <span className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1 text-[10px] font-black text-orange-500 border border-orange-100 uppercase tracking-tighter shadow-sm animate-pulse">
                    <Clock className="w-3 h-3" /> PENDING
                </span>
            );
    }
}
