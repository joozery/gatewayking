import { Wallet, Globe, Lock, BarChart3, CloudLightning, Code2 } from "lucide-react"

export function Features() {
    const features = [
        {
            name: 'Global Payments',
            description: 'Accept payments from anywhere in the world with local methods.',
            icon: Globe,
        },
        {
            name: 'Bank-Grade Security',
            description: 'Encrypted transactions and secure vault storage for sensitive data.',
            icon: Lock,
        },
        {
            name: 'Instant Payouts',
            description: 'Withdraw your funds to your local bank account instantly.',
            icon: Wallet,
        },
        {
            name: 'Real-time Analytics',
            description: 'Track your revenue, conversion rates, and more in real-time.',
            icon: BarChart3,
        },
        {
            name: '99.99% Uptime',
            description: 'Our infrastructure is built for high availability and redundancy.',
            icon: CloudLightning,
        },
        {
            name: 'Developer First API',
            description: 'Clean, well-documented APIs that are easy to integrate.',
            icon: Code2,
        },
    ]

    return (
        <div className="py-24 sm:py-32 bg-black/50" id="features">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-400">Everything you need</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        A complete platform for your business
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-400">
                        We handle the complexities of payments so you can focus on building your product.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800">
                                        <feature.icon className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-400">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
