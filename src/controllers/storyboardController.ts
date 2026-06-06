import { Request, Response } from 'express';
import * as StoryboardService from '../services/storyboardService';
import * as ScriptService from '../services/scriptService';
import * as ProjectService from '../services/projectService';

export function list(req: Request, res: Response): void {
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : undefined;
  const storyboards = projectId ? StoryboardService.getStoryboardsByProject(projectId) : StoryboardService.getAllStoryboards();
  const projects = ProjectService.getAllProjects();
  res.render('storyboards/list', { storyboards, projects, selectedProjectId: projectId || 0 });
}

export function detail(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const storyboard = StoryboardService.getStoryboardById(id);
  if (!storyboard) {
    res.status(404).render('index', { error: '分镜不存在' });
    return;
  }
  res.render('storyboards/detail', { storyboard });
}

export function showCreate(req: Request, res: Response): void {
  const projects = ProjectService.getAllProjects();
  const scripts = ScriptService.getAllScripts();
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : 0;
  res.render('storyboards/create', { projects, scripts, projectId, error: null });
}

export function create(req: Request, res: Response): void {
  try {
    const { projectId, scriptId, sceneNumber, description, shotType, duration, notes } = req.body;
    if (!projectId || !sceneNumber) {
      const projects = ProjectService.getAllProjects();
      const scripts = ScriptService.getAllScripts();
      res.render('storyboards/create', { projects, scripts, projectId: parseInt(projectId) || 0, error: '请填写必填字段' });
      return;
    }
    StoryboardService.createStoryboard(
      parseInt(projectId),
      scriptId ? parseInt(scriptId) : null,
      parseInt(sceneNumber),
      description || '',
      shotType || '',
      duration || '',
      notes || ''
    );
    res.redirect('/storyboards');
  } catch (err: any) {
    const projects = ProjectService.getAllProjects();
    const scripts = ScriptService.getAllScripts();
    res.render('storyboards/create', { projects, scripts, projectId: parseInt(req.body.projectId) || 0, error: err.message });
  }
}

export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  StoryboardService.deleteStoryboard(id);
  res.redirect('/storyboards');
}
