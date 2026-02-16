import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Transaction from '@/models/Transaction';
import mongoose from 'mongoose';
import { formatTransaction } from '@/lib/utils';

export async function GET(req: Request) {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const status = searchParams.get('status');
        const type = searchParams.get('type');
        const search = searchParams.get('search');

        await dbConnect();
        const merchantId = new mongoose.Types.ObjectId(session.userId);

        const query: any = { merchantId };

        if (status && status !== 'ALL') query.status = status;
        if (type && type !== 'ALL') query.type = type;
        if (search) {
            query.$or = [
                { refId: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { _id: search.length === 24 ? search : undefined }
            ].filter(Boolean);
        }

        const skip = (page - 1) * limit;

        const [transactions, total] = await Promise.all([
            Transaction.find(query)
                .sort({ timestamp: -1 })
                .skip(skip)
                .limit(limit)
                .populate('projectId', 'name')
                .lean(),
            Transaction.countDocuments(query)
        ]);

        return NextResponse.json({
            transactions: transactions.map(formatTransaction),
            pagination: {
                total,
                pages: Math.ceil(total / limit),
                currentPage: page,
                limit
            }
        });
    } catch (error: any) {
        console.error('Fetch transactions error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
