'use client';

import { subjectColors, subjectNames } from '@/data/analysisData';
import type { Question, QuestionWithYear } from '@/lib/pyq-analytics';

interface PYQTableProps {
  displayQuestions: (Question | QuestionWithYear)[];
  isCrossYearSearch: boolean;
  selectedYear: number;
  expandedRows: Set<string>;
  onToggleRow: (key: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
}

export default function PYQTable({
  displayQuestions,
  isCrossYearSearch,
  selectedYear,
  expandedRows,
  onToggleRow,
  onExpandAll,
  onCollapseAll,
}: PYQTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Table toolbar */}
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <span className="text-sm text-slate-600">
          {isCrossYearSearch ? (
            <span className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Cross-Year Search
              </span>
              Showing {displayQuestions.length} questions from all years
            </span>
          ) : (
            `Showing ${displayQuestions.length} questions`
          )}
        </span>
        <div className="flex items-center gap-2">
          <button onClick={onExpandAll} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Expand All
          </button>
          <span className="text-slate-300">|</span>
          <button onClick={onCollapseAll} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Collapse All
          </button>
        </div>
      </div>

      {/* Sticky-header scrollable container (4.3) */}
      <div className="max-h-[70vh] overflow-y-auto overflow-x-auto">
        <table className="w-full">
          <thead className="sticky top-0 z-10">
            <tr className="bg-slate-50 border-b border-slate-200">
              {isCrossYearSearch && (
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-16">Year</th>
              )}
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-14">Q.No</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider w-44">Theme</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider min-w-[200px]">Why Asked</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider min-w-[200px]">Language Trap</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider min-w-[280px]">Logical Diagnosis</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider w-14">Ans</th>
              <th className="px-2 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider w-12">More</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayQuestions.map((q, index) => {
              const year = isCrossYearSearch ? (q as QuestionWithYear).year : selectedYear;
              const rowKey = `${year}-${q.q}`;
              const isExpanded = expandedRows.has(rowKey);
              return (
                <tr
                  key={rowKey}
                  className={`hover:bg-slate-50 transition-colors ${
                    q.ans === 'X' ? 'bg-red-50' : index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'
                  }`}
                >
                  {isCrossYearSearch && (
                    <td className="px-4 py-3 align-top">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                        {year}
                      </span>
                    </td>
                  )}
                  <td className="px-4 py-3 align-top">
                    <span className={`font-bold text-sm ${q.ans === 'X' ? 'text-red-600' : 'text-slate-700'}`}>
                      {q.ans === 'X' ? `${q.q}*` : q.q}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
                        style={{ backgroundColor: subjectColors[q.subject] }}
                      />
                      <span className="text-sm text-slate-700 font-medium">{q.theme}</span>
                    </div>
                  </td>
                  {/* Why Asked — with smooth expand/collapse (4.4) */}
                  <td className="px-4 py-3 align-top">
                    <div className="relative">
                      <div className={`text-sm text-slate-600 row-content ${isExpanded ? 'row-expanded' : ''} ${!isExpanded ? 'max-h-16 overflow-hidden' : ''}`}>
                        {q.whyAsked}
                      </div>
                      {!isExpanded && q.whyAsked && q.whyAsked.length > 100 && (
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                      )}
                    </div>
                  </td>
                  {/* Language Trap */}
                  <td className="px-4 py-3 align-top">
                    <div className="relative">
                      <div className={`text-sm text-amber-700 bg-amber-50 px-2 py-1 rounded row-content ${isExpanded ? 'row-expanded' : ''} ${!isExpanded ? 'max-h-16 overflow-hidden' : ''}`}>
                        {q.language}
                      </div>
                      {!isExpanded && q.language && q.language.length > 100 && (
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-50 to-transparent pointer-events-none" />
                      )}
                    </div>
                  </td>
                  {/* Logical Diagnosis */}
                  <td className="px-4 py-3 align-top">
                    <div className="relative">
                      <div className={`text-sm text-slate-600 row-content ${isExpanded ? 'row-expanded' : ''} ${!isExpanded ? 'max-h-24 overflow-hidden' : ''}`}>
                        {q.diagnosis}
                      </div>
                      {!isExpanded && q.diagnosis && q.diagnosis.length > 150 && (
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center align-top">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                        q.ans === 'X'
                          ? 'bg-red-100 text-red-600'
                          : q.ans.length > 1
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {q.ans}
                    </span>
                  </td>
                  {/* Expand/collapse chevron (4.8) */}
                  <td className="px-2 py-3 text-center align-top">
                    <button
                      onClick={() => onToggleRow(rowKey)}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-all ${
                        isExpanded
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'bg-slate-100 hover:bg-blue-100 text-slate-600 hover:text-blue-600'
                      }`}
                      title={isExpanded ? 'Click to collapse' : 'Click to expand'}
                    >
                      <svg
                        className={`w-4 h-4 chevron-icon ${isExpanded ? 'rotated' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {displayQuestions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">
            {isCrossYearSearch
              ? 'No questions found matching your search across all years.'
              : 'No questions found matching your criteria.'}
          </p>
        </div>
      )}
    </div>
  );
}
