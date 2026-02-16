import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-zinc-950 border-t border-white/5" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                G
                            </div>
                            <span className="font-bold text-lg tracking-tight text-white">GatewayKing</span>
                        </div>
                        <p className="text-sm leading-6 text-zinc-400">
                            Making the world of payments accessible to everyone. Secure, fast, and reliable.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Solutions</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Marketing</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Analytics</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Commerce</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Insights</Link></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white">Support</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Pricing</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Documentation</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Guides</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">API Status</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">About</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Blog</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Jobs</Link></li>
                                    <li><Link href="#" className="text-sm leading-6 text-zinc-400 hover:text-white">Press</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-zinc-500">&copy; 2026 GatewayKing, Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
