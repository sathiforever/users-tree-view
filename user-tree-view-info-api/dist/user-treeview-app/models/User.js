import { Schema, model } from 'mongoose';
const UserSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    city: { type: Schema.Types.ObjectId, ref: 'City', required: true },
}, { timestamps: true });
export const User = model('User', UserSchema);
export default User;
