'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PdfUploader from '@/components/upload/PdfUploader';
import { SignedIn } from '@/components/auth/SignedIn';
import { SignedOut } from '@/components/auth/SignedOut';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const router = useRouter();

  const handleUploadSuccess = async (examId: string) => {
    // 업로드 즉시 분석 시작
    try {
      await fetch('/api/analysis/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ examId }),
      });
    } catch (error) {
      console.error('Failed to start analysis immediately:', error);
    }
    
    // 분석 진행 페이지로 이동
    router.push(`/analysis/progress?examId=${examId}`);
  };

  const handleUploadError = (error: string) => {
    console.error('Upload error:', error);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            📊 시험지 분석 서비스
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            시험지 PDF를 업로드하면 AI가 자동으로 분석해서<br />
            학부모 단톡방에 공유할 수 있는 보고서를 만들어드립니다
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <SignedIn>
            <PdfUploader 
              onUploadSuccess={handleUploadSuccess}
              onUploadError={handleUploadError}
            />
          </SignedIn>

          <SignedOut>
            <Card className="shadow-xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">🔐 로그인이 필요합니다</CardTitle>
                <CardDescription>
                  시험지를 업로드하려면 먼저 로그인해주세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col gap-3">
                  <Link href="/login?callbackUrl=/" className="w-full">
                    <Button className="w-full h-12 text-lg" size="lg">
                      🚀 로그인하고 시작하기
                    </Button>
                  </Link>
                  
                  <div className="text-center text-sm text-gray-600">
                    계정이 없으신가요?{' '}
                    <Link href="/signup" className="text-blue-600 hover:underline font-semibold">
                      회원가입
                    </Link>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">📋 서비스 안내</h4>
                  <div className="text-sm text-blue-700 space-y-1">
                    <p>• PDF 파일만 가능</p>
                    <p>• 최대 20MB, 20페이지 이하</p>
                    <p>• 분석 완료까지 약 5분 소요</p>
                    <p>• 한 번에 하나씩만 분석 가능</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SignedOut>
        </div>
      </div>
    </div>
  );
}
