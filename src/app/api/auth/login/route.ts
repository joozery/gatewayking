import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import Merchant from '@/models/Merchant';
import { encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    try {
        const { username, password } = await req.json();

        if (!username || !password) {
            return NextResponse.json(
                { error: 'Missing username or password' },
                { status: 400 }
            );
        }

        await dbConnect();

        // Find merchant
        console.log('Attempting login for username:', username);
        const merchant = await Merchant.findOne({ username });

        if (!merchant) {
            console.log('Login failed: Merchant not found');
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }

        // Check password
        const isPasswordMatch = await bcrypt.compare(password, merchant.passwordHash);
        if (!isPasswordMatch) {
            console.log('Login failed: Password mismatch');
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }
        console.log('Login successful for:', username);

        // Create session
        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
        const session = await encrypt({
            userId: merchant._id.toString(),
            username: merchant.username,
            name: merchant.name,
            expires,
        });

        // Set cookie
        (await cookies()).set('session', session, { expires, httpOnly: true });

        return NextResponse.json(
            { message: 'Login successful' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
