import db from '../config/database';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: string;
  start_date: string;
  end_date: string;
  created_by: number;
  created_at: string;
}

export function findById(id: number): Project | undefined {
  return db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as Project | undefined;
}

export function findAll(): Project[] {
  return db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all() as Project[];
}

export function findByStatus(status: string): Project[] {
  return db.prepare('SELECT * FROM projects WHERE status = ? ORDER BY created_at DESC').all(status) as Project[];
}

export function create(name: string, description: string, status: string, startDate: string, endDate: string, createdBy: number): number {
  const result = db.prepare('INSERT INTO projects (name, description, status, start_date, end_date, created_by) VALUES (?, ?, ?, ?, ?, ?)').run(name, description, status, startDate, endDate, createdBy);
  return result.lastInsertRowid as number;
}

export function update(id: number, name: string, description: string, status: string, startDate: string, endDate: string): boolean {
  const result = db.prepare('UPDATE projects SET name = ?, description = ?, status = ?, start_date = ?, end_date = ? WHERE id = ?').run(name, description, status, startDate, endDate, id);
  return result.changes > 0;
}

export function remove(id: number): boolean {
  const result = db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  return result.changes > 0;
}

export function count(): number {
  const row = db.prepare('SELECT COUNT(*) as cnt FROM projects').get() as { cnt: number };
  return row.cnt;
}

export function countByStatus(status: string): number {
  const row = db.prepare('SELECT COUNT(*) as cnt FROM projects WHERE status = ?').get(status) as { cnt: number };
  return row.cnt;
}
