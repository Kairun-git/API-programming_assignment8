// app.js
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./typedefs.js";
import { resolvers } from "./resolvers.js";

// GraphQL Server
const server = new ApolloServer({
  typeDefs,
  resolvers
});

// start server with port 3000 (or 4000)
const { url } = await startStandaloneServer(server, {
  listen: { port: 3000 }
});

console.log(`🚀 GraphQL server running at ${url}`);
