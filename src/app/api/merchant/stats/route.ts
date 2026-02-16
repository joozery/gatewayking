import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Transaction from '@/models/Transaction';
import Merchant from '@/models/Merchant';
import Project from '@/models/Project';
import mongoose from 'mongoose';
import { formatTransaction } from '@/lib/utils';

export async function GET() {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const merchantId = new mongoose.Types.ObjectId(session.userId);

        // 1. Current Merchant Stats
        const merchant = await Merchant.findById(merchantId).select('balance');

        // 2. Today's Volume (Deposits)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayVolume = await Transaction.aggregate([
            {
                $match: {
                    merchantId,
                    type: 'DEPOSIT',
                    status: 'SUCCESS',
                    timestamp: { $gte: today }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$amount' }
                }
            }
        ]);

        // 3. Total Withdrawals
        const totalWithdrawals = await Transaction.aggregate([
            {
                $match: {
                    merchantId,
                    type: 'WITHDRAWAL',
                    status: 'SUCCESS'
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$amount' }
                }
            }
        ]);

        // 4. Pending Transactions Count
        const pendingCount = await Transaction.countDocuments({
            merchantId,
            status: 'PENDING'
        });

        // 5. Volume by Project
        const projectStats = await Transaction.aggregate([
            {
                $match: {
                    merchantId,
                    type: 'DEPOSIT',
                    status: 'SUCCESS'
                }
            },
            {
                $group: {
                    _id: '$projectId',
                    totalVolume: { $sum: '$amount' },
                    count: { $sum: 1 }
                }
            }
        ]);

        // Fetch project names
        const projects = await Project.find({ merchantId: session.userId }).select('name');
        const projectMap = projects.reduce((acc, p) => {
            acc[p._id.toString()] = p.name;
            return acc;
        }, {} as Record<string, string>);

        const formattedProjectStats = projectStats.map(stat => ({
            projectId: stat._id,
            name: stat._id ? (projectMap[stat._id.toString()] || 'Unknown Website') : 'Direct/General',
            totalVolume: stat.totalVolume,
            count: stat.count
        }));

        // 6. Monthly Trend (Last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const monthlyTrend = await Transaction.aggregate([
            {
                $match: {
                    merchantId,
                    type: 'DEPOSIT',
                    status: 'SUCCESS',
                    timestamp: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$timestamp' },
                        month: { $month: '$timestamp' }
                    },
                    total: { $sum: '$amount' }
                }
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } }
        ]);

        const recentTransactions = await Transaction.find({ merchantId })
            .sort({ timestamp: -1 })
            .limit(5)
            .populate('projectId', 'name')
            .lean();

        // 7. Success Rate (Last 100 transactions)
        const totalLast100 = await Transaction.countDocuments({ merchantId, type: 'DEPOSIT' }).limit(100);
        const successLast100 = await Transaction.countDocuments({ merchantId, type: 'DEPOSIT', status: 'SUCCESS' }).limit(100);
        const successRate = totalLast100 > 0 ? (successLast100 / totalLast100) * 100 : 100;

        return NextResponse.json({
            balance: merchant?.balance || 0,
            todayVolume: todayVolume[0]?.total || 0,
            totalWithdrawals: totalWithdrawals[0]?.total || 0,
            pendingCount,
            successRate: successRate.toFixed(1),
            projectStats: formattedProjectStats,
            recentTransactions: recentTransactions.map(formatTransaction),
            monthlyTrend: monthlyTrend.map(t => ({
                month: `${t._id.year}-${String(t._id.month).padStart(2, '0')}`,
                total: t.total
            }))
        });
    } catch (error: any) {
        console.error('Fetch stats error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
