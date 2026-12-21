import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import {
  GROWTH_FACTORS,
  SECTION_COLORS,
  STATUS_OPTIONS,
} from '../data/frameworkData';
import { FactorStatus } from '../types/framework';
import { StatusBadge } from './StatusBadge';

interface GrowthFactorsPageProps {
  statuses: Record<string, FactorStatus>;
  onChangeStatus: (factorId: string, status: FactorStatus) => void;
  onResetStatuses: () => void;
}

export function GrowthFactorsPage({
  statuses,
  onChangeStatus,
  onResetStatuses,
}: GrowthFactorsPageProps) {
  const [filterStatus, setFilterStatus] = useState<FactorStatus | 'All'>('All');

  const counts = STATUS_OPTIONS.reduce(
    (acc, status) => {
      acc[status] = GROWTH_FACTORS.filter(
        (factor) => (statuses[factor.id] ?? factor.defaultStatus) === status,
      ).length;
      return acc;
    },
    {} as Record<FactorStatus, number>,
  );

  const visibleFactors =
    filterStatus === 'All'
      ? GROWTH_FACTORS
      : GROWTH_FACTORS.filter(
          (factor) =>
            (statuses[factor.id] ?? factor.defaultStatus) === filterStatus,
        );

  return (
    <div>
      <section
        className="w-full text-white"
        style={{ backgroundColor: SECTION_COLORS.growthFactors }}
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-sm font-medium text-blue-100">
            Section Colour: Navy (#1E3A8A) · 8 Factors
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Growth Factors
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-50 sm:text-lg">
            Review the eight factors that drive AI business model growth. Use the
            dropdown on any card to update its status badge and track which areas
            are strong, need attention, are weak, or have not started yet.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter growth factors by status"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setFilterStatus('All')}
              aria-pressed={filterStatus === 'All'}
              className={`min-h-[40px] cursor-pointer rounded-md border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                filterStatus === 'All'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              All ({GROWTH_FACTORS.length})
            </button>
            {STATUS_OPTIONS.map((option) => {
              const isSelected = filterStatus === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilterStatus(option)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] cursor-pointer rounded-md border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors tabular-nums ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {option} ({counts[option]})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              onResetStatuses();
              setFilterStatus('All');
            }}
            className="inline-flex min-h-[40px] w-fit cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset default statuses
          </button>
        </div>

        <p className="mt-4 text-sm text-slate-600" aria-live="polite">
          Showing {visibleFactors.length} of {GROWTH_FACTORS.length} growth
          factors. Status changes save automatically in this browser.
        </p>

        {visibleFactors.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-base font-medium text-slate-800">
              No growth factors are currently set to &ldquo;{filterStatus}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setFilterStatus('All')}
              className="mt-4 min-h-[42px] cursor-pointer rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Show all factors
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {visibleFactors.map((factor, idx) => {
              const currentStatus =
                statuses[factor.id] ?? factor.defaultStatus;
              const selectId = `status-select-${factor.id}`;
              return (
                <article
                  key={factor.id}
                  className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 tabular-nums">
                        Factor {idx + 1} · {factor.datasetMetric}
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-slate-950">
                        {factor.name}
                      </h2>
                    </div>
                    <StatusBadge status={currentStatus} />
                  </div>

                  <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        How it lifts growth
                      </h3>
                      <p className="mt-1">{factor.howItLiftsGrowth}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        Example
                      </h3>
                      <p className="mt-1">{factor.example}</p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <label
                      htmlFor={selectId}
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Change status
                    </label>
                    <select
                      id={selectId}
                      value={currentStatus}
                      onChange={(e) =>
                        onChangeStatus(
                          factor.id,
                          e.target.value as FactorStatus,
                        )
                      }
                      className="mt-2 min-h-[44px] w-full cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-2 text-base font-medium text-slate-900 hover:border-slate-500"
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
