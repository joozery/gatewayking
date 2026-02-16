import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMerchant extends Document {
    username: string;
    name: string;
    passwordHash: string;
    balance: number;
    allowedMethods: string[]; // ['QR_PROMPTPAY', 'CREDIT_CARD', etc.]
    createdAt: Date;
}

const MerchantSchema: Schema = new Schema({
    username: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    passwordHash: { type: String, required: true },
    balance: { type: Number, default: 0 },
    allowedMethods: {
        type: [String],
        default: ['QR_PROMPTPAY', 'MOBILE_BANKING', 'TRUEMONEY']
    },
    createdAt: { type: Date, default: Date.now },
});

// Prevent overwriting model during hot reload
const Merchant: Model<IMerchant> = mongoose.models.Merchant || mongoose.model<IMerchant>('Merchant', MerchantSchema);

export default Merchant;
