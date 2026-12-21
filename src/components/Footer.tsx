import { NAV_ITEMS } from '../data/frameworkData';
import { PageId } from '../types/framework';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            AI Business Model Growth Maximization
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Static reference guide grounded in the 2025–2026 six-department dataset.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="cursor-pointer whitespace-nowrap text-sm text-slate-600 underline-offset-4 hover:text-slate-950 hover:underline"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
