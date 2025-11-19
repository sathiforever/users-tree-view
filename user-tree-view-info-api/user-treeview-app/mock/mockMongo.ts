export interface MockMongoConnection {
  readyState: 1;
  kind: 'mock';
  message: string;
}

export const connectMockMongo = async (): Promise<MockMongoConnection> => {
  console.info('Using mock MongoDB connection (in-memory data).');
  return {
    readyState: 1,
    kind: 'mock',
    message: 'Mock MongoDB connection established.',
  };
};

export default connectMockMongo;

