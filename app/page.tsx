'use client';

import Link from 'next/link';
import {
  Sparkles,
  Compass,
  GraduationCap,
  Trophy,
  Map,
  ArrowRight,
  Search,
  Rocket,
} from 'lucide-react';

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }}>
      {/* Хедер */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.2rem 2rem',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="accent-gradient" style={{ width: 38, height: 38, borderRadius: 10, display: 'grid', placeItems: 'center', color: '#fff' }}>
            <Sparkles size={20} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>Mentoria Hub</span>
        </div>
        <Link href="/dashboard" className="btn btn-ghost" style={{ textDecoration: 'none' }}>
          Войти
        </Link>
      </header>

      {/* Hero */}
      <section style={{ maxWidth: 880, margin: '0 auto', padding: '4rem 2rem 3rem', textAlign: 'center' }}>
        <div className="badge badge-blue fade-in" style={{ marginBottom: 20 }}>
          <Sparkles size={13} /> Твой путь героя в обучении
        </div>
        <h1 className="slide-up" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 800, lineHeight: 1.1, margin: 0 }}>
          Все возможности и курсы — <span className="text-gradient">в одном месте</span>
        </h1>
        <p className="slide-up" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: 'var(--text-sub)', maxWidth: 620, margin: '1.4rem auto 2.2rem', lineHeight: 1.6 }}>
          Mentoria Hub помогает школьникам 8–11 классов находить олимпиады, конкурсы и стипендии
          и учиться асинхронно — превращая обучение в игру, где ты прокачиваешь своего героя.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/onboarding" className="btn btn-primary" style={{ textDecoration: 'none', height: 50, fontSize: 16, padding: '0 1.6rem' }}>
            <Rocket size={18} /> Начать путь героя
          </Link>
          <Link href="/opportunities" className="btn btn-ghost" style={{ textDecoration: 'none', height: 50, fontSize: 16, padding: '0 1.6rem' }}>
            <Search size={18} /> Найти возможности
          </Link>
        </div>
      </section>

      {/* Ценность */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '1rem 2rem 4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
          {[
            { icon: Compass, title: 'Каталог возможностей', text: 'Олимпиады, хакатоны, стипендии, летние школы и стажировки с фильтрами и дедлайнами.' },
            { icon: GraduationCap, title: 'Асинхронные курсы', text: 'Учись в своём темпе: видео, материалы, мини-тесты и трекинг прогресса.' },
            { icon: Map, title: 'Личный Roadmap', text: 'Чёткий план, что делать в 9, 10, 11 и 12 классах на пути к поступлению.' },
            { icon: Trophy, title: 'Геймификация', text: 'Выбери героя, получай XP за обучение, поднимайся в лидерборде.' },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="card card-hover fade-in" style={{ padding: '1.5rem' }}>
                <div className="badge-blue" style={{ width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', marginBottom: 14 }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700 }}>{f.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-sub)', fontSize: 14, lineHeight: 1.55 }}>{f.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Как это работает */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem 5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Как это работает</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-sub)', marginBottom: 36 }}>Четыре шага от регистрации до результата</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 }}>
          {[
            { n: '01', t: 'Создай профиль', d: 'Выбери класс, интересы и героя.' },
            { n: '02', t: 'Получи рекомендации', d: 'Платформа подберёт курсы и возможности под тебя.' },
            { n: '03', t: 'Учись и сохраняй', d: 'Проходи уроки, сохраняй дедлайны в избранное.' },
            { n: '04', t: 'Прокачивай героя', d: 'Получай XP, уровни и поднимайся в рейтинге.' },
          ].map((s, i) => (
            <div key={i} className="card" style={{ padding: '1.5rem' }}>
              <div className="text-gradient" style={{ fontSize: 32, fontWeight: 800 }}>{s.n}</div>
              <h3 style={{ margin: '10px 0 6px', fontSize: 16, fontWeight: 700 }}>{s.t}</h3>
              <p style={{ margin: 0, color: 'var(--text-sub)', fontSize: 14 }}>{s.d}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link href="/onboarding" className="btn btn-primary" style={{ textDecoration: 'none', height: 50, fontSize: 16, padding: '0 1.8rem' }}>
            Присоединиться к Mentoria <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--border-mid)', padding: '1.5rem 2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
        Mentoria Hub · MVP для хакатона · 2026
      </footer>
    </div>
  );
}
