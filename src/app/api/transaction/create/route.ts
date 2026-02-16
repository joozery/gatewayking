import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Merchant from '@/models/Merchant';
import ApiKey from '@/models/ApiKey';
import Transaction from '@/models/Transaction';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
    try {
        const apiKey = req.headers.get('X-API-KEY');
        const apiSecret = req.headers.get('X-API-SECRET');

        if (!apiKey || !apiSecret) {
            return NextResponse.json({ error: 'Missing API credentials' }, { status: 401 });
        }

        await dbConnect();

        // Validate Keys
        const keyData = await ApiKey.findOne({ key: apiKey, secret: apiSecret, isActive: true });
        if (!keyData) {
            return NextResponse.json({ error: 'Invalid API credentials' }, { status: 401 });
        }

        const { amount, description, refId } = await req.json();

        if (!amount || amount <= 0) {
            return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
        }

        // Create Transaction
        const transaction = await Transaction.create({
            merchantId: keyData.merchantId,
            amount,
            type: 'DEPOSIT',
            status: 'PENDING',
            refId: refId || uuidv4(),
            description: description || 'Payment Transaction',
        });

        return NextResponse.json({
            message: 'Transaction created',
            transactionId: transaction._id,
            paymentUrl: `${process.env.NEXTAUTH_URL}/pay/${transaction._id}`, // Redirect user here to pay
        });

    } catch (error) {
        console.error('Create transaction error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
