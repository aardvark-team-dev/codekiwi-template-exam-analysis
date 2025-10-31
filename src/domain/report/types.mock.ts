// 🎨 임시 타입 - init-backend 완료 후 types.ts로 교체하고 .mock 제거

export interface ReportDownload {
  id: string;
  reportId: string;
  format: 'png' | 'jpg';
  fileName: string;
  downloadUrl: string;
  createdAt: Date;
}

export interface ReportPreview {
  id: string;
  title: string;
  htmlContent: string;
  downloadable: boolean;
}