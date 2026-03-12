'use client';

import { useState, useMemo } from 'react';
import { analysisData, totalStatistics, subjectColors, subjectNames } from '../data/analysisData';
import {
  yearQuestions,
  yearSubjectCounts,
  yearsReverse,
  droppedQuestionNotes,
  classifyCognitiveSkills,
  classifyTrapPatterns,
  extractSubTopics,
  type QuestionWithYear,
} from '../lib/pyq-analytics';

import SubjectStatCards from '../components/SubjectStatCards';
import SearchFilterBar from '../components/SearchFilterBar';
import PYQTable from '../components/PYQTable';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

export default function Home() {
  const [selectedYear, setSelectedYear] = useState<number>(2025);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedTopicSubject, setSelectedTopicSubject] = useState<string>('polity');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  // Get questions for selected year
  const yearQuestionsList = yearQuestions[selectedYear] || [];

  // Cross-year search — search across all years when query is entered
  const crossYearResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: QuestionWithYear[] = [];

    for (let year = 2025; year >= 2014; year--) {
      const yearQs = yearQuestions[year] || [];
      yearQs.forEach((q) => {
        if (selectedSubject !== 'all' && q.subject !== selectedSubject) return;
        if (
          q.theme.toLowerCase().includes(query) ||
          q.whyAsked.toLowerCase().includes(query) ||
          q.language.toLowerCase().includes(query) ||
          q.diagnosis.toLowerCase().includes(query)
        ) {
          results.push({ ...q, year });
        }
      });
    }

    return results;
  }, [searchQuery, selectedSubject]);

  const isCrossYearSearch = searchQuery.trim().length > 0;

  // Filter questions for single year view
  const questions = yearQuestionsList.filter((q) => {
    if (selectedSubject !== 'all' && q.subject !== selectedSubject) return false;
    return true;
  });

  const displayQuestions = isCrossYearSearch ? crossYearResults : questions;

  // Current year data
  const currentYearData = analysisData.find((y) => y.year === selectedYear) || analysisData[0];
  const currentStats = yearSubjectCounts[selectedYear] || currentYearData.statistics;

  // Computed analytics
  const cognitiveSkills = useMemo(() => classifyCognitiveSkills(yearQuestionsList), [yearQuestionsList]);
  const trapPatternData = useMemo(() => classifyTrapPatterns(yearQuestionsList), [yearQuestionsList]);
  const subTopics = useMemo(() => extractSubTopics(yearQuestionsList, selectedTopicSubject), [yearQuestionsList, selectedTopicSubject]);

  // Dropped-question note for current year
  const droppedNote = droppedQuestionNotes[selectedYear];
  const yearSummaryText = droppedNote
    ? `${currentYearData.totalQuestions} Valid Questions (${droppedNote})`
    : `${currentYearData.totalQuestions} Questions • No Dropped Questions`;

  // Row expansion helpers
  const toggleRow = (key: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const expandAll = () => {
    const allKeys = new Set(
      displayQuestions.map((q) =>
        isCrossYearSearch ? `${(q as QuestionWithYear).year}-${q.q}` : `${selectedYear}-${q.q}`
      )
    );
    setExpandedRows(allKeys);
  };

  const collapseAll = () => setExpandedRows(new Set());

  const resetFilters = () => {
    setSelectedSubject('all');
    setSearchQuery('');
    setExpandedRows(new Set());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="/Logo cse.jpeg"
                alt="Approaches to CSE"
                className="h-12 w-auto rounded-lg shadow-md"
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                  UPSC Prelims PYQ Analysis
                </h1>
                <p className="text-slate-300 mt-1">
                  Comprehensive Pattern Analysis ({totalStatistics.yearRange}) • {totalStatistics.totalQuestions} Questions
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(Number(e.target.value));
                  setExpandedRows(new Set());
                }}
                className="bg-white border-2 border-blue-200 rounded-lg px-4 py-2 text-blue-800 font-bold focus:ring-2 focus:ring-blue-400 focus:outline-none cursor-pointer"
              >
                {yearsReverse.map((yearData) => (
                  <option key={yearData.year} value={yearData.year}>
                    {yearData.year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Statistics Overview */}
        <SubjectStatCards
          currentStats={currentStats}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
        />

        {/* Search and Filter Bar */}
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          onReset={resetFilters}
          isCrossYearSearch={isCrossYearSearch}
        />

        {/* Year Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                UPSC Prelims {selectedYear} Analysis
              </h2>
              <p className="text-slate-500 text-sm">{yearSummaryText}</p>
            </div>
            <a
              href={currentYearData.documentPath}
              className="download-btn inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download DOCX
            </a>
          </div>

          {/* Subject Distribution Bar */}
          <div className="h-8 rounded-lg overflow-hidden flex">
            {Object.entries(currentStats).map(([subject, count]) => (
              <div
                key={subject}
                className="h-full transition-all hover:opacity-80"
                style={{
                  width: `${(count / currentYearData.totalQuestions) * 100}%`,
                  backgroundColor: subjectColors[subject],
                }}
                title={`${subjectNames[subject]}: ${count} questions`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-500">
            {Object.entries(currentStats).map(([subject, count]) => (
              <span key={subject} className="flex items-center gap-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: subjectColors[subject] }}
                />
                {subjectNames[subject]}: {count}
              </span>
            ))}
          </div>
        </div>

        {/* Questions Table */}
        <PYQTable
          displayQuestions={displayQuestions}
          isCrossYearSearch={isCrossYearSearch}
          selectedYear={selectedYear}
          expandedRows={expandedRows}
          onToggleRow={toggleRow}
          onExpandAll={expandAll}
          onCollapseAll={collapseAll}
        />

        {/* Footer Summary */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-slate-400 text-sm">Total Questions Shown</p>
              <p className="text-2xl font-bold">{displayQuestions.length}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">{isCrossYearSearch ? 'Years Covered' : 'Year'}</p>
              <p className="text-2xl font-bold">
                {isCrossYearSearch
                  ? [...new Set(displayQuestions.map((q) => (q as QuestionWithYear).year))]
                      .sort((a, b) => b - a)
                      .join(', ')
                  : selectedYear}
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">{isCrossYearSearch ? 'Search Results' : 'Valid Questions'}</p>
              <p className="text-2xl font-bold">
                {isCrossYearSearch ? displayQuestions.length : currentYearData.totalQuestions}
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Subject Filter</p>
              <p className="text-2xl font-bold capitalize">
                {selectedSubject === 'all' ? 'All Subjects' : selectedSubject}
              </p>
            </div>
          </div>
        </div>

        {/* Deep Analysis Visualizations */}
        <AnalyticsDashboard
          cognitiveSkills={cognitiveSkills}
          trapPatternData={trapPatternData}
          subTopics={subTopics}
          selectedTopicSubject={selectedTopicSubject}
          onTopicSubjectChange={setSelectedTopicSubject}
        />
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src="/Logo cse.jpeg"
                alt="Approaches to CSE"
                className="h-10 w-auto rounded-lg opacity-90"
              />
              <div>
                <p className="font-semibold text-sm">Approaches to CSE</p>
                <p className="text-slate-400 text-xs">UPSC and Beyond</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-300 text-sm italic">
                &quot;We don&apos;t just prepare you for an exam. We prepare you for life.&quot;
              </p>
              <p className="text-slate-500 text-xs mt-1">
                शास्त्र (Shastra) × कौशल (Kaushal) — The Dual-Track Model
              </p>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-6 pt-4 flex flex-col md:flex-row items-center justify-between gap-2">
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} Approaches to CSE. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs">
              PYQ Analysis Dashboard • {totalStatistics.yearRange} • {totalStatistics.totalQuestions} Questions Analyzed
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
