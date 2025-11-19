import { mockDb } from '../mock/mockData.js';
export const getUsers = async (_req, res) => {
    try {
        const users = mockDb.getUsers().map((user) => {
            const city = mockDb.getCityById(user.cityId);
            const state = mockDb.getStateById(user.stateId);
            const country = mockDb.getCountryById(user.countryId);
            return {
                id: user.id,
                name: user.name,
                email: user.email,
                city: city?.name ?? '',
                state: state?.name ?? '',
                country: country?.name ?? '',
                cityId: user.cityId,
                stateId: user.stateId,
                countryId: user.countryId,
            };
        });
        res.json(users);
    }
    catch (err) {
        res.status(500).json({ error: err.message ?? 'Unknown error' });
    }
};
