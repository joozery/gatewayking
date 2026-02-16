import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/dashboard/Header"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex h-screen bg-zinc-50 text-zinc-900 overflow-hidden">
            <Sidebar />

            {/* Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header />

                {/* Main Content */}
                <main className="flex-1 overflow-auto relative">
                    {/* Mobile Header */}
                    <header className="md:hidden h-16 border-b border-zinc-200 flex items-center px-4 justify-between bg-white sticky top-0 z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded bg-black flex items-center justify-center text-white font-bold text-xs">
                                G
                            </div>
                            <span className="font-bold tracking-tight text-zinc-900">GatewayKing</span>
                        </div>
                        <button className="p-2 text-zinc-500 font-bold text-xs uppercase tracking-widest bg-zinc-100 rounded-lg">Menu</button>
                    </header>

                    <div className="p-6 md:p-8 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
