import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import ApiKey from '@/models/ApiKey';
import crypto from 'crypto';

export async function POST() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // Generate new keys
        const publicKey = `pk_live_${crypto.randomBytes(24).toString('hex')}`;
        const secretKey = `sk_live_${crypto.randomBytes(24).toString('hex')}`;

        // Deactivate old keys
        await ApiKey.updateMany(
            { merchantId: session.userId, isActive: true },
            { isActive: false }
        );

        // Create new key set
        const newKeys = await ApiKey.create({
            merchantId: session.userId,
            key: publicKey,
            secret: secretKey,
            isActive: true,
        });

        return NextResponse.json({
            publicKey: newKeys.key,
            secretKey: newKeys.secret,
        });
    } catch (error) {
        console.error('Key generation error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const keys = await ApiKey.findOne({ merchantId: session.userId, isActive: true });

        if (!keys) {
            return NextResponse.json({ message: 'No active keys' }, { status: 404 });
        }

        return NextResponse.json({
            publicKey: keys.key,
            secretKey: keys.secret, // Warning: In production, consider if you want to always send secret back
        });
    } catch (error) {
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
