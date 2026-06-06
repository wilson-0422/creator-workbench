import { Request, Response } from 'express';
import * as MaterialService from '../services/materialService';
import * as ProjectService from '../services/projectService';
import multer from 'multer';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }
});

export { upload };

export function list(req: Request, res: Response): void {
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : undefined;
  const materials = projectId ? MaterialService.getMaterialsByProject(projectId) : MaterialService.getAllMaterials();
  const projects = ProjectService.getAllProjects();
  res.render('materials/list', { materials, projects, selectedProjectId: projectId || 0 });
}

export function showUpload(req: Request, res: Response): void {
  const projects = ProjectService.getAllProjects();
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : 0;
  res.render('materials/upload', { projects, projectId, error: null });
}

export function uploadMaterial(req: Request, res: Response): void {
  try {
    const { projectId, description } = req.body;
    const file = req.file;
    if (!file) {
      const projects = ProjectService.getAllProjects();
      res.render('materials/upload', { projects, projectId: parseInt(projectId) || 0, error: '请选择文件' });
      return;
    }
    if (!projectId) {
      const projects = ProjectService.getAllProjects();
      res.render('materials/upload', { projects, projectId: 0, error: '请选择所属项目' });
      return;
    }
    const userId = req.session.userId as number;
    MaterialService.uploadMaterial(parseInt(projectId), file, description || '', userId);
    res.redirect('/materials');
  } catch (err: any) {
    const projects = ProjectService.getAllProjects();
    res.render('materials/upload', { projects, projectId: parseInt(req.body.projectId) || 0, error: err.message });
  }
}

export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  MaterialService.deleteMaterial(id);
  res.redirect('/materials');
}
