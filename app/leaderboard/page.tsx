'use client';

import { Trophy, Crown } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { HEROES } from '@/lib/seed';
import { getLevelInfo, getRank } from '@/lib/leveling';

// Демо-соперники (имитация сообщества «героев»)
const RIVALS = [
  { name: 'Аружан', heroId: 'scientist', xp: 920 },
  { name: 'Дамир', heroId: 'coder', xp: 760 },
  { name: 'Сабина', heroId: 'founder', xp: 540 },
  { name: 'Тимур', heroId: 'engineer', xp: 430 },
  { name: 'Аяна', heroId: 'diplomat', xp: 310 },
  { name: 'Ерлан', heroId: 'changemaker', xp: 180 },
  { name: 'Мадина', heroId: 'scientist', xp: 90 },
];

export default function LeaderboardPage() {
  const { state } = useApp();
  const profile = state.profile;

  const me = profile
    ? { name: profile.name, heroId: profile.heroId, xp: profile.xp, isMe: true }
    : null;

  const rows = [...RIVALS.map((r) => ({ ...r, isMe: false })), ...(me ? [me] : [])]
    .sort((a, b) => b.xp - a.xp);

  return (
    <div className="fade-in">
      <header style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Trophy size={26} style={{ color: 'var(--xp)' }} /> Лидерборд героев
        </h1>
        <p style={{ color: 'var(--text-sub)', margin: 0 }}>Чем больше учишься — тем выше поднимаешься. XP начисляется за пройденные уроки.</p>
      </header>

      <div className="card" style={{ overflow: 'hidden' }}>
        {rows.map((r, i) => {
          const hero = HEROES.find((h) => h.id === r.heroId);
          const lvl = getLevelInfo(r.xp);
          const place = i + 1;
          const medal = place === 1 ? '🥇' : place === 2 ? '🥈' : place === 3 ? '🥉' : null;
          return (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '0.9rem 1.2rem',
                borderTop: i ? '1px solid var(--border-mid)' : 'none',
                background: r.isMe ? 'var(--s-blue-bg)' : 'transparent',
              }}
            >
              <div style={{ width: 30, textAlign: 'center', fontWeight: 800, fontSize: medal ? 20 : 15, color: 'var(--text-muted)' }}>
                {medal ?? place}
              </div>
              <div style={{ fontSize: 26 }}>{hero?.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {r.name} {r.isMe && <span className="badge badge-blue" style={{ fontSize: 10 }}>Ты</span>}
                  {place === 1 && <Crown size={15} style={{ color: 'var(--xp)' }} />}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{hero?.name} · Ур. {lvl.level} {getRank(lvl.level)}</div>
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--xp)' }}>{r.xp} XP</div>
            </div>
          );
        })}
      </div>
      {!profile && (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: 16, fontSize: 14 }}>
          Создай профиль, чтобы попасть в рейтинг.
        </p>
      )}
    </div>
  );
}
