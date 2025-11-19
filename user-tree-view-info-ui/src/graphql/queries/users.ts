import { gql } from "@apollo/client";

export const GET_USERS = gql`
  query GetUsers($countryId: ID, $stateId: ID, $cityId: ID, $userId: ID) {
    users(countryId: $countryId, stateId: $stateId, cityId: $cityId, userId: $userId) {
      id
      name
      email
      country
      countryId
      state
      stateId
      city
      cityId
    }
  }
`;
