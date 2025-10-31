// Exam repository implementation

import { ExamRepo } from './ExamRepo.interface';
import { Exam } from '../types';
import { getDatabase } from '@/lib/shared/database/sqlite';

export class SqliteExamRepo implements ExamRepo {
  private db = getDatabase();

  async createExam(data: {
    fileName: string;
    filePath: string;
    fileSize: number;
    pageCount: number;
    userId: string;
  }): Promise<string> {
    const id = crypto.randomUUID();
    
    this.db.prepare(
      `INSERT INTO exams (
        id, file_name, file_path, file_size, page_count, 
        status, user_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      data.fileName,
      data.filePath,
      data.fileSize,
      data.pageCount,
      'uploaded',
      data.userId,
      new Date().toISOString(),
      new Date().toISOString()
    );
    
    return id;
  }

  async hasActiveAnalysis(userId: string): Promise<boolean> {
    const result = this.db.prepare(
      `SELECT COUNT(*) as count FROM exams 
       WHERE user_id = ? AND status = 'analyzing'`
    ).get(userId) as any;
    
    return (result?.count || 0) > 0;
  }

  async cancelPendingUploads(userId: string): Promise<void> {
    // 취소할 파일 경로들을 먼저 가져오기
    const rows = this.db.prepare(
      `SELECT file_path FROM exams 
       WHERE user_id = ? AND status = 'uploaded'`
    ).all(userId) as any[];
    
    // DB에서 상태 업데이트
    this.db.prepare(
      `UPDATE exams SET status = 'cancelled', updated_at = ? 
       WHERE user_id = ? AND status = 'uploaded'`
    ).run(new Date().toISOString(), userId);
    
    // 파일 삭제 (비동기이므로 await 없이 처리)
    const fs = require('fs').promises;
    rows.forEach(async (row: any) => {
      try {
        await fs.unlink(row.file_path);
        console.log(`Deleted cancelled file: ${row.file_path}`);
      } catch (error) {
        console.error(`Failed to delete cancelled file: ${row.file_path}`, error);
      }
    });
  }

  async getExamById(id: string): Promise<Exam | null> {
    const row = this.db.prepare(
      'SELECT * FROM exams WHERE id = ?'
    ).get(id) as any;
    
    if (!row) return null;
    
    return {
      id: row.id,
      fileName: row.file_name,
      filePath: row.file_path,
      fileSize: row.file_size,
      pageCount: row.page_count,
      status: row.status as Exam['status'],
      userId: row.user_id,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    };
  }

  async getExamsByUserId(userId: string): Promise<Exam[]> {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const rows = this.db.prepare(
      `SELECT * FROM exams 
       WHERE user_id = ? AND created_at > ? 
       ORDER BY created_at DESC`
    ).all(userId, thirtyDaysAgo.toISOString()) as any[];
    
    return rows.map(row => ({
      id: row.id,
      fileName: row.file_name,
      filePath: row.file_path,
      fileSize: row.file_size,
      pageCount: row.page_count,
      status: row.status as Exam['status'],
      userId: row.user_id,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at)
    }));
  }

  async updateExamStatus(id: string, status: Exam['status']): Promise<void> {
    this.db.prepare(
      'UPDATE exams SET status = ?, updated_at = ? WHERE id = ?'
    ).run(status, new Date().toISOString(), id);
  }

  async saveAnalysisResult(examId: string, htmlContent: string): Promise<void> {
    this.db.prepare(
      `INSERT OR REPLACE INTO analysis_results (exam_id, html_content, created_at) 
       VALUES (?, ?, ?)`
    ).run(examId, htmlContent, new Date().toISOString());
  }

  async getAnalysisResult(examId: string): Promise<string | null> {
    const result = this.db.prepare(
      'SELECT html_content FROM analysis_results WHERE exam_id = ?'
    ).get(examId) as any;
    
    return result?.html_content || null;
  }
}