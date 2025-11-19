import { Schema, model } from 'mongoose';
const CountrySchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true },
}, { timestamps: true });
export const Country = model('Country', CountrySchema);
export default Country;
