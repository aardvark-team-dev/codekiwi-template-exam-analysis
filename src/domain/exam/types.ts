// Exam domain types

export interface Exam {
  id: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  pageCount: number;
  status: ExamStatus;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ExamStatus = 
  | 'uploaded'     // 업로드 완료, 분석 대기
  | 'analyzing'    // 분석 진행 중
  | 'completed'    // 분석 완료
  | 'failed'       // 분석 실패
  | 'deleted';     // 삭제됨

export interface UploadResult {
  success: boolean;
  examId?: string;
  message?: string;
  error?: string;
}