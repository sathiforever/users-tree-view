import { mockDb } from '../mock/mockData.js';
export const resolvers = {
    Query: {
        tree: () => mockDb.buildTree(),
        users: (_, args = {}) => mockDb.getUsers(args),
        countries: () => mockDb.getCountries(),
        states: (_, { countryId }) => mockDb.getStates(countryId),
        cities: (_, { stateId }) => mockDb.getCities(stateId),
    },
    Mutation: {
        createUser: (_, { input }) => mockDb.createUser(input),
        updateUser: (_, { id, input }) => mockDb.updateUser(id, input),
        deleteUser: (_, { id }) => mockDb.deleteUser(id),
    },
    User: {
        country: (user) => mockDb.getCountryById(user.countryId)?.name ?? '',
        state: (user) => mockDb.getStateById(user.stateId)?.name ?? '',
        city: (user) => mockDb.getCityById(user.cityId)?.name ?? '',
    },
};
export default resolvers;
