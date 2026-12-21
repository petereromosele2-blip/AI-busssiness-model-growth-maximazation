import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { SECTION_COLORS } from '../data/frameworkData';
import {
  PreparedQuizQuestion,
  QuizSectionName,
  RawQuizQuestion,
  ShuffledOption,
} from '../types/framework';
import { StatusBadge } from './StatusBadge';

const QUIZ_SECTIONS: QuizSectionName[] = [
  'Growth Factors',
  'Employee Roles',
  'Management Actions',
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function getSectionHex(section: QuizSectionName): string {
  if (section === 'Growth Factors') return SECTION_COLORS.growthFactors;
  if (section === 'Employee Roles') return SECTION_COLORS.employeeRoles;
  return SECTION_COLORS.managementActions;
}

function shuffleOptions(rawOptions: string[]): ShuffledOption[] {
  const tagged: ShuffledOption[] = rawOptions.map((text, index) => ({
    text,
    isCorrect: index === 0,
  }));
  for (let i = tagged.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return tagged;
}

function prepareSingleQuestion(raw: RawQuizQuestion): PreparedQuizQuestion {
  return {
    id: raw.id,
    section: raw.section,
    question: raw.question,
    options: shuffleOptions(raw.options),
    explanation: raw.explanation,
  };
}

interface AnswerRecord {
  questionId: string;
  section: QuizSectionName;
  isCorrect: boolean;
}

export function QuizPage() {
  const [rawQuestions, setRawQuestions] = useState<RawQuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeQuestion, setActiveQuestion] =
    useState<PreparedQuizQuestion | null>(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(
    null,
  );
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/questions.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Could not load questions.json (${response.status})`);
      }
      const data = (await response.json()) as RawQuizQuestion[];
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('questions.json contains no quiz questions.');
      }
      setRawQuestions(data);
      setCurrentIndex(0);
      setActiveQuestion(prepareSingleQuestion(data[0]));
      setSelectedOptionIndex(null);
      setAnswers([]);
      setFinished(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load quiz questions from questions.json.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  const handleSelectOption = (optionIndex: number) => {
    if (!activeQuestion || selectedOptionIndex !== null) return;
    const chosen = activeQuestion.options[optionIndex];
    setSelectedOptionIndex(optionIndex);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: activeQuestion.id,
        section: activeQuestion.section,
        isCorrect: chosen.isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= rawQuestions.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex(nextIndex);
    setActiveQuestion(prepareSingleQuestion(rawQuestions[nextIndex]));
    setSelectedOptionIndex(null);
  };

  const handleRestart = () => {
    if (rawQuestions.length === 0) {
      void loadQuestions();
      return;
    }
    setCurrentIndex(0);
    setActiveQuestion(prepareSingleQuestion(rawQuestions[0]));
    setSelectedOptionIndex(null);
    setAnswers([]);
    setFinished(false);
  };

  const totalQuestions = rawQuestions.length;
  const totalCorrect = answers.filter((item) => item.isCorrect).length;
  const scorePct =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const progressPct =
    totalQuestions > 0
      ? Math.round(
          ((finished
            ? totalQuestions
            : currentIndex + (selectedOptionIndex !== null ? 1 : 0)) /
            totalQuestions) *
            100,
        )
      : 0;

  const overallStatus =
    scorePct >= 80
      ? ('Strong' as const)
      : scorePct >= 50
        ? ('Needs attention' as const)
        : ('Weak' as const);

  return (
    <div>
      <section className="w-full border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-sm font-medium text-slate-300">
            Self-Check Assessment · Loaded from questions.json
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Quiz
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            One question at a time with freshly shuffled options on every load,
            instant Green/Red feedback with explanations, and a score breakdown
            by section.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {loading && (
          <div
            className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center"
            role="status"
          >
            <p className="text-base font-medium text-slate-800">
              Loading questions from questions.json…
            </p>
          </div>
        )}

        {!loading && error && (
          <div
            className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-950"
            role="alert"
          >
            <StatusBadge status="Weak" size="sm" />
            <h2 className="mt-3 text-xl font-bold">Could not start quiz</h2>
            <p className="mt-1 text-base">{error}</p>
            <button
              type="button"
              onClick={() => void loadQuestions()}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try again
            </button>
          </div>
        )}

        {!loading && !error && !finished && activeQuestion && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-800">
              <span className="tabular-nums">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span className="font-mono text-slate-600 tabular-nums">
                Score so far: {totalCorrect} / {answers.length}
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={currentIndex + (selectedOptionIndex !== null ? 1 : 0)}
              aria-valuemin={0}
              aria-valuemax={totalQuestions}
              className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: getSectionHex(activeQuestion.section),
                }}
              />
            </div>

            <article className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <p
                className="text-sm font-semibold"
                style={{ color: getSectionHex(activeQuestion.section) }}
              >
                Section: {activeQuestion.section}
              </p>

              <h2 className="mt-2 text-xl font-bold leading-snug text-slate-950 sm:text-2xl">
                {activeQuestion.question}
              </h2>

              <div className="mt-6 space-y-3">
                {activeQuestion.options.map((option, index) => {
                  const answered = selectedOptionIndex !== null;
                  const isSelected = selectedOptionIndex === index;
                  const isRight = option.isCorrect;

                  let containerStyle =
                    'border-slate-300 bg-white text-slate-900 hover:border-slate-500 hover:bg-slate-50';
                  let markerLabel = '';

                  if (answered) {
                    if (isRight) {
                      containerStyle =
                        'border-[#16A34A] bg-[#F0FDF4] text-[#14532D]';
                      markerLabel = isSelected ? 'Correct' : 'Correct answer';
                    } else if (isSelected) {
                      containerStyle =
                        'border-[#DC2626] bg-[#FEF2F2] text-[#7F1D1D]';
                      markerLabel = 'Incorrect';
                    } else {
                      containerStyle =
                        'border-slate-200 bg-slate-50 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${activeQuestion.id}-${index}-${option.text}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(index)}
                      className={`flex min-h-[56px] w-full items-start gap-3.5 rounded-lg border-2 px-4 py-3.5 text-left text-base font-medium transition-colors ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      } ${containerStyle}`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-current text-xs font-bold"
                      >
                        {OPTION_LETTERS[index] ?? index + 1}
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {option.text}
                      </span>
                      {markerLabel && (
                        <span className="shrink-0 self-center text-xs font-bold whitespace-nowrap">
                          {markerLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOptionIndex !== null && (
                <div
                  aria-live="polite"
                  className="mt-6 rounded-lg border-2 p-5"
                  style={
                    activeQuestion.options[selectedOptionIndex].isCorrect
                      ? {
                          borderColor: '#16A34A',
                          backgroundColor: '#F0FDF4',
                          color: '#14532D',
                        }
                      : {
                          borderColor: '#DC2626',
                          backgroundColor: '#FEF2F2',
                          color: '#7F1D1D',
                        }
                  }
                >
                  <div className="flex items-center gap-2 font-bold">
                    {activeQuestion.options[selectedOptionIndex].isCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#16A34A]"
                          aria-hidden="true"
                        />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-5 w-5 shrink-0 text-[#DC2626]"
                          aria-hidden="true"
                        />
                        <span>Incorrect</span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-slate-900">
                    {activeQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Restart
                </button>

                {selectedOptionIndex !== null && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    <span>
                      {currentIndex + 1 === totalQuestions
                        ? 'View results'
                        : 'Next question'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {!loading && !error && finished && (
          <div className="space-y-8">
            <section
              aria-labelledby="results-heading"
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Final Score
                  </p>
                  <h2
                    id="results-heading"
                    className="mt-1 text-3xl font-bold text-slate-950 tabular-nums sm:text-4xl"
                  >
                    {totalCorrect} / {totalQuestions} ({scorePct}%)
                  </h2>
                </div>
                <StatusBadge status={overallStatus} />
              </div>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
                {scorePct >= 80
                  ? 'Strong grasp of the growth factors, employee roles, management actions, and status rules.'
                  : scorePct >= 50
                    ? 'Solid progress. Review the sections marked Needs attention or Weak below before trying again.'
                    : 'A helpful baseline. Revisit the framework pages and restart the quiz to practise with freshly shuffled options.'}
              </p>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="text-xl font-bold text-slate-950">
                  Per-Section Score Summary
                </h3>

                <div className="mt-5 space-y-5">
                  {QUIZ_SECTIONS.map((sectionName) => {
                    const sectionAnswers = answers.filter(
                      (item) => item.section === sectionName,
                    );
                    const sectionTotal = sectionAnswers.length;
                    const sectionCorrect = sectionAnswers.filter(
                      (item) => item.isCorrect,
                    ).length;
                    const sectionPct =
                      sectionTotal > 0
                        ? Math.round((sectionCorrect / sectionTotal) * 100)
                        : 0;
                    const sectionStatus =
                      sectionPct >= 80
                        ? ('Strong' as const)
                        : sectionPct >= 50
                          ? ('Needs attention' as const)
                          : ('Weak' as const);
                    const hex = getSectionHex(sectionName);

                    return (
                      <div
                        key={sectionName}
                        className="rounded-lg border border-slate-200 p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="h-3.5 w-3.5 rounded-sm"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="text-base font-bold text-slate-950">
                              {sectionName}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                              {sectionCorrect} / {sectionTotal} ({sectionPct}%)
                            </span>
                            <StatusBadge status={sectionStatus} size="sm" />
                          </div>
                        </div>

                        <div
                          aria-hidden="true"
                          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${sectionPct}%`,
                              backgroundColor:
                                sectionStatus === 'Strong'
                                  ? '#16A34A'
                                  : sectionStatus === 'Needs attention'
                                    ? '#F59E0B'
                                    : '#DC2626',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-base font-semibold text-white hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Restart Quiz
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
