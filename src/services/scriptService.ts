import * as ScriptModel from '../models/script';

export function getAllScripts(): ScriptModel.Script[] {
  return ScriptModel.findAll();
}

export function getScriptById(id: number): ScriptModel.Script | undefined {
  return ScriptModel.findById(id);
}

export function getScriptsByProject(projectId: number): ScriptModel.Script[] {
  return ScriptModel.findByProjectId(projectId);
}

export function createScript(projectId: number, title: string, content: string, status: string, authorId: number): number {
  return ScriptModel.create(projectId, title, content, status, authorId);
}

export function updateScript(id: number, title: string, content: string, status: string): boolean {
  return ScriptModel.update(id, title, content, status);
}

export function deleteScript(id: number): boolean {
  return ScriptModel.remove(id);
}
