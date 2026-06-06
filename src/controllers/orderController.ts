import { Request, Response } from 'express';
import * as OrderService from '../services/orderService';
import * as ProjectService from '../services/projectService';

export function list(req: Request, res: Response): void {
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : undefined;
  const orders = projectId ? OrderService.getOrdersByProject(projectId) : OrderService.getAllOrders();
  const projects = ProjectService.getAllProjects();
  res.render('orders/list', { orders, projects, selectedProjectId: projectId || 0 });
}

export function detail(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const order = OrderService.getOrderById(id);
  if (!order) {
    res.status(404).render('index', { error: '订单不存在' });
    return;
  }
  res.render('orders/detail', { order });
}

export function showCreate(req: Request, res: Response): void {
  const projects = ProjectService.getAllProjects();
  const projectId = req.query.projectId ? parseInt(req.query.projectId as string) : 0;
  res.render('orders/create', { projects, projectId, error: null });
}

export function create(req: Request, res: Response): void {
  try {
    const { projectId, clientName, amount, status, dueDate, notes } = req.body;
    if (!projectId || !clientName) {
      const projects = ProjectService.getAllProjects();
      res.render('orders/create', { projects, projectId: parseInt(projectId) || 0, error: '请填写必填字段' });
      return;
    }
    OrderService.createOrder(parseInt(projectId), clientName, parseFloat(amount) || 0, status || '待确认', dueDate || '', notes || '');
    res.redirect('/orders');
  } catch (err: any) {
    const projects = ProjectService.getAllProjects();
    res.render('orders/create', { projects, projectId: parseInt(req.body.projectId) || 0, error: err.message });
  }
}

export function updateStatus(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  const { status } = req.body;
  OrderService.updateOrderStatus(id, status);
  res.redirect('/orders/' + id);
}

export function remove(req: Request, res: Response): void {
  const id = parseInt(req.params.id);
  OrderService.deleteOrder(id);
  res.redirect('/orders');
}
