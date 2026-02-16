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
import { Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TransactionsTable } from "@/components/dashboard/TransactionsTable"

export default function TransactionsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">ประวัติธุรกรรม</h2>
                <p className="text-zinc-500">ตรวจสอบและจัดการรายการรับชำระเงินทั้งหมดของคุณ</p>
            </div>

            <TransactionsTable />
        </div>
    )
}
