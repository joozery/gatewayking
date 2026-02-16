import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import Transaction from "@/models/Transaction";
import Project from "@/models/Project";
import Merchant from "@/models/Merchant";
import { CheckoutInterface } from "./CheckoutInterface";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Secure Checkout | GatewayKing',
    description: 'Complete your payment securely.',
};

async function getTransaction(id: string) {
    await dbConnect();
    // Validate ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) return null;

    const tx = await Transaction.findById(id)
        .populate('projectId', 'name')
        .populate('merchantId', 'name')
        .lean();

    if (!tx) return null;

    // Serialize for Client Component
    return JSON.parse(JSON.stringify(tx));
}

export default async function PaymentPage({ params }: { params: { id: string } }) {
    // Await params because in Next 15+ params is a promise, though in 14 it might not be.
    // Safe compatibility: await it if possible or treat as object.
    // In current Next.js versions, params is just an object.

    const transaction = await getTransaction(params.id);

    if (!transaction) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 font-sans">
            <CheckoutInterface transaction={transaction} />
        </div>
    );
}
