import dotenv from 'dotenv';
dotenv.config();

export const APP_PORT = process.env.PORT || 3000;
export const APP_SECRET = process.env.SESSION_SECRET || 'creator-workbench-secret-key';
export const DB_PATH = process.env.DB_PATH || './data/workbench.db';
export const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';
