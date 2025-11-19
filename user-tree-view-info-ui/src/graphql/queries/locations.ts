import { gql } from "@apollo/client";

export const GET_COUNTRIES = gql`
  query GetCountries {
    countries {
      id
      name
    }
  }
`;

export const GET_STATES = gql`
  query GetStates($countryId: ID) {
    states(countryId: $countryId) {
      id
      name
      countryId
    }
  }
`;

export const GET_CITIES = gql`
  query GetCities($stateId: ID) {
    cities(stateId: $stateId) {
      id
      name
      stateId
    }
  }
`;

