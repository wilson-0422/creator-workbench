import db from '../config/database';

export interface Script {
  id: number;
  project_id: number;
  title: string;
  content: string;
  version: number;
  status: string;
  author_id: number;
  created_at: string;
  updated_at: string;
}

export function findById(id: number): Script | undefined {
  return db.prepare('SELECT * FROM scripts WHERE id = ?').get(id) as Script | undefined;
}

export function findByProjectId(projectId: number): Script[] {
  return db.prepare('SELECT * FROM scripts WHERE project_id = ? ORDER BY created_at DESC').all(projectId) as Script[];
}

export function findAll(): Script[] {
  return db.prepare('SELECT * FROM scripts ORDER BY created_at DESC').all() as Script[];
}

export function create(projectId: number, title: string, content: string, status: string, authorId: number): number {
  const result = db.prepare('INSERT INTO scripts (project_id, title, content, status, author_id) VALUES (?, ?, ?, ?, ?)').run(projectId, title, content, status, authorId);
  return result.lastInsertRowid as number;
}

export function update(id: number, title: string, content: string, status: string): boolean {
  const result = db.prepare('UPDATE scripts SET title = ?, content = ?, status = ?, version = version + 1, updated_at = datetime(\'now\', \'localtime\') WHERE id = ?').run(title, content, status, id);
  return result.changes > 0;
}

export function remove(id: number): boolean {
  const result = db.prepare('DELETE FROM scripts WHERE id = ?').run(id);
  return result.changes > 0;
}
