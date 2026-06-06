import { Request, Response } from 'express';
import * as ProjectService from '../services/projectService';
import * as ScriptService from '../services/scriptService';
import * as OrderService from '../services/orderService';
import * as MaterialService from '../services/materialService';
import * as StoryboardService from '../services/storyboardService';

export function overview(req: Request, res: Response): void {
  const projectStats = ProjectService.getProjectStats();
  const orderStats = OrderService.getOrderStats();
  const recentProjects = ProjectService.getAllProjects().slice(0, 5);
  const recentScripts = ScriptService.getAllScripts().slice(0, 5);
  const recentOrders = OrderService.getAllOrders().slice(0, 5);
  const totalScripts = ScriptService.getAllScripts().length;
  const totalMaterials = MaterialService.getAllMaterials().length;
  const totalStoryboards = StoryboardService.getAllStoryboards().length;

  res.render('dashboard/overview', {
    projectStats,
    orderStats,
    recentProjects,
    recentScripts,
    recentOrders,
    totalScripts,
    totalMaterials,
    totalStoryboards,
    displayName: req.session.displayName || '用户'
  });
}
