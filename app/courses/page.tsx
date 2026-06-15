'use client';

import { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CourseCard } from '@/components/CourseCard';
import { Direction } from '@/lib/types';

const DIRECTIONS: (Direction | 'Все')[] = [
  'Все', 'STEM', 'Бизнес', 'Финансы', 'Программирование', 'Наука', 'Социальное влияние', 'Языки', 'Поступление',
];

export default function CoursesPage() {
  const { allCourses } = useApp();
  const [dir, setDir] = useState<string>('Все');

  const filtered = useMemo(
    () => (dir === 'Все' ? allCourses : allCourses.filter((c) => c.direction === dir)),
    [allCourses, dir]
  );

  return (
    <div className="fade-in">
      <header style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px' }}>Курсы Mentoria</h1>
        <p style={{ color: 'var(--text-sub)', margin: 0 }}>Учись асинхронно в своём темпе. Каждый урок даёт XP твоему герою.</p>
      </header>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
        {DIRECTIONS.map((d) => (
          <button
            key={d}
            onClick={() => setDir(d)}
            className="btn"
            style={{
              height: 36,
              fontSize: 13,
              background: dir === d ? 'var(--accent)' : 'var(--bg-elevated)',
              color: dir === d ? '#fff' : 'var(--text-sub)',
              border: '1px solid var(--border-mid)',
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
    </div>
  );
}
