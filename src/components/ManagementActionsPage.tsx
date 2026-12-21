import { ArrowDown, ArrowRight, RotateCw } from 'lucide-react';
import { useState } from 'react';
import {
  GROWTH_CYCLE_STEPS,
  MANAGEMENT_ACTIONS,
  SECTION_COLORS,
} from '../data/frameworkData';

export function ManagementActionsPage() {
  const [selectedStepId, setSelectedStepId] = useState(
    GROWTH_CYCLE_STEPS[0].id,
  );
  const activeStep =
    GROWTH_CYCLE_STEPS.find((step) => step.id === selectedStepId) ??
    GROWTH_CYCLE_STEPS[0];

  return (
    <div>
      <section
        className="w-full text-white"
        style={{ backgroundColor: SECTION_COLORS.managementActions }}
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-sm font-medium text-purple-100">
            Section Colour: Purple (#6D28D9) · 7 Actions · 6-Step Growth Cycle
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Management Actions
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-purple-50 sm:text-lg">
            Strong leadership turns isolated AI trials into sustained business
            growth. Review the seven core management actions and follow the six
            connected steps of the growth cycle.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section aria-labelledby="actions-heading">
          <h2
            id="actions-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            Seven Management Actions
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Each card pairs what management actively does with the clearest sign
            that the action is working.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {MANAGEMENT_ACTIONS.map((action, index) => (
              <article
                key={action.id}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <p
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: SECTION_COLORS.managementActions }}
                >
                  Action {index + 1} of {MANAGEMENT_ACTIONS.length}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-slate-950">
                  {action.title}
                </h3>

                <div className="mt-4 flex-1 space-y-4 text-base leading-relaxed text-slate-700">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                      What management does
                    </h4>
                    <p className="mt-1">{action.whatManagementDoes}</p>
                  </div>
                  <div className="border-t border-slate-200 pt-4">
                    <h4 className="text-sm font-semibold text-slate-900">
                      Sign it is working
                    </h4>
                    <p className="mt-1">{action.signItIsWorking}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="cycle-heading"
          className="mt-14 border-t border-slate-200 pt-10"
        >
          <h2
            id="cycle-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            The Six-Step Growth Cycle
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-700">
            Select any step to inspect its focus and checkpoint. After{' '}
            <strong>Adjust</strong>, the cycle loops directly back to{' '}
            <strong>Set goal</strong>.
          </p>

          <ol className="mt-8 flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-1">
            {GROWTH_CYCLE_STEPS.map((step, index) => {
              const isSelected = step.id === activeStep.id;
              const isLast = index === GROWTH_CYCLE_STEPS.length - 1;
              return (
                <li
                  key={step.id}
                  className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(step.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[76px] w-full flex-1 cursor-pointer flex-col justify-center rounded-xl border px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-purple-700 bg-purple-700 text-white'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-purple-600 hover:bg-purple-50/50'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-purple-100' : 'text-purple-800'
                      }`}
                    >
                      Step {step.stepNumber}
                    </span>
                    <span className="mt-0.5 text-base font-bold whitespace-nowrap">
                      {step.label}
                    </span>
                  </button>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center py-1 text-purple-700 lg:px-1 lg:py-0"
                    >
                      <ArrowDown className="h-5 w-5 lg:hidden" />
                      <ArrowRight className="hidden h-5 w-5 lg:block" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-dashed border-purple-300 bg-purple-50/60 px-4 py-2.5 text-sm font-semibold text-purple-900"
          >
            <RotateCw className="h-4 w-4 shrink-0" />
            <span>
              Continuous loop: insights from Step 6 (Adjust) return straight into
              Step 1 (Set goal)
            </span>
          </div>

          <div
            className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6"
            aria-live="polite"
          >
            <p className="text-xs font-semibold text-purple-800 tabular-nums">
              Selected Step {activeStep.stepNumber} of 6
            </p>
            <h3 className="mt-1 text-xl font-bold text-slate-950">
              {activeStep.label}
            </h3>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700">
              {activeStep.summary}
            </p>
            <p className="mt-3 text-sm font-semibold text-slate-900">
              Checkpoint:{' '}
              <span className="font-normal text-slate-700">
                {activeStep.checkpoint}
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
