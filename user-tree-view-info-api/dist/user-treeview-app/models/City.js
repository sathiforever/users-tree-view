import { Schema, model } from 'mongoose';
const CitySchema = new Schema({
    name: { type: String, required: true, trim: true },
    state: { type: Schema.Types.ObjectId, ref: 'State', required: true },
}, { timestamps: true });
export const City = model('City', CitySchema);
export default City;
