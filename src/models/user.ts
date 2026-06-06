import db from '../config/database';

export interface User {
  id: number;
  username: string;
  password: string;
  display_name: string;
  role: string;
  created_at: string;
}

export function findByUsername(username: string): User | undefined {
  return db.prepare('SELECT * FROM users WHERE username = ?').get(username) as User | undefined;
}

export function findById(id: number): User | undefined {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as User | undefined;
}

export function create(username: string, password: string, displayName: string, role: string): number {
  const result = db.prepare('INSERT INTO users (username, password, display_name, role) VALUES (?, ?, ?, ?)').run(username, password, displayName, role);
  return result.lastInsertRowid as number;
}

export function findAll(): User[] {
  return db.prepare('SELECT * FROM users ORDER BY created_at DESC').all() as User[];
}
