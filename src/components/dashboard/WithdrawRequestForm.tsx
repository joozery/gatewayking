import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function WithdrawRequestForm() {
    return (
        <Card className="md:col-span-1 bg-white border-zinc-200 shadow-sm h-fit">
            <CardHeader>
                <CardTitle className="text-zinc-900 font-bold">แจ้งถอนเงิน</CardTitle>
                <CardDescription className="text-zinc-500">ถอนเงินขั้นต่ำ: ฿100.00</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">จำนวนเงินที่ต้องการถอน</Label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold">฿</span>
                        <Input
                            placeholder="0.00"
                            className="pl-10 bg-zinc-50 border-zinc-200 text-zinc-900 focus-visible:ring-black h-12 font-bold text-lg"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">เลือกบัญชีธนาคาร</Label>
                    <select className="w-full h-12 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-900 font-medium focus:outline-none focus:ring-2 focus:ring-black appearance-none cursor-pointer">
                        <option>ธนาคารกสิกรไทย (**889)</option>
                        <option>ธนาคารไทยพาณิชย์ (**112)</option>
                    </select>
                </div>
                <Button className="w-full bg-black hover:bg-zinc-800 text-white font-bold h-12 rounded-xl shadow-lg shadow-black/10 transition-all">
                    ส่งคำขอถอนเงิน
                </Button>
            </CardContent>
        </Card>
    )
}
