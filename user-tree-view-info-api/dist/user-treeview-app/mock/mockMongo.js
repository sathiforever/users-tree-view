export const connectMockMongo = async () => {
    console.info('Using mock MongoDB connection (in-memory data).');
    return {
        readyState: 1,
        kind: 'mock',
        message: 'Mock MongoDB connection established.',
    };
};
export default connectMockMongo;
