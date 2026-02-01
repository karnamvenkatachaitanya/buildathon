import mongoose, { Schema, Document } from 'mongoose';

// --- User Schema ---
export interface IUser extends Document {
    email: string; // Firebase UID or Email
    firebase_uid: string; // Firebase UID
    role: 'citizen' | 'vro' | 'mro' | 'rdo' | 'admin';
    name: string;
    location_code?: string; // e.g., District-Mandal Code for officials
}

const UserSchema: Schema = new Schema({
    email: { type: String, required: true, unique: true },
    firebase_uid: { type: String, unique: true, sparse: true }, // Make optional with sparse index
    role: { type: String, enum: ['citizen', 'vro', 'mro', 'rdo', 'admin'], default: 'citizen' },
    name: { type: String, required: true },
    location_code: { type: String }, // Optional for citizens
});

// --- Record Schema (The "Golden Record" 1B/Adangal) ---
export interface IRecord extends Document {
    survey_number: string;
    district: string;
    mandal: string;
    village: string;
    owner_name: string;
    extent_acres: number;
    status: 'Active' | 'Disputed';
}

const RecordSchema: Schema = new Schema({
    survey_number: { type: String, required: true },
    district: { type: String, required: true },
    mandal: { type: String, required: true },
    village: { type: String, required: true },
    owner_name: { type: String, required: true },
    extent_acres: { type: Number, required: true },
    status: { type: String, enum: ['Active', 'Disputed'], default: 'Active' },
});

// Composite Index for efficient searching
RecordSchema.index({ district: 1, mandal: 1, village: 1, survey_number: 1 }, { unique: true });

// --- Grievance Schema (The Agent's Work Unit) ---
export interface IGrievance extends Document {
    petitioner_name: string;
    mobile: string;
    category: 'Land Dispute' | 'Correction' | 'Passbook' | 'Other';
    description: string;
    image_url: string; // Path to original handwritten petition

    // AI Generated Metadata
    ocr_text?: string;
    ai_summary?: string;
    audio_url?: string;
    is_verified?: boolean; // True if survey_number found in Record

    status: 'Logged' | 'VRO_Verified' | 'MRO_Approved' | 'Rejected';
    createdAt: Date;
    district?: string;
    mandal?: string;
    village?: string;
    assigned_to?: string; // firebase_uid of official if needed
}

const GrievanceSchema: Schema = new Schema({
    petitioner_name: { type: String, required: true },
    mobile: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String },
    image_url: { type: String, required: true },

    ocr_text: { type: String },
    ai_summary: { type: String },
    audio_url: { type: String },
    is_verified: { type: Boolean, default: false },

    status: { type: String, enum: ['Logged', 'VRO_Verified', 'MRO_Approved', 'Rejected'], default: 'Logged' },
    createdAt: { type: Date, default: Date.now },
    district: { type: String },
    mandal: { type: String },
    village: { type: String },
    assigned_to: { type: String },
});

// --- Audit Log Schema (Security & Accountability) ---
export interface IAuditLog extends Document {
    action: string; // e.g., 'LOGIN', 'APPROVE_GRIEVANCE', 'UPDATE_RECORD'
    performed_by: string; // Firebase UID or User ID
    role: string;
    details: any; // JSON object with changes or snapshot
    timestamp: Date;
    ip_address?: string;
}

const AuditLogSchema: Schema = new Schema({
    action: { type: String, required: true },
    performed_by: { type: String, required: true },
    role: { type: String, required: true },
    details: { type: Object },
    timestamp: { type: Date, default: Date.now },
    ip_address: { type: String }
});

export const User = mongoose.model<IUser>('User', UserSchema);
export const Record = mongoose.model<IRecord>('Record', RecordSchema);
export const Grievance = mongoose.model<IGrievance>('Grievance', GrievanceSchema);
export const AuditLog = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
