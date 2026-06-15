'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
  useCallback,
} from 'react';
import { AppState, Course, Enrollment, Opportunity, Profile } from '@/lib/types';
import { COURSES, OPPORTUNITIES, HEROES } from '@/lib/seed';

const STORAGE_KEY = 'mentoria-hub-state';

const EMPTY: AppState = {
  profile: null,
  enrollments: [],
  savedOpportunityIds: [],
  appliedOpportunityIds: [],
  customCourses: [],
  customOpportunities: [],
};

interface AppCtx {
  ready: boolean;
  state: AppState;
  allCourses: Course[];
  allOpportunities: Opportunity[];
  // profile / onboarding
  saveProfile: (p: Profile) => void;
  resetAll: () => void;
  // courses
  isEnrolled: (courseId: string) => boolean;
  getEnrollment: (courseId: string) => Enrollment | undefined;
  courseProgress: (courseId: string) => number; // 0..100
  enroll: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string, xp: number, direction: string) => void;
  // opportunities
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  applyOpportunity: (id: string) => void;
  hasApplied: (id: string) => boolean;
  // admin
  addCourse: (c: Course) => void;
  deleteCourse: (id: string) => void;
  addOpportunity: (o: Opportunity) => void;
  deleteOpportunity: (id: string) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...EMPTY, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: AppState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const allCourses = useMemo(() => [...COURSES, ...state.customCourses], [state.customCourses]);
  const allOpportunities = useMemo(
    () => [...OPPORTUNITIES, ...state.customOpportunities],
    [state.customOpportunities]
  );

  const saveProfile = useCallback(
    (p: Profile) => persist({ ...state, profile: p }),
    [persist, state]
  );

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(EMPTY);
  }, []);

  const getEnrollment = useCallback(
    (courseId: string) => state.enrollments.find((e) => e.courseId === courseId),
    [state.enrollments]
  );
  const isEnrolled = useCallback((courseId: string) => !!getEnrollment(courseId), [getEnrollment]);

  const courseProgress = useCallback(
    (courseId: string) => {
      const course = allCourses.find((c) => c.id === courseId);
      const enr = getEnrollment(courseId);
      if (!course || !enr || course.lessons.length === 0) return 0;
      return Math.round((enr.completedLessonIds.length / course.lessons.length) * 100);
    },
    [allCourses, getEnrollment]
  );

  const enroll = useCallback(
    (courseId: string) => {
      if (state.enrollments.some((e) => e.courseId === courseId)) return;
      persist({
        ...state,
        enrollments: [
          ...state.enrollments,
          { courseId, completedLessonIds: [], startedAt: new Date().toISOString() },
        ],
      });
    },
    [persist, state]
  );

  const completeLesson = useCallback(
    (courseId: string, lessonId: string, xp: number, direction: string) => {
      let enrollments = state.enrollments;
      let enr = enrollments.find((e) => e.courseId === courseId);
      if (!enr) {
        enr = { courseId, completedLessonIds: [], startedAt: new Date().toISOString() };
        enrollments = [...enrollments, enr];
      }
      if (enr.completedLessonIds.includes(lessonId)) return; // уже пройден, XP не дублируем

      // бонус-перк героя: +10% если направление совпадает
      let gained = xp;
      const hero = HEROES.find((h) => h.id === state.profile?.heroId);
      if (hero && hero.directions.includes(direction as never)) {
        gained = Math.round(xp * 1.1);
      }

      const nextEnrollments = enrollments.map((e) =>
        e.courseId === courseId
          ? { ...e, completedLessonIds: [...e.completedLessonIds, lessonId] }
          : e
      );
      persist({
        ...state,
        enrollments: nextEnrollments,
        profile: state.profile ? { ...state.profile, xp: state.profile.xp + gained } : state.profile,
      });
    },
    [persist, state]
  );

  const toggleSave = useCallback(
    (id: string) => {
      const has = state.savedOpportunityIds.includes(id);
      persist({
        ...state,
        savedOpportunityIds: has
          ? state.savedOpportunityIds.filter((x) => x !== id)
          : [...state.savedOpportunityIds, id],
      });
    },
    [persist, state]
  );
  const isSaved = useCallback(
    (id: string) => state.savedOpportunityIds.includes(id),
    [state.savedOpportunityIds]
  );

  const applyOpportunity = useCallback(
    (id: string) => {
      if (state.appliedOpportunityIds.includes(id)) return;
      persist({ ...state, appliedOpportunityIds: [...state.appliedOpportunityIds, id] });
    },
    [persist, state]
  );
  const hasApplied = useCallback(
    (id: string) => state.appliedOpportunityIds.includes(id),
    [state.appliedOpportunityIds]
  );

  // ── admin ──
  const addCourse = useCallback(
    (c: Course) => persist({ ...state, customCourses: [...state.customCourses, c] }),
    [persist, state]
  );
  const deleteCourse = useCallback(
    (id: string) =>
      persist({ ...state, customCourses: state.customCourses.filter((c) => c.id !== id) }),
    [persist, state]
  );
  const addOpportunity = useCallback(
    (o: Opportunity) =>
      persist({ ...state, customOpportunities: [...state.customOpportunities, o] }),
    [persist, state]
  );
  const deleteOpportunity = useCallback(
    (id: string) =>
      persist({
        ...state,
        customOpportunities: state.customOpportunities.filter((o) => o.id !== id),
      }),
    [persist, state]
  );

  const value: AppCtx = {
    ready,
    state,
    allCourses,
    allOpportunities,
    saveProfile,
    resetAll,
    isEnrolled,
    getEnrollment,
    courseProgress,
    enroll,
    completeLesson,
    toggleSave,
    isSaved,
    applyOpportunity,
    hasApplied,
    addCourse,
    deleteCourse,
    addOpportunity,
    deleteOpportunity,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
