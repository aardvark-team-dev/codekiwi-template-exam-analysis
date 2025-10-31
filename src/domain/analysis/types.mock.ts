// 🎨 임시 타입 - init-backend 완료 후 types.ts로 교체하고 .mock 제거

export interface AnalysisReport {
  id: string;
  examId: string;
  schoolName: string;
  subject: string;
  grade: string;
  analysisDate: Date;
  
  // 분석 결과
  difficulty: {
    easy: number;
    medium: number;
    hard: number;
  };
  
  trends: string[];
  keyconcepts: string[];
  expectedErrorRate: number;
  
  // HTML 콘텐츠
  htmlContent: string;
}

export interface AnalysisProgress {
  step: 'parsing' | 'analyzing' | 'generating' | 'completed';
  percentage: number;
  estimatedTimeLeft: number; // seconds
  message: string;
}