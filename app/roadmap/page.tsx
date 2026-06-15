'use client';

import { Map, Check, Flag } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ROADMAP } from '@/lib/seed';

export default function RoadmapPage() {
  const { state } = useApp();
  const grade = state.profile?.grade ?? 9;

  return (
    <div className="fade-in">
      <header style={{ marginBottom: 8 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Map size={26} style={{ color: 'var(--accent-2)' }} /> Твой Roadmap к поступлению
        </h1>
        <p style={{ color: 'var(--text-sub)', margin: 0, maxWidth: 640 }}>
          Путь героя по классам: что делать в 9, 10, 11 и 12, чтобы прийти к поступлению подготовленным. Твой класс отмечен.
        </p>
      </header>

      <div style={{ position: 'relative', marginTop: 30, paddingLeft: 28 }}>
        {/* вертикальная линия */}
        <div style={{ position: 'absolute', left: 9, top: 6, bottom: 6, width: 2, background: 'var(--border-mid)' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {ROADMAP.map((step) => {
            const isCurrent = step.grade === grade || (grade === 8 && step.grade === 9);
            const isPast = step.grade < grade;
            return (
              <div key={step.grade} style={{ position: 'relative' }}>
                {/* маркер */}
                <div
                  style={{
                    position: 'absolute', left: -28, top: 4, width: 20, height: 20, borderRadius: '50%',
                    display: 'grid', placeItems: 'center',
                    background: isCurrent ? 'var(--accent)' : isPast ? 'var(--s-green-bg)' : 'var(--bg-elevated)',
                    border: `2px solid ${isCurrent ? 'var(--accent)' : isPast ? 'var(--s-green-border)' : 'var(--border-mid)'}`,
                    color: isPast ? 'var(--s-green-text)' : '#fff',
                  }}
                >
                  {isPast ? <Check size={12} /> : isCurrent ? <Flag size={11} /> : null}
                </div>

                <div
                  className="card"
                  style={{
                    padding: '1.3rem 1.5rem',
                    border: isCurrent ? '1.5px solid var(--accent)' : '1px solid var(--border-mid)',
                    boxShadow: isCurrent ? '0 0 0 3px var(--accent-glow)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{step.title}</h3>
                    {isCurrent && <span className="badge badge-blue">Ты здесь</span>}
                    {isPast && <span className="badge badge-green">Позади</span>}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {step.items.map((it, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: 'var(--text-sub)' }}>
                        <span style={{ color: 'var(--accent-2)', marginTop: 2 }}>•</span> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
