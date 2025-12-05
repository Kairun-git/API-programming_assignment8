import test from "node:test";
import assert from "node:assert";

const URL = "http://localhost:3000";

test("login returns token", async () => {
  const query = `
    mutation {
      login(username:"test", password:"1234") {
        token
      }
    }
  `;

  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });

  const json = await res.json();
  assert.ok(json.data.login.token, "Token should exist");
});
