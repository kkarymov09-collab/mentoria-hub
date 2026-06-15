'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Bookmark } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { OpportunityCard } from '@/components/OpportunityCard';
import { OpportunityCategory, Direction, Format } from '@/lib/types';
import { daysLeft } from '@/lib/format';

const CATEGORIES: (OpportunityCategory | 'Все')[] = [
  'Все', 'Олимпиада', 'Хакатон', 'Стипендия', 'Летняя школа', 'Стажировка', 'Конкурс', 'Исследование', 'Волонтёрство',
];
const DIRECTIONS: (Direction | 'Все')[] = [
  'Все', 'STEM', 'Бизнес', 'Финансы', 'Программирование', 'Наука', 'Социальное влияние', 'Языки', 'Поступление',
];
const FORMATS: (Format | 'Все')[] = ['Все', 'Онлайн', 'Офлайн', 'Гибрид'];

export default function OpportunitiesPage() {
  const { allOpportunities, state } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('Все');
  const [dir, setDir] = useState<string>('Все');
  const [fmt, setFmt] = useState<string>('Все');
  const [grade, setGrade] = useState<string>('Все');
  const [onlySaved, setOnlySaved] = useState(false);
  const [sortSoon, setSortSoon] = useState(false);

  const filtered = useMemo(() => {
    let list = allOpportunities.filter((o) => {
      if (q && !`${o.title} ${o.description} ${o.organizer}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat !== 'Все' && o.category !== cat) return false;
      if (dir !== 'Все' && o.direction !== dir) return false;
      if (fmt !== 'Все' && o.format !== fmt) return false;
      if (grade !== 'Все' && !o.grades.includes(Number(grade))) return false;
      if (onlySaved && !state.savedOpportunityIds.includes(o.id)) return false;
      return true;
    });
    if (sortSoon) list = [...list].sort((a, b) => daysLeft(a.deadline) - daysLeft(b.deadline));
    return list;
  }, [allOpportunities, q, cat, dir, fmt, grade, onlySaved, sortSoon, state.savedOpportunityIds]);

  return (
    <div className="fade-in">
      <header style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px' }}>Каталог возможностей</h1>
        <p style={{ color: 'var(--text-sub)', margin: 0 }}>
          Олимпиады, конкурсы, стипендии и стажировки — всё в одном месте. Найдено: {filtered.length}
        </p>
      </header>

      {/* Поиск */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <Search size={18} style={{ position: 'absolute', left: 14, top: 13, color: 'var(--text-muted)' }} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск по названию, описанию или организатору…"
          style={{ width: '100%', padding: '0.7rem 0.9rem 0.7rem 2.6rem', borderRadius: 10, border: '1px solid var(--border-mid)', background: 'var(--bg-surface)', color: 'var(--text-main)', fontSize: 15, outline: 'none' }}
        />
      </div>

      {/* Фильтры */}
      <div className="card" style={{ padding: '1rem', marginBottom: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: 'var(--text-sub)', fontSize: 13, fontWeight: 600 }}>
          <SlidersHorizontal size={15} /> Фильтры
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
          <Select label="Категория" value={cat} onChange={setCat} options={CATEGORIES} />
          <Select label="Направление" value={dir} onChange={setDir} options={DIRECTIONS} />
          <Select label="Формат" value={fmt} onChange={setFmt} options={FORMATS} />
          <Select label="Класс" value={grade} onChange={setGrade} options={['Все', '8', '9', '10', '11']} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button onClick={() => setOnlySaved((v) => !v)} className="btn btn-ghost" style={{ borderColor: onlySaved ? 'var(--accent)' : undefined, color: onlySaved ? 'var(--accent-2)' : undefined }}>
            <Bookmark size={15} fill={onlySaved ? 'currentColor' : 'none'} /> Только избранное
          </button>
          <button onClick={() => setSortSoon((v) => !v)} className="btn btn-ghost" style={{ borderColor: sortSoon ? 'var(--accent)' : undefined, color: sortSoon ? 'var(--accent-2)' : undefined }}>
            Сначала срочные дедлайны
          </button>
        </div>
      </div>

      {/* Сетка */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Ничего не найдено. Попробуй изменить фильтры.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map((op) => (
            <OpportunityCard key={op.id} op={op} />
          ))}
        </div>
      )}
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: readonly string[] }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 4 }}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', padding: '0.55rem 0.7rem', borderRadius: 8, border: '1px solid var(--border-mid)', background: 'var(--bg-elevated)', color: 'var(--text-main)', fontSize: 14, outline: 'none', cursor: 'pointer' }}
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
