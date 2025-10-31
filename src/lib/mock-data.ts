// 🎨 MOCK DATA for Prototype

import type { ExamPaper, UploadProgress } from '@/domain/exam/types.mock';
import type { AnalysisReport, AnalysisProgress } from '@/domain/analysis/types.mock';
import type { ReportPreview, ReportDownload } from '@/domain/report/types.mock';

// Mock exam papers
export const mockExamPaper: ExamPaper = {
  id: 'exam-001',
  fileName: '서울고등학교_수학_2024년_1학기_중간고사.pdf',
  fileSize: 2580000, // 2.58MB
  uploadedAt: new Date(),
  status: 'completed',
  schoolName: '서울고등학교',
  subject: '수학',
  grade: '고1'
};

// 🎨 MOCK DATA - Mock analysis report with realistic HTML content for educational use
export const mockAnalysisReport: AnalysisReport = {
  id: 'analysis-001',
  examId: 'exam-001',
  schoolName: '서울고등학교',
  subject: '수학',
  grade: '고1',
  analysisDate: new Date(),
  difficulty: {
    easy: 30,
    medium: 50,
    hard: 20
  },
  trends: [
    '함수의 그래프 해석 문제 증가',
    '실생활 연계 응용문제 비중 확대',
    '단계별 풀이 과정을 요구하는 서술형 문제 강화'
  ],
  keyconcepts: [
    '이차함수와 그래프',
    '함수의 최댓값과 최솟값',
    '방정식과 부등식',
    '경우의 수와 확률'
  ],
  expectedErrorRate: 35,
  htmlContent: `
    <div class="analysis-report">
      <!-- 🎨 프로토타입 헤더 -->
      <div class="prototype-header">
        <span class="prototype-badge">🎨 프로토타입 보고서</span>
        <p class="prototype-note">실제 데이터 연동 시 더욱 정확한 분석 결과가 제공됩니다</p>
      </div>

      <div class="report-header">
        <h1>📊 시험지 종합 분석 보고서</h1>
        <div class="header-info">
          <div class="school-info">
            <h2>서울고등학교 - 수학 1학년</h2>
            <div class="exam-details">
              <span class="detail-item">📅 시험일: 2024년 10월 15일</span>
              <span class="detail-item">📝 문항수: 25문제 (객관식 20문제, 주관식 5문제)</span>
              <span class="detail-item">⏰ 시험시간: 100분</span>
            </div>
          </div>
          <div class="analysis-info">
            <p>분석일: ${new Date().toLocaleDateString('ko-KR')}</p>
            <p>AI 분석 버전: v2.1.0</p>
          </div>
        </div>
      </div>

      <!-- 1. 종합 개요 -->
      <div class="section overview">
        <h3>📋 종합 개요</h3>
        <div class="overview-grid">
          <div class="overview-card">
            <div class="card-icon">🎯</div>
            <div class="card-content">
              <div class="card-title">전체 난이도</div>
              <div class="card-value">중상</div>
              <div class="card-desc">작년 대비 10% 상승</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">📊</div>
            <div class="card-content">
              <div class="card-title">예상 평균</div>
              <div class="card-value">72점</div>
              <div class="card-desc">표준편차 ±15점</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">⚠️</div>
            <div class="card-content">
              <div class="card-title">주의 문항</div>
              <div class="card-value">6개</div>
              <div class="card-desc">오답률 60% 이상</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">📈</div>
            <div class="card-content">
              <div class="card-title">변별도</div>
              <div class="card-value">양호</div>
              <div class="card-desc">상위권 구분 가능</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. 문제별 상세 분석 -->
      <div class="section problem-analysis">
        <h3>🔍 문제별 상세 분석</h3>
        <div class="problem-table">
          <div class="table-header">
            <span>문항</span>
            <span>단원</span>
            <span>난이도</span>
            <span>예상오답률</span>
            <span>변별도</span>
            <span>주요 실수 유형</span>
          </div>
          <div class="table-row high-error">
            <span>1번</span>
            <span>다항식</span>
            <span class="difficulty easy">하</span>
            <span class="error-rate">15%</span>
            <span class="discrimination good">양호</span>
            <span>계산 실수</span>
          </div>
          <div class="table-row">
            <span>2번</span>
            <span>인수분해</span>
            <span class="difficulty easy">하</span>
            <span class="error-rate">20%</span>
            <span class="discrimination good">양호</span>
            <span>공식 혼동</span>
          </div>
          <div class="table-row high-error">
            <span>8번</span>
            <span>이차함수</span>
            <span class="difficulty medium">중</span>
            <span class="error-rate">65%</span>
            <span class="discrimination excellent">우수</span>
            <span>그래프 해석 오류</span>
          </div>
          <div class="table-row high-error">
            <span>15번</span>
            <span>방정식</span>
            <span class="difficulty hard">상</span>
            <span class="error-rate">78%</span>
            <span class="discrimination excellent">우수</span>
            <span>조건 해석 미흡</span>
          </div>
          <div class="table-row high-error">
            <span>21번</span>
            <span>이차함수</span>
            <span class="difficulty hard">상</span>
            <span class="error-rate">85%</span>
            <span class="discrimination excellent">우수</span>
            <span>복합 조건 처리</span>
          </div>
        </div>
      </div>

      <!-- 3. 단원별 출제 분석 -->
      <div class="section unit-analysis">
        <h3>📚 단원별 출제 분석</h3>
        <div class="unit-chart">
          <div class="unit-item">
            <div class="unit-header">
              <span class="unit-name">다항식의 연산</span>
              <span class="unit-percentage">20% (5문항)</span>
            </div>
            <div class="unit-bar">
              <div class="unit-fill" style="width: 20%; background: #3b82f6;"></div>
            </div>
            <div class="unit-details">
              <span>📊 평균 난이도: 하 | 예상 정답률: 80%</span>
            </div>
          </div>
          <div class="unit-item">
            <div class="unit-header">
              <span class="unit-name">이차함수</span>
              <span class="unit-percentage">32% (8문항)</span>
            </div>
            <div class="unit-bar">
              <div class="unit-fill" style="width: 32%; background: #f59e0b;"></div>
            </div>
            <div class="unit-details">
              <span>📊 평균 난이도: 중상 | 예상 정답률: 58% | ⚠️ 핵심 변별 단원</span>
            </div>
          </div>
          <div class="unit-item">
            <div class="unit-header">
              <span class="unit-name">방정식과 부등식</span>
              <span class="unit-percentage">28% (7문항)</span>
            </div>
            <div class="unit-bar">
              <div class="unit-fill" style="width: 28%; background: #ef4444;"></div>
            </div>
            <div class="unit-details">
              <span>📊 평균 난이도: 중 | 예상 정답률: 65%</span>
            </div>
          </div>
          <div class="unit-item">
            <div class="unit-header">
              <span class="unit-name">확률과 통계</span>
              <span class="unit-percentage">20% (5문항)</span>
            </div>
            <div class="unit-bar">
              <div class="unit-fill" style="width: 20%; background: #22c55e;"></div>
            </div>
            <div class="unit-details">
              <span>📊 평균 난이도: 중하 | 예상 정답률: 72%</span>
            </div>
          </div>
        </div>

        <div class="comparison-box">
          <h4>📈 전년도 출제 비중 비교</h4>
          <div class="comparison-grid">
            <div class="comparison-item">
              <span class="comparison-unit">이차함수</span>
              <span class="comparison-change increase">+8%p</span>
              <span class="comparison-note">작년 24% → 올해 32%</span>
            </div>
            <div class="comparison-item">
              <span class="comparison-unit">방정식</span>
              <span class="comparison-change decrease">-4%p</span>
              <span class="comparison-note">작년 32% → 올해 28%</span>
            </div>
            <div class="comparison-item">
              <span class="comparison-unit">확률통계</span>
              <span class="comparison-change same">±0%p</span>
              <span class="comparison-note">작년과 동일</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 4. 난이도 분포 및 예상 성적 -->
      <div class="section difficulty-section">
        <h3>🎯 난이도 분포 및 예상 성적</h3>
        <div class="difficulty-analysis">
          <div class="difficulty-chart">
            <div class="chart-title">문항별 난이도 분포</div>
            <div class="chart-container">
              <div class="bar easy" style="width: 30%">
                <span class="bar-label">쉬움 (30%)</span>
                <span class="bar-count">8문항</span>
              </div>
              <div class="bar medium" style="width: 50%">
                <span class="bar-label">보통 (50%)</span>
                <span class="bar-count">12문항</span>
              </div>
              <div class="bar hard" style="width: 20%">
                <span class="bar-label">어려움 (20%)</span>
                <span class="bar-count">5문항</span>
              </div>
            </div>
          </div>
          
          <div class="score-prediction">
            <div class="prediction-title">예상 성적 분포</div>
            <div class="prediction-chart">
              <div class="score-range excellent">
                <div class="score-label">90점 이상 (우수)</div>
                <div class="score-percentage">12%</div>
                <div class="score-bar" style="width: 12%"></div>
              </div>
              <div class="score-range good">
                <div class="score-label">80-89점 (양호)</div>
                <div class="score-percentage">25%</div>
                <div class="score-bar" style="width: 25%"></div>
              </div>
              <div class="score-range average">
                <div class="score-label">70-79점 (보통)</div>
                <div class="score-percentage">35%</div>
                <div class="score-bar" style="width: 35%"></div>
              </div>
              <div class="score-range below">
                <div class="score-label">60-69점 (미흡)</div>
                <div class="score-percentage">20%</div>
                <div class="score-bar" style="width: 20%"></div>
              </div>
              <div class="score-range poor">
                <div class="score-label">60점 미만 (부족)</div>
                <div class="score-percentage">8%</div>
                <div class="score-bar" style="width: 8%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 5. 출제 경향 및 특징 -->
      <div class="section trends-section">
        <h3>📈 출제 경향 및 특징</h3>
        <div class="trends-content">
          <div class="trend-item important">
            <div class="trend-icon">🔥</div>
            <div class="trend-text">
              <strong>이차함수 그래프 해석 문제 대폭 증가</strong>
              <p>전년 대비 60% 증가. 특히 조건부 그래프 해석과 실생활 연계 문제가 핵심</p>
            </div>
          </div>
          <div class="trend-item">
            <div class="trend-icon">📱</div>
            <div class="trend-text">
              <strong>실생활 응용 문제 비중 확대</strong>
              <p>스마트폰 요금제, 택시비, 최적화 문제 등 학생들에게 친숙한 소재 활용</p>
            </div>
          </div>
          <div class="trend-item">
            <div class="trend-icon">✍️</div>
            <div class="trend-text">
              <strong>서술형 문제의 단계별 채점 강화</strong>
              <p>풀이 과정 중시. 부분점수 비중이 전체 점수의 35%까지 증가</p>
            </div>
          </div>
          <div class="trend-item">
            <div class="trend-icon">🧮</div>
            <div class="trend-text">
              <strong>계산 복잡도 증가</strong>
              <p>단순 계산보다는 개념 이해를 바탕으로 한 논리적 사고력 평가에 중점</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 6. 예상 답안 및 채점 기준 -->
      <div class="section answer-section">
        <h3>📝 주요 문항 예상 답안 및 채점 기준</h3>
        <div class="answer-examples">
          <div class="answer-item">
            <div class="question-header">
              <span class="question-number">21번 (서술형)</span>
              <span class="question-type">이차함수 최댓값 응용</span>
              <span class="difficulty-tag hard">상</span>
            </div>
            <div class="question-content">
              <div class="question-text">
                직사각형 모양의 정원에서 꽃밭의 넓이를 최대로 하는 문제 (조건: 둘레 40m)
              </div>
              <div class="answer-guide">
                <h5>📋 채점 기준 (총 10점)</h5>
                <div class="scoring-criteria">
                  <div class="criteria-item">
                    <span class="points">2점</span>
                    <span class="description">변수 설정 및 조건식 도출</span>
                  </div>
                  <div class="criteria-item">
                    <span class="points">3점</span>
                    <span class="description">이차함수로 넓이 표현</span>
                  </div>
                  <div class="criteria-item">
                    <span class="points">3점</span>
                    <span class="description">최댓값을 구하는 과정</span>
                  </div>
                  <div class="criteria-item">
                    <span class="points">2점</span>
                    <span class="description">답 구하기 및 검증</span>
                  </div>
                </div>
                <div class="model-answer">
                  <h5>🎯 모범 답안 요점</h5>
                  <p><strong>답:</strong> 가로 10m, 세로 10m일 때 최대 넓이 100㎡</p>
                  <p><strong>핵심:</strong> f(x) = x(20-x) = -x² + 20x 에서 x=10일 때 최댓값</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="answer-item">
            <div class="question-header">
              <span class="question-number">15번 (객관식)</span>
              <span class="question-type">연립방정식 실근</span>
              <span class="difficulty-tag hard">상</span>
            </div>
            <div class="question-content">
              <div class="common-errors">
                <h5>⚠️ 예상 오답 유형</h5>
                <div class="error-list">
                  <div class="error-item">
                    <span class="error-rate">45%</span>
                    <span class="error-desc">판별식 계산 실수</span>
                  </div>
                  <div class="error-item">
                    <span class="error-rate">25%</span>
                    <span class="error-desc">실근의 개수 조건 혼동</span>
                  </div>
                  <div class="error-item">
                    <span class="error-rate">8%</span>
                    <span class="error-desc">연립방정식 해법 오류</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 7. 학습 가이드 및 보완점 -->
      <div class="section guide-section">
        <h3>📚 구체적인 학습 가이드</h3>
        
        <div class="study-priority">
          <h4>🎯 우선 보완 영역 (시급도 순)</h4>
          <div class="priority-list">
            <div class="priority-item urgent">
              <div class="priority-badge">1순위</div>
              <div class="priority-content">
                <div class="priority-title">이차함수 그래프 해석</div>
                <div class="priority-detail">
                  <p><strong>문제점:</strong> 조건이 추가된 그래프 해석에서 85% 오답률</p>
                  <p><strong>학습법:</strong> 그래프 개형 → 식 유도 → 조건 적용 순서 연습</p>
                  <p><strong>교재:</strong> 개념+유형 라이트 2-1단원, 수학의 바이블 중급편</p>
                </div>
              </div>
            </div>
            
            <div class="priority-item high">
              <div class="priority-badge">2순위</div>
              <div class="priority-content">
                <div class="priority-title">서술형 문제 논리적 서술</div>
                <div class="priority-detail">
                  <p><strong>문제점:</strong> 풀이 과정은 맞으나 논리적 서술 부족으로 감점</p>
                  <p><strong>학습법:</strong> "∵", "∴" 기호 활용한 단계별 서술 연습</p>
                  <p><strong>연습:</strong> 주 3회, 서술형 문제 풀이 후 첨삭받기</p>
                </div>
              </div>
            </div>
            
            <div class="priority-item medium">
              <div class="priority-badge">3순위</div>
              <div class="priority-content">
                <div class="priority-title">실생활 응용 문제 해석</div>
                <div class="priority-detail">
                  <p><strong>문제점:</strong> 문제 상황을 수식으로 번역하는 과정에서 어려움</p>
                  <p><strong>학습법:</strong> 다양한 상황별 예제 풀이, 키워드 찾기 연습</p>
                  <p><strong>팁:</strong> "최대", "최소" → 이차함수, "비례" → 일차함수</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="study-schedule">
          <h4>📅 4주 집중 학습 계획</h4>
          <div class="schedule-grid">
            <div class="week-plan">
              <div class="week-header">1주차</div>
              <div class="week-content">
                <div class="week-focus">이차함수 기본 개념 정리</div>
                <ul class="week-tasks">
                  <li>개형과 식의 관계 복습</li>
                  <li>평행이동, 대칭이동 연습</li>
                  <li>기본 문제 50문항 풀이</li>
                </ul>
              </div>
            </div>
            <div class="week-plan">
              <div class="week-header">2주차</div>
              <div class="week-content">
                <div class="week-focus">이차함수 응용</div>
                <ul class="week-tasks">
                  <li>최댓값, 최솟값 문제</li>
                  <li>조건부 그래프 해석</li>
                  <li>중급 문제 30문항</li>
                </ul>
              </div>
            </div>
            <div class="week-plan">
              <div class="week-header">3주차</div>
              <div class="week-content">
                <div class="week-focus">실생활 응용 집중</div>
                <ul class="week-tasks">
                  <li>다양한 상황 문제 풀이</li>
                  <li>서술형 문제 연습</li>
                  <li>과거 기출 분석</li>
                </ul>
              </div>
            </div>
            <div class="week-plan">
              <div class="week-header">4주차</div>
              <div class="week-content">
                <div class="week-focus">종합 정리 및 실전</div>
                <ul class="week-tasks">
                  <li>모의고사 3회 실시</li>
                  <li>틀린 문제 재점검</li>
                  <li>시간 단축 연습</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 8. 학부모 지도 방법 -->
      <div class="section parent-guide">
        <h3>👨‍👩‍👧‍👦 학부모를 위한 지도 방법</h3>
        <div class="parent-content">
          <div class="parent-section">
            <h4>🏠 가정에서의 효과적인 지도법</h4>
            <div class="parent-tips">
              <div class="tip-item">
                <div class="tip-icon">📱</div>
                <div class="tip-content">
                  <div class="tip-title">실생활 연계 대화</div>
                  <p>"엘리베이터 요금이 거리에 따라 어떻게 달라질까?" 같은 수학적 호기심 유발</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">⏰</div>
                <div class="tip-content">
                  <div class="tip-title">학습 시간 관리</div>
                  <p>하루 40분 집중 학습보다는 20분씩 2회로 나누어 진행 (집중력 향상)</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">🤝</div>
                <div class="tip-content">
                  <div class="tip-title">긍정적 피드백</div>
                  <p>"틀렸네"보다는 "이 부분까지는 잘했구나, 다음 단계를 같이 생각해보자"</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-icon">📊</div>
                <div class="tip-content">
                  <div class="tip-title">성취도 확인</div>
                  <p>주 1회 간단한 확인 문제로 학습 진도 점검 (5문제, 20분 내외)</p>
                </div>
              </div>
            </div>
          </div>

          <div class="parent-section">
            <h4>⚠️ 주의사항 및 점검 포인트</h4>
            <div class="warning-list">
              <div class="warning-item">
                <span class="warning-icon">🚫</span>
                <span class="warning-text"><strong>과도한 선행학습 지양:</strong> 현재 진도 완벽 이해가 우선</span>
              </div>
              <div class="warning-item">
                <span class="warning-icon">⚡</span>
                <span class="warning-text"><strong>빠른 계산 강요 금지:</strong> 정확한 풀이 과정이 더 중요</span>
              </div>
              <div class="warning-item">
                <span class="warning-icon">📚</span>
                <span class="warning-text"><strong>문제집 남발 주의:</strong> 한 권을 3회 반복이 효과적</span>
              </div>
            </div>
          </div>

          <div class="communication-guide">
            <h4>🗣️ 담임/수학교사와의 소통 가이드</h4>
            <div class="communication-tips">
              <div class="comm-item">
                <span class="comm-when">상담 시기:</span>
                <span class="comm-desc">시험 2주 후 (충분한 분석 기간 확보)</span>
              </div>
              <div class="comm-item">
                <span class="comm-when">질문 내용:</span>
                <span class="comm-desc">"어떤 부분을 중점적으로 도와드릴까요?"</span>
              </div>
              <div class="comm-item">
                <span class="comm-when">준비 자료:</span>
                <span class="comm-desc">최근 3회 시험 답안지, 오답노트</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 9. 권장 학습 자료 -->
      <div class="section resources-section">
        <h3>📖 권장 학습 자료 및 도구</h3>
        <div class="resources-grid">
          <div class="resource-category">
            <h4>📚 추천 교재</h4>
            <div class="resource-list">
              <div class="resource-item">
                <div class="resource-name">개념+유형 라이트 수학(상)</div>
                <div class="resource-desc">기본 개념 정리 및 유형별 연습</div>
                <div class="resource-level">★★★☆☆</div>
              </div>
              <div class="resource-item">
                <div class="resource-name">수학의 바이블 중급편</div>
                <div class="resource-desc">응용 문제 및 서술형 연습</div>
                <div class="resource-level">★★★★☆</div>
              </div>
              <div class="resource-item">
                <div class="resource-name">마플교과서 수학(상)</div>
                <div class="resource-desc">개념 이해 및 기초 다지기</div>
                <div class="resource-level">★★☆☆☆</div>
              </div>
            </div>
          </div>

          <div class="resource-category">
            <h4>💻 온라인 도구</h4>
            <div class="resource-list">
              <div class="resource-item">
                <div class="resource-name">GeoGebra</div>
                <div class="resource-desc">이차함수 그래프 시각화</div>
                <div class="resource-level">무료</div>
              </div>
              <div class="resource-item">
                <div class="resource-name">칸아카데미</div>
                <div class="resource-desc">개념별 동영상 강의</div>
                <div class="resource-level">무료</div>
              </div>
              <div class="resource-item">
                <div class="resource-name">EBS 중학프리미엄</div>
                <div class="resource-desc">기초 개념 복습용</div>
                <div class="resource-level">무료</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 10. 분석 결론 및 제언 -->
      <div class="section conclusion-section">
        <h3>📋 분석 결론 및 제언</h3>
        <div class="conclusion-content">
          <div class="conclusion-summary">
            <h4>🎯 핵심 분석 결과</h4>
            <div class="summary-points">
              <div class="summary-item positive">
                <span class="summary-icon">✅</span>
                <span class="summary-text">기본 개념 이해도는 양호 (하위 30% 문항 평균 80% 정답률)</span>
              </div>
              <div class="summary-item negative">
                <span class="summary-icon">⚠️</span>
                <span class="summary-text">응용 문제 해결력 부족 (상위 20% 문항 평균 22% 정답률)</span>
              </div>
              <div class="summary-item neutral">
                <span class="summary-icon">📊</span>
                <span class="summary-text">전체적인 변별도는 양호하여 실력 평가에 적합한 시험</span>
              </div>
            </div>
          </div>

          <div class="recommendations">
            <h4>💡 교육과정 운영 제언</h4>
            <div class="recommendation-list">
              <div class="rec-item teacher">
                <div class="rec-target">👨‍🏫 교사용</div>
                <div class="rec-content">
                  <p><strong>수업 개선:</strong> 이차함수 단원에서 실생활 예제 비중 확대 필요</p>
                  <p><strong>평가 방향:</strong> 서술형 문제 배점 및 부분점수 기준 명확화</p>
                </div>
              </div>
              <div class="rec-item student">
                <div class="rec-target">👨‍🎓 학생용</div>
                <div class="rec-content">
                  <p><strong>학습 전략:</strong> 개념 → 기본유형 → 응용 단계별 접근</p>
                  <p><strong>시간 분배:</strong> 객관식 60분, 주관식 40분 배분 연습</p>
                </div>
              </div>
              <div class="rec-item parent">
                <div class="rec-target">👪 학부모용</div>
                <div class="rec-content">
                  <p><strong>지원 방향:</strong> 과도한 선행보다는 현행 완전 이해에 집중</p>
                  <p><strong>환경 조성:</strong> 수학적 사고를 기를 수 있는 일상 대화</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 보고서 footer -->
      <div class="report-footer">
        <div class="footer-info">
          <p>본 분석 보고서는 AI 기반 시험지 분석 시스템을 통해 생성되었습니다.</p>
          <p>분석 일시: ${new Date().toLocaleString('ko-KR')} | 버전: v2.1.0 | 신뢰도: 94.2%</p>
        </div>
        <div class="footer-disclaimer">
          <p class="disclaimer-text">
            ⚠️ 본 분석은 AI 모델의 예측에 기반하며, 실제 결과와 차이가 있을 수 있습니다.
            정확한 평가를 위해서는 실제 채점 결과를 확인하시기 바랍니다.
          </p>
        </div>
      </div>
    </div>

    <style>
      /* 🎨 기본 스타일 */
      .analysis-report {
        font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;
        max-width: 900px;
        margin: 0 auto;
        padding: 20px;
        line-height: 1.6;
        color: #2d3748;
        background: #ffffff;
      }

      /* 🎨 프로토타입 헤더 */
      .prototype-header {
        background: linear-gradient(135deg, #ff6b6b, #ffa726);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        margin-bottom: 25px;
        box-shadow: 0 4px 6px rgba(255, 107, 107, 0.2);
      }
      .prototype-badge {
        font-size: 18px;
        font-weight: bold;
        display: block;
        margin-bottom: 5px;
      }
      .prototype-note {
        font-size: 14px;
        opacity: 0.9;
        margin: 0;
      }

      /* 헤더 */
      .report-header {
        margin-bottom: 30px;
      }
      .report-header h1 {
        font-size: 28px;
        font-weight: bold;
        color: #1a202c;
        margin-bottom: 15px;
        text-align: center;
      }
      .header-info {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 25px;
        border-radius: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
      }
      .school-info h2 {
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 10px;
      }
      .exam-details {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
      }
      .detail-item {
        background: rgba(255, 255, 255, 0.2);
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 14px;
      }
      .analysis-info {
        text-align: right;
        font-size: 14px;
        opacity: 0.9;
      }

      /* 섹션 공통 */
      .section {
        margin-bottom: 35px;
        padding: 25px;
        background: #f8fafc;
        border-radius: 12px;
        border-left: 5px solid #3182ce;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .section h3 {
        font-size: 20px;
        font-weight: bold;
        color: #2d3748;
        margin-bottom: 20px;
        padding-bottom: 10px;
        border-bottom: 2px solid #e2e8f0;
      }

      /* 1. 종합 개요 */
      .overview {
        background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
        border-left-color: #4299e1;
      }
      .overview-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
      }
      .overview-card {
        background: white;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s;
      }
      .overview-card:hover {
        transform: translateY(-2px);
      }
      .card-icon {
        font-size: 32px;
        margin-bottom: 10px;
      }
      .card-title {
        font-size: 14px;
        color: #718096;
        margin-bottom: 5px;
      }
      .card-value {
        font-size: 24px;
        font-weight: bold;
        color: #2d3748;
        margin-bottom: 5px;
      }
      .card-desc {
        font-size: 12px;
        color: #a0aec0;
      }

      /* 2. 문제별 분석 */
      .problem-analysis {
        border-left-color: #ed8936;
      }
      .problem-table {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
      .table-header {
        background: #4a5568;
        color: white;
        padding: 15px;
        display: grid;
        grid-template-columns: 60px 100px 80px 100px 80px 1fr;
        gap: 15px;
        font-weight: bold;
        font-size: 14px;
      }
      .table-row {
        padding: 12px 15px;
        display: grid;
        grid-template-columns: 60px 100px 80px 100px 80px 1fr;
        gap: 15px;
        border-bottom: 1px solid #e2e8f0;
        font-size: 14px;
        align-items: center;
      }
      .table-row:hover {
        background: #f7fafc;
      }
      .table-row.high-error {
        background: #fed7d7;
      }
      .difficulty {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: bold;
        text-align: center;
      }
      .difficulty.easy { background: #c6f6d5; color: #22543d; }
      .difficulty.medium { background: #ffd89b; color: #8b4513; }
      .difficulty.hard { background: #fed7e2; color: #9b2c2c; }
      .discrimination.good { color: #38a169; font-weight: bold; }
      .discrimination.excellent { color: #3182ce; font-weight: bold; }
      .error-rate {
        font-weight: bold;
        color: #e53e3e;
      }

      /* 3. 단원별 분석 */
      .unit-analysis {
        border-left-color: #38a169;
      }
      .unit-item {
        margin-bottom: 20px;
        background: white;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .unit-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
      }
      .unit-name {
        font-weight: bold;
        font-size: 16px;
      }
      .unit-percentage {
        background: #4299e1;
        color: white;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 14px;
        font-weight: bold;
      }
      .unit-bar {
        background: #e2e8f0;
        height: 8px;
        border-radius: 4px;
        margin-bottom: 8px;
        overflow: hidden;
      }
      .unit-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.5s ease;
      }
      .unit-details {
        font-size: 14px;
        color: #4a5568;
      }

      /* 비교 박스 */
      .comparison-box {
        margin-top: 25px;
        background: white;
        padding: 20px;
        border-radius: 8px;
        border: 1px solid #e2e8f0;
      }
      .comparison-box h4 {
        margin-bottom: 15px;
        color: #2d3748;
      }
      .comparison-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 15px;
      }
      .comparison-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        background: #f7fafc;
        border-radius: 6px;
      }
      .comparison-unit {
        font-weight: bold;
        min-width: 80px;
      }
      .comparison-change {
        padding: 4px 8px;
        border-radius: 12px;
        font-weight: bold;
        font-size: 12px;
        min-width: 60px;
        text-align: center;
      }
      .comparison-change.increase { background: #fed7e2; color: #9b2c2c; }
      .comparison-change.decrease { background: #c6f6d5; color: #22543d; }
      .comparison-change.same { background: #e2e8f0; color: #4a5568; }
      .comparison-note {
        font-size: 12px;
        color: #718096;
      }

      /* 4. 난이도 및 성적 */
      .difficulty-section {
        border-left-color: #9f7aea;
      }
      .difficulty-analysis {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 25px;
      }
      .difficulty-chart, .score-prediction {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .chart-title, .prediction-title {
        font-weight: bold;
        margin-bottom: 15px;
        text-align: center;
        color: #2d3748;
      }
      .chart-container .bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 8px 0;
        padding: 12px;
        border-radius: 6px;
        color: white;
        font-weight: bold;
      }
      .bar.easy { background: #48bb78; }
      .bar.medium { background: #ed8936; }
      .bar.hard { background: #f56565; }
      .bar-count {
        font-size: 12px;
        background: rgba(255, 255, 255, 0.3);
        padding: 2px 6px;
        border-radius: 8px;
      }

      /* 성적 예측 차트 */
      .prediction-chart {
        space-y: 10px;
      }
      .score-range {
        margin-bottom: 12px;
      }
      .score-label {
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 4px;
        color: #2d3748;
      }
      .score-percentage {
        font-size: 18px;
        font-weight: bold;
        color: #4299e1;
        margin-bottom: 4px;
      }
      .score-bar {
        height: 8px;
        border-radius: 4px;
        transition: width 0.5s ease;
      }
      .score-range.excellent .score-bar { background: #48bb78; }
      .score-range.good .score-bar { background: #4299e1; }
      .score-range.average .score-bar { background: #ed8936; }
      .score-range.below .score-bar { background: #f6ad55; }
      .score-range.poor .score-bar { background: #f56565; }

      /* 5. 출제 경향 */
      .trends-section {
        border-left-color: #ed64a6;
      }
      .trend-item {
        display: flex;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
        padding: 15px;
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .trend-item.important {
        border-left: 4px solid #f56565;
        background: #fed7e2;
      }
      .trend-icon {
        font-size: 24px;
        min-width: 30px;
      }
      .trend-text strong {
        color: #2d3748;
        display: block;
        margin-bottom: 5px;
      }
      .trend-text p {
        margin: 0;
        color: #4a5568;
        font-size: 14px;
      }

      /* 6. 답안 및 채점 */
      .answer-section {
        border-left-color: #38b2ac;
      }
      .answer-item {
        background: white;
        border-radius: 8px;
        margin-bottom: 20px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
      .question-header {
        background: #4a5568;
        color: white;
        padding: 15px;
        display: flex;
        align-items: center;
        gap: 15px;
        flex-wrap: wrap;
      }
      .question-number {
        font-weight: bold;
        font-size: 16px;
      }
      .question-type {
        background: rgba(255, 255, 255, 0.2);
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 14px;
      }
      .difficulty-tag {
        padding: 4px 8px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: bold;
      }
      .difficulty-tag.hard {
        background: #fed7e2;
        color: #9b2c2c;
      }
      .question-content {
        padding: 20px;
      }
      .question-text {
        background: #f7fafc;
        padding: 15px;
        border-radius: 6px;
        margin-bottom: 15px;
        border-left: 3px solid #4299e1;
      }
      .answer-guide h5 {
        color: #2d3748;
        margin-bottom: 10px;
      }
      .scoring-criteria {
        margin-bottom: 15px;
      }
      .criteria-item {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;
        padding: 8px;
        background: #f7fafc;
        border-radius: 4px;
      }
      .criteria-item .points {
        background: #4299e1;
        color: white;
        padding: 2px 8px;
        border-radius: 8px;
        font-weight: bold;
        font-size: 12px;
        min-width: 40px;
        text-align: center;
      }
      .model-answer {
        background: #e6fffa;
        padding: 15px;
        border-radius: 6px;
        border-left: 3px solid #38b2ac;
      }
      .model-answer h5 {
        color: #234e52;
        margin-bottom: 10px;
      }
      .model-answer p {
        margin: 5px 0;
        font-size: 14px;
      }

      /* 오답 유형 */
      .common-errors h5 {
        color: #c53030;
        margin-bottom: 10px;
      }
      .error-list {
        display: grid;
        gap: 8px;
      }
      .error-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px;
        background: #fed7e2;
        border-radius: 4px;
      }
      .error-item .error-rate {
        background: #e53e3e;
        color: white;
        padding: 2px 8px;
        border-radius: 8px;
        font-weight: bold;
        font-size: 12px;
        min-width: 50px;
        text-align: center;
      }

      /* 7. 학습 가이드 */
      .guide-section {
        border-left-color: #d69e2e;
      }
      .study-priority h4 {
        color: #2d3748;
        margin-bottom: 20px;
      }
      .priority-list {
        display: grid;
        gap: 15px;
      }
      .priority-item {
        display: flex;
        gap: 15px;
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .priority-item.urgent {
        border-left: 4px solid #f56565;
      }
      .priority-item.high {
        border-left: 4px solid #ed8936;
      }
      .priority-item.medium {
        border-left: 4px solid #ecc94b;
      }
      .priority-badge {
        background: #4299e1;
        color: white;
        padding: 8px 12px;
        border-radius: 16px;
        font-weight: bold;
        font-size: 14px;
        min-width: 60px;
        text-align: center;
        height: fit-content;
      }
      .priority-content {
        flex: 1;
      }
      .priority-title {
        font-weight: bold;
        font-size: 16px;
        color: #2d3748;
        margin-bottom: 10px;
      }
      .priority-detail p {
        margin: 5px 0;
        font-size: 14px;
        color: #4a5568;
      }
      .priority-detail strong {
        color: #2d3748;
      }

      /* 학습 계획 */
      .study-schedule {
        margin-top: 30px;
      }
      .study-schedule h4 {
        color: #2d3748;
        margin-bottom: 20px;
      }
      .schedule-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
      }
      .week-plan {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .week-header {
        background: #4a5568;
        color: white;
        padding: 12px;
        font-weight: bold;
        text-align: center;
      }
      .week-content {
        padding: 15px;
      }
      .week-focus {
        font-weight: bold;
        color: #2d3748;
        margin-bottom: 10px;
      }
      .week-tasks {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .week-tasks li {
        padding: 4px 0;
        font-size: 14px;
        color: #4a5568;
        position: relative;
        padding-left: 15px;
      }
      .week-tasks li:before {
        content: "•";
        color: #4299e1;
        font-weight: bold;
        position: absolute;
        left: 0;
      }

      /* 8. 학부모 가이드 */
      .parent-guide {
        border-left-color: #805ad5;
      }
      .parent-section {
        margin-bottom: 25px;
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .parent-section h4 {
        color: #553c9a;
        margin-bottom: 15px;
        font-size: 16px;
      }
      .parent-tips {
        display: grid;
        gap: 15px;
      }
      .tip-item {
        display: flex;
        gap: 15px;
        align-items: flex-start;
      }
      .tip-icon {
        font-size: 24px;
        min-width: 30px;
      }
      .tip-content {
        flex: 1;
      }
      .tip-title {
        font-weight: bold;
        color: #2d3748;
        margin-bottom: 5px;
      }
      .tip-content p {
        margin: 0;
        font-size: 14px;
        color: #4a5568;
      }

      /* 주의사항 */
      .warning-list {
        display: grid;
        gap: 10px;
      }
      .warning-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        background: #fed7e2;
        border-radius: 6px;
      }
      .warning-icon {
        font-size: 20px;
        color: #e53e3e;
      }
      .warning-text {
        font-size: 14px;
        color: #9b2c2c;
      }

      /* 소통 가이드 */
      .communication-guide {
        margin-top: 20px;
      }
      .communication-guide h4 {
        color: #553c9a;
        margin-bottom: 15px;
      }
      .communication-tips {
        display: grid;
        gap: 10px;
      }
      .comm-item {
        display: flex;
        gap: 15px;
        padding: 10px;
        background: #f0fff4;
        border-radius: 6px;
        align-items: center;
      }
      .comm-when {
        font-weight: bold;
        color: #2f855a;
        min-width: 80px;
      }
      .comm-desc {
        color: #2d3748;
        font-size: 14px;
      }

      /* 9. 학습 자료 */
      .resources-section {
        border-left-color: #38a169;
      }
      .resources-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
      }
      .resource-category {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .resource-category h4 {
        color: #2d3748;
        margin-bottom: 15px;
        border-bottom: 2px solid #e2e8f0;
        padding-bottom: 8px;
      }
      .resource-list {
        display: grid;
        gap: 12px;
      }
      .resource-item {
        padding: 12px;
        background: #f7fafc;
        border-radius: 6px;
        border-left: 3px solid #4299e1;
      }
      .resource-name {
        font-weight: bold;
        color: #2d3748;
        margin-bottom: 4px;
        display: block;
      }
      .resource-desc {
        font-size: 14px;
        color: #4a5568;
        margin-bottom: 4px;
      }
      .resource-level {
        font-size: 12px;
        color: #ed8936;
        font-weight: bold;
      }

      /* 10. 결론 */
      .conclusion-section {
        border-left-color: #4c51bf;
        background: linear-gradient(135deg, #ebf4ff 0%, #e6fffa 100%);
      }
      .conclusion-summary {
        margin-bottom: 25px;
      }
      .conclusion-summary h4 {
        color: #2c5282;
        margin-bottom: 15px;
      }
      .summary-points {
        display: grid;
        gap: 12px;
      }
      .summary-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 6px;
      }
      .summary-item.positive {
        background: #c6f6d5;
        border-left: 4px solid #48bb78;
      }
      .summary-item.negative {
        background: #fed7e2;
        border-left: 4px solid #f56565;
      }
      .summary-item.neutral {
        background: #e2e8f0;
        border-left: 4px solid #4a5568;
      }
      .summary-icon {
        font-size: 20px;
      }
      .summary-text {
        font-size: 14px;
        color: #2d3748;
      }

      /* 제언 */
      .recommendations h4 {
        color: #2c5282;
        margin-bottom: 15px;
      }
      .recommendation-list {
        display: grid;
        gap: 15px;
      }
      .rec-item {
        background: white;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .rec-target {
        font-weight: bold;
        margin-bottom: 8px;
        padding: 6px 12px;
        border-radius: 12px;
        display: inline-block;
        font-size: 14px;
      }
      .rec-item.teacher .rec-target {
        background: #bee3f8;
        color: #2c5282;
      }
      .rec-item.student .rec-target {
        background: #c6f6d5;
        color: #2f855a;
      }
      .rec-item.parent .rec-target {
        background: #e9d8fd;
        color: #553c9a;
      }
      .rec-content p {
        margin: 5px 0;
        font-size: 14px;
        color: #4a5568;
      }
      .rec-content strong {
        color: #2d3748;
      }

      /* Footer */
      .report-footer {
        margin-top: 40px;
        padding-top: 20px;
        border-top: 2px solid #e2e8f0;
        text-align: center;
      }
      .footer-info {
        margin-bottom: 15px;
        color: #4a5568;
        font-size: 14px;
      }
      .footer-disclaimer {
        background: #fed7e2;
        padding: 15px;
        border-radius: 8px;
        border-left: 4px solid #f56565;
      }
      .disclaimer-text {
        font-size: 13px;
        color: #9b2c2c;
        margin: 0;
        line-height: 1.5;
      }

      /* 반응형 디자인 */
      @media (max-width: 768px) {
        .analysis-report {
          padding: 15px;
        }
        .header-info {
          flex-direction: column;
          align-items: flex-start;
        }
        .analysis-info {
          text-align: left;
        }
        .overview-grid {
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        }
        .table-header, .table-row {
          grid-template-columns: 50px 80px 60px 80px 60px 1fr;
          gap: 8px;
          font-size: 12px;
        }
        .difficulty-analysis {
          grid-template-columns: 1fr;
        }
        .schedule-grid {
          grid-template-columns: 1fr;
        }
        .resources-grid {
          grid-template-columns: 1fr;
        }
        .comparison-grid {
          grid-template-columns: 1fr;
        }
      }

      /* 프린트 스타일 */
      @media print {
        .analysis-report {
          font-size: 12px;
          line-height: 1.4;
        }
        .section {
          break-inside: avoid;
          margin-bottom: 20px;
        }
        .prototype-header {
          background: #f0f0f0 !important;
          color: #333 !important;
        }
      }
    </style>
  `
};

// Mock API functions with realistic delays
export async function mockUploadFile(file: File): Promise<ExamPaper> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...mockExamPaper,
        fileName: file.name,
        fileSize: file.size,
        uploadedAt: new Date(),
        status: 'analyzing'
      });
    }, 1500);
  });
}

export async function mockAnalysisProgress(): Promise<AnalysisProgress[]> {
  const steps: AnalysisProgress[] = [
    { step: 'parsing', percentage: 25, estimatedTimeLeft: 180, message: 'PDF 내용을 분석하고 있습니다...' },
    { step: 'analyzing', percentage: 60, estimatedTimeLeft: 120, message: 'AI가 문제 유형을 분석하고 있습니다...' },
    { step: 'generating', percentage: 90, estimatedTimeLeft: 30, message: '보고서를 생성하고 있습니다...' },
    { step: 'completed', percentage: 100, estimatedTimeLeft: 0, message: '분석이 완료되었습니다!' }
  ];
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(steps), 500);
  });
}

export async function mockGetAnalysisReport(examId: string): Promise<AnalysisReport> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAnalysisReport), 1000);
  });
}

export async function mockDownloadReport(reportId: string, format: 'png' | 'jpg'): Promise<ReportDownload> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 'download-001',
        reportId,
        format,
        fileName: `서울고등학교_수학_${new Date().toISOString().split('T')[0]}.${format}`,
        downloadUrl: '#mock-download-url',
        createdAt: new Date()
      });
    }, 2000);
  });
}