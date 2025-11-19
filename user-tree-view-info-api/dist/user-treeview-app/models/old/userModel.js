import sequelize from '../../config/postgres.js';
const getAllUsers = async () => {
    try {
        const result = await sequelize.query('SELECT * FROM users');
        return result.rows;
    }
    catch (err) {
        throw new Error('Database query failed: ' + err.message);
    }
};
export default { getAllUsers };
