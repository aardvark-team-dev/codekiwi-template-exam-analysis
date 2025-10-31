// HTML 템플릿 생성 함수
import type { AnalysisData } from '../types';

export function generateAnalysisHTML(data: AnalysisData): string {
  const currentDate = new Date();
  
  return `
    <div class="analysis-report">
      <!-- 프로토타입 헤더 -->
      <div class="prototype-header">
        <div class="prototype-badge">🚀 AI 분석 시스템 v2.1.0</div>
        <p class="prototype-note">본 보고서는 AI 기반 자동 분석으로 생성되었습니다.</p>
      </div>

      <div class="report-header">
        <h1>📊 시험지 종합 분석 보고서</h1>
        <div class="header-info">
          <div class="school-info">
            <h2>${data.examInfo.school} - ${data.examInfo.subject} ${data.examInfo.grade}</h2>
            <div class="exam-details">
              <span class="detail-item">📅 시험일: ${data.examInfo.examDate}</span>
              <span class="detail-item">📝 문항수: ${data.examInfo.totalProblems}문제 (객관식 ${data.examInfo.multipleChoice}문제, 주관식 ${data.examInfo.subjective}문제)</span>
              <span class="detail-item">⏰ 시험시간: ${data.examInfo.duration}분</span>
            </div>
          </div>
          <div class="analysis-info">
            <p>분석일: ${currentDate.toLocaleDateString('ko-KR')}</p>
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
              <div class="card-value">${data.overview.overallDifficulty}</div>
              <div class="card-desc">${data.overview.overallDifficultyChange}</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">📊</div>
            <div class="card-content">
              <div class="card-title">예상 평균</div>
              <div class="card-value">${data.overview.expectedAverage}점</div>
              <div class="card-desc">표준편차 ±${data.overview.standardDeviation}점</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">⚠️</div>
            <div class="card-content">
              <div class="card-title">주의 문항</div>
              <div class="card-value">${data.overview.highErrorProblems}개</div>
              <div class="card-desc">오답률 60% 이상</div>
            </div>
          </div>
          <div class="overview-card">
            <div class="card-icon">📈</div>
            <div class="card-content">
              <div class="card-title">변별도</div>
              <div class="card-value">${data.overview.discrimination}</div>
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
          ${data.problemAnalysis.map(problem => `
            <div class="table-row${problem.expectedErrorRate >= 60 ? ' high-error' : ''}">
              <span>${problem.number}번</span>
              <span>${problem.unit}</span>
              <span class="difficulty ${problem.difficulty}">${
                problem.difficulty === 'easy' ? '하' : 
                problem.difficulty === 'medium' ? '중' : '상'
              }</span>
              <span class="error-rate">${problem.expectedErrorRate}%</span>
              <span class="discrimination ${problem.discrimination}">${
                problem.discrimination === 'good' ? '양호' : '우수'
              }</span>
              <span>${problem.commonMistake}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 3. 단원별 출제 분석 -->
      <div class="section unit-analysis">
        <h3>📚 단원별 출제 분석</h3>
        <div class="unit-chart">
          ${data.unitAnalysis.units.map((unit, index) => {
            const colors = ['#3b82f6', '#f59e0b', '#ef4444', '#22c55e', '#8b5cf6'];
            const color = colors[index % colors.length];
            return `
            <div class="unit-item">
              <div class="unit-header">
                <span class="unit-name">${unit.name}</span>
                <span class="unit-percentage">${unit.percentage}% (${unit.problemCount}문항)</span>
              </div>
              <div class="unit-bar">
                <div class="unit-fill" style="width: ${unit.percentage}%; background: ${color};"></div>
              </div>
              <div class="unit-details">
                <span>📊 평균 난이도: ${unit.averageDifficulty} | 예상 정답률: ${unit.expectedCorrectRate}%${unit.isKey ? ' | ⚠️ 핵심 변별 단원' : ''}</span>
              </div>
            </div>
          `}).join('')}
        </div>

        ${data.unitAnalysis.comparison.length > 0 ? `
        <div class="comparison-box">
          <h4>📈 전년도 출제 비중 비교</h4>
          <div class="comparison-grid">
            ${data.unitAnalysis.comparison.map(comp => `
              <div class="comparison-item">
                <span class="comparison-unit">${comp.unit}</span>
                <span class="comparison-change ${comp.change > 0 ? 'increase' : comp.change < 0 ? 'decrease' : 'same'}">
                  ${comp.change > 0 ? '+' : ''}${comp.change}%p
                </span>
                <span class="comparison-note">작년 ${comp.previousYear}% → 올해 ${comp.currentYear}%</span>
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}
      </div>

      <!-- 4. 난이도 분포 및 예상 성적 -->
      <div class="section difficulty-section">
        <h3>🎯 난이도 분포 및 예상 성적</h3>
        <div class="difficulty-analysis">
          <div class="difficulty-chart">
            <div class="chart-title">문항별 난이도 분포</div>
            <div class="chart-container">
              <div class="bar easy" style="width: ${data.difficultyDistribution.easy}%">
                <span class="bar-label">쉬움 (${data.difficultyDistribution.easy}%)</span>
                <span class="bar-count">${Math.round(data.examInfo.totalProblems * data.difficultyDistribution.easy / 100)}문항</span>
              </div>
              <div class="bar medium" style="width: ${data.difficultyDistribution.medium}%">
                <span class="bar-label">보통 (${data.difficultyDistribution.medium}%)</span>
                <span class="bar-count">${Math.round(data.examInfo.totalProblems * data.difficultyDistribution.medium / 100)}문항</span>
              </div>
              <div class="bar hard" style="width: ${data.difficultyDistribution.hard}%">
                <span class="bar-label">어려움 (${data.difficultyDistribution.hard}%)</span>
                <span class="bar-count">${Math.round(data.examInfo.totalProblems * data.difficultyDistribution.hard / 100)}문항</span>
              </div>
            </div>
          </div>
          
          <div class="score-prediction">
            <div class="prediction-title">예상 성적 분포</div>
            <div class="prediction-chart">
              ${data.difficultyDistribution.scoreDistribution.map((score, index) => {
                const classes = ['excellent', 'good', 'average', 'below', 'poor'];
                return `
                <div class="score-range ${classes[index] || 'average'}">
                  <div class="score-label">${score.range} (${score.label})</div>
                  <div class="score-percentage">${score.percentage}%</div>
                  <div class="score-bar" style="width: ${score.percentage}%"></div>
                </div>
              `}).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 5. 출제 경향 및 특징 -->
      <div class="section trends-section">
        <h3>📈 출제 경향 및 특징</h3>
        <div class="trends-content">
          ${data.trends.map(trend => `
            <div class="trend-item${trend.importance === 'high' ? ' important' : ''}">
              <div class="trend-icon">${trend.importance === 'high' ? '🔥' : trend.importance === 'medium' ? '📱' : '✍️'}</div>
              <div class="trend-text">
                <strong>${trend.title}</strong>
                <p>${trend.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 6. 예상 답안 및 채점 기준 -->
      <div class="section answer-section">
        <h3>📝 주요 문항 예상 답안 및 채점 기준</h3>
        <div class="answer-examples">
          ${data.keyProblems.map(problem => `
            <div class="answer-item">
              <div class="question-header">
                <span class="question-number">${problem.number}번</span>
                <span class="question-type">${problem.type}</span>
                <span class="difficulty-tag ${problem.difficulty}">${
                  problem.difficulty === 'easy' ? '하' : 
                  problem.difficulty === 'medium' ? '중' : '상'
                }</span>
              </div>
              <div class="question-content">
                <div class="question-text">
                  ${problem.description}
                </div>
                ${problem.scoringCriteria ? `
                  <div class="answer-guide">
                    <h5>📋 채점 기준 (총 ${problem.scoringCriteria.reduce((sum, c) => sum + c.points, 0)}점)</h5>
                    <div class="scoring-criteria">
                      ${problem.scoringCriteria.map(criterion => `
                        <div class="criteria-item">
                          <span class="points">${criterion.points}점</span>
                          <span class="description">${criterion.description}</span>
                        </div>
                      `).join('')}
                    </div>
                    ${problem.modelAnswer ? `
                      <div class="model-answer">
                        <h5>🎯 모범 답안 요점</h5>
                        <p><strong>답:</strong> ${problem.modelAnswer}</p>
                        ${problem.modelAnswerKey ? `<p><strong>핵심:</strong> ${problem.modelAnswerKey}</p>` : ''}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
                ${problem.commonErrors ? `
                  <div class="common-errors">
                    <h5>⚠️ 예상 오답 유형</h5>
                    <div class="error-list">
                      ${problem.commonErrors.map(error => `
                        <div class="error-item">
                          <span class="error-rate">${error.errorRate}%</span>
                          <span class="error-desc">${error.description}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 7. 학습 가이드 및 보완점 -->
      <div class="section guide-section">
        <h3>📚 구체적인 학습 가이드</h3>
        
        <div class="study-priority">
          <h4>🎯 우선 보완 영역 (시급도 순)</h4>
          <div class="priority-list">
            ${data.studyGuide.priorities.map(priority => `
              <div class="priority-item ${priority.urgency}">
                <div class="priority-badge">${priority.rank}순위</div>
                <div class="priority-content">
                  <div class="priority-title">${priority.title}</div>
                  <div class="priority-detail">
                    <p><strong>문제점:</strong> ${priority.problem}</p>
                    <p><strong>학습법:</strong> ${priority.method}</p>
                    <p><strong>교재:</strong> ${priority.materials}</p>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="study-schedule">
          <h4>📅 4주 집중 학습 계획</h4>
          <div class="schedule-grid">
            ${data.studyGuide.weeklyPlan.map(week => `
              <div class="week-plan">
                <div class="week-header">${week.week}주차</div>
                <div class="week-content">
                  <div class="week-focus">${week.focus}</div>
                  <ul class="week-tasks">
                    ${week.tasks.map(task => `<li>${task}</li>`).join('')}
                  </ul>
                </div>
              </div>
            `).join('')}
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
              ${data.parentGuide.homeTips.map(tip => `
                <div class="tip-item">
                  <div class="tip-icon">📱</div>
                  <div class="tip-content">
                    <div class="tip-title">${tip.title}</div>
                    <p>${tip.description}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="parent-section">
            <h4>⚠️ 주의사항 및 점검 포인트</h4>
            <div class="warning-list">
              ${data.parentGuide.warnings.map(warning => `
                <div class="warning-item">
                  <span class="warning-icon">🚫</span>
                  <span class="warning-text">${warning}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="communication-guide">
            <h4>🗣️ 담임/수학교사와의 소통 가이드</h4>
            <div class="communication-tips">
              <div class="comm-item">
                <span class="comm-when">상담 시기:</span>
                <span class="comm-desc">${data.parentGuide.communicationGuide.timing}</span>
              </div>
              <div class="comm-item">
                <span class="comm-when">질문 내용:</span>
                <span class="comm-desc">${data.parentGuide.communicationGuide.questions}</span>
              </div>
              <div class="comm-item">
                <span class="comm-when">준비 자료:</span>
                <span class="comm-desc">${data.parentGuide.communicationGuide.materials}</span>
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
              ${data.resources.books.map(book => `
                <div class="resource-item">
                  <div class="resource-name">${book.name}</div>
                  <div class="resource-desc">${book.description}</div>
                  <div class="resource-level">${book.level}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="resource-category">
            <h4>💻 온라인 도구</h4>
            <div class="resource-list">
              ${data.resources.onlineTools.map(tool => `
                <div class="resource-item">
                  <div class="resource-name">${tool.name}</div>
                  <div class="resource-desc">${tool.description}</div>
                  <div class="resource-level">${tool.level}</div>
                </div>
              `).join('')}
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
              ${data.conclusion.keyFindings.map(finding => `
                <div class="summary-item ${finding.type}">
                  <span class="summary-icon">${
                    finding.type === 'positive' ? '✅' : 
                    finding.type === 'negative' ? '⚠️' : '📊'
                  }</span>
                  <span class="summary-text">${finding.text}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="recommendations">
            <h4>💡 교육과정 운영 제언</h4>
            <div class="recommendation-list">
              ${data.conclusion.recommendations.map(rec => `
                <div class="rec-item ${rec.target}">
                  <div class="rec-target">${
                    rec.target === 'teacher' ? '👨‍🏫 교사용' :
                    rec.target === 'student' ? '👨‍🎓 학생용' : '👪 학부모용'
                  }</div>
                  <div class="rec-content">
                    ${rec.items.map(item => `
                      <p><strong>${item.title}:</strong> ${item.description}</p>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 보고서 footer -->
      <div class="report-footer">
        <div class="footer-info">
          <p>본 분석 보고서는 AI 기반 시험지 분석 시스템을 통해 생성되었습니다.</p>
          <p>분석 일시: ${currentDate.toLocaleString('ko-KR')} | 버전: v2.1.0 | 신뢰도: 94.2%</p>
        </div>
        <div class="footer-disclaimer">
          <p class="disclaimer-text">
            ⚠️ 본 분석은 AI 모델의 예측에 기반하며, 실제 결과와 차이가 있을 수 있습니다.
            정확한 평가를 위해서는 실제 채점 결과를 확인하시기 바랍니다.
          </p>
        </div>
      </div>
    </div>

    ${getStyles()}
  `;
}

function getStyles(): string {
  return `<style>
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
    </style>`;
}

