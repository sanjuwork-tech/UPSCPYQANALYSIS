// UPSC PYQ Analytics Utility Module
// Extracted from page.tsx for clean architecture

import { questions2014 } from '../data/questions2014';
import { questions2015 } from '../data/questions2015';
import { questions2016 } from '../data/questions2016';
import { questions2017 } from '../data/questions2017';
import { questions2018 } from '../data/questions2018';
import { questions2019 } from '../data/questions2019';
import { questions2020 } from '../data/questions2020';
import { questions2021 } from '../data/questions2021';
import { questions2022 } from '../data/questions2022';
import { questions2023 } from '../data/questions2023';
import { questions2024 } from '../data/questions2024';
import { questions2025 } from '../data/questions2025';
import { analysisData } from '../data/analysisData';

// ─── Types ───────────────────────────────────────────────────────────
export interface Question {
  q: number;
  theme: string;
  whyAsked: string;
  language: string;
  diagnosis: string;
  ans: string;
  subject: string;
}

export interface QuestionWithYear extends Question {
  year: number;
}

// ─── Constants ───────────────────────────────────────────────────────

// Year → questions mapping
export const yearQuestions: Record<number, Question[]> = {
  2014: questions2014,
  2015: questions2015,
  2016: questions2016,
  2017: questions2017,
  2018: questions2018,
  2019: questions2019,
  2020: questions2020,
  2021: questions2021,
  2022: questions2022,
  2023: questions2023,
  2024: questions2024,
  2025: questions2025,
};

// Year → subject count mapping (derived from analysisData)
export const yearSubjectCounts: Record<number, Record<string, number>> = Object.fromEntries(
  analysisData.map((y) => [y.year, y.statistics])
);

// Years in reverse chronological order for dropdown
export const yearsReverse = [...analysisData].sort((a, b) => b.year - a.year);

// Subject emoji icons
export const subjectIcons: Record<string, string> = {
  polity: '⚖️',
  economy: '💰',
  geography: '🌍',
  history: '📜',
  environment: '🌿',
  science: '🔬',
  currentAffairs: '📰',
  international: '🌐',
};

// Dropped-question notes per year
export const droppedQuestionNotes: Record<number, string> = {
  2020: 'Q.27 & Q.52 Dropped',
  2021: 'Q.80 Dropped',
};

// ─── Cognitive Skill Keywords ────────────────────────────────────────
const cognitiveSkillKeywords: Record<string, string[]> = {
  'Factual Recall': ['identify', 'list', 'name', 'state', 'recall', 'recognize', 'mention', 'count', 'number'],
  'Conceptual Understanding': ['explain', 'describe', 'define', 'distinguish', 'differentiate', 'compare', 'clarify', 'decode', 'understand', 'traces'],
  'Analytical Reasoning': ['analyze', 'examine', 'evaluate', 'assess', 'determine', 'interpret', 'relate', 'maps', 'links', 'explores', 'probes', 'examines', 'tests'],
  'Application & Linking': ['apply', 'connect', 'link', 'relate', 'implement', 'use', 'demonstrates', 'highlights', 'identifies gaps', 'contextualize'],
  'Current Affairs Integration': ['current', 'recent', 'news', 'scheme', 'initiative', 'policy', 'government', 'latest', 'contemporary', 'modern'],
};

// Trap pattern keywords
const trapPatternKeywords: Record<string, string[]> = {
  'Absolute/Extreme Claims': ['always', 'never', 'all', 'only', 'entire', 'completely', 'first time in history', 'every', 'none', 'must', 'cannot', 'impossible'],
  'Misattribution': ['wrong body', 'not under', 'not by', 'incorrectly attributed', 'actually by', 'not a function', 'not established'],
  'Scope Confusion': ['both statements', 'either', 'neither', 'not limited to', 'extends to', 'applies only', 'restricted to'],
  'Factual Inversion': ['instead of', 'rather than', 'opposite', 'conversely', 'actually', 'in reality', 'not true'],
  'Partial Truth': ['partially correct', 'not entirely', 'some cases', 'under certain', 'exception', 'condition', 'provided that'],
};

// ─── Analytics Functions ─────────────────────────────────────────────

/** Classify questions by cognitive skill type based on whyAsked field */
export function classifyCognitiveSkills(questions: Question[]): { skill: string; count: number; percentage: number }[] {
  const skillCounts: Record<string, number> = {
    'Factual Recall': 0,
    'Conceptual Understanding': 0,
    'Analytical Reasoning': 0,
    'Application & Linking': 0,
    'Current Affairs Integration': 0,
  };

  questions.forEach((q) => {
    const whyAskedLower = q.whyAsked.toLowerCase();
    let classified = false;

    for (const [skill, keywords] of Object.entries(cognitiveSkillKeywords)) {
      if (keywords.some((keyword) => whyAskedLower.includes(keyword))) {
        skillCounts[skill]++;
        classified = true;
        break;
      }
    }

    if (!classified) {
      skillCounts['Conceptual Understanding']++;
    }
  });

  const total = questions.length || 1;
  return Object.entries(skillCounts)
    .map(([skill, count]) => ({
      skill,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

/** Classify questions by language trap pattern type */
export function classifyTrapPatterns(questions: Question[]): { type: string; count: number }[] {
  const trapCounts: Record<string, number> = {
    'Absolute/Extreme Claims': 0,
    'Misattribution': 0,
    'Scope Confusion': 0,
    'Factual Inversion': 0,
    'Partial Truth': 0,
  };

  questions.forEach((q) => {
    const languageLower = q.language.toLowerCase();

    for (const [type, keywords] of Object.entries(trapPatternKeywords)) {
      if (keywords.some((keyword) => languageLower.includes(keyword))) {
        trapCounts[type]++;
      }
    }
  });

  return Object.entries(trapCounts)
    .map(([type, count]) => ({ type, count }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count);
}

/** Extract and rank sub-topics from the theme field */
export function extractSubTopics(questions: Question[], subject: string): { topic: string; count: number }[] {
  const topicCounts: Record<string, number> = {};

  const filteredQuestions = subject === 'all' ? questions : questions.filter((q) => q.subject === subject);

  filteredQuestions.forEach((q) => {
    const themeParts = q.theme.split(' - ');
    if (themeParts.length > 1) {
      const subTopic = themeParts[1].trim();
      topicCounts[subTopic] = (topicCounts[subTopic] || 0) + 1;
    } else {
      topicCounts[q.theme] = (topicCounts[q.theme] || 0) + 1;
    }
  });

  return Object.entries(topicCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}
