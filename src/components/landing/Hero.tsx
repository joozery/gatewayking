'use client'
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
    return (
        <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto max-w-2xl"
                >
                    <div className="mb-8 flex justify-center">
                        <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-zinc-400 ring-1 ring-white/10 hover:ring-white/20">
                            Announcing our new generic API <Link href="/docs" className="font-semibold text-indigo-400"><span className="absolute inset-0" aria-hidden="true" />Read more <span aria-hidden="true">&rarr;</span></Link>
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8">
                        Payments infrastructure <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                            for the internet
                        </span>
                    </h1>

                    <p className="text-lg leading-8 text-zinc-400 mb-10 max-w-xl mx-auto">
                        Millions of companies of all sizes—from startups to Fortune 500s—use GatewayKing’s software and APIs to accept payments, send payouts, and manage their businesses online.
                    </p>

                    <div className="flex items-center justify-center gap-x-6">
                        <Link href="/auth/register">
                            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2 h-12 px-6 text-base">
                                Start Integration <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="/docs">
                            <Button variant="outline" size="lg" className="border-white/10 text-white hover:bg-white/5 h-12 px-6 text-base">
                                Documentation
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-8 text-zinc-500 text-sm">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-zinc-400" /> Secure
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-zinc-400" /> Instant Setup
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-zinc-400" /> No hidden fees
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Abstract UI Representation */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-16 flow-root sm:mt-24"
            >
                <div className="mx-auto max-w-6xl px-6 lg:px-8">
                    <div className="relative rounded-xl bg-zinc-900/50 border border-white/10 p-2 ring-1 ring-inset ring-zinc-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 backdrop-blur-md">
                        <div className="bg-black/80 rounded-lg border border-white/5 overflow-hidden shadow-2xl">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-zinc-900/50">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                                </div>
                                <div className="ml-4 h-6 w-96 rounded bg-zinc-800/50" />
                            </div>
                            <div className="p-8 grid grid-cols-3 gap-8">
                                <div className="space-y-4">
                                    <div className="h-8 w-1/2 bg-zinc-800 rounded animate-pulse" />
                                    <div className="h-32 bg-zinc-900 rounded border border-zinc-800" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-8 w-2/3 bg-zinc-800 rounded animate-pulse" />
                                    <div className="h-32 bg-zinc-900 rounded border border-zinc-800" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-8 w-1/3 bg-zinc-800 rounded animate-pulse" />
                                    <div className="h-32 bg-zinc-900 rounded border border-zinc-800" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
