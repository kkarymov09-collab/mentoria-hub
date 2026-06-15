'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, Bookmark, CheckCircle2, Send, Calendar, ArrowRight, Sparkles, Compass } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { HEROES } from '@/lib/seed';
import { getLevelInfo, getRank } from '@/lib/leveling';
import { recommendCourses, recommendOpportunities, topRecommendations } from '@/lib/recommend';
import { CourseCard } from '@/components/CourseCard';
import { OpportunityCard } from '@/components/OpportunityCard';
import { formatDeadline, daysLeft } from '@/lib/format';

export default function Dashboard() {
  const router = useRouter();
  const { ready, state, allCourses, allOpportunities, courseProgress } = useApp();
  const profile = state.profile;

  useEffect(() => {
    if (ready && !profile) router.replace('/onboarding');
  }, [ready, profile, router]);

  const hero = HEROES.find((h) => h.id === profile?.heroId);
  const lvl = getLevelInfo(profile?.xp ?? 0);

  const completedLessons = state.enrollments.reduce((s, e) => s + e.completedLessonIds.length, 0);

  const myCourses = useMemo(
    () => allCourses.filter((c) => state.enrollments.some((e) => e.courseId === c.id)),
    [allCourses, state.enrollments]
  );

  const recCourses = useMemo(
    () => topRecommendations(recommendCourses(allCourses, profile).filter((c) => !state.enrollments.some((e) => e.courseId === c.id)), 3),
    [allCourses, profile, state.enrollments]
  );
  const recOpps = useMemo(
    () => topRecommendations(recommendOpportunities(allOpportunities, profile), 3),
    [allOpportunities, profile]
  );

  // Дедлайны: сохранённые + поданные, ближайшие сверху
  const deadlines = useMemo(() => {
    const ids = new Set([...state.savedOpportunityIds, ...state.appliedOpportunityIds]);
    return allOpportunities
      .filter((o) => ids.has(o.id) && daysLeft(o.deadline) >= 0)
      .sort((a, b) => daysLeft(a.deadline) - daysLeft(b.deadline));
  }, [allOpportunities, state.savedOpportunityIds, state.appliedOpportunityIds]);

  if (!ready || !profile || !hero) return null;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Герой-баннер */}
      <div className="card glow-accent" style={{ padding: '1.8rem', display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ fontSize: 64 }} className="float">{hero.emoji}</div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>С возвращением,</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: '2px 0 4px' }}>{profile.name}</h1>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="badge badge-blue">{hero.name}</span>
            <span className="badge badge-amber"><Sparkles size={11} /> Уровень {lvl.level} · {getRank(lvl.level)}</span>
            <span className="badge badge-gray">{profile.grade} класс</span>
          </div>
          <div style={{ marginTop: 14, maxWidth: 420 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-sub)', marginBottom: 5 }}>
              <span>До уровня {lvl.level + 1}</span>
              <span style={{ fontWeight: 600, color: 'var(--xp)' }}>{lvl.xpIntoLevel}/{lvl.xpForLevel} XP</span>
            </div>
            <div className="xp-track"><div className="xp-fill" style={{ width: `${Math.round(lvl.progress * 100)}%` }} /></div>
          </div>
        </div>
      </div>

      {/* KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14 }}>
        <Kpi icon={BookOpen} value={myCourses.length} label="Курсов начато" tone="blue" />
        <Kpi icon={CheckCircle2} value={completedLessons} label="Уроков пройдено" tone="green" />
        <Kpi icon={Bookmark} value={state.savedOpportunityIds.length} label="В избранном" tone="amber" />
        <Kpi icon={Send} value={state.appliedOpportunityIds.length} label="Заявок подано" tone="blue" />
      </div>

      {/* Дедлайны */}
      <section>
        <SectionHead title="Ближайшие дедлайны" icon={Calendar} href="/opportunities" linkLabel="Все возможности" />
        {deadlines.length === 0 ? (
          <EmptyState text="Сохрани возможности в избранное — и дедлайны появятся здесь." href="/opportunities" cta="Найти возможности" />
        ) : (
          <div className="card" style={{ overflow: 'hidden' }}>
            {deadlines.slice(0, 5).map((o, i) => {
              const d = daysLeft(o.deadline);
              const tone = d <= 7 ? 'red' : d <= 21 ? 'amber' : 'green';
              return (
                <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '0.85rem 1.2rem', borderTop: i ? '1px solid var(--border-mid)' : 'none' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{o.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{o.category} · {o.organizer}</div>
                  </div>
                  <span className={`badge badge-${tone}`}>{formatDeadline(o.deadline)} · {d} дн.</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Мои курсы */}
      {myCourses.length > 0 && (
        <section>
          <SectionHead title="Мои курсы" icon={BookOpen} href="/courses" linkLabel="Все курсы" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
            {myCourses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}

      {/* Рекомендованные курсы */}
      {recCourses.length > 0 && (
        <section>
          <SectionHead title="Рекомендуем тебе курсы" icon={Sparkles} href="/courses" linkLabel="Все курсы" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 }}>
            {recCourses.map((c) => <CourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}

      {/* Рекомендованные возможности */}
      {recOpps.length > 0 && (
        <section>
          <SectionHead title="Возможности под твой профиль" icon={Compass} href="/opportunities" linkLabel="Все возможности" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
            {recOpps.map((o) => <OpportunityCard key={o.id} op={o} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Kpi({ icon: Icon, value, label, tone }: { icon: React.ElementType; value: number; label: string; tone: string }) {
  return (
    <div className="card" style={{ padding: '1.2rem' }}>
      <div className={`badge badge-${tone}`} style={{ width: 38, height: 38, borderRadius: 10, display: 'grid', placeItems: 'center', marginBottom: 10 }}>
        <Icon size={19} />
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: 'var(--text-sub)', marginTop: 4 }}>{label}</div>
    </div>
  );
}

function SectionHead({ title, icon: Icon, href, linkLabel }: { title: string; icon: React.ElementType; href: string; linkLabel: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon size={18} style={{ color: 'var(--accent-2)' }} /> {title}
      </h2>
      <Link href={href} style={{ textDecoration: 'none', color: 'var(--accent-2)', fontSize: 13, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        {linkLabel} <ArrowRight size={14} />
      </Link>
    </div>
  );
}

function EmptyState({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 14px' }}>{text}</p>
      <Link href={href} className="btn btn-primary" style={{ textDecoration: 'none' }}>{cta}</Link>
    </div>
  );
}
