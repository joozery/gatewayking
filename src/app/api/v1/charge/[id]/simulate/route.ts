import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Transaction from '@/models/Transaction';
import Project from '@/models/Project';

export async function POST(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const { action } = await req.json(); // 'success' or 'fail'

        if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

        await dbConnect();
        const transaction = await Transaction.findById(id);

        if (!transaction) {
            return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
        }

        if (transaction.status !== 'PENDING') {
            return NextResponse.json({ error: 'Transaction is not pending' }, { status: 400 });
        }

        // Update status
        if (action === 'success') {
            transaction.status = 'SUCCESS';

            // Logic to add balance to Merchant would go here (omitted for now, relying on aggregation)

        } else {
            transaction.status = 'FAILED';
        }

        await transaction.save();

        // -----------------------------------------------------
        // TODO: Fire Webhook here
        // -----------------------------------------------------

        return NextResponse.json({
            success: true,
            status: transaction.status,
            redirectUrl: transaction.redirectUrl
        });

    } catch (error: any) {
        console.error('Simulation Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
