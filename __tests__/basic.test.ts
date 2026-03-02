/**
 * Basic functionality tests — VISIBLE to candidates.
 *
 * These tests verify the core CRUD operations work correctly.
 * Candidates can run these locally: `npm test`
 */

import { createUser, getUser, updateUser, deleteUser, listUsers, resetStore } from "../src/index";

beforeEach(() => {
  resetStore();
});

describe("createUser", () => {
  test("should create a user and return it with an id", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    expect(user).toHaveProperty("id");
    expect(user.name).toBe("Alice");
    expect(user.email).toBe("alice@example.com");
    expect(user.createdAt).toBeInstanceOf(Date);
  });

  test("should create multiple users with unique ids", () => {
    const user1 = createUser({ name: "Alice", email: "alice@example.com" });
    const user2 = createUser({ name: "Bob", email: "bob@example.com" });
    expect(user1.id).not.toBe(user2.id);
  });
});

describe("getUser", () => {
  test("should retrieve a user by id", () => {
    const created = createUser({ name: "Alice", email: "alice@example.com" });
    const found = getUser(created.id);
    expect(found).not.toBeNull();
    expect(found!.name).toBe("Alice");
    expect(found!.email).toBe("alice@example.com");
  });

  test("should return null for non-existent id", () => {
    expect(getUser("non-existent")).toBeNull();
  });
});

describe("updateUser", () => {
  test("should update user properties", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    const updated = updateUser(user.id, { name: "Alice Updated" });
    expect(updated.name).toBe("Alice Updated");
    expect(updated.email).toBe("alice@example.com"); // unchanged
  });
});

describe("deleteUser", () => {
  test("should delete a user and return true", () => {
    const user = createUser({ name: "Alice", email: "alice@example.com" });
    expect(deleteUser(user.id)).toBe(true);
    expect(getUser(user.id)).toBeNull();
  });

  test("should return false for non-existent user", () => {
    expect(deleteUser("non-existent")).toBe(false);
  });
});

describe("listUsers", () => {
  test("should return all users", () => {
    createUser({ name: "Alice", email: "alice@example.com" });
    createUser({ name: "Bob", email: "bob@example.com" });
    const users = listUsers();
    expect(users).toHaveLength(2);
  });

  test("should filter users with predicate", () => {
    createUser({ name: "Alice", email: "alice@example.com" });
    createUser({ name: "Bob", email: "bob@example.com" });
    const filtered = listUsers((u) => u.name === "Alice");
    expect(filtered).toHaveLength(1);
    expect(filtered[0].name).toBe("Alice");
  });
});
