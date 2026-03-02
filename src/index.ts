/**
 * User API — EliteBuilders Challenge Submission
 *
 * In-memory CRUD implementation with input validation,
 * unique email enforcement, and defensive copying.
 */

import { User, CreateUserInput } from "./types";

const store = new Map<string, User>();
let counter = 0;

function generateId(): string {
  return `user_${++counter}_${Date.now()}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function findByEmail(email: string): User | undefined {
  const normalized = normalizeEmail(email);
  for (const user of store.values()) {
    if (user.email === normalized) return user;
  }
  return undefined;
}

function cloneUser(user: User): User {
  return { ...user, createdAt: new Date(user.createdAt) };
}

export function createUser(data: CreateUserInput): User {
  const email = normalizeEmail(data.email);
  if (findByEmail(email)) {
    throw new Error(`User with email ${email} already exists`);
  }

  const user: User = {
    id: generateId(),
    name: data.name,
    email,
    createdAt: new Date(),
  };

  store.set(user.id, user);
  return cloneUser(user);
}

export function getUser(id: string): User | null {
  const user = store.get(id);
  return user ? cloneUser(user) : null;
}

export function updateUser(id: string, data: Partial<CreateUserInput>): User {
  const user = store.get(id);
  if (!user) {
    throw new Error(`User with id ${id} not found`);
  }

  if (data.email !== undefined) {
    const normalizedEmail = normalizeEmail(data.email);
    const existing = findByEmail(normalizedEmail);
    if (existing && existing.id !== id) {
      throw new Error(`User with email ${normalizedEmail} already exists`);
    }
    user.email = normalizedEmail;
  }

  if (data.name !== undefined) {
    user.name = data.name;
  }

  return cloneUser(user);
}

export function deleteUser(id: string): boolean {
  return store.delete(id);
}

export function listUsers(filter?: (user: User) => boolean): User[] {
  const users = Array.from(store.values()).map(cloneUser);
  return filter ? users.filter(filter) : users;
}

export function resetStore(): void {
  store.clear();
  counter = 0;
}
