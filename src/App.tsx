import { useEffect, useState } from 'react';
import { ColourKeyPage } from './components/ColourKeyPage';
import { EmployeeRolesPage } from './components/EmployeeRolesPage';
import { Footer } from './components/Footer';
import { GrowthFactorsPage } from './components/GrowthFactorsPage';
import { HomePage } from './components/HomePage';
import { ManagementActionsPage } from './components/ManagementActionsPage';
import { Navbar } from './components/Navbar';
import { QuizPage } from './components/QuizPage';
import { GROWTH_FACTORS, STATUS_OPTIONS } from './data/frameworkData';
import { FactorStatus, PageId } from './types/framework';

const VALID_PAGES: PageId[] = [
  'home',
  'growth-factors',
  'employee-roles',
  'management-actions',
  'colour-key',
  'quiz',
];

const STORAGE_KEYS = {
  factorStatuses: 'ai-growth-factor-statuses-v1',
  dailyHabits: 'ai-growth-daily-habits-v1',
};

function getInitialPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getDefaultFactorStatuses(): Record<string, FactorStatus> {
  return GROWTH_FACTORS.reduce(
    (acc, factor) => {
      acc[factor.id] = factor.defaultStatus;
      return acc;
    },
    {} as Record<string, FactorStatus>,
  );
}

function loadFactorStatuses(): Record<string, FactorStatus> {
  const defaults = getDefaultFactorStatuses();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.factorStatuses);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, string>;
    const merged: Record<string, FactorStatus> = { ...defaults };
    for (const factor of GROWTH_FACTORS) {
      const candidate = parsed[factor.id] as FactorStatus | undefined;
      if (candidate && STATUS_OPTIONS.includes(candidate)) {
        merged[factor.id] = candidate;
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

function loadDailyHabits(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.dailyHabits);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [factorStatuses, setFactorStatuses] =
    useState<Record<string, FactorStatus>>(loadFactorStatuses);
  const [checkedHabits, setCheckedHabits] =
    useState<Record<string, boolean>>(loadDailyHabits);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.factorStatuses,
        JSON.stringify(factorStatuses),
      );
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [factorStatuses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.dailyHabits,
        JSON.stringify(checkedHabits),
      );
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [checkedHabits]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStatusChange = (factorId: string, status: FactorStatus) => {
    setFactorStatuses((prev) => ({ ...prev, [factorId]: status }));
  };

  const handleResetStatuses = () => {
    setFactorStatuses(getDefaultFactorStatuses());
  };

  const handleToggleHabit = (habitId: string) => {
    setCheckedHabits((prev) => ({ ...prev, [habitId]: !prev[habitId] }));
  };

  const handleResetHabits = () => {
    setCheckedHabits({});
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'growth-factors' && (
          <GrowthFactorsPage
            statuses={factorStatuses}
            onChangeStatus={handleStatusChange}
            onResetStatuses={handleResetStatuses}
          />
        )}
        {activePage === 'employee-roles' && (
          <EmployeeRolesPage
            checkedHabits={checkedHabits}
            onToggleHabit={handleToggleHabit}
            onResetHabits={handleResetHabits}
          />
        )}
        {activePage === 'management-actions' && <ManagementActionsPage />}
        {activePage === 'colour-key' && <ColourKeyPage />}
        {activePage === 'quiz' && <QuizPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
