export type PageId =
  | 'home'
  | 'growth-factors'
  | 'employee-roles'
  | 'management-actions'
  | 'colour-key'
  | 'quiz';

export type FactorStatus = 'Strong' | 'Needs attention' | 'Weak' | 'Not started';

export type StatusKey = FactorStatus | 'Information';

export type QuizSectionName =
  | 'Growth Factors'
  | 'Employee Roles'
  | 'Management Actions';

export interface NavItem {
  id: PageId;
  label: string;
  accentHex: string;
  description: string;
}

export interface GrowthFactor {
  id: string;
  name: string;
  howItLiftsGrowth: string;
  example: string;
  datasetMetric: string;
  defaultStatus: FactorStatus;
}

export interface EmployeeRoleGroup {
  id: string;
  groupName: string;
  role: string;
  dailyActions: string[];
}

export interface DailyHabit {
  id: string;
  title: string;
  detail: string;
}

export interface ManagementAction {
  id: string;
  title: string;
  whatManagementDoes: string;
  signItIsWorking: string;
}

export interface CycleStep {
  id: string;
  stepNumber: number;
  label: string;
  summary: string;
  checkpoint: string;
}

export interface ColourKeyEntry {
  id: string;
  group: 'status' | 'section';
  name: string;
  labelWord: string;
  hex: string;
  meaning: string;
  usageExample: string;
  contrastNote: string;
}

export interface DepartmentSnapshot {
  department: string;
  growthIndexStart: number;
  growthIndexEnd: number;
  automationEndPct: number;
  dataQualityEnd: number;
  engagementChange: string;
  revenueStartGbp: number;
  revenueEndGbp: number;
  statusEnd: 'Green' | 'Amber' | 'Red';
}

export interface RawQuizQuestion {
  id: string;
  section: QuizSectionName;
  question: string;
  options: string[];
  explanation: string;
}

export interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

export interface PreparedQuizQuestion {
  id: string;
  section: QuizSectionName;
  question: string;
  options: ShuffledOption[];
  explanation: string;
}
