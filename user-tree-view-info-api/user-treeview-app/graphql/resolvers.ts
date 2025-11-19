import { mockDb, UserFilters, UserInput } from '../mock/mockData.js';

export const resolvers = {
  Query: {
    tree: () => mockDb.buildTree(),
    users: (_: unknown, args: UserFilters = {}) => mockDb.getUsers(args),
    countries: () => mockDb.getCountries(),
    states: (_: unknown, { countryId }: { countryId?: string }) => mockDb.getStates(countryId),
    cities: (_: unknown, { stateId }: { stateId?: string }) => mockDb.getCities(stateId),
  },
  Mutation: {
    createUser: (_: unknown, { input }: { input: UserInput }) => mockDb.createUser(input),
    updateUser: (_: unknown, { id, input }: { id: string; input: UserInput }) => mockDb.updateUser(id, input),
    deleteUser: (_: unknown, { id }: { id: string }) => mockDb.deleteUser(id),
  },
  User: {
    country: (user: { countryId: string }) => mockDb.getCountryById(user.countryId)?.name ?? '',
    state: (user: { stateId: string }) => mockDb.getStateById(user.stateId)?.name ?? '',
    city: (user: { cityId: string }) => mockDb.getCityById(user.cityId)?.name ?? '',
  },
};

export default resolvers;
