import * as MaterialModel from '../models/material';
import * as ProjectModel from '../models/project';
import { UPLOAD_DIR } from '../config/app';
import path from 'path';
import fs from 'fs';

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

export function getAllMaterials(): MaterialModel.Material[] {
  return MaterialModel.findAll();
}

export function getMaterialsByProject(projectId: number): MaterialModel.Material[] {
  return MaterialModel.findByProjectId(projectId);
}

export function getMaterialById(id: number): MaterialModel.Material | undefined {
  return MaterialModel.findById(id);
}

export function uploadMaterial(projectId: number, file: Express.Multer.File, description: string, uploadedBy: number): number {
  const ext = path.extname(file.originalname).toLowerCase();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}${ext}`;
  const filePath = path.join(UPLOAD_DIR, fileName);
  fs.writeFileSync(filePath, file.buffer);
  const fileType = ext.replace('.', '') || 'unknown';
  return MaterialModel.create(projectId, file.originalname, fileType, filePath, file.size, description, uploadedBy);
}

export function deleteMaterial(id: number): boolean {
  const material = MaterialModel.findById(id);
  if (material && material.file_path && fs.existsSync(material.file_path)) {
    fs.unlinkSync(material.file_path);
  }
  return MaterialModel.remove(id);
}
