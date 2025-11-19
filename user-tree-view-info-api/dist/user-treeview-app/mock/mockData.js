import { randomUUID } from 'crypto';
const countries = [
    { id: 'country-1', name: 'India' },
    { id: 'country-2', name: 'Germany' },
];
const states = [
    { id: 'state-1', name: 'Karnataka', countryId: 'country-1' },
    { id: 'state-2', name: 'Tamil Nadu', countryId: 'country-1' },
    { id: 'state-3', name: 'Bavaria', countryId: 'country-2' },
];
const cities = [
    { id: 'city-1', name: 'Bangalore', stateId: 'state-1' },
    { id: 'city-2', name: 'Mysore', stateId: 'state-1' },
    { id: 'city-3', name: 'Chennai', stateId: 'state-2' },
    { id: 'city-4', name: 'Munich', stateId: 'state-3' },
];
const users = [
    { id: 'user-1', name: 'Sathya', email: 'sathya@example.com', countryId: 'country-1', stateId: 'state-1', cityId: 'city-1' },
    { id: 'user-2', name: 'Muthu', email: 'muthu@example.com', countryId: 'country-1', stateId: 'state-1', cityId: 'city-1' },
    { id: 'user-3', name: 'Prem', email: 'prem@example.com', countryId: 'country-1', stateId: 'state-2', cityId: 'city-3' },
    { id: 'user-4', name: 'Lakshana', email: 'lakshana@example.com', countryId: 'country-2', stateId: 'state-3', cityId: 'city-4' },
];
const getCountryById = (id) => countries.find((country) => country.id === id);
const getStateById = (id) => states.find((state) => state.id === id);
const getCityById = (id) => cities.find((city) => city.id === id);
const buildUserNodes = (cityId) => users
    .filter((user) => user.cityId === cityId)
    .map((user) => ({
    id: user.id,
    name: user.name,
    level: 'USER',
    children: [],
}));
const buildTree = () => countries.map((country) => ({
    id: country.id,
    name: country.name,
    level: 'COUNTRY',
    children: states
        .filter((state) => state.countryId === country.id)
        .map((state) => ({
        id: state.id,
        name: state.name,
        level: 'STATE',
        children: cities
            .filter((city) => city.stateId === state.id)
            .map((city) => ({
            id: city.id,
            name: city.name,
            level: 'CITY',
            children: buildUserNodes(city.id),
        })),
    })),
}));
const filterUsers = (filters = {}) => {
    const { countryId, stateId, cityId, userId } = filters;
    return users.filter((user) => {
        if (userId && user.id !== userId)
            return false;
        if (cityId && user.cityId !== cityId)
            return false;
        if (stateId && user.stateId !== stateId)
            return false;
        if (countryId && user.countryId !== countryId)
            return false;
        return true;
    });
};
const createUser = (input) => {
    const newUser = {
        id: randomUUID(),
        ...input,
    };
    users.push(newUser);
    return newUser;
};
const updateUser = (id, input) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) {
        throw new Error('User not found');
    }
    users[index] = { ...users[index], ...input };
    return users[index];
};
const deleteUser = (id) => {
    const index = users.findIndex((user) => user.id === id);
    if (index === -1) {
        throw new Error('User not found');
    }
    users.splice(index, 1);
    return true;
};
export const mockDb = {
    data: {
        countries,
        states,
        cities,
        users,
    },
    buildTree,
    getCountries: () => [...countries],
    getStates: (countryId) => countryId ? states.filter((state) => state.countryId === countryId) : [...states],
    getCities: (stateId) => (stateId ? cities.filter((city) => city.stateId === stateId) : [...cities]),
    getUsers: (filters) => filterUsers(filters),
    createUser,
    updateUser,
    deleteUser,
    getCountryById,
    getStateById,
    getCityById,
};
export default mockDb;
