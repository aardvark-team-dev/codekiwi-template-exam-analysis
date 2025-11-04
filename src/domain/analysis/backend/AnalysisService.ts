// Analysis service implementation

import OpenAI from 'openai';
import { SqliteExamRepo } from '@/domain/exam/backend/ExamRepo';
import { promises as fs } from 'fs';
import { AnalysisProgress, AnalysisData } from '../types';
import { generateAnalysisHTML } from './AnalysisTemplate';

export class AnalysisService {
  private openai: OpenAI;
  private examRepo: SqliteExamRepo;
  private progressMap = new Map<string, AnalysisProgress>();

  constructor() {
    if (!process.env.OPENROUTER_API_KEY) {
      throw new Error('OPENROUTER_API_KEY is not configured');
    }
    
    this.openai = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY,
      maxRetries: 2,
      defaultHeaders: {
        'HTTP-Referer': process.env.SITE_URL || 'http://localhost:3000',
        'X-Title': 'Exam Analysis Service',
      }
    });
    this.examRepo = new SqliteExamRepo();
  }

  /**
   * 분석 시작
   */
  async startAnalysis(examId: string): Promise<void> {
    try {
      // 초기 진행 상태 설정
      this.setProgress(examId, {
        examId,
        status: 'analyzing',
        step: 1,
        totalSteps: 4,
        message: '1/4 단계: PDF 파일을 읽고 있습니다',
        estimatedTimeRemaining: 300, // 5분
        startedAt: new Date()
      });

      // 시험지 상태 업데이트
      await this.examRepo.updateExamStatus(examId, 'analyzing');

      // 백그라운드에서 분석 실행
      this.performAnalysis(examId).catch(async error => {
        console.error(`Analysis failed for exam ${examId}:`, error);
        this.setProgress(examId, {
          examId,
          status: 'failed',
          step: 4,
          totalSteps: 4,
          message: '분석 중 오류가 발생했습니다',
          completedAt: new Date()
        });
        await this.examRepo.updateExamStatus(examId, 'failed');
      });

    } catch (error) {
      console.error('Failed to start analysis:', error);
      throw error;
    }
  }

  /**
   * 분석 진행 상황 조회
   */
  getProgress(examId: string): AnalysisProgress | null {
    return this.progressMap.get(examId) || null;
  }

  /**
   * 실제 분석 수행 (백그라운드)
   */
  private async performAnalysis(examId: string): Promise<void> {
    try {
      // 1단계: PDF 파일 읽기
      const exam = await this.examRepo.getExamById(examId);
      if (!exam) {
        throw new Error('Exam not found');
      }

      // 2단계: AI 분석 준비
      this.setProgress(examId, {
        examId,
        status: 'analyzing',
        step: 2,
        totalSteps: 4,
        message: '2/4 단계: AI가 시험지 이미지를 분석하고 있습니다',
        estimatedTimeRemaining: 240
      });

      const fileBuffer = await fs.readFile(exam.filePath);

      // 3단계: AI 분석 (PDF를 직접 이미지로 분석)
      this.setProgress(examId, {
        examId,
        status: 'analyzing',
        step: 3,
        totalSteps: 4,
        message: '3/4 단계: 출제 경향과 난이도를 분석하고 있습니다',
        estimatedTimeRemaining: 120
      });

      const analysisResult = await this.analyzeWithOpenRouter(fileBuffer, exam.fileName);

      // 4단계: 결과 저장
      this.setProgress(examId, {
        examId,
        status: 'analyzing',
        step: 4,
        totalSteps: 4,
        message: '4/4 단계: 보고서를 생성하고 있습니다',
        estimatedTimeRemaining: 30
      });

      await this.examRepo.saveAnalysisResult(examId, analysisResult);
      await this.examRepo.updateExamStatus(examId, 'completed');

      // 완료 상태
      this.setProgress(examId, {
        examId,
        status: 'completed',
        step: 4,
        totalSteps: 4,
        message: '분석이 완료되었습니다!',
        estimatedTimeRemaining: 0,
        completedAt: new Date()
      });

      // 분석 완료 후 원본 파일 삭제
      try {
        await fs.unlink(exam.filePath);
        console.log(`Deleted file: ${exam.filePath}`);
      } catch (error) {
        console.error(`Failed to delete file: ${exam.filePath}`, error);
      }

      // 5분 후 진행률 정보 정리 (메모리 절약)
      setTimeout(() => {
        this.progressMap.delete(examId);
      }, 5 * 60 * 1000);

    } catch (error) {
      console.error('Analysis error:', error);
      
      // 실패한 경우에도 파일 삭제
      try {
        const exam = await this.examRepo.getExamById(examId);
        if (exam?.filePath) {
          await fs.unlink(exam.filePath);
          console.log(`Deleted file after error: ${exam.filePath}`);
        }
      } catch (deleteError) {
        console.error('Failed to delete file after error:', deleteError);
      }
      
      throw error;
    }
  }

  /**
   * OpenRouter API를 사용한 PDF 이미지 분석
   */
  private async analyzeWithOpenRouter(pdfBuffer: Buffer, fileName: string): Promise<string> {
    // PDF를 base64로 인코딩
    const pdfBase64 = pdfBuffer.toString('base64');
    const dataUrl = `data:application/pdf;base64,${pdfBase64}`;

    const prompt = `
다음은 시험지 PDF 파일입니다. 파일명: ${fileName}

시험지를 분석해서 다음 정보를 JSON으로 반환해주세요:

1. **examInfo**: 시험 기본 정보
   - school, subject, grade, examDate, totalProblems, multipleChoice, subjective, duration

2. **overview**: 종합 개요
   - 전체 난이도, 난이도 변화, 예상 평균, 표준편차, 고난도 문항 수, 변별도

3. **problemAnalysis**: 문제별 상세 분석 (배열)
   - 각 문제의 번호, 단원, 난이도, 예상오답률, 변별도, 주요 실수 유형

4. **unitAnalysis**: 단원별 분석
   - units: 각 단원의 출제 비중, 문제 수, 평균 난이도, 예상 정답률
   - comparison: 전년도 대비 변화 (가능한 경우)

5. **difficultyDistribution**: 난이도 분포
   - easy/medium/hard 비율
   - scoreDistribution: 예상 성적 분포

6. **trends**: 출제 경향 (중요도순 배열)
   - 주요 출제 경향과 설명

7. **keyProblems**: 핵심 문항 분석 (2-3개)
   - 문제 번호, 유형, 난이도, 설명, 채점기준, 모범답안, 예상 오답

8. **studyGuide**: 학습 가이드
   - priorities: 우선 보완 영역 (1-3순위)
   - weeklyPlan: 4주 학습 계획

9. **parentGuide**: 학부모 가이드
   - homeTips: 가정 지도 팁
   - warnings: 주의사항
   - communicationGuide: 교사 소통 가이드

10. **resources**: 추천 학습 자료
    - books: 추천 교재
    - onlineTools: 온라인 도구

11. **conclusion**: 결론
    - keyFindings: 핵심 분석 결과 (긍정/부정/중립)
    - recommendations: 교사/학생/학부모용 제언

**중요**: 
- 한국 학원 환경에 맞게 구체적이고 실용적으로 작성해주세요.
- 각 섹션은 간결하고 핵심적인 내용으로 작성하되, 전체 응답은 5000자 이내로 작성해주세요.
- JSON 형식을 완전히 준수하여 응답을 완성해주세요.
- 응답은 반드시 즉시 JSON 파싱 가능해야 합니다. 절대로 따옴표 안에서는 따옴표를 사용하지 마세요.
`;

    try {
      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.5-pro',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt
              },
              {
                type: 'file' as any,
                file: {
                  filename: fileName,
                  file_data: dataUrl
                }
              }
            ] as any
          }
        ],
        response_format: {
          type: 'json_schema',
          json_schema: this.getAnalysisSchema()
        } as any,
        temperature: 0.7,
        max_tokens: 8192  // Gemini 2.5 Pro의 최대 출력 토큰
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error('Empty response from AI');
      }

      // JSON 파싱 전 유효성 검증
      let analysisData: AnalysisData;
      try {
        analysisData = JSON.parse(content);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.error('Content length:', content.length);
        console.error('Content preview:', content.substring(0, 500));
        console.error('Content end:', content.substring(Math.max(0, content.length - 500)));
        throw new Error('AI 응답 형식이 올바르지 않습니다. 다시 시도해주세요.');
      }
      
      // JSON 데이터를 HTML로 변환
      return generateAnalysisHTML(analysisData);
    } catch (error) {
      console.error('OpenRouter API error:', error);
      
      // 에러 타입별 처리
      if (error instanceof OpenAI.APIError) {
        if (error.status === 429) {
          throw new Error('API 사용량 초과. 잠시 후 다시 시도해주세요.');
        } else if (error.status >= 500) {
          throw new Error('AI 서비스 일시 장애. 1시간 후 다시 시도해주세요');
        }
      }
      
      throw new Error('AI 분석 중 오류가 발생했습니다');
    }
  }

  /**
   * OpenRouter JSON Schema 정의
   */
  private getAnalysisSchema(): any {
    return {
      name: 'exam_analysis',
      strict: true,
      schema: {
        type: 'object',
        properties: {
          examInfo: {
            type: 'object',
            properties: {
              school: { type: 'string' },
              subject: { type: 'string' },
              grade: { type: 'string' },
              examDate: { type: 'string' },
              totalProblems: { type: 'number' },
              multipleChoice: { type: 'number' },
              subjective: { type: 'number' },
              duration: { type: 'number' }
            },
            required: ['school', 'subject', 'grade', 'examDate', 'totalProblems', 'multipleChoice', 'subjective', 'duration'],
            additionalProperties: false
          },
          overview: {
            type: 'object',
            properties: {
              overallDifficulty: { type: 'string' },
              overallDifficultyChange: { type: 'string' },
              expectedAverage: { type: 'number' },
              standardDeviation: { type: 'number' },
              highErrorProblems: { type: 'number' },
              discrimination: { type: 'string' }
            },
            required: ['overallDifficulty', 'overallDifficultyChange', 'expectedAverage', 'standardDeviation', 'highErrorProblems', 'discrimination'],
            additionalProperties: false
          },
          problemAnalysis: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                number: { type: 'number' },
                unit: { type: 'string' },
                difficulty: { type: 'string' },
                expectedErrorRate: { type: 'number' },
                discrimination: { type: 'string' },
                commonMistake: { type: 'string' }
              },
              required: ['number', 'unit', 'difficulty', 'expectedErrorRate', 'discrimination', 'commonMistake'],
              additionalProperties: false
            }
          },
          unitAnalysis: {
            type: 'object',
            properties: {
              units: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    percentage: { type: 'number' },
                    problemCount: { type: 'number' },
                    averageDifficulty: { type: 'string' },
                    expectedCorrectRate: { type: 'number' },
                    isKey: { type: 'boolean' }
                  },
                  required: ['name', 'percentage', 'problemCount', 'averageDifficulty', 'expectedCorrectRate'],
                  additionalProperties: false
                }
              },
              comparison: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    unit: { type: 'string' },
                    change: { type: 'number' },
                    previousYear: { type: 'number' },
                    currentYear: { type: 'number' }
                  },
                  required: ['unit', 'change', 'previousYear', 'currentYear'],
                  additionalProperties: false
                }
              }
            },
            required: ['units', 'comparison'],
            additionalProperties: false
          },
          difficultyDistribution: {
            type: 'object',
            properties: {
              easy: { type: 'number' },
              medium: { type: 'number' },
              hard: { type: 'number' },
              scoreDistribution: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    range: { type: 'string' },
                    percentage: { type: 'number' },
                    label: { type: 'string' }
                  },
                  required: ['range', 'percentage', 'label'],
                  additionalProperties: false
                }
              }
            },
            required: ['easy', 'medium', 'hard', 'scoreDistribution'],
            additionalProperties: false
          },
          trends: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                title: { type: 'string' },
                description: { type: 'string' },
                importance: { type: 'string' }
              },
              required: ['title', 'description', 'importance'],
              additionalProperties: false
            }
          },
          keyProblems: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                number: { type: 'number' },
                type: { type: 'string' },
                difficulty: { type: 'string' },
                description: { type: 'string' },
                scoringCriteria: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      points: { type: 'number' },
                      description: { type: 'string' }
                    },
                    required: ['points', 'description'],
                    additionalProperties: false
                  }
                },
                modelAnswer: { type: 'string' },
                modelAnswerKey: { type: 'string' },
                commonErrors: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      errorRate: { type: 'number' },
                      description: { type: 'string' }
                    },
                    required: ['errorRate', 'description'],
                    additionalProperties: false
                  }
                }
              },
              required: ['number', 'type', 'difficulty', 'description'],
              additionalProperties: false
            }
          },
          studyGuide: {
            type: 'object',
            properties: {
              priorities: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    rank: { type: 'number' },
                    title: { type: 'string' },
                    problem: { type: 'string' },
                    method: { type: 'string' },
                    materials: { type: 'string' },
                    urgency: { type: 'string' }
                  },
                  required: ['rank', 'title', 'problem', 'method', 'materials', 'urgency'],
                  additionalProperties: false
                }
              },
              weeklyPlan: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    week: { type: 'number' },
                    focus: { type: 'string' },
                    tasks: {
                      type: 'array',
                      items: { type: 'string' }
                    }
                  },
                  required: ['week', 'focus', 'tasks'],
                  additionalProperties: false
                }
              }
            },
            required: ['priorities', 'weeklyPlan'],
            additionalProperties: false
          },
          parentGuide: {
            type: 'object',
            properties: {
              homeTips: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    description: { type: 'string' }
                  },
                  required: ['title', 'description'],
                  additionalProperties: false
                }
              },
              warnings: {
                type: 'array',
                items: { type: 'string' }
              },
              communicationGuide: {
                type: 'object',
                properties: {
                  timing: { type: 'string' },
                  questions: { type: 'string' },
                  materials: { type: 'string' }
                },
                required: ['timing', 'questions', 'materials'],
                additionalProperties: false
              }
            },
            required: ['homeTips', 'warnings', 'communicationGuide'],
            additionalProperties: false
          },
          resources: {
            type: 'object',
            properties: {
              books: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    description: { type: 'string' },
                    level: { type: 'string' }
                  },
                  required: ['name', 'description', 'level'],
                  additionalProperties: false
                }
              },
              onlineTools: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    description: { type: 'string' },
                    level: { type: 'string' }
                  },
                  required: ['name', 'description', 'level'],
                  additionalProperties: false
                }
              }
            },
            required: ['books', 'onlineTools'],
            additionalProperties: false
          },
          conclusion: {
            type: 'object',
            properties: {
              keyFindings: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    text: { type: 'string' },
                    type: { type: 'string' }
                  },
                  required: ['text', 'type'],
                  additionalProperties: false
                }
              },
              recommendations: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    target: { type: 'string' },
                    items: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          title: { type: 'string' },
                          description: { type: 'string' }
                        },
                        required: ['title', 'description'],
                        additionalProperties: false
                      }
                    }
                  },
                  required: ['target', 'items'],
                  additionalProperties: false
                }
              }
            },
            required: ['keyFindings', 'recommendations'],
            additionalProperties: false
          }
        },
        required: [
          'examInfo',
          'overview',
          'problemAnalysis',
          'unitAnalysis',
          'difficultyDistribution',
          'trends',
          'keyProblems',
          'studyGuide',
          'parentGuide',
          'resources',
          'conclusion'
        ],
        additionalProperties: false
      }
    };
  }

  /**
   * 진행 상태 업데이트
   */
  private setProgress(examId: string, progress: AnalysisProgress): void {
    this.progressMap.set(examId, progress);
  }
}