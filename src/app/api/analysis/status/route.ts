import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { AnalysisService } from '@/domain/analysis/backend/AnalysisService';
import { SqliteExamRepo } from '@/domain/exam/backend/ExamRepo';

export async function GET(request: NextRequest) {
  try {
    // 인증 확인
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const examId = searchParams.get('examId');
    
    if (!examId) {
      return NextResponse.json(
        { success: false, error: 'Exam ID is required' },
        { status: 400 }
      );
    }

    const examRepo = new SqliteExamRepo();
    
    // 시험지 존재 및 소유권 확인
    const exam = await examRepo.getExamById(examId);
    if (!exam) {
      return NextResponse.json(
        { success: false, error: 'Exam not found' },
        { status: 404 }
      );
    }

    if (exam.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      );
    }

    // 분석 진행 상황 조회
    const analysisService = new AnalysisService();
    const progress = analysisService.getProgress(examId);

    // DB의 상태와 메모리의 진행 상황을 조합
    const status = exam.status;
    let progressInfo = null;

    if (progress) {
      progressInfo = progress;
    } else if (exam.status === 'completed') {
      // 완료된 경우 기본 정보 제공
      progressInfo = {
        examId,
        status: 'completed',
        step: 4,
        totalSteps: 4,
        message: '분석이 완료되었습니다!',
        estimatedTimeRemaining: 0
      };
    } else if (exam.status === 'failed') {
      progressInfo = {
        examId,
        status: 'failed',
        step: 4,
        totalSteps: 4,
        message: '분석 중 오류가 발생했습니다',
        estimatedTimeRemaining: 0
      };
    }

    return NextResponse.json({
      success: true,
      examStatus: status,
      progress: progressInfo
    });

  } catch (error) {
    console.error('Analysis status error:', error);
    return NextResponse.json(
      { success: false, error: '상태 조회 중 오류가 발생했습니다' },
      { status: 500 }
    );
  }
}