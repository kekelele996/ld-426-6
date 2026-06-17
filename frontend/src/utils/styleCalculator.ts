import { DecorStyle, QuizOption, StyleProfile, InspirationImage } from '../types';

export enum MatchLevel {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low'
}

export interface StyleMatchResult {
  score: number;
  level: MatchLevel;
  label: string;
}

export function calculateStyleProfile(userId: string, answers: QuizOption[]): StyleProfile {
  const scores = Object.values(DecorStyle).reduce((acc, style) => ({ ...acc, [style]: 0 }), {} as Record<DecorStyle, number>);
  answers.forEach((answer) => {
    Object.entries(answer.weights).forEach(([style, value]) => {
      scores[style as DecorStyle] += value ?? 0;
    });
  });
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]) as [DecorStyle, number][];
  const max = Math.max(1, sorted[0][1]);
  const normalized = Object.fromEntries(Object.entries(scores).map(([style, score]) => [style, Math.round((score / max) * 100)])) as Record<DecorStyle, number>;
  return {
    userId,
    scores: normalized,
    primaryStyle: sorted[0][0],
    secondaryStyle: sorted[1][0],
    testedAt: new Date().toISOString(),
    completed: true
  };
}

export function calculateImageMatch(image: InspirationImage, profile: StyleProfile): StyleMatchResult {
  const score = profile.scores[image.style] ?? 0;
  let level: MatchLevel;
  let label: string;
  if (score >= 70) {
    level = MatchLevel.High;
    label = '高度契合';
  } else if (score >= 40) {
    level = MatchLevel.Medium;
    label = '中等契合';
  } else {
    level = MatchLevel.Low;
    label = '低契合度';
  }
  return { score, level, label };
}

export function sortImagesByMatch(images: InspirationImage[], profile: StyleProfile): InspirationImage[] {
  return [...images].sort((a, b) => {
    const scoreA = profile.scores[a.style] ?? 0;
    const scoreB = profile.scores[b.style] ?? 0;
    return scoreB - scoreA;
  });
}
