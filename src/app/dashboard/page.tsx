'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    ArrowUpRight,
    ArrowDownLeft,
    Wallet,
    Activity,
    Globe,
    Zap,
    Key,
    Code2,
    ShieldCheck,
    Clock,
    CheckCircle2,
    RefreshCcw,
    ChevronRight,
    ArrowRight
} from "lucide-react"
import { StatCard } from "@/components/dashboard/StatCard"
import { RecentTransactions } from "@/components/dashboard/RecentTransactions"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const [stats, setStats] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/merchant/stats')
            .then(res => res.json())
            .then(data => {
                setStats(data);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, []);

    // Simulated chart data
    const chartData = [
        { name: '00:00', volume: 400 },
        { name: '04:00', volume: 700 },
        { name: '08:00', volume: 1200 },
        { name: '12:00', volume: 2100 },
        { name: '16:00', volume: 1800 },
        { name: '20:00', volume: 2400 },
        { name: '23:59', volume: 3100 },
    ];

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-zinc-500 animate-pulse">
                <RefreshCcw className="w-10 h-10 animate-spin mb-4 text-zinc-300" />
                <p className="font-medium text-lg">กำลังรวบรวมข้อมูลหลังบ้าน...</p>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700">
            {/* Top Bar / Greeting */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Gateway Online</span>
                    </div>
                    <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900">แผงควบคุมหลัก</h2>
                    <p className="text-zinc-500 mt-1 max-w-md">ยินดีต้อนรับสู่ศูนย์กลางการจัดการ GatewayKings ของคุณ</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/dashboard/withdraw">
                        <Button className="rounded-xl bg-black hover:bg-zinc-800 text-white shadow-lg transition-all active:scale-95">
                            <Wallet className="w-4 h-4 mr-2" />
                            เบิกถอนเงิน
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="ยอดเงินคงเหลือรวม"
                    value={`฿${stats?.balance?.toLocaleString() || '0.00'}`}
                    change="พร้อมเบิกถอนทันที"
                    icon={Wallet}
                    className="bg-zinc-900 text-white border-zinc-800"
                />
                <StatCard
                    title="ยอดรับวันนี้"
                    value={`฿${stats?.todayVolume?.toLocaleString() || '0.00'}`}
                    change="+12.5% จากเมื่อวาน"
                    icon={Zap}
                />
                <StatCard
                    title="Success Rate"
                    value="99.2%"
                    change="Gateway Reliability"
                    icon={ShieldCheck}
                />
                <StatCard
                    title="Pending Ops"
                    value={stats?.pendingCount?.toString() || '0'}
                    change="รอการประมวลผล"
                    icon={Clock}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-7 ">
                {/* Usage Chart Section */}
                <Card className="lg:col-span-4 border-zinc-200 shadow-sm bg-white overflow-hidden flex flex-col rounded-2xl">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
                        <div>
                            <CardTitle className="text-xl font-bold">Transaction Volume</CardTitle>
                            <CardDescription>ปริมาณธุรกรรมเรียลไทม์ (24 ชม. ล่าสุด)</CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded">Hourly</span>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1 min-h-[300px] w-full mt-auto">
                        <ResponsiveContainer width="100%" height={320}>
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#000" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#000" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#888' }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#888' }}
                                    tickFormatter={(val) => `฿${val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val}`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    formatter={(value: any) => [`฿${(value || 0).toLocaleString()}`, 'ปริมาณการชำระ']}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="volume"
                                    stroke="#000"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorArea)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Developer / Project Quick Access */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Project Volume Breakdown */}
                    <Card className="border-zinc-200 shadow-sm bg-white rounded-2xl">
                        <CardHeader className="pb-3 text-center border-b border-zinc-50">
                            <CardTitle className="text-lg font-bold">สัดส่วนตามโครงการ</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                {stats?.projectStats?.length > 0 ? (
                                    stats.projectStats.map((p: any) => (
                                        <div key={p.projectId} className="group flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-zinc-300 transition-all cursor-default">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-zinc-100 shadow-sm group-hover:scale-110 transition-transform">
                                                    <Globe className="w-5 h-5 text-zinc-600" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-zinc-900">{p.name}</div>
                                                    <div className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">{p.count} Transactions</div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm font-bold text-zinc-900 items-baseline flex gap-1">
                                                    ฿{p.totalVolume.toLocaleString()}
                                                </div>
                                                <div className="text-[10px] text-emerald-600 font-bold">Active</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-10">
                                        <Globe className="w-10 h-10 text-zinc-200 mx-auto mb-2" />
                                        <p className="text-zinc-400 text-sm">ยังไม่พบข้อมูลแยกโปรเจกต์</p>
                                    </div>
                                )}

                                <Link href="/dashboard/projects" className="block mt-2">
                                    <Button variant="ghost" className="w-full text-xs text-zinc-500 hover:text-black">
                                        จัดการเว็บไซต์ทั้งหมด <ChevronRight className="w-3 h-3 ml-1" />
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Developer Tools Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/dashboard/settings" className="block">
                            <div className="h-full p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:border-zinc-400 hover:shadow-md transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-zinc-50 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:scale-110" />
                                <Key className="w-6 h-6 text-zinc-900 mb-3 relative" />
                                <h4 className="font-bold text-zinc-900 relative">API Keys</h4>
                                <p className="text-[10px] text-zinc-500 relative">จัดการกุญแจเชื่อมต่อ</p>
                            </div>
                        </Link>
                        <Link href="/dashboard/settings" className="block">
                            <div className="h-full p-5 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:border-zinc-400 hover:shadow-md transition-all group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:scale-110" />
                                <Code2 className="w-6 h-6 text-zinc-900 mb-3 relative" />
                                <h4 className="font-bold text-zinc-900 relative">API Docs</h4>
                                <p className="text-[10px] text-zinc-500 relative">วิธีการเชื่อมต่อระบบ</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid gap-6 lg:grid-cols-7 ">
                <div className="lg:col-span-4 rounded-2xl overflow-hidden">
                    <RecentTransactions transactions={stats?.recentTransactions} />
                </div>

                <div className="lg:col-span-3">
                    <Card className="bg-black text-white border-zinc-800 rounded-2xl overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-zinc-800/50 rounded-full -mr-20 -mt-20 blur-3xl transition-all group-hover:scale-150" />
                        <CardHeader>
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                Gateway Verified
                            </CardTitle>
                            <CardDescription className="text-zinc-400 text-xs">สถานะความปลอดภัยสูงสุด</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 pb-8">
                            <p className="text-sm text-zinc-300 leading-relaxed">ระบบของคุณได้รับการปกป้องด้วยการเข้ารหัส 256-bit AES และรองรับการแจ้งเตือน Webhook แบบ Real-time.</p>
                            <div className="pt-2 flex flex-wrap gap-2">
                                <span className="text-[10px] font-bold px-2 py-1 bg-zinc-800 rounded-lg text-emerald-400">DDoS Protection</span>
                                <span className="text-[10px] font-bold px-2 py-1 bg-zinc-800 rounded-lg text-emerald-400">SSL Secure</span>
                                <span className="text-[10px] font-bold px-2 py-1 bg-zinc-800 rounded-lg text-emerald-400">Fraud Detection</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
