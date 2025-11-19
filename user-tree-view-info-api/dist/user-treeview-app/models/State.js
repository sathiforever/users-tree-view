import { Schema, model } from 'mongoose';
const StateSchema = new Schema({
    name: { type: String, required: true, trim: true },
    country: { type: Schema.Types.ObjectId, ref: 'Country', required: true },
}, { timestamps: true });
export const State = model('State', StateSchema);
export default State;
