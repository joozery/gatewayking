import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Merchant from '@/models/Merchant';

export async function GET() {
    try {
        console.log('API: /api/merchant/me - Start');
        const session = await getSession();
        console.log('API: Session check:', session ? 'Found' : 'Not found');

        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        console.log('API: Connecting to DB...');
        await dbConnect();

        console.log('API: Fetching merchant by ID:', session.userId);

        let merchant;
        try {
            merchant = await Merchant.findById(session.userId).select('-passwordHash').lean();
        } catch (dbError: any) {
            console.error('API: Database query failed:', dbError.message);
            return NextResponse.json({
                error: 'Database query error',
                details: dbError.message
            }, { status: 500 });
        }

        if (!merchant) {
            console.log('API: Merchant not found for ID:', session.userId);
            return NextResponse.json({ error: 'Merchant not found' }, { status: 404 });
        }

        console.log('API: Success - Merchant found:', merchant.username);
        return NextResponse.json(merchant);
    } catch (error: any) {
        console.error('API: Global error in /api/merchant/me:', error);
        return NextResponse.json({
            error: 'Internal server error',
            details: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}
