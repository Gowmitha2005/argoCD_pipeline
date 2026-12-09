const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("./server");

test("health endpoint returns healthy status", async () => {
  const server = app.listen(0);

  try {
    const response = await fetch(
      `http://127.0.0.1:${server.address().port}/health`
    );

    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "healthy");
  } finally {
    server.close();
  }
});

test("version endpoint returns application version", async () => {
  const server = app.listen(0);

  try {
    const response = await fetch(
      `http://127.0.0.1:${server.address().port}/version`
    );

    const data = await response.json();

    assert.equal(response.status, 200);
    assert.ok(data.version);
  } finally {
    server.close();
  }
});
