// Exam repository interface

import { Exam } from '../types';

export interface ExamRepo {
  /**
   * PDF 업로드 정보를 저장하고 분석 대기 상태로 설정
   */
  createExam(data: {
    fileName: string;
    filePath: string;
    fileSize: number;
    pageCount: number;
    userId: string;
  }): Promise<string>;

  /**
   * 사용자의 진행 중인 분석이 있는지 확인
   */
  hasActiveAnalysis(userId: string): Promise<boolean>;

  /**
   * 대기 중인(uploaded 상태) 업로드를 취소 처리
   */
  cancelPendingUploads(userId: string): Promise<void>;

  /**
   * 시험지 정보 조회
   */
  getExamById(id: string): Promise<Exam | null>;

  /**
   * 사용자의 시험지 목록 조회 (30일 내)
   */
  getExamsByUserId(userId: string): Promise<Exam[]>;

  /**
   * 시험지 상태 업데이트
   */
  updateExamStatus(id: string, status: Exam['status']): Promise<void>;

  /**
   * 분석 결과 저장
   */
  saveAnalysisResult(examId: string, htmlContent: string): Promise<void>;

  /**
   * 분석 결과 조회
   */
  getAnalysisResult(examId: string): Promise<string | null>;
}