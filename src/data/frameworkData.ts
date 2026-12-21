import {
  ColourKeyEntry,
  CycleStep,
  DailyHabit,
  DepartmentSnapshot,
  EmployeeRoleGroup,
  FactorStatus,
  GrowthFactor,
  ManagementAction,
  NavItem,
  StatusKey,
} from '../types/framework';

export const STATUS_OPTIONS: FactorStatus[] = [
  'Strong',
  'Needs attention',
  'Weak',
  'Not started',
];

export const SECTION_COLORS = {
  growthFactors: '#1E3A8A',
  employeeRoles: '#0F766E',
  managementActions: '#6D28D9',
  information: '#2563EB',
  strong: '#16A34A',
  attention: '#F59E0B',
  weak: '#DC2626',
  notStarted: '#6B7280',
} as const;

export const STATUS_META: Record<
  StatusKey,
  {
    hex: string;
    bg: string;
    border: string;
    text: string;
    glyph: string;
    shortMeaning: string;
  }
> = {
  Strong: {
    hex: '#16A34A',
    bg: '#F0FDF4',
    border: '#86EFAC',
    text: '#14532D',
    glyph: '✓',
    shortMeaning: 'Meeting or exceeding target; ready to scale.',
  },
  'Needs attention': {
    hex: '#F59E0B',
    bg: '#FFFBEB',
    border: '#FCD34D',
    text: '#78350F',
    glyph: '!',
    shortMeaning: 'Making progress, below target; needs coaching.',
  },
  Weak: {
    hex: '#DC2626',
    bg: '#FEF2F2',
    border: '#FCA5A5',
    text: '#7F1D1D',
    glyph: '▲',
    shortMeaning: 'Underperforming or at risk; act immediately.',
  },
  Information: {
    hex: '#2563EB',
    bg: '#EFF6FF',
    border: '#93C5FD',
    text: '#1E3A8A',
    glyph: 'i',
    shortMeaning: 'Neutral guidance, definitions, or reference notes.',
  },
  'Not started': {
    hex: '#6B7280',
    bg: '#F3F4F6',
    border: '#D1D5DB',
    text: '#1F2937',
    glyph: '○',
    shortMeaning: 'Not yet launched or awaiting baseline data.',
  },
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    accentHex: '#1E3A8A',
    description: 'Overview of the framework and 2025–2026 benchmark dataset.',
  },
  {
    id: 'growth-factors',
    label: 'Growth Factors',
    accentHex: '#1E3A8A',
    description: 'Eight core drivers with examples and editable status badges.',
  },
  {
    id: 'employee-roles',
    label: 'Employee Roles',
    accentHex: '#0F766E',
    description: 'Five team groups, daily actions, and a five-habit checklist.',
  },
  {
    id: 'management-actions',
    label: 'Management Actions',
    accentHex: '#6D28D9',
    description: 'Seven leadership actions and the six-step growth cycle.',
  },
  {
    id: 'colour-key',
    label: 'Colour Key',
    accentHex: '#2563EB',
    description: 'Five status colours, three section colours, hex codes, and rules.',
  },
  {
    id: 'quiz',
    label: 'Quiz',
    accentHex: '#16A34A',
    description: 'Check your understanding with shuffled options and instant feedback.',
  },
];

export const GROWTH_FACTORS: GrowthFactor[] = [
  {
    id: 'data-quality',
    name: 'Data Quality & Readiness',
    howItLiftsGrowth:
      'Complete, accurate, and up-to-date records make every AI forecast, recommendation, and report dependable. Good data prevents rework and stops flawed assumptions from spreading through automated workflows.',
    example:
      'Operations raised its data quality score from 72.3 to 97.0 across 24 months, supporting an 18.1-point jump in its growth index (50.8 to 68.9). By contrast, Finance stayed at 75.5 despite high training hours.',
    datasetMetric: 'Avg 64.2 → 88.3 score',
    defaultStatus: 'Strong',
  },
  {
    id: 'ai-training',
    name: 'AI Training & Literacy',
    howItLiftsGrowth:
      'Role-specific practice teaches staff how to write clear prompts, spot errors, and fit AI smoothly into real tasks. Trained teams adopt faster and waste less time fixing poor drafts.',
    example:
      'Average monthly training rose from 2.2 to 7.3 hours per employee. Data and AI (9.7 hrs) and Finance (9.9 hrs) led the company, while Warehouse remained at 3.8 hrs and ended in Amber status.',
    datasetMetric: 'Avg 2.2 → 7.3 hrs/employee',
    defaultStatus: 'Needs attention',
  },
  {
    id: 'process-automation',
    name: 'Process Automation',
    howItLiftsGrowth:
      'Automating repetitive, rule-based steps frees staff capacity for judgement, customer care, and revenue-generating work. Throughput grows without linear increases in headcount.',
    example:
      'Across six departments, average automation rose from 18.5% to 43.6%. Data and AI reached 61.6% automation while adding only two net roles over two years.',
    datasetMetric: 'Avg 18.5% → 43.6%',
    defaultStatus: 'Strong',
  },
  {
    id: 'staff-engagement',
    name: 'Staff Engagement & Adoption',
    howItLiftsGrowth:
      'Automation only pays off when people trust and shape the tools they use. Engaged teams share improvements, flag edge cases early, and keep service standards high during change.',
    example:
      'Customer Service grew engagement from 61.7 to 81.8 and finished Green at a 71.3 growth index. Meanwhile, Warehouse pushed automation to 49.5% while engagement fell from 62.0 to 48.8, keeping it Amber.',
    datasetMetric: 'Avg 62.3 → 67.1 score',
    defaultStatus: 'Weak',
  },
  {
    id: 'customer-satisfaction',
    name: 'Customer Experience & Satisfaction',
    howItLiftsGrowth:
      'Faster responses, fewer errors, and personalised support raise retention and repeat purchases. Satisfied customers confirm that internal AI efficiency improves external value.',
    example:
      'Company-wide customer satisfaction improved from 74.4 to 83.6 between January 2025 and December 2026, led by Data and AI (89.8) and Operations (84.9).',
    datasetMetric: 'Avg 74.4 → 83.6 score',
    defaultStatus: 'Strong',
  },
  {
    id: 'management-governance',
    name: 'Management Governance & Review',
    howItLiftsGrowth:
      'Regular leadership reviews keep AI experiments tied to business goals, catch slipping metrics early, and clear cross-team blockers before small gaps become costly setbacks.',
    example:
      'In the 88 department-months where a management review was held, average annualised growth reached 5.36% (KPI attainment 57.33%), versus 2.65% growth (KPI 48.11%) in the 56 months without a review.',
    datasetMetric: '88 of 144 months reviewed',
    defaultStatus: 'Needs attention',
  },
  {
    id: 'kpi-execution',
    name: 'KPI Target Execution',
    howItLiftsGrowth:
      'Clear monthly targets turn AI capability into repeatable operational delivery. Teams focus on measurable outcomes rather than tool novelty or disconnected pilot projects.',
    example:
      'Average KPI targets met climbed from 46.4% to 64.6%. Data and AI hit 77.8% and Customer Service rose sharply from 44.0% to 71.1% by December 2026.',
    datasetMetric: 'Avg 46.4% → 64.6% met',
    defaultStatus: 'Needs attention',
  },
  {
    id: 'revenue-velocity',
    name: 'Revenue & Growth Velocity',
    howItLiftsGrowth:
      'When clean data, capable people, smart automation, and disciplined reviews compound together, total revenue grows faster than operating cost and creates headroom for reinvestment.',
    example:
      'Combined monthly revenue across the six departments grew from £479,540 in January 2025 to £520,220 in December 2026 (+£40,680/month, +8.5%), as average annualised growth moved from 2.1% to 7.1%.',
    datasetMetric: '£479.5k → £520.2k / month',
    defaultStatus: 'Not started',
  },
];

export const EMPLOYEE_ROLES: EmployeeRoleGroup[] = [
  {
    id: 'frontline-service',
    groupName: 'Frontline & Customer Service Teams',
    role: 'Keep human empathy, clarity, and accuracy at the centre of every AI-assisted customer interaction.',
    dailyActions: [
      'Review and verify AI-drafted customer replies for tone, accuracy, and policy fit before sending.',
      'Tag recurring customer questions and confusing answers so the knowledge base stays sharp.',
      'Escalate edge cases or sensitive complaints to a human lead rather than relying on canned drafts.',
    ],
  },
  {
    id: 'sales-commercial',
    groupName: 'Sales & Commercial Teams',
    role: 'Use AI to spend less time on admin and more time understanding buyer needs and closing value.',
    dailyActions: [
      'Update CRM opportunity fields accurately right after calls so lead scoring stays reliable.',
      'Tailor AI-generated outreach summaries with verified customer context instead of sending generic copy.',
      'Flag drops in response rates or team morale early during rapid workflow automation changes.',
    ],
  },
  {
    id: 'operations-warehouse',
    groupName: 'Operations & Warehouse Staff',
    role: 'Run automated scheduling, routing, and stock workflows safely while reporting physical bottlenecks quickly.',
    dailyActions: [
      'Cross-check automated dispatch and stock alerts against floor reality before large runs.',
      'Record barcode, sensor, or entry errors at the point they happen rather than bypassing them.',
      'Share practical friction points during weekly shift huddles so training keeps pace with new tools.',
    ],
  },
  {
    id: 'finance-compliance',
    groupName: 'Finance & Compliance Analysts',
    role: 'Protect financial accuracy, auditability, and ethical guardrails as AI scales across departments.',
    dailyActions: [
      'Reconcile AI-assisted forecasts and categorisations against source ledgers and invoices.',
      'Monitor automated approvals for anomalies, bias, or missing supporting documentation.',
      'Track true cost savings, training hours, and revenue uplift tied to each AI workflow.',
    ],
  },
  {
    id: 'data-ai-specialists',
    groupName: 'Data & AI Specialists',
    role: 'Build dependable, easy-to-use tools with frontline teams and keep data pipelines healthy.',
    dailyActions: [
      'Monitor model accuracy, data completeness, and drift across active department workflows.',
      'Co-design simple interfaces and plain-language guides alongside the staff who use them daily.',
      'Turn weekly user feedback and flagged errors into documented updates instead of one-off patches.',
    ],
  },
];

export const DAILY_HABITS: DailyHabit[] = [
  {
    id: 'habit-verify',
    title: 'Verify AI outputs before acting on them',
    detail: 'Check facts, numbers, tone, and policy rules before sending a reply, forecast, or order.',
  },
  {
    id: 'habit-log-data',
    title: 'Log data errors and missing fields at source',
    detail: 'Fix bad or incomplete entries immediately so downstream reports and models stay trustworthy.',
  },
  {
    id: 'habit-share-prompts',
    title: 'Share working prompts and shortcuts with teammates',
    detail: 'Post proven templates in the shared team library so strong habits spread across every shift.',
  },
  {
    id: 'habit-flag-bottlenecks',
    title: 'Flag workflow bottlenecks and repeat manual tasks',
    detail: 'Note repetitive steps or confusing hand-offs so teams can automate the right work safely.',
  },
  {
    id: 'habit-attend-huddles',
    title: 'Attend AI learning huddles and apply one tip daily',
    detail: 'Consistent small practice builds confidence far faster than occasional one-off lectures.',
  },
];

export const MANAGEMENT_ACTIONS: ManagementAction[] = [
  {
    id: 'mgmt-goals',
    title: 'Set Clear, Measurable AI Growth Goals',
    whatManagementDoes:
      'Define one plain-language growth goal per department tied to a specific metric, owner, and deadline before launching any new AI tool.',
    signItIsWorking:
      'Every team can name its active target, baseline value, and next milestone without checking a slide deck.',
  },
  {
    id: 'mgmt-training',
    title: 'Fund Role-Based AI Training & Practice Time',
    whatManagementDoes:
      'Protect paid learning hours each month for practical workshops tailored to each team’s real daily tasks, not generic theory.',
    signItIsWorking:
      'Training hours stay balanced across departments (including frontline and warehouse teams) and rework drops.',
  },
  {
    id: 'mgmt-data',
    title: 'Enforce Data Quality Standards & Ownership',
    whatManagementDoes:
      'Assign a named data owner in every department, simplify entry forms, and resolve recurring data defects at their root cause.',
    signItIsWorking:
      'Data quality scores climb above 85 and departments stop maintaining conflicting shadow spreadsheets.',
  },
  {
    id: 'mgmt-automation',
    title: 'Automate High-Volume, Repetitive Workflows Safely',
    whatManagementDoes:
      'Start with high-friction, repeatable tasks and keep clear human review gates wherever customer trust, safety, or money is at stake.',
    signItIsWorking:
      'Automation rates grow steadily alongside stable or rising customer satisfaction and staff engagement.',
  },
  {
    id: 'mgmt-reviews',
    title: 'Hold Consistent Monthly Performance Reviews',
    whatManagementDoes:
      'Run a short, structured monthly review using shared status colours plus printed words to inspect progress and unblock stalling teams.',
    signItIsWorking:
      'Reviews take place every month without exception; in the benchmark data, reviewed months averaged 5.36% growth vs 2.65% without reviews.',
  },
  {
    id: 'mgmt-engagement',
    title: 'Protect Team Engagement & Address Adoption Friction',
    whatManagementDoes:
      'Ask staff directly what feels stressful or clumsy, act quickly on their feedback, and never roll out automation faster than training allows.',
    signItIsWorking:
      'Staff engagement stays steady or rises during rollouts, avoiding dips like Warehouse (48.8) and Sales (53.3).',
  },
  {
    id: 'mgmt-kpis',
    title: 'Link AI Initiatives Directly to Customer & Revenue KPIs',
    whatManagementDoes:
      'Retire pilot tools that fail to move customer satisfaction, KPI targets met, or revenue velocity, and double down on proven workflows.',
    signItIsWorking:
      'More departments move from Red to Green as KPI attainment and monthly revenue grow together.',
  },
];

export const GROWTH_CYCLE_STEPS: CycleStep[] = [
  {
    id: 'set-goal',
    stepNumber: 1,
    label: 'Set goal',
    summary: 'Pick one measurable target tied to growth, quality, customer satisfaction, or efficiency.',
    checkpoint: 'Named owner, baseline score, and target date agreed.',
  },
  {
    id: 'train',
    stepNumber: 2,
    label: 'Train',
    summary: 'Equip every affected employee group with role-specific practice, guardrails, and examples.',
    checkpoint: 'Team completes hands-on practice before rollout.',
  },
  {
    id: 'run',
    stepNumber: 3,
    label: 'Run',
    summary: 'Use the AI-supported workflow in daily work with clear human verification checks.',
    checkpoint: 'Daily habits active and source errors logged promptly.',
  },
  {
    id: 'measure',
    stepNumber: 4,
    label: 'Measure',
    summary: 'Track clean monthly metrics covering data quality, automation, engagement, and KPIs.',
    checkpoint: 'Updated scores recorded with status colour and word.',
  },
  {
    id: 'review',
    stepNumber: 5,
    label: 'Review',
    summary: 'Meet monthly to compare results against target, celebrate wins, and surface friction.',
    checkpoint: 'Red and Amber items assigned concrete next actions.',
  },
  {
    id: 'adjust',
    stepNumber: 6,
    label: 'Adjust',
    summary: 'Refine prompts, fix data gaps, pace automation, or retrain teams—then loop back to Set goal.',
    checkpoint: 'Lessons documented and fed into the next cycle.',
  },
];

export const COLOUR_KEY_ENTRIES: ColourKeyEntry[] = [
  {
    id: 'status-green',
    group: 'status',
    name: 'Green',
    labelWord: 'Strong',
    hex: '#16A34A',
    meaning: 'The factor or department is meeting or exceeding target and is ready to scale.',
    usageExample: 'Five departments reached Green by Dec 2026 (e.g., Data and AI at 82.2 index).',
    contrastNote: 'Pair #16A34A indicator with dark green text (#14532D) on light green tint (#F0FDF4).',
  },
  {
    id: 'status-amber',
    group: 'status',
    name: 'Amber',
    labelWord: 'Needs attention',
    hex: '#F59E0B',
    meaning: 'Progress is underway, but performance sits below target and requires focused coaching or tuning.',
    usageExample: 'Warehouse ended Dec 2026 in Amber (62.1 index) as staff engagement lagged automation.',
    contrastNote: 'Never put white text on Amber. Pair #F59E0B swatch with dark text (#78350F) on #FFFBEB.',
  },
  {
    id: 'status-red',
    group: 'status',
    name: 'Red',
    labelWord: 'Weak',
    hex: '#DC2626',
    meaning: 'Performance is under target or at risk and needs immediate corrective action.',
    usageExample: 'All six departments started in Red in Jan 2025 before governance and training scaled.',
    contrastNote: 'Pair #DC2626 indicator with deep red text (#7F1D1D) on light red tint (#FEF2F2).',
  },
  {
    id: 'status-blue',
    group: 'status',
    name: 'Blue',
    labelWord: 'Information',
    hex: '#2563EB',
    meaning: 'Neutral context, explanations, guidance notes, focus rings, or helpful links.',
    usageExample: 'Used for dataset notes, keyboard focus outlines, and instructional callouts.',
    contrastNote: 'Pair #2563EB indicator with navy text (#1E3A8A) on light blue tint (#EFF6FF).',
  },
  {
    id: 'status-grey',
    group: 'status',
    name: 'Grey',
    labelWord: 'Not started',
    hex: '#6B7280',
    meaning: 'Work has not started yet or baseline measurement is still awaiting collection.',
    usageExample: 'Used on unlaunched growth factors before the first monthly review baseline.',
    contrastNote: 'Pair #6B7280 indicator with charcoal text (#1F2937) on light grey tint (#F3F4F6).',
  },
  {
    id: 'section-navy',
    group: 'section',
    name: 'Navy',
    labelWord: 'Growth Factors',
    hex: '#1E3A8A',
    meaning: 'Identifies the Growth Factors section header, links, and quiz category.',
    usageExample: 'Eight factor cards covering data, training, automation, engagement, and revenue.',
    contrastNote: 'High contrast white text on #1E3A8A solid header bands and navy headings on white.',
  },
  {
    id: 'section-teal',
    group: 'section',
    name: 'Teal',
    labelWord: 'Employee Roles',
    hex: '#0F766E',
    meaning: 'Identifies the Employee Roles section header, links, and quiz category.',
    usageExample: 'Five employee group cards plus the interactive five-habit daily checklist.',
    contrastNote: 'High contrast white text on #0F766E solid header bands and teal headings on white.',
  },
  {
    id: 'section-purple',
    group: 'section',
    name: 'Purple',
    labelWord: 'Management Actions',
    hex: '#6D28D9',
    meaning: 'Identifies the Management Actions section header, links, and quiz category.',
    usageExample: 'Seven leadership action cards plus the six-step connected growth cycle.',
    contrastNote: 'High contrast white text on #6D28D9 solid header bands and purple headings on white.',
  },
];

export const DEPARTMENT_SNAPSHOTS: DepartmentSnapshot[] = [
  {
    department: 'Data and AI',
    growthIndexStart: 52.4,
    growthIndexEnd: 82.2,
    automationEndPct: 61.6,
    dataQualityEnd: 94.6,
    engagementChange: '64.9 → 81.7',
    revenueStartGbp: 65860,
    revenueEndGbp: 73400,
    statusEnd: 'Green',
  },
  {
    department: 'Customer Service',
    growthIndexStart: 48.5,
    growthIndexEnd: 71.3,
    automationEndPct: 37.2,
    dataQualityEnd: 87.1,
    engagementChange: '61.7 → 81.8',
    revenueStartGbp: 71690,
    revenueEndGbp: 76530,
    statusEnd: 'Green',
  },
  {
    department: 'Operations',
    growthIndexStart: 50.8,
    growthIndexEnd: 68.9,
    automationEndPct: 32.2,
    dataQualityEnd: 97.0,
    engagementChange: '62.1 → 71.9',
    revenueStartGbp: 68450,
    revenueEndGbp: 74080,
    statusEnd: 'Green',
  },
  {
    department: 'Finance',
    growthIndexStart: 46.4,
    growthIndexEnd: 68.3,
    automationEndPct: 42.9,
    dataQualityEnd: 75.5,
    engagementChange: '60.9 → 65.2',
    revenueStartGbp: 83010,
    revenueEndGbp: 88220,
    statusEnd: 'Green',
  },
  {
    department: 'Sales',
    growthIndexStart: 50.1,
    growthIndexEnd: 66.5,
    automationEndPct: 38.0,
    dataQualityEnd: 88.7,
    engagementChange: '62.3 → 53.3',
    revenueStartGbp: 67700,
    revenueEndGbp: 73910,
    statusEnd: 'Green',
  },
  {
    department: 'Warehouse',
    growthIndexStart: 47.1,
    growthIndexEnd: 62.1,
    automationEndPct: 49.5,
    dataQualityEnd: 87.0,
    engagementChange: '62.0 → 48.8',
    revenueStartGbp: 122830,
    revenueEndGbp: 134080,
    statusEnd: 'Amber',
  },
];
