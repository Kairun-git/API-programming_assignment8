export const typeDefs = `

  type User {
    id: ID!
    forename: String!
    surname: String!
  }

  type LoginResponse {
    token: String!
  }

  type Query {
    getAllUsers: [User!]!
    getUser(id: ID!): User
  }

  type Mutation {
    login(username: String!, password: String!): LoginResponse!
    addUser(forename: String!, surname: String!): User!
    updateUser(id: ID!, forename: String, surname: String): User!
    deleteUser(id: ID!): Boolean!
  }
`;
