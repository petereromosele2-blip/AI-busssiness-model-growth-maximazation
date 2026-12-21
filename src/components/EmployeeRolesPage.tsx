import { Check, RotateCcw } from 'lucide-react';
import {
  DAILY_HABITS,
  EMPLOYEE_ROLES,
  SECTION_COLORS,
} from '../data/frameworkData';

interface EmployeeRolesPageProps {
  checkedHabits: Record<string, boolean>;
  onToggleHabit: (habitId: string) => void;
  onResetHabits: () => void;
}

export function EmployeeRolesPage({
  checkedHabits,
  onToggleHabit,
  onResetHabits,
}: EmployeeRolesPageProps) {
  const completedCount = DAILY_HABITS.filter(
    (habit) => checkedHabits[habit.id],
  ).length;
  const pct = Math.round((completedCount / DAILY_HABITS.length) * 100);

  return (
    <div>
      <section
        className="w-full text-white"
        style={{ backgroundColor: SECTION_COLORS.employeeRoles }}
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-sm font-medium text-teal-100">
            Section Colour: Teal (#0F766E) · 5 Team Groups · 5 Daily Habits
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Employee Roles
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-teal-50 sm:text-lg">
            Technology only delivers growth when every team understands its part.
            Explore the five group roles and their daily actions, then use the
            five-habit checklist below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <section aria-labelledby="groups-heading">
          <h2
            id="groups-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            Five Employee Group Roles
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Each group pairs human judgement with clear, repeatable daily actions.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EMPLOYEE_ROLES.map((group, index) => (
              <article
                key={group.id}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <p
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: SECTION_COLORS.employeeRoles }}
                >
                  Group {index + 1} of {EMPLOYEE_ROLES.length}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-slate-950">
                  {group.groupName}
                </h3>

                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-slate-900">Role</h4>
                  <p className="mt-1 text-base leading-relaxed text-slate-700">
                    {group.role}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Daily actions
                  </h4>
                  <ul className="mt-2 space-y-2.5 text-base leading-relaxed text-slate-700">
                    {group.dailyActions.map((action) => (
                      <li key={action} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor: SECTION_COLORS.employeeRoles,
                          }}
                        />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="habits-heading"
          className="mt-14 border-t border-slate-200 pt-10"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="habits-heading"
                className="text-2xl font-bold tracking-tight text-slate-950"
              >
                Five Daily Habits Checklist
              </h2>
              <p className="mt-2 text-base text-slate-700">
                Tick off each habit as you practise it. Selections save locally in
                your browser.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p
                className="font-mono text-sm font-semibold text-slate-900 tabular-nums"
                aria-live="polite"
              >
                {completedCount} of {DAILY_HABITS.length} completed ({pct}%)
              </p>
              <button
                type="button"
                onClick={onResetHabits}
                disabled={completedCount === 0}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${pct}%`,
                backgroundColor:
                  completedCount === DAILY_HABITS.length
                    ? SECTION_COLORS.strong
                    : SECTION_COLORS.employeeRoles,
              }}
            />
          </div>

          <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {DAILY_HABITS.map((habit, index) => {
              const checked = Boolean(checkedHabits[habit.id]);
              const inputId = `habit-checkbox-${habit.id}`;
              return (
                <li key={habit.id}>
                  <label
                    htmlFor={inputId}
                    className={`flex min-h-[68px] cursor-pointer items-start gap-4 px-5 py-4 transition-colors sm:px-6 ${
                      checked ? 'bg-teal-50/50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleHabit(habit.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border-2 transition-colors ${
                        checked
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-400 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block text-base font-semibold ${
                          checked
                            ? 'text-teal-950 line-through decoration-teal-700/60'
                            : 'text-slate-950'
                        }`}
                      >
                        {index + 1}. {habit.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                        {habit.detail}
                      </span>
                    </span>
                    <span
                      className="shrink-0 self-center text-xs font-semibold whitespace-nowrap"
                      style={{
                        color: checked ? '#0F766E' : '#6B7280',
                      }}
                    >
                      {checked ? 'Done' : 'To do'}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
