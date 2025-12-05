import { getUsers } from "./databases/db.js";

let users = getUsers();

export const resolvers = {
  Query: {
    getAllUsers: () => users,
    getUser: (_, { id }) => users.find(u => u.id == id),
  },

  Mutation: {
    login: (_, { username, password }) => {
      if (username !== "test" || password !== "1234") {
        throw new Error("Unauthorized");
      }
      return { token: "example-token" };
    },

    addUser: (_, { forename, surname }) => {
      const newUser = {
        id: Date.now().toString(),
        forename,
        surname
      };
      users.push(newUser);
      return newUser;
    },

    updateUser: (_, { id, forename, surname }) => {
      const u = users.find(x => x.id == id);
      if (!u) throw new Error("Not found");

      if (forename !== undefined) u.forename = forename;
      if (surname !== undefined) u.surname = surname;

      return u;
    },

    deleteUser: (_, { id }) => {
      const index = users.findIndex(x => x.id == id);
      if (index === -1) throw new Error("Not found");

      users.splice(index, 1);
      return true;
    }
  }
};
