import { Request, Response } from 'express';
import * as UserService from '../services/userService';

export function showLogin(req: Request, res: Response): void {
  res.render('auth/login', { error: null });
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.render('auth/login', { error: '请输入用户名和密码' });
      return;
    }
    const user = await UserService.login(username, password);
    req.session.userId = user.id;
    req.session.displayName = user.display_name;
    req.session.role = user.role;
    res.redirect('/dashboard');
  } catch (err: any) {
    res.render('auth/login', { error: err.message });
  }
}

export function showRegister(req: Request, res: Response): void {
  res.render('auth/register', { error: null });
}

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { username, password, displayName, role } = req.body;
    if (!username || !password || !displayName) {
      res.render('auth/register', { error: '请填写所有必填字段' });
      return;
    }
    await UserService.register(username, password, displayName, role || 'member');
    res.redirect('/auth/login');
  } catch (err: any) {
    res.render('auth/register', { error: err.message });
  }
}

export function logout(req: Request, res: Response): void {
  req.session.destroy(() => {
    res.redirect('/auth/login');
  });
}
