import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2, XCircle, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link";

interface Transaction {
    id: string;
    amount: number;
    status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED';
    type: 'DEPOSIT' | 'WITHDRAWAL';
    description: string;
    projectName: string;
    refId?: string;
    timestamp: string;
}

export function RecentTransactions({ transactions = [] }: { transactions?: Transaction[] }) {
    return (
        <Card className="h-full bg-white border-zinc-200 shadow-sm rounded-2xl overflow-hidden flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-50 pb-4">
                <div>
                    <CardTitle className="text-xl font-bold text-zinc-900">รายการล่าสุด</CardTitle>
                    <p className="text-xs text-zinc-500 mt-0.5">กิจกรรมธุรกรรม 5 รายการล่าสุดของคุณ</p>
                </div>
                <Link href="/dashboard/transactions">
                    <button className="text-[10px] font-bold text-zinc-900 hover:text-zinc-600 uppercase tracking-widest flex items-center gap-1">
                        ดูทั้งหมด <ArrowRight className="w-3 h-3" />
                    </button>
                </Link>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <div className="divide-y divide-zinc-50">
                    {transactions.length > 0 ? (
                        transactions.map((tx) => (
                            <div key={tx.id} className="flex items-center group cursor-default hover:bg-zinc-50/50 px-6 py-4 transition-all">
                                <div className={cn(
                                    "h-11 w-11 rounded-2xl flex items-center justify-center transition-all shadow-sm",
                                    tx.type === 'DEPOSIT' ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"
                                )}>
                                    {tx.type === 'DEPOSIT' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                                </div>
                                <div className="ml-4 flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-bold text-zinc-900 line-clamp-1">{tx.description || (tx.type === 'DEPOSIT' ? 'รับชำระเงิน' : 'เบิกถอนเงิน')}</p>
                                        <StatusBadge status={tx.status} />
                                    </div>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tight">{tx.projectName}</span>
                                        <span className="text-[10px] text-zinc-300">•</span>
                                        <span className="text-[10px] text-zinc-400 font-medium">{new Date(tx.timestamp).toLocaleString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={cn(
                                        "text-sm font-black",
                                        tx.type === 'DEPOSIT' ? "text-zinc-900" : "text-zinc-900"
                                    )}>
                                        {tx.type === 'DEPOSIT' ? '+' : '-'}฿{tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </p>
                                    <p className="text-[9px] text-zinc-400 font-mono mt-0.5">REF: {tx.refId?.substring(0, 10) || tx.id.substring(0, 8)}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                            <Clock className="w-10 h-10 mb-2 opacity-20" />
                            <p className="text-sm font-medium">ยังพบรายการธุรกรรมในขณะนี้</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}

function StatusBadge({ status }: { status: string }) {
    switch (status) {
        case 'SUCCESS':
            return (
                <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    Success
                </span>
            );
        case 'FAILED':
            return (
                <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-red-600 bg-red-50 px-1.5 py-0.5 rounded-md">
                    <XCircle className="w-2.5 h-2.5" />
                    Failed
                </span>
            );
        case 'EXPIRED':
            return (
                <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded-md">
                    <Clock className="w-2.5 h-2.5" />
                    Expired
                </span>
            );
        default:
            return (
                <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded-md animate-pulse">
                    <Clock className="w-2.5 h-2.5" />
                    Pending
                </span>
            );
    }
}
