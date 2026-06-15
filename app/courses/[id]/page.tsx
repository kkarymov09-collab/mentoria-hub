'use client';

import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, Play, Lock, BookOpen, Award, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function CourseDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { allCourses, isEnrolled, enroll, getEnrollment, courseProgress } = useApp();
  const course = allCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '4rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>Курс не найден.</p>
        <Link href="/courses" className="btn btn-ghost" style={{ textDecoration: 'none' }}>К курсам</Link>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const enr = getEnrollment(course.id);
  const progress = courseProgress(course.id);
  const totalXp = course.lessons.reduce((s, l) => s + l.xp, 0);
  const done = progress === 100;

  const handleStart = () => {
    if (!enrolled) enroll(course.id);
    const next = course.lessons.find((l) => !enr?.completedLessonIds.includes(l.id)) ?? course.lessons[0];
    router.push(`/courses/${course.id}/${next.id}`);
  };

  return (
    <div className="fade-in">
      <Link href="/courses" style={{ textDecoration: 'none', color: 'var(--text-sub)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
        <ArrowLeft size={16} /> Все курсы
      </Link>

      {/* Шапка курса */}
      <div className="card" style={{ padding: '1.8rem', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <div style={{ fontSize: 56 }}>{course.emoji}</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="badge badge-gray">{course.direction}</span>
              <span className="badge badge-blue">{course.level}</span>
              <span className="badge badge-amber"><Award size={11} /> {totalXp} XP за курс</span>
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 8px' }}>{course.title}</h1>
            <p style={{ color: 'var(--text-sub)', margin: '0 0 14px', lineHeight: 1.55, maxWidth: 640 }}>{course.description}</p>
            <div style={{ display: 'flex', gap: 14, fontSize: 13, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><BookOpen size={14} /> {course.lessons.length} уроков</span>
            </div>
          </div>
        </div>

        {enrolled && (
          <div style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: 'var(--text-sub)' }}>Твой прогресс</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-2)' }}>{progress}%</span>
            </div>
            <div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div>
          </div>
        )}

        <button onClick={handleStart} className="btn btn-primary" style={{ marginTop: 18, height: 46 }}>
          {done ? <><Sparkles size={17} /> Пройти заново</> : enrolled ? <><Play size={17} /> Продолжить</> : <><Play size={17} /> Записаться и начать</>}
        </button>
      </div>

      {/* Список уроков */}
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 12px' }}>Программа курса</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {course.lessons.map((lesson, idx) => {
          const completed = enr?.completedLessonIds.includes(lesson.id);
          const locked = !enrolled;
          return (
            <Link
              key={lesson.id}
              href={locked ? '#' : `/courses/${course.id}/${lesson.id}`}
              onClick={(e) => locked && e.preventDefault()}
              style={{ textDecoration: 'none' }}
            >
              <div className="card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: 14, cursor: locked ? 'default' : 'pointer', opacity: locked ? 0.7 : 1 }}>
                <div
                  style={{
                    width: 34, height: 34, borderRadius: '50%', flexShrink: 0, display: 'grid', placeItems: 'center',
                    background: completed ? 'var(--s-green-bg)' : 'var(--bg-elevated)',
                    color: completed ? 'var(--s-green-text)' : 'var(--text-sub)',
                    border: '1px solid var(--border-mid)', fontWeight: 700, fontSize: 14,
                  }}
                >
                  {completed ? <Check size={17} /> : locked ? <Lock size={15} /> : idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-main)' }}>{lesson.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{lesson.duration} · {lesson.xp} XP</div>
                </div>
                {completed && <span className="badge badge-green">Пройдено</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
