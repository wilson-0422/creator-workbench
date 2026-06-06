import db from '../config/database';

export interface Order {
  id: number;
  project_id: number;
  client_name: string;
  amount: number;
  status: string;
  due_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export function findById(id: number): Order | undefined {
  return db.prepare('SELECT * FROM orders WHERE id = ?').get(id) as Order | undefined;
}

export function findByProjectId(projectId: number): Order[] {
  return db.prepare('SELECT * FROM orders WHERE project_id = ? ORDER BY created_at DESC').all(projectId) as Order[];
}

export function findAll(): Order[] {
  return db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all() as Order[];
}

export function create(projectId: number, clientName: string, amount: number, status: string, dueDate: string, notes: string): number {
  const result = db.prepare('INSERT INTO orders (project_id, client_name, amount, status, due_date, notes) VALUES (?, ?, ?, ?, ?, ?)').run(projectId, clientName, amount, status, dueDate, notes);
  return result.lastInsertRowid as number;
}

export function updateStatus(id: number, status: string): boolean {
  const result = db.prepare('UPDATE orders SET status = ?, updated_at = datetime(\'now\', \'localtime\') WHERE id = ?').run(status, id);
  return result.changes > 0;
}

export function update(id: number, clientName: string, amount: number, status: string, dueDate: string, notes: string): boolean {
  const result = db.prepare('UPDATE orders SET client_name = ?, amount = ?, status = ?, due_date = ?, notes = ?, updated_at = datetime(\'now\', \'localtime\') WHERE id = ?').run(clientName, amount, status, dueDate, notes, id);
  return result.changes > 0;
}

export function remove(id: number): boolean {
  const result = db.prepare('DELETE FROM orders WHERE id = ?').run(id);
  return result.changes > 0;
}

export function totalAmount(): number {
  const row = db.prepare('SELECT COALESCE(SUM(amount), 0) as total FROM orders').get() as { total: number };
  return row.total;
}

export function countByStatus(status: string): number {
  const row = db.prepare('SELECT COUNT(*) as cnt FROM orders WHERE status = ?').get(status) as { cnt: number };
  return row.cnt;
}
