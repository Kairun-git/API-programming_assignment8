import test from "node:test";
import assert from "node:assert";

const URL = "http://localhost:3000";

test("updateUser updates a user", async () => {
  const addQuery = `
    mutation {
      addUser(forename:"Old", surname:"Name") {
        id
      }
    }
  `;

  const addRes = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: addQuery })
  });

  const newId = (await addRes.json()).data.addUser.id;

  const updateQuery = `
    mutation {
      updateUser(id:"${newId}", forename:"New", surname:"Name") {
        forename
        surname
      }
    }
  `;

  const updateRes = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: updateQuery })
  });

  const updated = (await updateRes.json()).data.updateUser;

  assert.equal(updated.forename, "New");
});
