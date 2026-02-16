import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = process.env.NEXTAUTH_SECRET || 'fallback-secret-key-123-replace-this';
const key = new TextEncoder().encode(SECRET_KEY);

export async function encrypt(payload: any) {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('24h')
        .sign(key);
}

export async function decrypt(input: string): Promise<any> {
    const { payload } = await jwtVerify(input, key, {
        algorithms: ['HS256'],
    });
    return payload;
}

export async function getSession() {
    try {
        const session = (await cookies()).get('session')?.value;
        if (!session) return null;
        const payload = await decrypt(session);

        // Normalize userId to string (handles legacy or incorrect serialization)
        if (payload && payload.userId && typeof payload.userId === 'object') {
            payload.userId = payload.userId.toString();
        }

        return payload;
    } catch (error) {
        console.error('Session decryption error:', error);
        return null;
    }
}
