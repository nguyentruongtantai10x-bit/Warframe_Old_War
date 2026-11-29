import assert from "node:assert/strict";
import { test, beforeEach } from "node:test";

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
  clear: () => store.clear(),
};
process.env.NEXT_PUBLIC_API_URL = "http://localhost:5080";

let api;
beforeEach(async () => {
  store.clear();
  globalThis.fetch = () => {
    throw new Error("fetch must be stubbed per test");
  };
  api = await import("../lib/api.js");
});

test("saveLogin, getToken, getUsername and logout round-trip", () => {
  assert.equal(api.getToken(), null);
  api.saveLogin("jwt-token", "sv01");
  assert.equal(api.getToken(), "jwt-token");
  assert.equal(api.getUsername(), "sv01");
  api.logout();
  assert.equal(api.getToken(), null);
  assert.equal(api.getUsername(), null);
});

test("callApi sends JSON body and Bearer header", async () => {
  api.saveLogin("jwt-token", "sv01");
  let seen;
  globalThis.fetch = async (url, options) => {
    seen = { url, options };
    return { status: 201, ok: true, text: async () => JSON.stringify({ id: 7 }) };
  };
  const result = await api.callApi("/api/characters", "POST", { name: "Hiep Si Rong", class: "Warrior" });
  assert.equal(result.id, 7);
  assert.equal(seen.url, "http://localhost:5080/api/characters");
  assert.equal(seen.options.method, "POST");
  assert.equal(seen.options.headers.Authorization, "Bearer jwt-token");
  assert.equal(seen.options.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(seen.options.body), { name: "Hiep Si Rong", class: "Warrior" });
});

test("callApi returns null for 204 and does not read JSON", async () => {
  let read = false;
  globalThis.fetch = async () => ({
    status: 204,
    ok: true,
    text: async () => {
      read = true;
      return "";
    },
  });
  const result = await api.callApi("/api/characters/1", "DELETE");
  assert.equal(result, null);
  assert.equal(read, false);
});

test("callApi throws status 401 with session message on empty body", async () => {
  globalThis.fetch = async () => ({ status: 401, ok: false, text: async () => "" });
  await assert.rejects(
    () => api.callApi("/api/characters"),
    (error) => error.status === 401 && error.message === "Phiên đăng nhập hết hạn, hãy đăng nhập lại."
  );
});

test("callApi takes first ASP.NET validation error", async () => {
  globalThis.fetch = async () => ({
    status: 400,
    ok: false,
    text: async () => JSON.stringify({ errors: { Name: ["The Name field is required."] } }),
  });
  await assert.rejects(
    () => api.callApi("/api/characters", "POST", { name: "" }),
    (error) => error.status === 400 && error.message === "The Name field is required."
  );
});

test("callApi throws status 0 with network message", async () => {
  globalThis.fetch = async () => {
    throw new Error("Failed to fetch");
  };
  await assert.rejects(
    () => api.callApi("/api/characters"),
    (error) => error.status === 0 && error.message === "Không kết nối được máy chủ API. Hãy kiểm tra BE đã chạy chưa."
  );
});
