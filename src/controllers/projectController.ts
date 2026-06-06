import { Request, Response } from 'express';
import * as ProjectService from '../services/projectService';
import * as ScriptService from '../services/scriptService';
import * as MaterialService from '../services/materialService';
import * as StoryboardService from '../services/storyboardService';
import * as OrderService from '../services/orderService';

export function list(req: Request, res: Response): void {
  const projects = ProjectService.getAllProjects();
  res.render('projects/list', { projects });
}

export function detail(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const project = ProjectService.getProjectById(id);
  if (!project) {
    res.status(404).render('index', { error: '项目不存在' });
    return;
  }
  const scripts = ScriptService.getScriptsByProject(id);
  const materials = MaterialService.getMaterialsByProject(id);
  const storyboards = StoryboardService.getStoryboardsByProject(id);
  const orders = OrderService.getOrdersByProject(id);
  res.render('projects/detail', { project, scripts, materials, storyboards, orders });
}

export function showCreate(req: Request, res: Response): void {
  res.render('projects/create', { error: null });
}

export function create(req: Request, res: Response): void {
  try {
    const { name, description, status, startDate, endDate } = req.body;
    if (!name) {
      res.render('projects/create', { error: '项目名称不能为空' });
      return;
    }
    const userId = req.session.userId as number;
    ProjectService.createProject(name, description || '', status || '进行中', startDate || '', endDate || '', userId);
    res.redirect('/projects');
  } catch (err: any) {
    res.render('projects/create', { error: err.message });
  }
}

export function showEdit(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const project = ProjectService.getProjectById(id);
  if (!project) {
    res.status(404).render('index', { error: '项目不存在' });
    return;
  }
  res.render('projects/edit', { project, error: null });
}

export function update(req: Request, res: Response): void {
  try {
    const id = parseInt(req.params.id);
    const { name, description, status, startDate, endDate } = req.body;
    if (!name) {
      const project = ProjectService.getProjectById(id);
      res.render('projects/edit', { project, error: '项目名称不能为空' });
      return;
    }
    ProjectService.updateProject(id, name, description || '', status || '进行中', startDate || '', endDate || '');
    res.redirect('/projects/' + id);
  } catch (err: any) {
    const project = ProjectService.getProjectById(parseInt(req.params.id));
    res.render('projects/edit', { project, error: err.message });
  }
}

export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  ProjectService.deleteProject(id);
  res.redirect('/projects');
}
