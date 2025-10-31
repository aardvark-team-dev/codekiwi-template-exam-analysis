// 🎨 임시 타입 - init-backend 완료 후 types.ts로 교체하고 .mock 제거

export interface ExamPaper {
  id: string;
  fileName: string;
  fileSize: number;
  uploadedAt: Date;
  status: 'uploading' | 'analyzing' | 'completed' | 'failed';
  schoolName?: string;
  subject?: string;
  grade?: string;
}

export interface UploadProgress {
  percentage: number;
  status: 'uploading' | 'processing' | 'completed';
  message: string;
}