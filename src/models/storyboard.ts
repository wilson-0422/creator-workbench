import db from '../config/database';

export interface Storyboard {
  id: number;
  project_id: number;
  script_id: number;
  scene_number: number;
  description: string;
  shot_type: string;
  duration: string;
  notes: string;
  created_at: string;
}

export function findById(id: number): Storyboard | undefined {
  return db.prepare('SELECT * FROM storyboards WHERE id = ?').get(id) as Storyboard | undefined;
}

export function findByProjectId(projectId: number): Storyboard[] {
  return db.prepare('SELECT * FROM storyboards WHERE project_id = ? ORDER BY scene_number ASC').all(projectId) as Storyboard[];
}

export function findByScriptId(scriptId: number): Storyboard[] {
  return db.prepare('SELECT * FROM storyboards WHERE script_id = ? ORDER BY scene_number ASC').all(scriptId) as Storyboard[];
}

export function findAll(): Storyboard[] {
  return db.prepare('SELECT * FROM storyboards ORDER BY project_id, scene_number ASC').all() as Storyboard[];
}

export function create(projectId: number, scriptId: number | null, sceneNumber: number, description: string, shotType: string, duration: string, notes: string): number {
  const result = db.prepare('INSERT INTO storyboards (project_id, script_id, scene_number, description, shot_type, duration, notes) VALUES (?, ?, ?, ?, ?, ?, ?)').run(projectId, scriptId, sceneNumber, description, shotType, duration, notes);
  return result.lastInsertRowid as number;
}

export function update(id: number, sceneNumber: number, description: string, shotType: string, duration: string, notes: string): boolean {
  const result = db.prepare('UPDATE storyboards SET scene_number = ?, description = ?, shot_type = ?, duration = ?, notes = ? WHERE id = ?').run(sceneNumber, description, shotType, duration, notes, id);
  return result.changes > 0;
}

export function remove(id: number): boolean {
  const result = db.prepare('DELETE FROM storyboards WHERE id = ?').run(id);
  return result.changes > 0;
}
