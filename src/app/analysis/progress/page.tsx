'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ProgressIndicator } from '@/components/analysis/ProgressIndicator';
import { notificationManager } from '@/lib/utils/notification';
import type { AnalysisProgress } from '@/domain/analysis/types';

function AnalysisProgressContent() {
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [error, setError] = useState<string>('');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const delayNotificationSent = useRef(false);
  const analysisStartTime = useRef<Date | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const examId = searchParams.get('examId');

  // 알림 권한 요청
  useEffect(() => {
    const requestNotification = async () => {
      if (notificationManager.isSupported()) {
        const permission = await notificationManager.requestPermission();
        setNotificationPermission(permission);
      }
    };

    requestNotification();
  }, []);

  // 초기 상태 확인 (분석 시작은 업로드 시 이미 완료)
  useEffect(() => {
    if (!examId) {
      setError('잘못된 접근입니다');
      return;
    }

    // 분석 시작 시간 기록
    analysisStartTime.current = new Date();
  }, [examId]);

  // 상태 폴링 (항상 실행)
  useEffect(() => {
    if (!examId) {
      return;
    }
    
    // 주기적으로 상태 확인
    const interval = setInterval(checkStatus, 2000);
    
    return () => clearInterval(interval);
  }, [examId]);

  // 10분 초과 시 알림
  useEffect(() => {
    if (!examId || !analysisStartTime.current || delayNotificationSent.current) {
      return;
    }

    const checkDelay = setInterval(() => {
      if (!analysisStartTime.current) return;

      const elapsed = Date.now() - analysisStartTime.current.getTime();
      const tenMinutes = 10 * 60 * 1000; // 10분

      if (elapsed > tenMinutes && !delayNotificationSent.current) {
        notificationManager.notifyAnalysisDelay(examId);
        delayNotificationSent.current = true;
      }
    }, 30000); // 30초마다 체크

    return () => clearInterval(checkDelay);
  }, [examId]);

  const checkStatus = async () => {
    try {
      const response = await fetch(`/api/analysis/status?examId=${examId}`);
      const result = await response.json();
      
      if (result.success && result.progress) {
        const prevStatus = progress?.status;
        setProgress(result.progress);
        
        // 상태가 변경되었을 때만 알림
        if (prevStatus !== result.progress.status) {
          // 완료 알림
          if (result.progress.status === 'completed' && examId) {
            notificationManager.notifyAnalysisComplete(examId);
            
            // 완료되면 자동으로 보고서 페이지로 이동
            setTimeout(() => {
              router.push(`/report/preview?examId=${examId}`);
            }, 2000);
          }
          
          // 실패 알림
          if (result.progress.status === 'failed' && examId) {
            notificationManager.notifyAnalysisError(examId, result.progress.message);
          }
        }
      }
    } catch (error) {
      console.error('Failed to check status:', error);
    }
  };

  const handleViewReport = () => {
    router.push(`/report/preview?examId=${examId}`);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-red-600 font-medium">{error}</p>
            <Button 
              onClick={() => router.push('/')} 
              className="mt-4"
            >
              홈으로 돌아가기
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🤖 AI 분석 진행 중
          </h1>
          <p className="text-lg text-gray-600">
            시험지를 꼼꼼히 분석하고 있습니다. 잠시만 기다려주세요.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* 알림 권한 안내 */}
          {notificationPermission === 'denied' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔔</span>
                <div>
                  <p className="font-semibold text-yellow-800">알림이 차단되었습니다</p>
                  <p className="text-sm text-yellow-700">
                    브라우저 설정에서 알림을 허용하시면 분석 완료 시 알림을 받으실 수 있습니다.
                  </p>
                </div>
              </div>
            </div>
          )}

          {notificationPermission === 'default' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔔</span>
                <div className="flex-1">
                  <p className="font-semibold text-blue-800">알림 권한이 필요합니다</p>
                  <p className="text-sm text-blue-700 mb-2">
                    분석 완료 시 알림을 받으시려면 브라우저 알림을 허용해주세요.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={async () => {
                      const permission = await notificationManager.requestPermission();
                      setNotificationPermission(permission);
                    }}
                  >
                    알림 허용하기
                  </Button>
                </div>
              </div>
            </div>
          )}

          {notificationPermission === 'granted' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <span className="text-xl">✅</span>
                <p className="text-sm text-green-700">
                  분석 완료 시 알림으로 알려드립니다.
                </p>
              </div>
            </div>
          )}

          <ProgressIndicator progress={progress} />

          {/* 완료 시 보고서 확인 버튼 */}
          {progress?.status === 'completed' && (
            <div className="text-center space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="font-bold text-green-800 text-lg">🎉 분석이 완료되었습니다!</p>
                <p className="text-green-700">생성된 보고서를 확인해보세요.</p>
              </div>
              
              <Button onClick={handleViewReport} size="lg" className="w-full h-12 text-lg">
                📊 보고서 확인하기
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AnalysisProgressPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">페이지를 불러오는 중...</p>
            </CardContent>
          </Card>
        </div>
      }
    >
      <AnalysisProgressContent />
    </Suspense>
  );
}
