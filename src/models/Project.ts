import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProject extends Document {
    merchantId: mongoose.Types.ObjectId;
    name: string;
    domain?: string;
    webhookUrl?: string;
    enabledChannels: string[]; // Added this
    status: 'ACTIVE' | 'INACTIVE';
    createdAt: Date;
    updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    name: { type: String, required: true },
    domain: { type: String },
    webhookUrl: { type: String },
    enabledChannels: {
        type: [String],
        default: ['QR_PROMPTPAY'] // Default to PromptPay as it's the most common
    },
    status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' },
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
