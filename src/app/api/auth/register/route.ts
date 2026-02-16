import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import mongoose from 'mongoose';
import Merchant from '@/models/Merchant';

export async function POST(req: Request) {
    try {
        const { name, username, password } = await req.json();

        if (!name || !username || !password) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        await dbConnect();

        // Check if username already exists
        const existingMerchant = await Merchant.findOne({ username });
        if (existingMerchant) {
            return NextResponse.json(
                { error: 'Username already taken' },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new merchant
        const merchant = await Merchant.create({
            name,
            username,
            passwordHash: hashedPassword,
            balance: 0,
        });

        return NextResponse.json(
            { message: 'Merchant registered successfully', merchantId: merchant._id },
            { status: 201 }
        );
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
