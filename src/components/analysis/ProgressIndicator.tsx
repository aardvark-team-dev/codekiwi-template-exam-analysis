'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { AnalysisProgress } from '@/domain/analysis/types';

interface ProgressIndicatorProps {
  progress: AnalysisProgress | null;
}

const ANALYSIS_STEPS = [
  { step: 'parsing', label: '📄 PDF 내용 추출', desc: '시험지 텍스트와 이미지를 분석합니다' },
  { step: 'analyzing', label: '🧠 AI 문제 분석', desc: '문제 유형과 난이도를 분석합니다' },
  { step: 'generating', label: '📊 보고서 생성', desc: '분석 결과를 보고서로 정리합니다' },
  { step: 'completed', label: '✅ 분석 완료', desc: '보고서가 준비되었습니다' }
];

export function ProgressIndicator({ progress }: ProgressIndicatorProps) {
  // Fake progress bar 구현
  const [fakeProgress, setFakeProgress] = useState(0);
  const [currentFakeStep, setCurrentFakeStep] = useState(1);

  useEffect(() => {
    // 완료되면 즉시 100%로 설정
    if (progress?.status === 'completed') {
      setFakeProgress(100);
      setCurrentFakeStep(4);
      return;
    }

    // 실패했으면 진행 중단
    if (progress?.status === 'failed') {
      return;
    }

    // Fake progress 업데이트 (2초마다 증가)
    const interval = setInterval(() => {
      setFakeProgress(prev => {
        // 90%까지만 증가 (완료 시 100%로)
        if (prev >= 90) return prev;
        
        // 랜덤하게 1-3% 증가
        const increment = Math.random() * 2 + 1;
        return Math.min(prev + increment, 90);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [progress?.status]);

  // fake progress에 따라 현재 단계 계산
  useEffect(() => {
    if (fakeProgress < 25) {
      setCurrentFakeStep(1);
    } else if (fakeProgress < 50) {
      setCurrentFakeStep(2);
    } else if (fakeProgress < 90) {
      setCurrentFakeStep(3);
    } else if (fakeProgress >= 100) {
      setCurrentFakeStep(4);
    }
  }, [fakeProgress]);

  const progressPercentage = Math.round(fakeProgress);

  const estimatedTimeText = progress?.status === 'completed' 
    ? '완료!' 
    : fakeProgress < 30 
      ? '약 4-5분' 
      : fakeProgress < 60 
        ? '약 2-3분' 
        : '약 1-2분';

  return (
    <Card className="shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">📄 AI 분석 진행 중</CardTitle>
        <CardDescription>
          예상 완료 시간: {estimatedTimeText}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 전체 진행률 */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>전체 진행률</span>
            <span>{progressPercentage}%</span>
          </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>

        {/* 현재 진행 상황 */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-3">
            {progress?.status === 'analyzing' || !progress?.status ? (
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600" />
            ) : null}
            {progress?.status === 'completed' && (
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
            {progress?.status === 'failed' && (
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✗</span>
              </div>
            )}
            <div>
              <p className="font-semibold text-blue-900">
                {progress?.status === 'completed' 
                  ? '분석이 완료되었습니다!' 
                  : progress?.status === 'failed'
                    ? '분석 중 오류가 발생했습니다'
                    : ANALYSIS_STEPS[currentFakeStep - 1]?.label || '분석 중...'}
              </p>
              <p className="text-sm text-blue-700">
                단계: {currentFakeStep}/4
              </p>
            </div>
          </div>
        </div>

        {/* 단계별 진행 상황 */}
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">분석 단계</h4>
          <div className="space-y-2">
            {ANALYSIS_STEPS.map((item, index) => {
              const stepNumber = index + 1; // 1-based
              const isCompleted = progress?.status === 'completed' || stepNumber < currentFakeStep;
              const isActive = stepNumber <= currentFakeStep;

              return (
                <div key={item.step} className={`p-3 rounded-lg border ${
                  isCompleted
                    ? 'bg-green-50 border-green-200 text-green-800'
                    : isActive
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-gray-50 border-gray-200 text-gray-500'
                }`}>
                  <div className="flex items-center gap-2">
                    {isCompleted && (
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                    {isActive && !isCompleted && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="animate-pulse w-2 h-2 bg-white rounded-full" />
                      </div>
                    )}
                    {!isActive && (
                      <div className="w-5 h-5 bg-gray-300 rounded-full flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 팁 및 안내 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">💡 Tip:</span> 분석은 보통 3-5분 정도 소요됩니다.
            브라우저를 닫아도 분석은 계속 진행되며, 나중에 다시 확인하실 수 있습니다.
          </p>
        </div>

        {/* 상태별 추가 메시지 */}
        {progress?.status === 'failed' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800">
              <span className="font-semibold">⚠️ 오류 발생:</span> 분석 중 문제가 발생했습니다.
              잠시 후 다시 시도해주세요.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

