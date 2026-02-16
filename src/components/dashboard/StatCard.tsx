import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
    title: string
    value: string
    change: string
    icon: LucideIcon
    className?: string
}

export function StatCard({ title, value, change, icon: Icon, className }: StatCardProps) {
    const isDark = className?.includes('bg-zinc-900') || className?.includes('bg-black');

    return (
        <Card className={cn(
            "border-zinc-200 shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden relative",
            isDark ? "bg-zinc-900 text-white border-zinc-800" : "bg-white",
            className
        )}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className={cn(
                    "text-[10px] font-bold uppercase tracking-[0.2em]",
                    isDark ? "text-zinc-400" : "text-zinc-500"
                )}>
                    {title}
                </CardTitle>
                <div className={cn(
                    "p-2 rounded-xl",
                    isDark ? "bg-zinc-800" : "bg-zinc-50"
                )}>
                    <Icon className={cn("h-4 w-4", isDark ? "text-zinc-100" : "text-zinc-900")} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-black tracking-tight">{value}</div>
                <p className={cn(
                    "text-[10px] font-bold mt-1.5 flex items-center gap-1",
                    isDark ? "text-zinc-400" : "text-emerald-600"
                )}>
                    {change}
                </p>
            </CardContent>
        </Card>
    )
}
