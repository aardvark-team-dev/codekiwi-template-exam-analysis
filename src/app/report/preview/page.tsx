'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AnalysisReport } from '@/domain/analysis/types.mock';
import html2canvas from 'html2canvas';

function ReportPreviewContent() {
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string>('');
  const reportRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const examId = searchParams.get('examId');

  useEffect(() => {
    if (!examId) {
      setError('잘못된 접근입니다. 시험지 ID가 필요합니다.');
      setIsLoading(false);
      return;
    }

    const loadReport = async () => {
      try {
        const response = await fetch(`/api/report/${examId}`);
        const result = await response.json();

        if (result.success) {
          setReport(result.report);
        } else {
          setError(result.error || '보고서를 불러올 수 없습니다');
        }
      } catch (error) {
        console.error('Failed to load report:', error);
        setError('보고서를 불러오는 중 오류가 발생했습니다');
      } finally {
        setIsLoading(false);
      }
    };

    loadReport();
  }, [examId]);

  const handleDownload = async () => {
    if (!report || !reportRef.current) return;

    setIsDownloading(true);
    try {
      // 원본 요소를 복제하여 화면 밖에서 렌더링
      const clone = reportRef.current.cloneNode(true) as HTMLElement;
      
      // 복제본 스타일 설정 - 전체 내용 표시, 화면 밖 배치
      clone.style.position = 'absolute';
      clone.style.left = '-9999px';
      clone.style.top = '0';
      clone.style.maxHeight = 'none';
      clone.style.overflow = 'visible';
      clone.style.width = reportRef.current.offsetWidth + 'px';
      
      document.body.appendChild(clone);

      // 복제본을 Canvas로 변환
      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: clone.scrollWidth,
        height: clone.scrollHeight,
      });

      // 복제본 제거
      document.body.removeChild(clone);

      // Canvas를 JPG Blob으로 변환
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            alert('이미지 생성에 실패했습니다. 미리보기에서 스크린샷을 사용해보세요.');
            setIsDownloading(false);
            return;
          }

          // 파일명 생성: 분석보고서_YYYY-MM-DD.jpg
          const today = new Date();
          const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
          const filename = `분석보고서_${dateStr}.jpg`;

          // 다운로드 트리거
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);

          setIsDownloading(false);
        },
        'image/jpeg',
        0.9 // JPG 품질 (0.9 = 고품질, 적당한 용량)
      );
    } catch (error) {
      console.error('Download error:', error);
      alert('이미지 생성에 실패했습니다. 미리보기에서 스크린샷을 사용해보세요.');
      setIsDownloading(false);
    }
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">보고서를 불러오는 중...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <p className="text-red-600 mb-4">{error || '보고서를 찾을 수 없습니다.'}</p>
            <Button onClick={handleBackToHome}>홈으로 돌아가기</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* 헤더 */}
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">📊 분석 보고서</h1>
              <p className="text-gray-600">
                {report.schoolName} - {report.subject} ({report.grade})
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handleDownload} disabled={isDownloading} className="min-w-[160px] bg-blue-500 hover:bg-blue-600">
                {isDownloading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    이미지 생성 중...
                  </>
                ) : (
                  <>
                    💾 이미지로 저장
                  </>
                )}
              </Button>
              
              <Button variant="outline" onClick={handleBackToHome}>
                🏠 홈으로
              </Button>
            </div>
          </div>

          {/* 보고서 미리보기 */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-center">분석 보고서 미리보기</CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                ref={reportRef}
                className="border rounded-lg p-6 bg-white max-h-[70vh] overflow-y-auto"
                dangerouslySetInnerHTML={{ __html: report.htmlContent }}
              />
            </CardContent>
          </Card>

          {/* 추가 정보 */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{report.difficulty.easy}%</div>
                <div className="text-sm text-gray-600">쉬운 문제</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{report.difficulty.medium}%</div>
                <div className="text-sm text-gray-600">보통 문제</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{report.difficulty.hard}%</div>
                <div className="text-sm text-gray-600">어려운 문제</div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function ReportPreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
          <Card className="w-96">
            <CardContent className="p-8 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">페이지를 불러오는 중...</p>
            </CardContent>
          </Card>
        </div>
      }
    >
      <ReportPreviewContent />
    </Suspense>
  );
}