'use client';

import { useState, useEffect } from "react"
import { Bell, Search, HelpCircle, ChevronDown, User, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
    const [merchant, setMerchant] = useState<{ name: string, username: string } | null>(null);

    useEffect(() => {
        fetch('/api/merchant/me')
            .then(res => res.json())
            .then(data => setMerchant(data))
            .catch(() => { });
    }, []);

    return (
        <header className="h-16 border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 hidden md:flex items-center justify-between px-8">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                    <Input
                        placeholder="ค้นหารายการ, ลูกค้า..."
                        className="pl-10 bg-zinc-50 border-zinc-100 text-zinc-900 focus-visible:ring-black h-9 text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Live Mode Badge */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 mr-2">
                    <Zap className="w-3 h-3 fill-emerald-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">ระบบเปิดใช้งานอยู่</span>
                </div>

                <div className="flex items-center gap-1 mr-4 border-r border-zinc-200 pr-4">
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-black hover:bg-zinc-100 h-9 w-9 rounded-full">
                        <HelpCircle className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-black hover:bg-zinc-100 h-9 w-9 rounded-full relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                    </Button>
                </div>

                <button className="flex items-center gap-2 pl-2 hover:bg-zinc-50 p-1 rounded-xl transition-all group">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white text-xs font-bold group-hover:scale-105 transition-transform">
                        {merchant?.name ? merchant.name[0].toUpperCase() : 'U'}
                    </div>
                    <div className="text-left hidden lg:block">
                        <p className="text-xs font-bold text-zinc-900 leading-none">{merchant?.name || 'Loading...'}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">@{merchant?.username || 'merchant'}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 ml-1 transition-colors" />
                </button>
            </div>
        </header>
    )
}
