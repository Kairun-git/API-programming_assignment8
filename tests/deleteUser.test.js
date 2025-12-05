import test from "node:test";
import assert from "node:assert";

const URL = "http://localhost:3000";

test("deleteUser removes a user", async () => {
  const addQuery = `
    mutation {
      addUser(forename:"Delete", surname:"Me") {
        id
      }
    }
  `;

  const addRes = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: addQuery })
  });

  const id = (await addRes.json()).data.addUser.id;

  const deleteQuery = `
    mutation {
      deleteUser(id:"${id}")
    }
  `;

  const deleteRes = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: deleteQuery })
  });

  const json = await deleteRes.json();

  assert.equal(json.data.deleteUser, true);
});
