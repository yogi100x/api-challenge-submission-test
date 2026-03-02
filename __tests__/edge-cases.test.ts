/**
 * Edge case tests — VISIBLE to candidates.
 *
 * These test boundary conditions that candidates should handle.
 * They give hints about what hidden tests might check.
 */

import { createUser, getUser, deleteUser, listUsers, resetStore } from "../src/index";

beforeEach(() => {
  resetStore();
});

describe("createUser - edge cases", () => {
  test("should throw on duplicate email", () => {
    createUser({ name: "Alice", email: "same@example.com" });
    expect(() => createUser({ name: "Bob", email: "same@example.com" })).toThrow();
  });
});

describe("listUsers - edge cases", () => {
  test("should return empty array when no users exist", () => {
    expect(listUsers()).toEqual([]);
  });

  test("should return empty array when no users match filter", () => {
    createUser({ name: "Alice", email: "alice@example.com" });
    const result = listUsers((u) => u.name === "Nobody");
    expect(result).toEqual([]);
  });
});

describe("deleteUser - edge cases", () => {
  test("should not affect other users when deleting one", () => {
    const alice = createUser({ name: "Alice", email: "alice@example.com" });
    const bob = createUser({ name: "Bob", email: "bob@example.com" });
    deleteUser(alice.id);
    expect(getUser(bob.id)).not.toBeNull();
    expect(listUsers()).toHaveLength(1);
  });
});
