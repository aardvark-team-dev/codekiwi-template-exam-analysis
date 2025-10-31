// Analysis domain types

export interface AnalysisProgress {
  examId: string;
  status: 'pending' | 'analyzing' | 'completed' | 'failed';
  step: number;
  totalSteps: number;
  message: string;
  estimatedTimeRemaining?: number;
  startedAt?: Date;
  completedAt?: Date;
}

export interface AnalysisResult {
  examId: string;
  htmlContent: string;
  summary: string;
  createdAt: Date;
}

export interface AnalysisRequest {
  examId: string;
  userId: string;
}

// 구조화된 분석 데이터
export interface AnalysisData {
  examInfo: ExamInfo;
  overview: Overview;
  problemAnalysis: ProblemAnalysis[];
  unitAnalysis: UnitAnalysis;
  difficultyDistribution: DifficultyDistribution;
  trends: Trend[];
  keyProblems: KeyProblem[];
  studyGuide: StudyGuide;
  parentGuide: ParentGuide;
  resources: Resources;
  conclusion: Conclusion;
}

export interface ExamInfo {
  school: string;
  subject: string;
  grade: string;
  examDate: string;
  totalProblems: number;
  multipleChoice: number;
  subjective: number;
  duration: number;
}

export interface Overview {
  overallDifficulty: string;
  overallDifficultyChange: string;
  expectedAverage: number;
  standardDeviation: number;
  highErrorProblems: number;
  discrimination: string;
}

export interface ProblemAnalysis {
  number: number;
  unit: string;
  difficulty: 'easy' | 'medium' | 'hard';
  expectedErrorRate: number;
  discrimination: 'good' | 'excellent';
  commonMistake: string;
}

export interface UnitAnalysis {
  units: UnitDetail[];
  comparison: UnitComparison[];
}

export interface UnitDetail {
  name: string;
  percentage: number;
  problemCount: number;
  averageDifficulty: string;
  expectedCorrectRate: number;
  isKey?: boolean;
}

export interface UnitComparison {
  unit: string;
  change: number;
  previousYear: number;
  currentYear: number;
}

export interface DifficultyDistribution {
  easy: number;
  medium: number;
  hard: number;
  scoreDistribution: ScoreDistribution[];
}

export interface ScoreDistribution {
  range: string;
  percentage: number;
  label: string;
}

export interface Trend {
  title: string;
  description: string;
  importance: 'high' | 'medium' | 'low';
}

export interface KeyProblem {
  number: number;
  type: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  scoringCriteria?: ScoringCriterion[];
  modelAnswer?: string;
  modelAnswerKey?: string;
  commonErrors?: CommonError[];
}

export interface ScoringCriterion {
  points: number;
  description: string;
}

export interface CommonError {
  errorRate: number;
  description: string;
}

export interface StudyGuide {
  priorities: StudyPriority[];
  weeklyPlan: WeekPlan[];
}

export interface StudyPriority {
  rank: number;
  title: string;
  problem: string;
  method: string;
  materials: string;
  urgency: 'urgent' | 'high' | 'medium';
}

export interface WeekPlan {
  week: number;
  focus: string;
  tasks: string[];
}

export interface ParentGuide {
  homeTips: ParentTip[];
  warnings: string[];
  communicationGuide: {
    timing: string;
    questions: string;
    materials: string;
  };
}

export interface ParentTip {
  title: string;
  description: string;
}

export interface Resources {
  books: Resource[];
  onlineTools: Resource[];
}

export interface Resource {
  name: string;
  description: string;
  level: string;
}

export interface Conclusion {
  keyFindings: KeyFinding[];
  recommendations: Recommendation[];
}

export interface KeyFinding {
  text: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface Recommendation {
  target: 'teacher' | 'student' | 'parent';
  items: RecommendationItem[];
}

export interface RecommendationItem {
  title: string;
  description: string;
}