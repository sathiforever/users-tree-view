import { randomUUID } from 'crypto';

export type TreeNodeLevel = 'COUNTRY' | 'STATE' | 'CITY' | 'USER';

export interface MockCountry {
  id: string;
  name: string;
}

export interface MockState {
  id: string;
  name: string;
  countryId: string;
}

export interface MockCity {
  id: string;
  name: string;
  stateId: string;
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  countryId: string;
  stateId: string;
  cityId: string;
}

export interface TreeNode {
  id: string;
  name: string;
  level: TreeNodeLevel;
  children: TreeNode[];
}

export interface UserFilters {
  countryId?: string;
  stateId?: string;
  cityId?: string;
  userId?: string;
}

export interface UserInput {
  name: string;
  email: string;
  countryId: string;
  stateId: string;
  cityId: string;
}

const countries: MockCountry[] = [
  { id: 'country-1', name: 'India' },
  { id: 'country-2', name: 'Germany' },
];

const states: MockState[] = [
  { id: 'state-1', name: 'Karnataka', countryId: 'country-1' },
  { id: 'state-2', name: 'Tamil Nadu', countryId: 'country-1' },
  { id: 'state-3', name: 'Bavaria', countryId: 'country-2' },
];

const cities: MockCity[] = [
  { id: 'city-1', name: 'Bangalore', stateId: 'state-1' },
  { id: 'city-2', name: 'Mysore', stateId: 'state-1' },
  { id: 'city-3', name: 'Chennai', stateId: 'state-2' },
  { id: 'city-4', name: 'Munich', stateId: 'state-3' },
];

const users: MockUser[] = [
  { id: 'user-1', name: 'Sathya', email: 'sathya@example.com', countryId: 'country-1', stateId: 'state-1', cityId: 'city-1' },
  { id: 'user-2', name: 'Muthu', email: 'muthu@example.com', countryId: 'country-1', stateId: 'state-1', cityId: 'city-1' },
  { id: 'user-3', name: 'Prem', email: 'prem@example.com', countryId: 'country-1', stateId: 'state-2', cityId: 'city-3' },
  { id: 'user-4', name: 'Lakshana', email: 'lakshana@example.com', countryId: 'country-2', stateId: 'state-3', cityId: 'city-4' },
];

const getCountryById = (id: string) => countries.find((country) => country.id === id);
const getStateById = (id: string) => states.find((state) => state.id === id);
const getCityById = (id: string) => cities.find((city) => city.id === id);

const buildUserNodes = (cityId: string): TreeNode[] =>
  users
    .filter((user) => user.cityId === cityId)
    .map((user) => ({
      id: user.id,
      name: user.name,
      level: 'USER' as const,
      children: [],
    }));

const buildTree = (): TreeNode[] =>
  countries.map((country) => ({
    id: country.id,
    name: country.name,
    level: 'COUNTRY',
    children: states
      .filter((state) => state.countryId === country.id)
      .map((state) => ({
        id: state.id,
        name: state.name,
        level: 'STATE' as const,
        children: cities
          .filter((city) => city.stateId === state.id)
          .map((city) => ({
            id: city.id,
            name: city.name,
            level: 'CITY' as const,
            children: buildUserNodes(city.id),
          })),
      })),
  }));

const filterUsers = (filters: UserFilters = {}) => {
  const { countryId, stateId, cityId, userId } = filters;
  return users.filter((user) => {
    if (userId && user.id !== userId) return false;
    if (cityId && user.cityId !== cityId) return false;
    if (stateId && user.stateId !== stateId) return false;
    if (countryId && user.countryId !== countryId) return false;
    return true;
  });
};

const createUser = (input: UserInput) => {
  const newUser: MockUser = {
    id: randomUUID(),
    ...input,
  };
  users.push(newUser);
  return newUser;
};

const updateUser = (id: string, input: Partial<UserInput>) => {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new Error('User not found');
  }
  users[index] = { ...users[index], ...input };
  return users[index];
};

const deleteUser = (id: string) => {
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
  getStates: (countryId?: string) =>
    countryId ? states.filter((state) => state.countryId === countryId) : [...states],
  getCities: (stateId?: string) => (stateId ? cities.filter((city) => city.stateId === stateId) : [...cities]),
  getUsers: (filters?: UserFilters) => filterUsers(filters),
  createUser,
  updateUser,
  deleteUser,
  getCountryById,
  getStateById,
  getCityById,
};

export default mockDb;

