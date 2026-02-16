import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITransaction extends Document {
    merchantId: mongoose.Types.ObjectId;
    projectId?: mongoose.Types.ObjectId;
    amount: number;
    currency?: string;
    type: 'DEPOSIT' | 'WITHDRAWAL';
    status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'EXPIRED';
    refId?: string; // Reference from the merchant's system
    description?: string;

    // Checkout specific fields
    redirectUrl?: string;
    cancelUrl?: string;
    webhookUrl?: string; // Override
    metadata?: Record<string, any>;
    paymentMethod?: string;
    qrCodeData?: string;
    expiresAt?: Date;

    timestamp: Date;
}

const TransactionSchema: Schema = new Schema({
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'THB' },
    type: { type: String, enum: ['DEPOSIT', 'WITHDRAWAL'], required: true },
    status: { type: String, enum: ['PENDING', 'SUCCESS', 'FAILED', 'EXPIRED'], default: 'PENDING' },
    refId: { type: String },
    description: { type: String },

    // Checkout specific
    redirectUrl: { type: String },
    cancelUrl: { type: String },
    webhookUrl: { type: String },
    metadata: { type: Schema.Types.Mixed },
    paymentMethod: { type: String, default: 'promptpay' },
    qrCodeData: { type: String },
    expiresAt: { type: Date },

    timestamp: { type: Date, default: Date.now },
});

const Transaction: Model<ITransaction> = mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);

export default Transaction;
