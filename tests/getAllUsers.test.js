import test from "node:test";
import assert from "node:assert";

const URL = "http://localhost:3000";

test("getAllUsers returns a list", async () => {
  const query = `
    query {
      getAllUsers {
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
  assert.ok(Array.isArray(json.data.getAllUsers), "Should return an array");
});
