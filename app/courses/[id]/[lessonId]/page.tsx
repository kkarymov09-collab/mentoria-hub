'use client';

import { use, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Play, FileText, Check, X, Sparkles, Award, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LessonPlayer({ params }: { params: Promise<{ id: string; lessonId: string }> }) {
  const { id, lessonId } = use(params);
  const router = useRouter();
  const { allCourses, enroll, isEnrolled, completeLesson, getEnrollment } = useApp();

  const course = allCourses.find((c) => c.id === id);
  const lesson = course?.lessons.find((l) => l.id === lessonId);
  const lessonIndex = course?.lessons.findIndex((l) => l.id === lessonId) ?? -1;
  const nextLesson = course && lessonIndex >= 0 ? course.lessons[lessonIndex + 1] : undefined;

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const alreadyDone = useMemo(
    () => getEnrollment(id)?.completedLessonIds.includes(lessonId) ?? false,
    [getEnrollment, id, lessonId]
  );

  if (!course || !lesson) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '4rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>Урок не найден.</p>
        <Link href="/courses" className="btn btn-ghost" style={{ textDecoration: 'none' }}>К курсам</Link>
      </div>
    );
  }

  const allAnswered = lesson.quiz.every((_, i) => answers[i] !== undefined);
  const allCorrect = lesson.quiz.every((qz, i) => answers[i] === qz.correctIndex);

  const handleCheck = () => setChecked(true);

  const handleComplete = () => {
    if (!isEnrolled(course.id)) enroll(course.id);
    completeLesson(course.id, lesson.id, lesson.xp, course.direction);
    setCelebrate(true);
  };

  return (
    <div className="fade-in" style={{ maxWidth: 820, margin: '0 auto' }}>
      <Link href={`/courses/${course.id}`} style={{ textDecoration: 'none', color: 'var(--text-sub)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
        <ArrowLeft size={16} /> {course.title}
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <span className="badge badge-gray">Урок {lessonIndex + 1} из {course.lessons.length}</span>
        <span className="badge badge-amber"><Award size={11} /> {lesson.xp} XP</span>
        {alreadyDone && <span className="badge badge-green"><Check size={11} /> Пройдено</span>}
      </div>
      <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 18px' }}>{lesson.title}</h1>

      {/* Видео-плейсхолдер */}
      <div className="card" style={{ aspectRatio: '16/9', display: 'grid', placeItems: 'center', marginBottom: 18, background: 'var(--bg-surface2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <div className="accent-gradient pulse-glow" style={{ width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center', margin: '0 auto 12px', color: '#fff' }}>
            <Play size={28} fill="#fff" />
          </div>
          <div style={{ fontSize: 14 }}>Видео-урок · {lesson.duration}</div>
        </div>
      </div>

      {/* Текст урока */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: 16 }}>
        <h3 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700 }}>Конспект</h3>
        <p style={{ margin: 0, color: 'var(--text-sub)', lineHeight: 1.65, fontSize: 15 }}>{lesson.content}</p>
      </div>

      {/* Материалы */}
      {lesson.materials.length > 0 && (
        <div className="card" style={{ padding: '1.2rem 1.5rem', marginBottom: 16 }}>
          <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700 }}>Материалы</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {lesson.materials.map((m, i) => (
              <a key={i} href={m.url} className="badge badge-blue" style={{ textDecoration: 'none', justifyContent: 'flex-start', padding: '0.5rem 0.8rem', fontSize: 13 }}>
                <FileText size={14} /> {m.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Мини-тест */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: 16 }}>
        <h3 style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 700 }}>Мини-тест</h3>
        <p style={{ margin: '0 0 16px', color: 'var(--text-muted)', fontSize: 13 }}>Ответь правильно на все вопросы, чтобы завершить урок и получить XP.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {lesson.quiz.map((qz, qi) => (
            <div key={qi}>
              <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 15 }}>{qi + 1}. {qz.question}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {qz.options.map((opt, oi) => {
                  const selected = answers[qi] === oi;
                  const isCorrect = oi === qz.correctIndex;
                  let bg = 'var(--bg-elevated)';
                  let border = 'var(--border-mid)';
                  let icon = null;
                  if (checked && selected && isCorrect) { bg = 'var(--s-green-bg)'; border = 'var(--s-green-border)'; icon = <Check size={16} style={{ color: 'var(--s-green-text)' }} />; }
                  else if (checked && selected && !isCorrect) { bg = 'var(--s-red-bg)'; border = 'var(--s-red-border)'; icon = <X size={16} style={{ color: 'var(--s-red-text)' }} />; }
                  else if (checked && isCorrect) { border = 'var(--s-green-border)'; }
                  else if (selected) { bg = 'var(--s-blue-bg)'; border = 'var(--accent)'; }
                  return (
                    <button
                      key={oi}
                      onClick={() => { if (!checked) setAnswers((a) => ({ ...a, [qi]: oi })); }}
                      disabled={checked}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, textAlign: 'left', padding: '0.7rem 0.9rem', borderRadius: 9, background: bg, border: `1px solid ${border}`, color: 'var(--text-main)', cursor: checked ? 'default' : 'pointer', fontSize: 14 }}
                    >
                      <span>{opt}</span> {icon}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {checked && !allCorrect && (
          <div className="badge badge-red" style={{ marginTop: 16 }}>Есть ошибки — исправь ответы и проверь снова.</div>
        )}

        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          {!checked ? (
            <button onClick={handleCheck} disabled={!allAnswered} className="btn btn-primary" style={{ opacity: allAnswered ? 1 : 0.5 }}>
              Проверить ответы
            </button>
          ) : !allCorrect ? (
            <button onClick={() => setChecked(false)} className="btn btn-ghost">Попробовать снова</button>
          ) : !celebrate ? (
            <button onClick={handleComplete} className="btn btn-primary">
              <Sparkles size={16} /> Завершить урок (+{lesson.xp} XP)
            </button>
          ) : null}
        </div>
      </div>

      {/* Поздравление */}
      {celebrate && (
        <div className="card pop-in glow-accent" style={{ padding: '1.8rem', textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 44, marginBottom: 8 }}>🎉</div>
          <h3 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800 }}>Урок пройден!</h3>
          <p style={{ color: 'var(--text-sub)', margin: '0 0 18px' }}>Твой герой получил <b style={{ color: 'var(--xp)' }}>+{lesson.xp} XP</b>{alreadyDone ? ' (ранее уже зачтено)' : ''}.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            {nextLesson ? (
              <button onClick={() => { setCelebrate(false); setChecked(false); setAnswers({}); router.push(`/courses/${course.id}/${nextLesson.id}`); }} className="btn btn-primary">
                Следующий урок <ArrowRight size={16} />
              </button>
            ) : (
              <Link href={`/courses/${course.id}`} className="btn btn-primary" style={{ textDecoration: 'none' }}>
                <Award size={16} /> Курс завершён!
              </Link>
            )}
            <Link href="/dashboard" className="btn btn-ghost" style={{ textDecoration: 'none' }}>В кабинет</Link>
          </div>
        </div>
      )}
    </div>
  );
}
