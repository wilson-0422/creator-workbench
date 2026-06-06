import db from '../config/database';

export interface Material {
  id: number;
  project_id: number;
  name: string;
  file_type: string;
  file_path: string;
  file_size: number;
  description: string;
  uploaded_by: number;
  created_at: string;
}

export function findById(id: number): Material | undefined {
  return db.prepare('SELECT * FROM materials WHERE id = ?').get(id) as Material | undefined;
}

export function findByProjectId(projectId: number): Material[] {
  return db.prepare('SELECT * FROM materials WHERE project_id = ? ORDER BY created_at DESC').all(projectId) as Material[];
}

export function findAll(): Material[] {
  return db.prepare('SELECT * FROM materials ORDER BY created_at DESC').all() as Material[];
}

export function create(projectId: number, name: string, fileType: string, filePath: string, fileSize: number, description: string, uploadedBy: number): number {
  const result = db.prepare('INSERT INTO materials (project_id, name, file_type, file_path, file_size, description, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)').run(projectId, name, fileType, filePath, fileSize, description, uploadedBy);
  return result.lastInsertRowid as number;
}

export function remove(id: number): boolean {
  const result = db.prepare('DELETE FROM materials WHERE id = ?').run(id);
  return result.changes > 0;
}
