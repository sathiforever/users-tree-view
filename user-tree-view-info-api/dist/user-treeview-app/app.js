import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import typeDefs from './graphql/typeDefs.js';
import resolvers from './graphql/resolvers.js';
import connectMongo from './config/mongodb.js';
import dotenv from 'dotenv';
dotenv.config();
import userRoutes from './routes/userRoutes.js';
const app = express();
app.use(cors());
app.use(express.json());
// REST Routes (kept)
app.use('/users', userRoutes);
async function start() {
    // MongoDB
    await connectMongo();
    console.log('MongoDB connected');
    // Apollo Server
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();
    app.use('/graphql', expressMiddleware(server));
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
    });
}
start().catch((err) => {
    console.error('Failed to start server', err);
    process.exit(1);
});
