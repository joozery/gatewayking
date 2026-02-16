'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    ShieldCheck,
    UserCheck,
    FileText,
    Clock,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    Lock
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function VerificationPage() {
    return (
        <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Merchant Verification</span>
                </div>
                <h2 className="text-4xl font-black tracking-tight text-zinc-900">ยืนยันตัวตนของคุณ</h2>
                <p className="text-zinc-500 max-w-lg mx-auto text-sm font-medium">ทำขั้นตอน KYC ให้เสร็จสิ้นเพื่อเพิ่มวงเงินการทำธุรกรรมและเปิดใช้งานระบบ Checkout เต็มรูปแบบ</p>
            </div>

            {/* Status Overview */}
            <div className="grid gap-6 md:grid-cols-3">
                <StatusCard
                    icon={UserCheck}
                    label="สถานะปัจจุบัน"
                    value="ไม่ได้ดำเนินการ"
                    description="กรุณาส่งเอกสารตรวจสอบ"
                    color="text-zinc-400"
                />
                <StatusCard
                    icon={Lock}
                    label="วงเงินธุรกรรม"
                    value="฿0.00 / เดือน"
                    description="ข้อจำกัดบัญชี Unverified"
                    color="text-zinc-400"
                />
                <StatusCard
                    icon={Clock}
                    label="ระยะเวลาตรวจสอบ"
                    value="1-3 วันทำการ"
                    description="หลังส่งเอกสารครบถ้วน"
                    color="text-blue-600"
                />
            </div>

            {/* Verification Steps */}
            <Card className="rounded-3xl border-zinc-200 bg-white overflow-hidden shadow-xl shadow-zinc-200/50">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-xl font-black italic">ขั้นตอนการขอยืนยันตัวตน</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                    <div className="grid gap-4">
                        <StepItem
                            number="1"
                            title="ข้อมูลส่วนตัว / นิติบุคคล"
                            description="กรอกข้อมูลเบื้องต้นเกี่ยวกับธุรกิจของคุณ"
                            status="PENDING"
                        />
                        <StepItem
                            number="2"
                            title="เอกสารประกอบการพิจารณา"
                            description="อัปโหลดสำเนาบัตรประชาชน หรือ หนังสือรับรองบริษัท"
                            status="LOCKED"
                        />
                        <StepItem
                            number="3"
                            title="ตรวจสอบหน้าเว็บไซต์ / แอป"
                            description="ทีมงานจะตรวจสอบช่องทางการใช้งานจริงของคุณ"
                            status="LOCKED"
                        />
                    </div>

                    <div className="pt-6 border-t border-zinc-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                            <Lock className="w-3 h-3" />
                            Secure 256-bit Encryption
                        </div>
                        <Button className="rounded-xl bg-black hover:bg-zinc-800 text-white px-8 h-12 font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all">
                            เริ่มขั้นตอนยืนยันตัวตน <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Help Note */}
            <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shrink-0 shadow-sm">
                    <AlertCircle className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                    <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight mb-1">ทำไมต้องยืนยันตัวตน?</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed font-medium">
                        เพื่อให้เป็นไปตามกฎหมายป้องกันการฟอกเงิน (AMLO) และความปลอดภัยของระบบ GatewayKings Merchant ทุกท่านจำเป็นต้องระบุตัวตนจริงก่อนเริ่มรับชำระเงินผ่านระบบของเรา ข้อมูลของคุณจะถูกเก็บเป็นความลับสูงสุด
                    </p>
                </div>
            </div>
        </div>
    )
}

function StatusCard({ icon: Icon, label, value, description, color }: any) {
    return (
        <Card className="rounded-2xl border-zinc-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-100">
                    <Icon className="w-4 h-4 text-zinc-900" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{label}</span>
            </div>
            <div className={cn("text-xl font-black tracking-tight mb-1", color)}>{value}</div>
            <p className="text-[10px] font-medium text-zinc-400 italic">{description}</p>
        </Card>
    )
}

function StepItem({ number, title, description, status }: any) {
    return (
        <div className={cn(
            "flex items-center justify-between p-5 rounded-2xl border transition-all",
            status === 'LOCKED' ? "bg-zinc-50/50 border-zinc-100 opacity-60" : "bg-white border-zinc-200 shadow-sm"
        )}>
            <div className="flex gap-5 items-center">
                <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg",
                    status === 'LOCKED' ? "bg-zinc-100 text-zinc-400" : "bg-black text-white"
                )}>
                    {number}
                </div>
                <div>
                    <h4 className="font-black text-zinc-900 tracking-tight">{title}</h4>
                    <p className="text-xs text-zinc-500 font-medium">{description}</p>
                </div>
            </div>
            {status === 'LOCKED' ? (
                <Lock className="w-5 h-5 text-zinc-300 mr-2" />
            ) : (
                <div className="px-3 py-1 rounded-full bg-zinc-100 text-[9px] font-black uppercase tracking-widest text-zinc-500 border border-zinc-200">
                    Ready
                </div>
            )}
        </div>
    )
}
