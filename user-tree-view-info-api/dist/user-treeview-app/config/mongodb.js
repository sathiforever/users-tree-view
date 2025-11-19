import mongoose from 'mongoose';
import { connectMockMongo } from '../mock/mockMongo.js';
const shouldUseMock = (process.env.USE_REAL_MONGO || '').toLowerCase() !== 'true';
export const connectMongo = async () => {
    if (shouldUseMock) {
        return connectMockMongo();
    }
    const uri = process.env.MONGODB_URI || '';
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 20000,
    });
    return mongoose.connection;
};
export default connectMongo;
