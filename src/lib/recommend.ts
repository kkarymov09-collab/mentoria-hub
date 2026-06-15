import { Course, Direction, Opportunity, Profile } from './types';

// Простая теговая логика рекомендаций: совпадение направлений с интересами
// ученика + бонус за подходящий класс. Имитирует «ML-рекомендацию» Hero's Journey.

function directionScore(direction: Direction, interests: Direction[]): number {
  return interests.includes(direction) ? 2 : 0;
}

export function recommendCourses(courses: Course[], profile: Profile | null): Course[] {
  if (!profile) return courses;
  return [...courses]
    .map((c) => ({ c, score: directionScore(c.direction, profile.interests) }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.c);
}

export function recommendOpportunities(
  opportunities: Opportunity[],
  profile: Profile | null
): Opportunity[] {
  if (!profile) return opportunities;
  return [...opportunities]
    .map((o) => {
      let score = directionScore(o.direction, profile.interests);
      if (o.grades.includes(profile.grade)) score += 1;
      return { o, score };
    })
    .filter((x) => x.o.grades.includes(profile.grade)) // только по возрасту
    .sort((a, b) => b.score - a.score)
    .map((x) => x.o);
}

export function topRecommendations<T>(items: T[], n: number): T[] {
  return items.slice(0, n);
}
