'use client';

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import {
    LayoutDashboard,
    ArrowRightLeft,
    Wallet,
    Settings,
    LogOut,
    Globe,
    ChevronLeft,
    ChevronRight,
    Menu,
    Building2,
    ShieldCheck,
    Key,
    CreditCard
} from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();
    const [merchant, setMerchant] = useState<{ name: string } | null>(null);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        fetch('/api/merchant/me')
            .then(res => res.json())
            .then(data => setMerchant(data))
            .catch(() => { });
    }, []);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
        router.refresh();
    };

    if (!isMounted) return null; // Prevent hydration mismatch on initial render

    return (
        <aside
            className={cn(
                "border-r border-zinc-200 bg-white hidden md:flex flex-col z-20 transition-all duration-300 ease-in-out relative shadow-sm",
                isCollapsed ? "w-[80px]" : "w-[280px]"
            )}
        >
            {/* Toggle Button */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-8 w-6 h-6 bg-white border border-zinc-200 rounded-full flex items-center justify-center text-zinc-500 hover:text-black hover:border-zinc-300 shadow-sm transition-colors z-30"
            >
                {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            {/* Header */}
            <div className={cn(
                "h-20 flex items-center border-b border-zinc-100 transition-all duration-300",
                isCollapsed ? "justify-center px-0" : "px-6"
            )}>
                <Link href="/" className="flex items-center gap-3 group overflow-hidden">
                    <div className="w-10 h-10 min-w-[40px] rounded-xl bg-black flex items-center justify-center text-white font-bold text-lg transition-transform group-hover:scale-105 shadow-md shadow-zinc-200">
                        {merchant?.name ? merchant.name[0].toUpperCase() : 'G'}
                    </div>
                    <div className={cn(
                        "transition-all duration-300 overflow-hidden whitespace-nowrap",
                        isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
                    )}>
                        <span className="font-bold text-lg tracking-tight text-zinc-900 block group-hover:text-black transition-colors">GatewayKing</span>
                        <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider font-semibold truncate block max-w-[150px]">
                            {merchant?.name || 'Loading...'}
                        </span>
                    </div>
                </Link>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 p-3 space-y-1 mt-4 overflow-y-auto overflow-x-hidden">
                <NavItem
                    href="/dashboard"
                    icon={LayoutDashboard}
                    label="ภาพรวม"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard'}
                />
                <NavItem
                    href="/dashboard/transactions"
                    icon={ArrowRightLeft}
                    label="ประวัติธุรกรรม"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/transactions'}
                />
                <NavItem
                    href="/dashboard/withdraw"
                    icon={Wallet}
                    label="เบิกถอนเงิน"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/withdraw'}
                />
                <NavItem
                    href="/dashboard/projects"
                    icon={Globe}
                    label="จัดการเว็บไซต์"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/projects'}
                />
                <NavItem
                    href="/dashboard/methods"
                    icon={CreditCard}
                    label="ช่องทางชำระเงิน"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/methods'}
                />
                <div className={cn("my-4 border-t border-zinc-100 mx-2", isCollapsed ? "opacity-0" : "opacity-100")} />
                <NavItem
                    href="/dashboard/banks"
                    icon={Building2}
                    label="บัญชีรับเงิน"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/banks'}
                />
                <NavItem
                    href="/dashboard/verification"
                    icon={ShieldCheck}
                    label="ยืนยันตัวตน"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/verification'}
                />
                <NavItem
                    href="/dashboard/settings"
                    icon={Settings}
                    label="ตั้งค่าระบบ"
                    isCollapsed={isCollapsed}
                    isActive={pathname === '/dashboard/settings'}
                />
            </nav>

            {/* Footer */}
            <div className="p-3 border-t border-zinc-100 bg-zinc-50/50">
                <button
                    onClick={handleLogout}
                    className={cn(
                        "flex items-center gap-3 px-3 py-3 w-full text-zinc-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium group relative overflow-hidden",
                        isCollapsed && "justify-center"
                    )}
                >
                    <LogOut className={cn("w-5 h-5 transition-transform group-hover:-translate-x-0.5", isCollapsed ? "" : "")} />
                    <span className={cn(
                        "transition-all duration-300 whitespace-nowrap overflow-hidden",
                        isCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"
                    )}>
                        ออกจากระบบ
                    </span>

                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                        <div className="absolute left-14 bg-zinc-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                            ออกจากระบบ
                        </div>
                    )}
                </button>
            </div>
        </aside>
    )
}

function NavItem({
    href,
    icon: Icon,
    label,
    isCollapsed,
    isActive
}: {
    href: string,
    icon: any,
    label: string,
    isCollapsed: boolean,
    isActive: boolean
}) {
    return (
        <Link
            href={href}
            className={cn(
                "flex items-center gap-3 px-3.5 py-3 rounded-xl font-medium transition-all group relative",
                isActive
                    ? "bg-zinc-900 text-white shadow-md shadow-zinc-200"
                    : "text-zinc-500 hover:text-black hover:bg-zinc-100",
                isCollapsed && "justify-center px-2"
            )}
        >
            <Icon className={cn(
                "w-5 h-5 transition-transform",
                isActive ? "text-white" : "group-hover:scale-110"
            )} />

            <span className={cn(
                "transition-all duration-300 whitespace-nowrap overflow-hidden",
                isCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"
            )}>
                {label}
            </span>

            {/* Hover Tooltip when collapsed */}
            {isCollapsed && (
                <div className="absolute left-14 bg-zinc-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-lg">
                    {label}
                </div>
            )}
        </Link>
    )
}
