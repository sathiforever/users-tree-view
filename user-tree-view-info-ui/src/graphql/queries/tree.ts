import { gql } from "@apollo/client";

export const GET_TREE = gql`
  query GetTree {
    tree {
      id
      name
      level
      children {
        id
        name
        level
        children {
          id
          name
          level
          children {
            id
            name
            level
          }
        }
      }
    }
  }
`;
