import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();
const database = process.env.PG_DB_NAME || '';
const username = process.env.PG_DB_USERNAME || '';
const password = process.env.PG_DB_PASSWORD || '';
const host = process.env.PG_DB_HOST || '';
const sequelize = new Sequelize(database, username, password, {
    host,
    dialect: 'postgres',
    timezone: 'Europe/Berlin',
    pool: {
        max: 20, // maximum number of connections in pool
        min: 2,
        acquire: 30000, // timeout in ms to acquire a connection
        idle: 10000 // time in ms before a connection is released
    },
    dialectOptions: {
        connectTimeout: 60000, // Handles slow DB connections (60s)
        ssl: {
            require: true,
            rejectUnauthorized: false, // Avoid self-signed certificate errors
        },
        useUTC: false
    },
    port: 5432,
    logging: process.env.SEQUELIZE_LOGGING === 'true' ? (msg) => console.log('Sequelize DB-LOG: ', msg) : false,
    // sync: {
    //   force: true,
    // },
});
export default sequelize;
