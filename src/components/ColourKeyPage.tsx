import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { COLOUR_KEY_ENTRIES, SECTION_COLORS } from '../data/frameworkData';
import { StatusKey } from '../types/framework';
import { StatusBadge } from './StatusBadge';

export function ColourKeyPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const statusEntries = COLOUR_KEY_ENTRIES.filter(
    (entry) => entry.group === 'status',
  );
  const sectionEntries = COLOUR_KEY_ENTRIES.filter(
    (entry) => entry.group === 'section',
  );

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1800);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <div>
      <section
        className="w-full text-white"
        style={{ backgroundColor: SECTION_COLORS.information }}
      >
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-sm font-medium text-blue-100">
            Accessibility Standard · 5 Status Colours · 3 Section Colours
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Colour Key
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-50 sm:text-lg">
            Every colour in this application has one clear meaning and an exact
            hex code. We never rely on colour alone: every status indicator
            always prints its status word beside the colour.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status="Information" size="sm" />
            <p className="text-base font-semibold">
              Rule: Never rely on colour alone
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-blue-900 sm:text-base">
            Always print the status word (Strong, Needs attention, Weak,
            Information, or Not started) directly beside its colour swatch and
            symbol. For Amber (#F59E0B), pair the swatch with dark text (#78350F
            or #111827) instead of white text so contrast remains easy to read.
          </p>
        </div>

        <section aria-labelledby="status-colours-heading" className="mt-12">
          <h2
            id="status-colours-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            Five Status Colours
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Used consistently across Growth Factors, quiz feedback, and dataset
            summaries.
          </p>

          <div className="mt-6 grid gap-5">
            {statusEntries.map((entry) => {
              const isCopied = copiedHex === entry.hex;
              return (
                <article
                  key={entry.id}
                  className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-start sm:p-6"
                >
                  <div
                    className="flex h-20 w-full shrink-0 items-center justify-center rounded-lg border border-black/10 px-4 sm:h-24 sm:w-44"
                    style={{ backgroundColor: entry.hex }}
                  >
                    <span
                      className="text-center text-sm font-bold"
                      style={{
                        color:
                          entry.hex === '#F59E0B' ? '#111827' : '#FFFFFF',
                      }}
                    >
                      {entry.name} · {entry.labelWord}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-slate-950">
                        {entry.name}
                      </h3>
                      <StatusBadge
                        status={entry.labelWord as StatusKey}
                        size="sm"
                      />
                      <code className="rounded bg-slate-100 px-2.5 py-1 font-mono text-sm font-semibold text-slate-900">
                        {entry.hex}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(entry.hex)}
                        aria-label={`Copy hex code ${entry.hex} for ${entry.name}`}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy hex</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-3 text-base leading-relaxed text-slate-800">
                      <strong className="font-semibold">Meaning:</strong>{' '}
                      {entry.meaning}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      <strong className="font-semibold text-slate-800">
                        In practice:
                      </strong>{' '}
                      {entry.usageExample}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {entry.contrastNote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="section-colours-heading"
          className="mt-14 border-t border-slate-200 pt-10"
        >
          <h2
            id="section-colours-heading"
            className="text-2xl font-bold tracking-tight text-slate-950"
          >
            Three Section Colours
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Used for major section header bands, active underlines, and quiz
            section labels.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {sectionEntries.map((entry) => {
              const isCopied = copiedHex === entry.hex;
              return (
                <article
                  key={entry.id}
                  className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div
                    className="flex h-24 flex-col justify-between p-5 text-white"
                    style={{ backgroundColor: entry.hex }}
                  >
                    <span className="text-xs font-medium text-white/90">
                      Section Header Colour
                    </span>
                    <span className="text-xl font-bold">
                      {entry.labelWord}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-base font-bold text-slate-950">
                        {entry.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(entry.hex)}
                        aria-label={`Copy hex code ${entry.hex} for ${entry.labelWord}`}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-900 hover:bg-slate-50"
                      >
                        <span>{entry.hex}</span>
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
                      {entry.meaning}
                    </p>
                    <p className="mt-3 text-sm text-slate-600">
                      {entry.contrastNote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <p className="sr-only" aria-live="polite">
          {copiedHex ? `Copied ${copiedHex} to clipboard` : ''}
        </p>
      </div>
    </div>
  );
}
