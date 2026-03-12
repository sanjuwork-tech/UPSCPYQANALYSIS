'use client';

import { subjectNames } from '@/data/analysisData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AnalyticsDashboardProps {
  cognitiveSkills: { skill: string; count: number; percentage: number }[];
  trapPatternData: { type: string; count: number }[];
  subTopics: { topic: string; count: number }[];
  selectedTopicSubject: string;
  onTopicSubjectChange: (subject: string) => void;
}

export default function AnalyticsDashboard({
  cognitiveSkills,
  trapPatternData,
  subTopics,
  selectedTopicSubject,
  onTopicSubjectChange,
}: AnalyticsDashboardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cognitive Skill Map */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">🧠</span>
          What Does UPSC Test?
        </h3>
        <p className="text-xs text-slate-500 mb-4">Cognitive Skill Map</p>
        <div className="space-y-3">
          {cognitiveSkills.map((item, index) => (
            <div key={item.skill}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-700 font-medium">{item.skill}</span>
                <span className="text-slate-500">
                  {item.count} ({item.percentage}%)
                </span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor:
                      index === 0
                        ? '#3B82F6'
                        : index === 1
                          ? '#10B981'
                          : index === 2
                            ? '#F59E0B'
                            : index === 3
                              ? '#8B5CF6'
                              : '#EC4899',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Language Trap Patterns */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">⚠️</span>
          Language Trap Patterns
        </h3>
        <p className="text-xs text-slate-500 mb-4">Distribution of trap types in questions</p>
        {trapPatternData.length > 0 ? (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trapPatternData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis
                  type="category"
                  dataKey="type"
                  tick={{ fontSize: 10, fill: '#475569' }}
                  width={100}
                  tickFormatter={(value) => (value.length > 15 ? value.substring(0, 15) + '...' : value)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E293B',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {trapPatternData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'][index % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-48 flex items-center justify-center text-slate-400 text-sm">No trap patterns detected</div>
        )}
      </div>

      {/* Key Sub-Topics Tested */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">📚</span>
          Key Sub-Topics Tested
        </h3>
        <div className="mb-4">
          <select
            value={selectedTopicSubject}
            onChange={(e) => onTopicSubjectChange(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
          >
            {Object.entries(subjectNames).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          {subTopics.length > 0 ? (
            subTopics.map((item, index) => (
              <div key={item.topic} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index < 3 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm text-slate-700 truncate max-w-[150px]" title={item.topic}>
                    {item.topic}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${index < 3 ? 'text-blue-600' : 'text-slate-500'}`}>
                  {item.count} Q
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-slate-400 text-sm">No sub-topics found for this subject</div>
          )}
        </div>
      </div>
    </div>
  );
}
