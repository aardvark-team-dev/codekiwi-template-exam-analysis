import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { SqliteExamRepo } from '@/domain/exam/backend/ExamRepo';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ examId: string }> }
) {
  try {
    // 인증 확인
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { examId } = await params;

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

    // 소유권 확인
    if (exam.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      );
    }

    // 분석이 완료되었는지 확인
    if (exam.status !== 'completed') {
      return NextResponse.json(
        { success: false, error: 'Analysis not completed yet' },
        { status: 400 }
      );
    }

    // 분석 결과 조회
    const htmlContent = await examRepo.getAnalysisResult(examId);
    if (!htmlContent) {
      return NextResponse.json(
        { success: false, error: 'Analysis result not found' },
        { status: 404 }
      );
    }

    // 간단한 메타데이터 생성 (실제로는 더 정교하게 파싱 가능)
    const reportData = {
      id: examId,
      schoolName: '학교명', // 실제로는 사용자 입력 또는 AI 추출
      subject: '과목명', // 실제로는 사용자 입력 또는 AI 추출
      grade: '학년', // 실제로는 사용자 입력 또는 AI 추출
      htmlContent: htmlContent,
      difficulty: {
        easy: 30, // 실제로는 AI 분석 결과에서 추출
        medium: 50,
        hard: 20
      },
      createdAt: exam.createdAt
    };

    return NextResponse.json({
      success: true,
      report: reportData
    });

  } catch (error) {
    console.error('Report fetch error:', error);
    return NextResponse.json(
      { success: false, error: '보고서를 불러올 수 없습니다' },
      { status: 500 }
    );
  }
}