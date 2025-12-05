# GraphQL API Documentation — Assignment 8

This GraphQL API provides user management features and a simple login token example.
All operations are accessed through a single endpoint:

```
http://localhost:3000/
```

Clients interact with the server by sending POST requests that contain a GraphQL query or mutation.

---

## Schema Overview

### Type: User
```
type User {
  id: ID!
  forename: String!
  surname: String!
}
```

### Type: LoginResponse
```
type LoginResponse {
  token: String!
}
```

---

## Queries

### getAllUsers
Returns a list of all users.

```
query {
  getAllUsers {
    id
    forename
    surname
  }
}
```

### getUser(id)
Fetch a single user by ID.

```
query {
  getUser(id: "1") {
    id
    forename
    surname
  }
}
```

---

## Mutations

### login(username, password)
Authenticates the predefined user "test"/"1234".

```
mutation {
  login(username: "test", password: "1234") {
    token
  }
}
```

### addUser(forename, surname)
Creates a new user.

```
mutation {
  addUser(forename: "John", surname: "Doe") {
    id
    forename
    surname
  }
}
```

### updateUser(id, forename?, surname?)
Updates an existing user.

```
mutation {
  updateUser(id: "1", forename: "New", surname: "Name") {
    forename
    surname
  }
}
```

### deleteUser(id)
Deletes a user.

```
mutation {
  deleteUser(id: "1")
}
```

---

## Error Examples

### Unauthorized Login
```
mutation {
  login(username: "wrong", password: "wrong") {
    token
  }
}
```

Response:
```
{
  "errors": [{ "message": "Unauthorized" }]
}
```

### User Not Found
```
query {
  getUser(id: "999") {
    id
  }
}
```

Response:
```
{
  "errors": [{ "message": "Not found" }]
}
```

---

## Automated Testing 

The project includes 5 automated tests written using Node's built-in test runner:

- login.test.js
- addUser.test.js
- getAllUsers.test.js
- updateUser.test.js
- deleteUser.test.js

Run tests using:

```
npm test
```

or:

```
node --test
```

All tests communicate with the running GraphQL server using fetch() and POST requests.

---

## Server Startup

Start the server:

```
npm start
```

Or development mode:

```
npm run dev
```

The server runs at:

```
http://localhost:3000/
```

---

