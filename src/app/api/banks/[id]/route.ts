import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import BankAccount from '@/models/BankAccount';

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const bank = await BankAccount.findOneAndDelete({
            _id: params.id,
            merchantId: session.userId
        });

        if (!bank) {
            return NextResponse.json({ error: 'Bank account not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Bank account deleted successfully' });
    } catch (error: any) {
        console.error('Delete bank error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
