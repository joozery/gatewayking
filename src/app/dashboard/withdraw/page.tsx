import { WithdrawRequestForm } from "@/components/dashboard/WithdrawRequestForm"
import { WithdrawHistoryTable } from "@/components/dashboard/WithdrawHistoryTable"

export default function WithdrawPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">เบิกถอนเงิน</h2>
                <p className="text-zinc-500">จัดการการถอนเงินไปยังบัญชีธนาคารของคุณ</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Request Form */}
                <WithdrawRequestForm />

                {/* History Table */}
                <WithdrawHistoryTable />
            </div>
        </div>
    )
}
