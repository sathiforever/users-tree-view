import { Schema, model, Types } from 'mongoose';

const CountrySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

export interface ICountry {
  _id: Types.ObjectId;
  name: string;
}

export const Country = model<ICountry>('Country', CountrySchema);
export default Country;
