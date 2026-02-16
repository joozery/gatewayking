import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBankAccount extends Document {
    merchantId: mongoose.Types.ObjectId;
    bankName: string;
    accountNumber: string;
    accountName: string;
    isPrimary: boolean;
    createdAt: Date;
}

const BankAccountSchema: Schema = new Schema({
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    bankName: { type: String, required: true },
    accountNumber: { type: String, required: true },
    accountName: { type: String, required: true },
    isPrimary: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

const BankAccount: Model<IBankAccount> = mongoose.models.BankAccount || mongoose.model<IBankAccount>('BankAccount', BankAccountSchema);

export default BankAccount;
