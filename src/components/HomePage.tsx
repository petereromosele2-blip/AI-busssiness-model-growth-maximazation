import { ArrowRight } from 'lucide-react';
import {
  DEPARTMENT_SNAPSHOTS,
  NAV_ITEMS,
  SECTION_COLORS,
} from '../data/frameworkData';
import { PageId } from '../types/framework';
import { StatusBadge } from './StatusBadge';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const PAGE_LINKS: Array<{
  id: PageId;
  title: string;
  meta: string;
  summary: string;
  accentHex: string;
  ctaLabel: string;
}> = [
  {
    id: 'growth-factors',
    title: 'Growth Factors',
    meta: '8 factors · Editable status dropdowns',
    summary:
      'Explore the eight drivers that lift AI-enabled business growth, each with a real example and an interactive status badge you can update.',
    accentHex: SECTION_COLORS.growthFactors,
    ctaLabel: 'Open Growth Factors',
  },
  {
    id: 'employee-roles',
    title: 'Employee Roles',
    meta: '5 groups · 5-habit checklist',
    summary:
      'Review what each team group does day to day to keep AI reliable, followed by a five-habit checklist you can tick off as you practise.',
    accentHex: SECTION_COLORS.employeeRoles,
    ctaLabel: 'Open Employee Roles',
  },
  {
    id: 'management-actions',
    title: 'Management Actions',
    meta: '7 actions · 6-step growth cycle',
    summary:
      'See the seven leadership practices that sustain results, the clearest sign each is working, and the six-step cycle connecting them.',
    accentHex: SECTION_COLORS.managementActions,
    ctaLabel: 'Open Management Actions',
  },
  {
    id: 'colour-key',
    title: 'Colour Key',
    meta: '5 status colours · 3 section colours',
    summary:
      'Inspect every exact hex code, label word, contrast guideline, and meaning so status boards never depend on colour alone.',
    accentHex: SECTION_COLORS.information,
    ctaLabel: 'Open Colour Key',
  },
  {
    id: 'quiz',
    title: 'Quiz',
    meta: '12 questions · Shuffled options',
    summary:
      'Test your understanding one question at a time with randomised options, instant explanations, and a per-section score breakdown.',
    accentHex: SECTION_COLORS.strong,
    ctaLabel: 'Start Quiz',
  },
];

function mapCsvStatusToLabel(status: 'Green' | 'Amber' | 'Red') {
  if (status === 'Green') return 'Strong' as const;
  if (status === 'Amber') return 'Needs attention' as const;
  return 'Weak' as const;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section aria-labelledby="home-heading" className="max-w-3xl">
        <p className="text-sm font-semibold text-blue-900">
          Practical Static Reference Guide
        </p>
        <h1
          id="home-heading"
          className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12]"
        >
          AI Business Model Growth Maximization
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-700">
          AI Business Model Growth Maximization shows how a company lifts revenue,
          quality, and customer satisfaction by combining reliable data, targeted
          staff training, safe process automation, engaged employees, and regular
          management reviews. Instead of treating AI as a standalone tool, this
          guide breaks performance into eight measurable growth factors, five
          employee team roles with daily habits, seven management actions arranged
          in a continuous six-step cycle, an accessible colour key, and a
          self-check quiz grounded in 24 months of six-department benchmark data.
        </p>
      </section>

      <section
        aria-labelledby="pages-heading"
        className="mt-12 border-t border-slate-200 pt-10"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="pages-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            Explore the Six Pages
          </h2>
          <p className="text-sm text-slate-600">
            Select any card below or use the top navigation bar.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PAGE_LINKS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="group flex h-full cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-6 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-sm"
            >
              <div
                aria-hidden="true"
                className="mb-4 h-1.5 w-14 rounded-full"
                style={{ backgroundColor: card.accentHex }}
              />
              <h3 className="text-xl font-semibold text-slate-950">
                {card.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-500">
                {card.meta}
              </p>
              <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
                {card.summary}
              </p>
              <span
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold group-hover:underline"
                style={{
                  color:
                    card.id === 'quiz'
                      ? '#15803D'
                      : card.accentHex,
                }}
              >
                {card.ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}

          <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50 p-6">
            <div
              aria-hidden="true"
              className="mb-4 h-1.5 w-14 rounded-full bg-slate-900"
            />
            <h3 className="text-xl font-semibold text-slate-950">Home</h3>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Current page · {NAV_ITEMS.length} total pages
            </p>
            <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
              Return here anytime for the executive summary and the six-department
              January 2025 to December 2026 benchmark table below.
            </p>
            <a
              href="#benchmark-heading"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:underline"
            >
              Jump to dataset snapshot
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="benchmark-heading"
        className="mt-14 border-t border-slate-200 pt-10"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="benchmark-heading"
              className="text-2xl font-bold tracking-tight text-slate-950"
            >
              Reference Dataset Snapshot (2025–2026)
            </h2>
            <p className="mt-2 text-base text-slate-700">
              Summary of the attached six-department dataset across 24 months
              (144 records). All six departments started in Red in January 2025;
              five moved to Green and Warehouse reached Amber by December 2026.
            </p>
          </div>
          <p className="font-mono text-sm text-slate-600 tabular-nums">
            Total revenue: £479,540 → £520,220/mo (+8.5%)
          </p>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Department
                </th>
                <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                  Growth Index
                </th>
                <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                  Data Quality
                </th>
                <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                  Automation
                </th>
                <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                  Engagement
                </th>
                <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                  Monthly Revenue
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Dec 2026 Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {DEPARTMENT_SNAPSHOTS.map((row) => (
                <tr key={row.department} className="hover:bg-slate-50/70">
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-semibold text-slate-950"
                  >
                    {row.department}
                  </th>
                  <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.growthIndexStart.toFixed(1)} →{' '}
                    {row.growthIndexEnd.toFixed(1)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.dataQualityEnd.toFixed(1)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.automationEndPct.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                    {row.engagementChange}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-slate-800 tabular-nums">
                    £{row.revenueEndGbp.toLocaleString('en-GB')}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge
                      status={mapCsvStatusToLabel(row.statusEnd)}
                      size="sm"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
