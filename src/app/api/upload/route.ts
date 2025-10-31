import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { SqliteExamRepo } from '@/domain/exam/backend/ExamRepo';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    // 인증 확인
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // PDF 파일 타입 검증
    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { success: false, error: 'PDF 파일만 업로드 가능합니다' },
        { status: 400 }
      );
    }

    // 파일 크기 검증 (20MB)
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: '파일 크기는 20MB 이하여야 합니다' },
        { status: 400 }
      );
    }

    const examRepo = new SqliteExamRepo();
    
    // 진행 중인 분석(analyzing)이 있는지 확인
    const hasActive = await examRepo.hasActiveAnalysis(session.user.id);
    if (hasActive) {
      return NextResponse.json(
        { 
          success: false, 
          error: '현재 분석 진행 중입니다. 완료 후 다시 시도해주세요' 
        },
        { status: 409 }
      );
    }

    // 대기 중인(uploaded 상태) 이전 업로드를 취소 처리
    await examRepo.cancelPendingUploads(session.user.id);

    // PDF 파일을 Buffer로 변환
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // PDF 페이지 수 검증
    let pageCount = 0;
    
    try {
      const { getDocumentProxy, extractText } = await import('unpdf');
      const pdf = await getDocumentProxy(new Uint8Array(buffer));
      const { totalPages } = await extractText(pdf, { mergePages: true });
      pageCount = totalPages;
      
      // 페이지 수 제한 (20페이지)
      if (pageCount > 20) {
        return NextResponse.json(
          { success: false, error: '20페이지 이하 파일만 업로드 가능합니다' },
          { status: 400 }
        );
      }
      
    } catch (error) {
      console.error('PDF parsing error:', error);
      return NextResponse.json(
        { success: false, error: 'PDF 파일을 처리할 수 없습니다' },
        { status: 400 }
      );
    }

    // 파일 저장 경로 생성
    const uploadsDir = path.join(process.cwd(), 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });
    
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(uploadsDir, fileName);
    
    // 파일 저장
    await fs.writeFile(filePath, buffer);
    
    // 데이터베이스에 저장
    const examId = await examRepo.createExam({
      fileName: file.name,
      filePath: filePath,
      fileSize: file.size,
      pageCount: pageCount,
      userId: session.user.id
    });

    return NextResponse.json({
      success: true,
      examId: examId,
      message: '업로드가 완료되었습니다'
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { success: false, error: '업로드 중 오류가 발생했습니다' },
      { status: 500 }
    );
  }
}