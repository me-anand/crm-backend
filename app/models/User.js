import { Schema, model } from 'mongoose';
import { hash } from 'bcryptjs';

const UserSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password_hash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'agent'], default: 'agent' }
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password_hash')) next();
    this.password_hash = await hash(this.password_hash, 10);
});

export default model('User', UserSchema);