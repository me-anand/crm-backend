import { Schema, model } from 'mongoose';

const CustomerSchema = new Schema({
    name: { type: String, required: true },
    contact_info: { type: String, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
});

export default model('Customer', CustomerSchema);