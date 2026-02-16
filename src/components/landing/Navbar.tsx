import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
            <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        G
                    </div>
                    <span className="font-bold text-lg tracking-tight text-white">GatewayKing</span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Features</Link>
                    <Link href="#pricing" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Pricing</Link>
                    <Link href="/docs" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Docs</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/auth/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                        Login
                    </Link>
                    <Link href="/auth/register">
                        <Button className="bg-white text-black hover:bg-zinc-200">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
