import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import BankAccount from '@/models/BankAccount';

export async function GET() {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const banks = await BankAccount.find({ merchantId: session.userId }).sort({ createdAt: -1 });

        return NextResponse.json(banks);
    } catch (error: any) {
        console.error('Fetch banks error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { bankName, accountNumber, accountName } = await req.json();

        if (!bankName || !accountNumber || !accountName) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        await dbConnect();

        // If this is the first bank, make it primary
        const count = await BankAccount.countDocuments({ merchantId: session.userId });

        const bank = await BankAccount.create({
            merchantId: session.userId,
            bankName,
            accountNumber,
            accountName,
            isPrimary: count === 0
        });

        return NextResponse.json(bank, { status: 201 });
    } catch (error: any) {
        console.error('Create bank error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
