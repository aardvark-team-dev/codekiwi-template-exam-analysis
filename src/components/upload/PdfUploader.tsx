'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

interface PdfUploaderProps {
  onUploadSuccess: (examId: string) => void | Promise<void>;
  onUploadError?: (error: string) => void;
}

export default function PdfUploader({ onUploadSuccess, onUploadError }: PdfUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string>('');
  const uploadingRef = useRef(false); // 중복 업로드 방지용 ref

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    setError('');
    setUploadProgress(0);
    
    if (selectedFile) {
      // 파일 타입 검증
      if (selectedFile.type !== 'application/pdf') {
        const errorMsg = 'PDF 파일만 업로드 가능합니다';
        setError(errorMsg);
        onUploadError?.(errorMsg);
        return;
      }
      // 파일 크기 검증 (20MB)
      if (selectedFile.size > 20 * 1024 * 1024) {
        const errorMsg = '파일 크기는 20MB 이하여야 합니다';
        setError(errorMsg);
        onUploadError?.(errorMsg);
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    // 중복 업로드 방지 - ref로 즉시 체크
    if (!file || isUploading || uploadingRef.current) return;
    
    uploadingRef.current = true;
    setIsUploading(true);
    setError('');
    setUploadProgress(0);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      // XMLHttpRequest를 사용하여 업로드 진행률 추적
      const xhr = new XMLHttpRequest();
      
      // 업로드 진행률 이벤트
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = Math.round((e.loaded / e.total) * 100);
          setUploadProgress(percentComplete);
        }
      });
      
      // 완료 및 에러 처리를 위한 Promise 래핑
      const uploadPromise = new Promise<any>((resolve, reject) => {
        xhr.addEventListener('load', () => {
          if (xhr.status === 200) {
            try {
              const result = JSON.parse(xhr.responseText);
              resolve(result);
            } catch (e) {
              reject(new Error('응답 파싱 실패'));
            }
          } else {
            try {
              const errorResult = JSON.parse(xhr.responseText);
              reject(new Error(errorResult.error || '업로드 중 오류가 발생했습니다'));
            } catch (e) {
              reject(new Error('업로드 중 오류가 발생했습니다'));
            }
          }
        });
        
        xhr.addEventListener('error', () => {
          reject(new Error('네트워크 오류가 발생했습니다'));
        });
        
        xhr.addEventListener('abort', () => {
          reject(new Error('업로드가 취소되었습니다'));
        });
        
        xhr.open('POST', '/api/upload');
        xhr.send(formData);
      });
      
      const result = await uploadPromise;
      
      if (result.success) {
        setUploadProgress(100);
        // 분석 시작 및 페이지 전환 시작 - 버튼 비활성화 유지
        await onUploadSuccess(result.examId);
        // 페이지 전환이 일어나면 이 컴포넌트는 언마운트되므로
        // finally 블록은 실행되지 않을 수 있음
      } else {
        const errorMsg = result.error || '업로드 중 오류가 발생했습니다';
        setError(errorMsg);
        onUploadError?.(errorMsg);
        // 에러 발생 시에만 상태 리셋
        setIsUploading(false);
        uploadingRef.current = false;
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      const errorMsg = error.message || '업로드 중 오류가 발생했습니다';
      setError(errorMsg);
      onUploadError?.(errorMsg);
      // 에러 발생 시에만 상태 리셋
      setIsUploading(false);
      uploadingRef.current = false;
    }
  };

  return (
    <Card className="shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">🔄 시험지 업로드</CardTitle>
        <CardDescription>
          PDF 파일을 선택하고 업로드 버튼을 클릭하세요
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="exam-file">시험지 PDF 파일</Label>
          <Input
            id="exam-file"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={isUploading}
            className="cursor-pointer"
          />
          <p className="text-sm text-gray-500">
            PDF 파일만 업로드 가능 (최대 20MB, 20페이지)
          </p>
          {error && (
            <p className="text-sm text-red-600 font-medium">
              {error}
            </p>
          )}
        </div>

        {file && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">선택된 파일:</h4>
            <div className="text-sm text-blue-700">
              <p>📄 파일명: {file.name}</p>
              <p>📦 파일 크기: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
        )}

        {isUploading && uploadProgress > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>업로드 진행중...</span>
              <span className="font-semibold">{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="h-2" />
          </div>
        )}

        <Button 
          onClick={handleUpload}
          disabled={!file || isUploading || !!error}
          className="w-full h-12 text-lg"
          size="lg"
        >
          {isUploading ? (
            uploadProgress < 100 ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                업로드 중... ({uploadProgress}%)
              </>
            ) : (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                분석 시작 중...
              </>
            )
          ) : (
            '🚀 분석 시작'
          )}
        </Button>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">📋 업로드 조건</h4>
          <div className="text-sm text-blue-700 space-y-1">
            <p>• PDF 파일만 가능</p>
            <p>• 최대 20MB, 20페이지 이하</p>
            <p>• 분석 완료까지 약 5분 소요</p>
            <p>• 한 번에 하나씩만 분석 가능</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

