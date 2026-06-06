import * as ProjectModel from '../models/project';

export function getAllProjects(): ProjectModel.Project[] {
  return ProjectModel.findAll();
}

export function getProjectById(id: number): ProjectModel.Project | undefined {
  return ProjectModel.findById(id);
}

export function getProjectsByStatus(status: string): ProjectModel.Project[] {
  return ProjectModel.findByStatus(status);
}

export function createProject(name: string, description: string, status: string, startDate: string, endDate: string, createdBy: number): number {
  return ProjectModel.create(name, description, status, startDate, endDate, createdBy);
}

export function updateProject(id: number, name: string, description: string, status: string, startDate: string, endDate: string): boolean {
  return ProjectModel.update(id, name, description, status, startDate, endDate);
}

export function deleteProject(id: number): boolean {
  return ProjectModel.remove(id);
}

export function getProjectStats(): { total: number; ongoing: number; completed: number; archived: number } {
  return {
    total: ProjectModel.count(),
    ongoing: ProjectModel.countByStatus('进行中'),
    completed: ProjectModel.countByStatus('已完成'),
    archived: ProjectModel.countByStatus('已归档')
  };
}
