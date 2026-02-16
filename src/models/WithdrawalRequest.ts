import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWithdrawalRequest extends Document {
    merchantId: mongoose.Types.ObjectId;
    amount: number;
    bankName: string;
    accountNumber: string;
    accountName: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    adminComment?: string;
    requestedAt: Date;
    processedAt?: Date;
}

const WithdrawalRequestSchema: Schema = new Schema({
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    amount: { type: Number, required: true },
    bankName: { type: String, required: true },
    accountNumber: { type: String, required: true },
    accountName: { type: String, required: true },
    status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' },
    adminComment: { type: String },
    requestedAt: { type: Date, default: Date.now },
    processedAt: { type: Date },
});

const WithdrawalRequest: Model<IWithdrawalRequest> = mongoose.models.WithdrawalRequest || mongoose.model<IWithdrawalRequest>('WithdrawalRequest', WithdrawalRequestSchema);

export default WithdrawalRequest;
