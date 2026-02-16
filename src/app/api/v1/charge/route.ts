import { NextResponse } from 'next/server';
import { validateApiKey } from '@/lib/apiKey';
import dbConnect from '@/lib/db';
import Transaction from '@/models/Transaction';
import Project from '@/models/Project';

export async function POST(req: Request) {
    try {
        // 1. Validate API Key
        const secretKey = req.headers.get('x-api-key');
        if (!secretKey) {
            return NextResponse.json({ error: 'Missing API Key' }, { status: 401 });
        }

        const auth = await validateApiKey(secretKey);
        if (!auth) {
            return NextResponse.json({ error: 'Invalid API Key' }, { status: 401 });
        }

        // 2. Parse Body
        const body = await req.json();
        const { amount, description, refId, returnUrl, cancelUrl, metadata } = body;

        if (!amount || amount <= 0) {
            return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
        }

        await dbConnect();

        // 3. Create Transaction
        const transaction = await Transaction.create({
            merchantId: auth.merchantId,
            projectId: auth.projectId,
            amount,
            type: 'DEPOSIT',
            status: 'PENDING',
            refId: refId || null,
            description: description || 'Payment',
            redirectUrl: returnUrl,
            cancelUrl: cancelUrl,
            metadata: metadata || {},
            expiresAt: new Date(Date.now() + 15 * 60 * 1000) // 15 mins expiry
        });

        // 4. Construct Response
        // Use NEXT_PUBLIC_BASE_URL or fallback to origin
        const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
        const checkoutUrl = `${baseUrl}/pay/${transaction._id}`;

        return NextResponse.json({
            id: transaction._id,
            object: 'charge',
            amount: transaction.amount,
            currency: 'THB',
            status: transaction.status,
            checkoutUrl,
            created: transaction.timestamp
        }, { status: 201 });

    } catch (error: any) {
        console.error('Charge API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
