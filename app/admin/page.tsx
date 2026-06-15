'use client';

import { useState } from 'react';
import { Settings, Plus, Trash2, BookOpen, Compass, Users, GraduationCap, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { COURSES, OPPORTUNITIES } from '@/lib/seed';
import { Course, Direction, Format, Opportunity, OpportunityCategory } from '@/lib/types';

const DIRECTIONS: Direction[] = ['STEM', 'Бизнес', 'Финансы', 'Программирование', 'Наука', 'Социальное влияние', 'Языки', 'Поступление'];
const CATEGORIES: OpportunityCategory[] = ['Олимпиада', 'Хакатон', 'Стипендия', 'Летняя школа', 'Стажировка', 'Конкурс', 'Исследование', 'Волонтёрство'];
const FORMATS: Format[] = ['Онлайн', 'Офлайн', 'Гибрид'];
const LEVELS = ['Начальный', 'Средний', 'Продвинутый'] as const;

export default function AdminPage() {
  const { allCourses, allOpportunities, state, addOpportunity, deleteOpportunity, addCourse, deleteCourse } = useApp();
  const [tab, setTab] = useState<'opps' | 'courses'>('opps');

  const customOppIds = new Set(state.customOpportunities.map((o) => o.id));
  const customCourseIds = new Set(state.customCourses.map((c) => c.id));

  return (
    <div className="fade-in">
      <header style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Settings size={26} style={{ color: 'var(--accent-2)' }} /> Админ-панель Mentoria
        </h1>
        <p style={{ color: 'var(--text-sub)', margin: 0 }}>Добавляй курсы и возможности без пересборки сайта — они сразу появятся в каталоге.</p>
      </header>

      {/* Статистика */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 24 }}>
        <Stat icon={Compass} value={allOpportunities.length} label="Возможностей" />
        <Stat icon={GraduationCap} value={allCourses.length} label="Курсов" />
        <Stat icon={BookOpen} value={allCourses.reduce((s, c) => s + c.lessons.length, 0)} label="Уроков" />
        <Stat icon={Users} value={state.profile ? 1 : 0} label="Пользователей" />
      </div>

      {/* Табы */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        <button onClick={() => setTab('opps')} className="btn" style={tabStyle(tab === 'opps')}>Возможности</button>
        <button onClick={() => setTab('courses')} className="btn" style={tabStyle(tab === 'courses')}>Курсы</button>
      </div>

      {tab === 'opps' ? (
        <OppAdmin
          opportunities={allOpportunities}
          customIds={customOppIds}
          onAdd={addOpportunity}
          onDelete={deleteOpportunity}
        />
      ) : (
        <CourseAdmin
          courses={allCourses}
          customIds={customCourseIds}
          onAdd={addCourse}
          onDelete={deleteCourse}
        />
      )}
    </div>
  );
}

// ─── Возможности ─────────────────────────────────────────────────────────────
function OppAdmin({ opportunities, customIds, onAdd, onDelete }: {
  opportunities: Opportunity[]; customIds: Set<string>;
  onAdd: (o: Opportunity) => void; onDelete: (id: string) => void;
}) {
  const [form, setForm] = useState({
    title: '', organizer: '', category: CATEGORIES[0] as OpportunityCategory,
    direction: DIRECTIONS[0] as Direction, format: FORMATS[0] as Format,
    deadline: '', grades: '9,10,11', description: '',
  });

  const submit = () => {
    if (!form.title.trim() || !form.deadline) return;
    onAdd({
      id: `custom-op-${Date.now()}`,
      title: form.title, organizer: form.organizer || 'Mentoria',
      category: form.category, direction: form.direction, format: form.format,
      deadline: form.deadline,
      grades: form.grades.split(',').map((g) => Number(g.trim())).filter(Boolean),
      description: form.description || '—', requirements: [], applyUrl: '#',
    });
    setForm({ ...form, title: '', organizer: '', deadline: '', description: '' });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 360px) 1fr', gap: 20, alignItems: 'start' }}>
      <div className="card" style={{ padding: '1.4rem' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={17} /> Новая возможность</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Field label="Название"><input style={inp} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Организатор"><input style={inp} value={form.organizer} onChange={(e) => setForm({ ...form, organizer: e.target.value })} /></Field>
          <Field label="Категория"><select style={inp} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as OpportunityCategory })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Направление"><select style={inp} value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value as Direction })}>{DIRECTIONS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Формат"><select style={inp} value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value as Format })}>{FORMATS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Дедлайн"><input type="date" style={inp} value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></Field>
          <Field label="Классы (через запятую)"><input style={inp} value={form.grades} onChange={(e) => setForm({ ...form, grades: e.target.value })} /></Field>
          <Field label="Описание"><textarea style={{ ...inp, minHeight: 60, fontFamily: 'inherit' }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
          <button onClick={submit} className="btn btn-primary"><Plus size={16} /> Добавить</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {opportunities.map((o) => (
          <div key={o.id} className="card" style={{ padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{o.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{o.category} · {o.direction} · до {o.deadline}</div>
            </div>
            {customIds.has(o.id) ? (
              <button onClick={() => onDelete(o.id)} className="btn btn-ghost" style={{ minHeight: 36, padding: '0 0.7rem', color: 'var(--s-red-text)' }}><Trash2 size={15} /></button>
            ) : (
              <span className="badge badge-gray"><Lock size={11} /> базовый</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Курсы ───────────────────────────────────────────────────────────────────
function CourseAdmin({ courses, customIds, onAdd, onDelete }: {
  courses: Course[]; customIds: Set<string>;
  onAdd: (c: Course) => void; onDelete: (id: string) => void;
}) {
  const [form, setForm] = useState({
    title: '', description: '', direction: DIRECTIONS[0] as Direction,
    level: LEVELS[0] as (typeof LEVELS)[number], emoji: '📘',
  });

  const submit = () => {
    if (!form.title.trim()) return;
    const id = `custom-course-${Date.now()}`;
    onAdd({
      id, title: form.title, description: form.description || '—',
      direction: form.direction, level: form.level, emoji: form.emoji || '📘', tags: [],
      lessons: [
        {
          id: `${id}-l1`, order: 1, title: 'Вводный урок', duration: '10 мин',
          videoUrl: '', content: 'Содержание урока появится здесь. Это базовый шаблон, созданный из админки.',
          materials: [], xp: 50,
          quiz: [{ question: 'Готов начать обучение?', options: ['Да', 'Конечно'], correctIndex: 0 }],
        },
      ],
    });
    setForm({ ...form, title: '', description: '' });
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 360px) 1fr', gap: 20, alignItems: 'start' }}>
      <div className="card" style={{ padding: '1.4rem' }}>
        <h3 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={17} /> Новый курс</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Field label="Эмодзи"><input style={inp} value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} maxLength={2} /></Field>
          <Field label="Название"><input style={inp} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Описание"><textarea style={{ ...inp, minHeight: 60, fontFamily: 'inherit' }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
          <Field label="Направление"><select style={inp} value={form.direction} onChange={(e) => setForm({ ...form, direction: e.target.value as Direction })}>{DIRECTIONS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Уровень"><select style={inp} value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as (typeof LEVELS)[number] })}>{LEVELS.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <button onClick={submit} className="btn btn-primary"><Plus size={16} /> Добавить курс</button>
          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', margin: 0 }}>Курс создаётся с вводным уроком-шаблоном, который сразу доступен ученикам.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {courses.map((c) => (
          <div key={c.id} className="card" style={{ padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 24 }}>{c.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.direction} · {c.level} · {c.lessons.length} уроков</div>
            </div>
            {customIds.has(c.id) ? (
              <button onClick={() => onDelete(c.id)} className="btn btn-ghost" style={{ minHeight: 36, padding: '0 0.7rem', color: 'var(--s-red-text)' }}><Trash2 size={15} /></button>
            ) : (
              <span className="badge badge-gray"><Lock size={11} /> базовый</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ icon: Icon, value, label }: { icon: React.ElementType; value: number; label: string }) {
  return (
    <div className="card" style={{ padding: '1.1rem' }}>
      <Icon size={18} style={{ color: 'var(--accent-2)', marginBottom: 8 }} />
      <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: 'var(--text-sub)', marginTop: 4 }}>{label}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 4 }}>{label}</span>
      {children}
    </label>
  );
}

const inp: React.CSSProperties = {
  width: '100%', padding: '0.5rem 0.7rem', borderRadius: 8, border: '1px solid var(--border-mid)',
  background: 'var(--bg-elevated)', color: 'var(--text-main)', fontSize: 14, outline: 'none',
};

function tabStyle(active: boolean): React.CSSProperties {
  return {
    background: active ? 'var(--accent)' : 'var(--bg-elevated)',
    color: active ? '#fff' : 'var(--text-sub)',
    border: '1px solid var(--border-mid)',
  };
}
