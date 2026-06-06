import { Request, Response } from 'express';
import * as ScriptService from '../services/scriptService';
import * as ProjectService from '../services/projectService';

export function list(req: Request, res: Response): void {
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : undefined;
  const scripts = projectId ? ScriptService.getScriptsByProject(projectId) : ScriptService.getAllScripts();
  const projects = ProjectService.getAllProjects();
  res.render('scripts/list', { scripts, projects, selectedProjectId: projectId || 0 });
}

export function detail(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const script = ScriptService.getScriptById(id);
  if (!script) {
    res.status(404).render('index', { error: '脚本不存在' });
    return;
  }
  res.render('scripts/detail', { script });
}

export function showCreate(req: Request, res: Response): void {
  const projects = ProjectService.getAllProjects();
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : 0;
  res.render('scripts/create', { projects, projectId, error: null });
}

export function create(req: Request, res: Response): void {
  try {
    const { projectId, title, content, status } = req.body;
    if (!title || !projectId) {
      const projects = ProjectService.getAllProjects();
      res.render('scripts/create', { projects, projectId: parseInt(projectId) || 0, error: '请填写必填字段' });
      return;
    }
    const authorId = req.session.userId as number;
    ScriptService.createScript(parseInt(projectId), title, content || '', status || '草稿', authorId);
    res.redirect('/scripts');
  } catch (err: any) {
    const projects = ProjectService.getAllProjects();
    res.render('scripts/create', { projects, projectId: parseInt(req.body.projectId) || 0, error: err.message });
  }
}

export function showEdit(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const script = ScriptService.getScriptById(id);
  if (!script) {
    res.status(404).render('index', { error: '脚本不存在' });
    return;
  }
  res.render('scripts/edit', { script, error: null });
}

export function update(req: Request, res: Response): void {
  try {
    const id = parseInt(req.params.id);
    const { title, content, status } = req.body;
    if (!title) {
      const script = ScriptService.getScriptById(id);
      res.render('scripts/edit', { script, error: '脚本标题不能为空' });
      return;
    }
    ScriptService.updateScript(id, title, content || '', status || '草稿');
    res.redirect('/scripts/' + id);
  } catch (err: any) {
    const script = ScriptService.getScriptById(parseInt(req.params.id));
    res.render('scripts/edit', { script, error: err.message });
  }
}

export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  ScriptService.deleteScript(id);
  res.redirect('/scripts');
}
