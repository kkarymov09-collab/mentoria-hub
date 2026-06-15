'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Compass,
  GraduationCap,
  Map,
  Trophy,
  Settings,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';
import { ReactNode } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useApp } from '@/context/AppContext';
import { HEROES } from '@/lib/seed';
import { getLevelInfo, getRank } from '@/lib/leveling';

const NAV = [
  { href: '/dashboard', label: 'Дашборд', icon: LayoutDashboard },
  { href: '/opportunities', label: 'Возможности', icon: Compass },
  { href: '/courses', label: 'Курсы', icon: GraduationCap },
  { href: '/roadmap', label: 'Roadmap', icon: Map },
  { href: '/leaderboard', label: 'Лидерборд', icon: Trophy },
  { href: '/admin', label: 'Админка', icon: Settings },
];

// Страницы без сайдбара (полноэкранные)
const FULLSCREEN = ['/', '/onboarding'];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFullscreen = FULLSCREEN.includes(pathname);

  if (isFullscreen) return <>{children}</>;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0, padding: '2rem 2.5rem', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
        {children}
      </main>
    </div>
  );
}

function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { state, ready } = useApp();
  const profile = state.profile;
  const hero = HEROES.find((h) => h.id === profile?.heroId);
  const lvl = getLevelInfo(profile?.xp ?? 0);

  return (
    <aside
      style={{
        width: 264,
        flexShrink: 0,
        background: 'var(--bg-surface)',
        borderRight: '1px solid var(--border-mid)',
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Логотип */}
      <Link href="/dashboard" style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, padding: '0 0.5rem' }}>
          <div
            className="accent-gradient"
            style={{ width: 36, height: 36, borderRadius: 10, display: 'grid', placeItems: 'center', color: '#fff' }}
          >
            <Sparkles size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-main)' }}>Mentoria</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: -2 }}>Hub</div>
          </div>
        </div>
      </Link>

      {/* Карточка героя */}
      {ready && hero && profile && (
        <Link href="/dashboard" style={{ textDecoration: 'none' }}>
          <div
            className="card pop-in"
            style={{ padding: '0.9rem', marginBottom: 18, cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ fontSize: 30 }} className="float">{hero.emoji}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {hero.name}
                </div>
                <div style={{ fontSize: 11, color: 'var(--accent-2)', fontWeight: 600 }}>
                  Ур. {lvl.level} · {getRank(lvl.level)}
                </div>
              </div>
            </div>
            <div className="xp-track" style={{ marginTop: 10 }}>
              <div className="xp-fill" style={{ width: `${Math.round(lvl.progress * 100)}%` }} />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, textAlign: 'right' }}>
              {lvl.xpIntoLevel}/{lvl.xpForLevel} XP
            </div>
          </div>
        </Link>
      )}

      {/* Навигация */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div className={`nav-item ${active ? 'active' : ''}`}>
                <Icon size={18} />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Тема */}
      <button
        onClick={toggleTheme}
        className="btn btn-ghost"
        style={{ width: '100%', marginTop: 12 }}
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
      </button>

      {!profile && ready && (
        <button onClick={() => router.push('/onboarding')} className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
          Создать профиль
        </button>
      )}
    </aside>
  );
}
