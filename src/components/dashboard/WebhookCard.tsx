import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function WebhookCard() {
    return (
        <Card className="bg-white border-zinc-200 shadow-sm">
            <CardHeader>
                <CardTitle className="text-zinc-900 font-bold">การตั้งค่า Webhook</CardTitle>
                <CardDescription className="text-zinc-500">เราจะส่งข้อมูลอัปเดตธุรกรรมไปยังเซิร์ฟเวอร์ของคุณแบบเรียลไทม์</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Webhook Endpoint URL</Label>
                    <Input
                        placeholder="https://your-site.com/api/webhook"
                        className="bg-zinc-50 border-zinc-200 text-zinc-900 focus-visible:ring-black placeholder:text-zinc-400 h-11"
                    />
                    <p className="text-[10px] text-zinc-400 font-medium tracking-tight">ระบบรองรับการส่งคำขอแบบ POST พร้อมข้อมูลรูปแบบ JSON</p>
                </div>
            </CardContent>
            <CardFooter className="border-t border-zinc-100 bg-zinc-50/30 pt-4 flex justify-end">
                <Button className="bg-black hover:bg-zinc-800 text-white font-bold h-10 px-8 rounded-xl shadow-lg shadow-black/10">
                    บันทึกที่อยู่ URL
                </Button>
            </CardFooter>
        </Card>
    )
}
