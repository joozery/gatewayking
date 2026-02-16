import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IApiKey extends Document {
    merchantId: mongoose.Types.ObjectId;
    projectId?: mongoose.Types.ObjectId;
    key: string; // Public key
    secret: string; // Secret key for signing/verification
    name?: string; // e.g. "Primary Key"
    isActive: boolean;
    createdAt: Date;
}

const ApiKeySchema: Schema = new Schema({
    merchantId: { type: Schema.Types.ObjectId, ref: 'Merchant', required: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    key: { type: String, required: true, unique: true },
    secret: { type: String, required: true },
    name: { type: String },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
});

const ApiKey: Model<IApiKey> = mongoose.models.ApiKey || mongoose.model<IApiKey>('ApiKey', ApiKeySchema);

export default ApiKey;
