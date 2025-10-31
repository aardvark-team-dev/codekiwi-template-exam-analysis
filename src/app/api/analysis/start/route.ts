import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { AnalysisService } from '@/domain/analysis/backend/AnalysisService';
import { SqliteExamRepo } from '@/domain/exam/backend/ExamRepo';

export async function POST(request: NextRequest) {
  try {
    // 인증 확인 - 분석 시작은 로그인 필수
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized', needLogin: true },
        { status: 401 }
      );
    }

    const { examId } = await request.json();
    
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

    // 이미 분석 중이거나 완료된 경우
    if (exam.status === 'analyzing' || exam.status === 'completed') {
      return NextResponse.json(
        { success: false, error: '이미 분석 중이거나 완료된 시험지입니다' },
        { status: 409 }
      );
    }

    // 분석 시작
    const analysisService = new AnalysisService();
    await analysisService.startAnalysis(examId);

    return NextResponse.json({
      success: true,
      message: '분석이 시작되었습니다'
    });

  } catch (error) {
    console.error('Analysis start error:', error);
    return NextResponse.json(
      { success: false, error: '분석 시작 중 오류가 발생했습니다' },
      { status: 500 }
    );
  }
}