'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { HEROES } from '@/lib/seed';
import { Direction } from '@/lib/types';

const DIRECTIONS: Direction[] = [
  'STEM',
  'Бизнес',
  'Финансы',
  'Программирование',
  'Наука',
  'Социальное влияние',
  'Языки',
  'Поступление',
];

export default function Onboarding() {
  const router = useRouter();
  const { saveProfile } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState(10);
  const [interests, setInterests] = useState<Direction[]>([]);
  const [goal, setGoal] = useState('');
  const [heroId, setHeroId] = useState('');

  const toggleInterest = (d: Direction) =>
    setInterests((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  const finish = () => {
    saveProfile({
      name: name || 'Герой',
      grade,
      interests,
      goal,
      heroId,
      xp: 0,
      onboarded: true,
    });
    router.push('/dashboard');
  };

  const canNext =
    (step === 0 && name.trim().length > 0) ||
    (step === 1 && interests.length > 0) ||
    step === 2 ||
    (step === 3 && heroId);

  const STEPS = ['О тебе', 'Интересы', 'Цель', 'Герой'];

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem', background: 'var(--bg-app)' }}>
      <div style={{ width: '100%', maxWidth: 640 }}>
        {/* Прогресс шагов */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, justifyContent: 'center' }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 13,
                  fontWeight: 700,
                  background: i <= step ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: i <= step ? '#fff' : 'var(--text-muted)',
                  border: '1px solid var(--border-mid)',
                }}
              >
                {i < step ? <Check size={15} /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 28, height: 2, background: i < step ? 'var(--accent)' : 'var(--border-mid)' }} />
              )}
            </div>
          ))}
        </div>

        <div className="card fade-in" key={step} style={{ padding: '2rem' }}>
          {step === 0 && (
            <>
              <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Привет! Как тебя зовут?</h2>
              <p style={{ color: 'var(--text-sub)', marginTop: 0, marginBottom: 22 }}>И в каком ты классе — это поможет подобрать возможности.</p>
              <label style={labelStyle}>Имя</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Алихан" style={inputStyle} />
              <label style={{ ...labelStyle, marginTop: 18 }}>Класс</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[8, 9, 10, 11].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGrade(g)}
                    className="btn"
                    style={{
                      flex: 1,
                      background: grade === g ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: grade === g ? '#fff' : 'var(--text-main)',
                      border: '1px solid var(--border-mid)',
                    }}
                  >
                    {g} класс
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Что тебе интересно?</h2>
              <p style={{ color: 'var(--text-sub)', marginTop: 0, marginBottom: 22 }}>Выбери одно или несколько направлений — под них подберём контент.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {DIRECTIONS.map((d) => {
                  const active = interests.includes(d);
                  return (
                    <button
                      key={d}
                      onClick={() => toggleInterest(d)}
                      className="btn"
                      style={{
                        background: active ? 'var(--accent)' : 'var(--bg-elevated)',
                        color: active ? '#fff' : 'var(--text-main)',
                        border: `1px solid ${active ? 'var(--accent)' : 'var(--border-mid)'}`,
                      }}
                    >
                      {active && <Check size={15} />} {d}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Какая у тебя цель?</h2>
              <p style={{ color: 'var(--text-sub)', marginTop: 0, marginBottom: 22 }}>Необязательно, но поможет нам и менторам лучше тебя понять.</p>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Например: поступить на IT-специальность в топовый вуз"
                style={{ ...inputStyle, minHeight: 100, resize: 'vertical', fontFamily: 'inherit' }}
              />
            </>
          )}

          {step === 3 && (
            <>
              <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Выбери своего героя</h2>
              <p style={{ color: 'var(--text-sub)', marginTop: 0, marginBottom: 22 }}>Он будет расти вместе с тобой, получая XP за обучение.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                {HEROES.map((h) => {
                  const active = heroId === h.id;
                  return (
                    <button
                      key={h.id}
                      onClick={() => setHeroId(h.id)}
                      className="card"
                      style={{
                        padding: '1.1rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        border: `1.5px solid ${active ? 'var(--accent)' : 'var(--border-mid)'}`,
                        boxShadow: active ? '0 0 0 3px var(--accent-glow)' : 'none',
                        background: 'var(--bg-surface)',
                      }}
                    >
                      <div style={{ fontSize: 30, marginBottom: 6 }}>{h.emoji}</div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{h.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-sub)', margin: '4px 0 8px', lineHeight: 1.4 }}>{h.tagline}</div>
                      <div className="badge badge-amber" style={{ fontSize: 10 }}>
                        <Sparkles size={11} /> {h.perk}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Навигация */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 28 }}>
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="btn btn-ghost"
              style={{ visibility: step === 0 ? 'hidden' : 'visible' }}
            >
              <ArrowLeft size={16} /> Назад
            </button>
            {step < 3 ? (
              <button onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext} className="btn btn-primary" style={{ opacity: canNext ? 1 : 0.5 }}>
                Далее <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={finish} disabled={!heroId} className="btn btn-primary" style={{ opacity: heroId ? 1 : 0.5 }}>
                Начать путь <Sparkles size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-sub)',
  marginBottom: 8,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.7rem 0.9rem',
  borderRadius: 10,
  border: '1px solid var(--border-mid)',
  background: 'var(--bg-elevated)',
  color: 'var(--text-main)',
  fontSize: 15,
  outline: 'none',
};
