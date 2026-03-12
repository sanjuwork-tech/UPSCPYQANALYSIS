'use client';

import { subjectColors } from '@/data/analysisData';
import { subjectIcons } from '@/lib/pyq-analytics';

interface SubjectStatCardsProps {
  currentStats: Record<string, number>;
  selectedSubject: string;
  onSelectSubject: (subject: string) => void;
}

export default function SubjectStatCards({
  currentStats,
  selectedSubject,
  onSelectSubject,
}: SubjectStatCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
      {Object.entries(currentStats).map(([subject, count]) => (
        <div
          key={subject}
          onClick={() => onSelectSubject(selectedSubject === subject ? 'all' : subject)}
          className={`stat-card bg-white rounded-xl p-4 shadow-sm border-2 transition-all cursor-pointer hover:shadow-md ${
            selectedSubject === subject ? 'border-blue-500 ring-2 ring-blue-200' : 'border-transparent'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{subjectIcons[subject]}</span>
            <span className="text-xs font-medium text-slate-500 uppercase">
              {subject === 'currentAffairs' ? 'Current' : subject}
            </span>
          </div>
          <div className="text-2xl font-bold text-slate-800">{count}</div>
          <div
            className="h-1 mt-2 rounded-full"
            style={{ backgroundColor: subjectColors[subject] }}
          />
        </div>
      ))}
    </div>
  );
}
