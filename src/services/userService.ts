import bcrypt from 'bcrypt';
import * as UserModel from '../models/user';

const SALT_ROUNDS = 10;

export async function register(username: string, password: string, displayName: string, role: string): Promise<number> {
  const existing = UserModel.findByUsername(username);
  if (existing) {
    throw new Error('用户名已存在');
  }
  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  return UserModel.create(username, hashed, displayName, role);
}

export async function login(username: string, password: string): Promise<UserModel.User> {
  const user = UserModel.findByUsername(username);
  if (!user) {
    throw new Error('用户名或密码错误');
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw new Error('用户名或密码错误');
  }
  return user;
}

export function getUserById(id: number): UserModel.User | undefined {
  return UserModel.findById(id);
}

export function getAllUsers(): UserModel.User[] {
  return UserModel.findAll();
}
