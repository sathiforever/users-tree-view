import { Schema, model, Types } from 'mongoose';

const CitySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    state: { type: Schema.Types.ObjectId, ref: 'State', required: true },
  },
  { timestamps: true }
);

export interface ICity {
  _id: Types.ObjectId;
  name: string;
  state: Types.ObjectId;
}

export const City = model<ICity>('City', CitySchema);
export default City;
