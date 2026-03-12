'use client';

import { subjectNames } from '@/data/analysisData';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSubject: string;
  onSubjectChange: (subject: string) => void;
  onReset: () => void;
  isCrossYearSearch: boolean;
}

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  selectedSubject,
  onSubjectChange,
  onReset,
  isCrossYearSearch,
}: SearchFilterBarProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search input with magnifying glass icon (4.1) */}
        <div className="flex-1 relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by theme, diagnosis, or keywords..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={selectedSubject}
            onChange={(e) => onSubjectChange(e.target.value)}
            className="px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
          >
            <option value="all">All Subjects</option>
            {Object.entries(subjectNames).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
          <button
            onClick={onReset}
            className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            {isCrossYearSearch ? 'Clear Search' : 'Reset'}
          </button>
        </div>
      </div>

      {/* Active Filter Badges (4.6) */}
      {(selectedSubject !== 'all' || searchQuery.trim()) && (
        <div className="flex flex-wrap items-center gap-2 mt-3">
          {selectedSubject !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
              {subjectNames[selectedSubject] || selectedSubject}
              <button
                onClick={() => onSubjectChange('all')}
                className="hover:text-blue-900 font-bold text-sm leading-none"
                aria-label="Clear subject filter"
              >
                ✕
              </button>
            </span>
          )}
          {searchQuery.trim() && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
              &quot;{searchQuery.length > 20 ? searchQuery.substring(0, 20) + '…' : searchQuery}&quot;
              <button
                onClick={() => onSearchChange('')}
                className="hover:text-purple-900 font-bold text-sm leading-none"
                aria-label="Clear search"
              >
                ✕
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
