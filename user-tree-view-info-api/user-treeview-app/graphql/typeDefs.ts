export const typeDefs = `
  enum TreeNodeLevel {
    COUNTRY
    STATE
    CITY
    USER
  }

  type Country {
    id: ID!
    name: String!
  }

  type State {
    id: ID!
    name: String!
    countryId: ID!
  }

  type City {
    id: ID!
    name: String!
    stateId: ID!
  }

  type TreeNode {
    id: ID!
    name: String!
    level: TreeNodeLevel!
    children: [TreeNode!]!
  }

  type User {
    id: ID!
    name: String!
    email: String!
    countryId: ID!
    stateId: ID!
    cityId: ID!
    country: String!
    state: String!
    city: String!
  }

  input UserInput {
    name: String!
    email: String!
    countryId: ID!
    stateId: ID!
    cityId: ID!
  }

  type Query {
    tree: [TreeNode!]!
    users(countryId: ID, stateId: ID, cityId: ID, userId: ID): [User!]!
    countries: [Country!]!
    states(countryId: ID): [State!]!
    cities(stateId: ID): [City!]!
  }

  type Mutation {
    createUser(input: UserInput!): User!
    updateUser(id: ID!, input: UserInput!): User!
    deleteUser(id: ID!): Boolean!
  }
`;

export default typeDefs;
