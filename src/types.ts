/**
 * Type definitions for the User API challenge.
 *
 * Sponsors: Replace these with your own challenge's types.
 * Candidates: DO NOT modify this file.
 */

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface CreateUserInput {
  name: string;
  email: string;
}
