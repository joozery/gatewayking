import dbConnect from '@/lib/db';
import ApiKey from '@/models/ApiKey';

export async function validateApiKey(secretKey: string) {
    if (!secretKey) return null;

    try {
        await dbConnect();
        const apiKey = await ApiKey.findOne({ secret: secretKey, isActive: true });

        if (!apiKey) return null;

        return {
            merchantId: apiKey.merchantId,
            projectId: apiKey.projectId,
            // You might want to update lastUsedAt here
        };
    } catch (error) {
        console.error('API Key validation error:', error);
        return null;
    }
}
