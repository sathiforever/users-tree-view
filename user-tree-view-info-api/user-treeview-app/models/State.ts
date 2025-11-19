import { Schema, model, Types } from 'mongoose';

const StateSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: Schema.Types.ObjectId, ref: 'Country', required: true },
  },
  { timestamps: true }
);

export interface IState {
  _id: Types.ObjectId;
  name: string;
  country: Types.ObjectId;
}

export const State = model<IState>('State', StateSchema);
export default State;
