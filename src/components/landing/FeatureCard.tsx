export function FeatureCard({ title, desc, color }: { title: string, desc: string, color?: string }) {
    return (
        <div className={`p-6 rounded-2xl border ${color || 'border-white/10 bg-white/5'} backdrop-blur-sm`}>
            <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
        </div>
    );
}
