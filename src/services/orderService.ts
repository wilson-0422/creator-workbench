import * as OrderModel from '../models/order';

export function getAllOrders(): OrderModel.Order[] {
  return OrderModel.findAll();
}

export function getOrderById(id: number): OrderModel.Order | undefined {
  return OrderModel.findById(id);
}

export function getOrdersByProject(projectId: number): OrderModel.Order[] {
  return OrderModel.findByProjectId(projectId);
}

export function createOrder(projectId: number, clientName: string, amount: number, status: string, dueDate: string, notes: string): number {
  return OrderModel.create(projectId, clientName, amount, status, dueDate, notes);
}

export function updateOrderStatus(id: number, status: string): boolean {
  return OrderModel.updateStatus(id, status);
}

export function updateOrder(id: number, clientName: string, amount: number, status: string, dueDate: string, notes: string): boolean {
  return OrderModel.update(id, clientName, amount, status, dueDate, notes);
}

export function deleteOrder(id: number): boolean {
  return OrderModel.remove(id);
}

export function getOrderStats(): { totalAmount: number; pending: number; confirmed: number; settled: number } {
  return {
    totalAmount: OrderModel.totalAmount(),
    pending: OrderModel.countByStatus('待确认'),
    confirmed: OrderModel.countByStatus('已确认'),
    settled: OrderModel.countByStatus('已结算')
  };
}
