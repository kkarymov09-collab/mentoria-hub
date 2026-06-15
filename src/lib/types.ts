// ─── Mentoria Hub — доменные типы ───────────────────────────────────────────

export type Direction =
  | 'STEM'
  | 'Бизнес'
  | 'Финансы'
  | 'Программирование'
  | 'Наука'
  | 'Социальное влияние'
  | 'Языки'
  | 'Поступление';

export type OpportunityCategory =
  | 'Олимпиада'
  | 'Хакатон'
  | 'Стипендия'
  | 'Летняя школа'
  | 'Стажировка'
  | 'Конкурс'
  | 'Исследование'
  | 'Волонтёрство';

export type Format = 'Онлайн' | 'Офлайн' | 'Гибрид';

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  direction: Direction;
  format: Format;
  deadline: string; // ISO date
  grades: number[]; // подходящие классы 8..11
  description: string;
  requirements: string[];
  applyUrl: string;
}

export type CourseLevel = 'Начальный' | 'Средний' | 'Продвинутый';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  duration: string; // напр. "12 мин"
  videoUrl: string; // плейсхолдер
  content: string; // markdown-ish текст
  materials: { label: string; url: string }[];
  quiz: QuizQuestion[];
  xp: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  direction: Direction;
  level: CourseLevel;
  emoji: string;
  tags: string[];
  lessons: Lesson[];
}

export interface HeroArchetype {
  id: string;
  name: string;
  tagline: string;
  emoji: string;
  directions: Direction[]; // к чему тяготеет — для рекомендаций
  perk: string;
}

export interface RoadmapStep {
  grade: number; // 9..12
  title: string;
  items: string[];
}

// ─── Состояние ученика (хранится в localStorage) ────────────────────────────

export interface Enrollment {
  courseId: string;
  completedLessonIds: string[];
  startedAt: string;
}

export interface Profile {
  name: string;
  grade: number; // 8..11
  interests: Direction[];
  goal: string;
  heroId: string; // HeroArchetype.id
  xp: number;
  onboarded: boolean;
}

export interface AppState {
  profile: Profile | null;
  enrollments: Enrollment[];
  savedOpportunityIds: string[];
  appliedOpportunityIds: string[];
  // админ-добавленный контент поверх сидов
  customCourses: Course[];
  customOpportunities: Opportunity[];
}
