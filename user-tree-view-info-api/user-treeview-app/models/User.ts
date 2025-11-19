import { Schema, model, Types } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    city: { type: Schema.Types.ObjectId, ref: 'City', required: true },
  },
  { timestamps: true }
);

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  city: Types.ObjectId;
}

export const User = model<IUser>('User', UserSchema);
export default User;
