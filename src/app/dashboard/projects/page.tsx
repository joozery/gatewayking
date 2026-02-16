'use client';

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Plus, Globe, ExternalLink, Badge, ShieldCheck, Zap, MoreHorizontal, Settings2, Trash2, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [name, setName] = useState('')
    const [domain, setDomain] = useState('')
    const [webhookUrl, setWebhookUrl] = useState('')

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            const res = await fetch('/api/projects')
            const data = await res.json()
            if (res.ok && Array.isArray(data)) {
                setProjects(data)
            } else {
                setProjects([])
            }
        } catch (error) {
            console.error('Fetch error:', error)
            setProjects([])
        } finally {
            setIsLoading(false)
        }
    }

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, domain, webhookUrl })
            })
            if (res.ok) {
                setName('')
                setDomain('')
                setWebhookUrl('')
                fetchProjects()
            }
        } catch (error) {
            console.error('Failed to create project')
        }
    }

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Enterprise Ready</span>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-zinc-900">จัดการเว็บไซต์</h2>
                    <p className="text-zinc-500 mt-1 max-w-lg text-xs font-medium">เชื่อมต่อและจัดการแอปพลิเคชันทั้งหมดของคุณเข้ากับระบบ GatewayKings</p>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12 items-start">
                {/* Create Project Card (Sticky-ish) */}
                <div className="lg:col-span-4 sticky top-8">
                    <Card className="bg-white border-zinc-200 shadow-xl shadow-zinc-200/50 rounded-2xl overflow-hidden">
                        <CardHeader className="p-6 pb-2">
                            <div className="w-10 h-10 rounded-xl bg-zinc-900 text-white flex items-center justify-center mb-3 shadow-lg shadow-zinc-900/10">
                                <Plus className="w-5 h-5" />
                            </div>
                            <CardTitle className="text-xl font-black">เพิ่มเว็บไซต์ใหม่</CardTitle>
                            <CardDescription className="text-xs font-medium">เริ่มเส้นทางการชำระเงินที่ไร้รอยต่อ</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6 pt-2">
                            <form onSubmit={handleCreateProject} className="space-y-4">
                                <div className="space-y-2.5">
                                    <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">ชื่อโปรเจกต์</Label>
                                    <Input
                                        id="name"
                                        placeholder="เช่น E-commerce Platform"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="bg-zinc-50/50 border-2 border-zinc-100 text-zinc-900 focus-visible:ring-black h-10 rounded-xl font-bold text-xs"
                                        required
                                    />
                                </div>
                                <div className="space-y-2.5">
                                    <Label htmlFor="domain" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">โดเมนหลัก</Label>
                                    <Input
                                        id="domain"
                                        placeholder="myshop.com"
                                        value={domain}
                                        onChange={(e) => setDomain(e.target.value)}
                                        className="bg-zinc-50/50 border-2 border-zinc-100 text-zinc-900 focus-visible:ring-black h-10 rounded-xl font-bold text-xs"
                                    />
                                </div>
                                <div className="space-y-2.5">
                                    <Label htmlFor="webhook" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">Webhook Endpoint</Label>
                                    <Input
                                        id="webhook"
                                        placeholder="https://myshop.com/api/webhook"
                                        value={webhookUrl}
                                        onChange={(e) => setWebhookUrl(e.target.value)}
                                        className="bg-zinc-50/50 border-2 border-zinc-100 text-zinc-900 focus-visible:ring-black h-10 rounded-xl font-bold text-xs"
                                    />
                                </div>
                                <Button type="submit" className="w-full bg-black text-white hover:bg-zinc-800 rounded-xl h-12 font-black text-xs uppercase tracking-widest mt-2 shadow-xl shadow-black/10 active:scale-95 transition-all">
                                    สร้างเว็บไซต์ใหม่
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Projects List */}
                <div className="lg:col-span-8 space-y-6">
                    {isLoading ? (
                        <div className="grid gap-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-32 rounded-[2rem] bg-zinc-100 animate-pulse" />
                            ))}
                        </div>
                    ) : projects.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-zinc-50 border-2 border-dashed border-zinc-200">
                            <div className="w-14 h-14 rounded-2xl bg-zinc-100 flex items-center justify-center mb-4">
                                <Globe className="w-6 h-6 text-zinc-300" />
                            </div>
                            <h3 className="text-lg font-black text-zinc-900 italic">No Domains Registered</h3>
                            <p className="text-[10px] text-zinc-400 mt-1 font-medium italic">Your projects will appear here once created.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {projects.map((project) => (
                                <Card key={project._id} className="group bg-white border-zinc-200 rounded-2xl overflow-hidden hover:border-black hover:shadow-xl hover:shadow-zinc-200 transition-all duration-500 border-2">
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center border-2 border-zinc-100 group-hover:bg-black group-hover:border-black transition-all duration-500">
                                                    <Globe className="w-6 h-6 text-zinc-400 group-hover:text-white transition-all duration-500" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <h3 className="text-lg font-black text-zinc-900 tracking-tight">{project.name}</h3>
                                                        <span className={cn(
                                                            "text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border",
                                                            project.status === 'ACTIVE'
                                                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                                                                : 'bg-red-50 text-red-600 border-red-100'
                                                        )}>
                                                            {project.status === 'ACTIVE' ? 'Online' : 'Offline'}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-sm font-bold text-zinc-400">
                                                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                                                        {project.domain || 'direct-integration.app'}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-zinc-100">
                                                    <Settings2 className="w-5 h-5 text-zinc-400" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 hover:text-red-600">
                                                    <Trash2 className="w-5 h-5 text-zinc-400" />
                                                </Button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                                            <ProjectStat label="Total Volume" value="฿0.00" />
                                            <ProjectStat label="Daily Vol." value="฿0.00" />
                                            <ProjectStat label="Success Rate" value="100%" color="text-emerald-600" />
                                            <ProjectStat label="Reliability" value="99.9%" />
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                                                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">SSL & Fraud Protection Active</span>
                                            </div>
                                            <Link href={`/dashboard/projects/${project._id}/channels`}>
                                                <Button variant="link" className="text-zinc-900 font-black text-[10px] uppercase tracking-widest p-0 flex items-center gap-1 group-hover:translate-x-1 transition-transform h-auto">
                                                    Manage Channels <ArrowRight className="w-3 h-3" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function ProjectStat({ label, value, color = "text-zinc-900" }: { label: string, value: string, color?: string }) {
    return (
        <div>
            <div className="text-[8px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-0.5">{label}</div>
            <div className={cn("text-xs font-black tracking-tight", color)}>{value}</div>
        </div>
    )
}
