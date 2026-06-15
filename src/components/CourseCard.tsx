'use client';

import Link from 'next/link';
import { BookOpen, BarChart3 } from 'lucide-react';
import { Course } from '@/lib/types';
import { useApp } from '@/context/AppContext';

export function CourseCard({ course }: { course: Course }) {
  const { isEnrolled, courseProgress } = useApp();
  const enrolled = isEnrolled(course.id);
  const progress = courseProgress(course.id);

  return (
    <Link href={`/courses/${course.id}`} style={{ textDecoration: 'none' }}>
      <div className="card card-hover fade-in" style={{ padding: '1.4rem', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ fontSize: 34 }}>{course.emoji}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'flex-end' }}>
            <span className="badge badge-gray">{course.direction}</span>
            <span className="badge badge-blue"><BarChart3 size={11} /> {course.level}</span>
          </div>
        </div>
        <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.3, color: 'var(--text-main)' }}>{course.title}</h3>
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-sub)', lineHeight: 1.5 }}>{course.description}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
          <BookOpen size={14} /> {course.lessons.length} уроков
        </div>
        {enrolled && (
          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-sub)', marginBottom: 5 }}>
              <span>Прогресс</span>
              <span style={{ fontWeight: 600, color: 'var(--accent-2)' }}>{progress}%</span>
            </div>
            <div className="progress-track"><div className="progress-bar" style={{ width: `${progress}%` }} /></div>
          </div>
        )}
      </div>
    </Link>
  );
}
