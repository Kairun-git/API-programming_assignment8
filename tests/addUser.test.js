import test from "node:test";
import assert from "node:assert";

const URL = "http://localhost:3000";

test("addUser creates new user", async () => {
  const query = `
    mutation {
      addUser(forename:"John", surname:"Doe") {
        id
        forename
        surname
      }
    }
  `;

  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });

  const json = await res.json();
  const user = json.data.addUser;

  assert.equal(user.forename, "John");
  assert.equal(user.surname, "Doe");
  assert.ok(user.id);
});
