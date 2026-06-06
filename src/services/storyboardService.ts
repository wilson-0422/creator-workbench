import * as StoryboardModel from '../models/storyboard';

export function getAllStoryboards(): StoryboardModel.Storyboard[] {
  return StoryboardModel.findAll();
}

export function getStoryboardById(id: number): StoryboardModel.Storyboard | undefined {
  return StoryboardModel.findById(id);
}

export function getStoryboardsByProject(projectId: number): StoryboardModel.Storyboard[] {
  return StoryboardModel.findByProjectId(projectId);
}

export function getStoryboardsByScript(scriptId: number): StoryboardModel.Storyboard[] {
  return StoryboardModel.findByScriptId(scriptId);
}

export function createStoryboard(projectId: number, scriptId: number | null, sceneNumber: number, description: string, shotType: string, duration: string, notes: string): number {
  return StoryboardModel.create(projectId, scriptId, sceneNumber, description, shotType, duration, notes);
}

export function updateStoryboard(id: number, sceneNumber: number, description: string, shotType: string, duration: string, notes: string): boolean {
  return StoryboardModel.update(id, sceneNumber, description, shotType, duration, notes);
}

export function deleteStoryboard(id: number): boolean {
  return StoryboardModel.remove(id);
}
