'use client';

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy, RefreshCw, EyeOff, Eye, Check, Loader2 } from "lucide-react"

export function ApiKeysCard() {
    const [keys, setKeys] = useState({ publicKey: '', secretKey: '' });
    const [loading, setLoading] = useState(true);
    const [rolling, setRolling] = useState(false);
    const [showSecret, setShowSecret] = useState(false);
    const [copiedKey, setCopiedKey] = useState<'pub' | 'sec' | null>(null);

    useEffect(() => {
        fetchKeys();
    }, []);

    const fetchKeys = async () => {
        try {
            const res = await fetch('/api/keys/roll');
            if (res.ok) {
                const data = await res.json();
                setKeys(data);
            }
        } catch (error) {
            console.error('Failed to fetch keys');
        } finally {
            setLoading(false);
        }
    };

    const rollKeys = async () => {
        if (!confirm('Are you sure you want to roll your keys? Old keys will stop working immediately.')) return;

        setRolling(true);
        try {
            const res = await fetch('/api/keys/roll', { method: 'POST' });
            if (res.ok) {
                const data = await res.json();
                setKeys(data);
            }
        } catch (error) {
            alert('Failed to roll keys');
        } finally {
            setRolling(false);
        }
    };

    const copyToClipboard = (text: string, type: 'pub' | 'sec') => {
        navigator.clipboard.writeText(text);
        setCopiedKey(type);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
        <Card className="bg-white border-zinc-200 shadow-sm">
            <CardHeader>
                <CardTitle className="text-zinc-900 font-bold">คีย์สำหรับการเชื่อมต่อ (API Keys)</CardTitle>
                <CardDescription className="text-zinc-500">ใช้คีย์เหล่านี้ในการยืนยันตัวตนสำหรับการเชื่อมต่อผ่าน Server-to-Server</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Public Key (Live)</Label>
                    <div className="flex gap-2">
                        <Input
                            readOnly
                            value={loading ? 'กำลังโหลด...' : keys.publicKey || 'ยังไม่มีคีย์'}
                            className="bg-zinc-50 border-zinc-200 text-zinc-900 font-mono h-11"
                        />
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => copyToClipboard(keys.publicKey, 'pub')}
                            className="border-zinc-200 hover:bg-zinc-100 text-zinc-700 h-11 w-11 rounded-xl"
                        >
                            {copiedKey === 'pub' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Secret Key (Live)</Label>
                    <div className="flex gap-2">
                        <Input
                            type={showSecret ? "text" : "password"}
                            readOnly
                            value={loading ? '••••••••••••' : keys.secretKey || '••••••••••••'}
                            className="bg-zinc-50 border-zinc-200 text-zinc-900 font-mono h-11"
                        />
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => setShowSecret(!showSecret)}
                            className="border-zinc-200 hover:bg-zinc-100 text-zinc-700 h-11 w-11 rounded-xl"
                        >
                            {showSecret ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => copyToClipboard(keys.secretKey, 'sec')}
                            className="border-zinc-200 hover:bg-zinc-100 text-zinc-700 h-11 w-11 rounded-xl"
                        >
                            {copiedKey === 'sec' ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-tighter">คำเตือนด้านความปลอดภัย: ห้ามเปิดเผย Secret Key ในโค้ดส่วนหน้า (Frontend) โดยเด็ดขาด</p>
                </div>
            </CardContent>
            <CardFooter className="border-t border-zinc-100 bg-zinc-50/30 pt-4">
                <Button
                    variant="outline"
                    onClick={rollKeys}
                    disabled={rolling}
                    className="border-zinc-200 text-zinc-900 hover:bg-zinc-100 font-bold h-10 px-6 rounded-xl transition-all"
                >
                    {rolling ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                    เปลี่ยนคีย์ชุดใหม่ (Roll Keys)
                </Button>
            </CardFooter>
        </Card>
    )
}
