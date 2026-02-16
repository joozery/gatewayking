import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Copy, RefreshCw, EyeOff } from "lucide-react"
import { ApiKeysCard } from "@/components/dashboard/ApiKeysCard"
import { WebhookCard } from "@/components/dashboard/WebhookCard"

export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">ตั้งค่าระบบ</h2>
                <p className="text-zinc-500">จัดการข้อมูลบัญชีและคีย์สำหรับเชื่อมต่อระบบ</p>
            </div>

            <div className="grid gap-6">
                {/* API Keys Section */}
                <ApiKeysCard />

                {/* Webhook Section */}
                <WebhookCard />
            </div>
        </div>
    )
}
