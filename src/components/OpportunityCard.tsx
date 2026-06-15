'use client';

import { Bookmark, Calendar, MapPin, Building2, Check, ExternalLink } from 'lucide-react';
import { Opportunity } from '@/lib/types';
import { useApp } from '@/context/AppContext';
import { formatDeadline, deadlineTone } from '@/lib/format';

export function OpportunityCard({ op }: { op: Opportunity }) {
  const { isSaved, toggleSave, hasApplied, applyOpportunity } = useApp();
  const saved = isSaved(op.id);
  const applied = hasApplied(op.id);
  const tone = deadlineTone(op.deadline);

  return (
    <div className="card card-hover fade-in" style={{ padding: '1.3rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className="badge badge-blue">{op.category}</span>
          <span className="badge badge-gray">{op.direction}</span>
        </div>
        <button
          onClick={() => toggleSave(op.id)}
          aria-label="Сохранить"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: saved ? 'var(--accent-2)' : 'var(--text-muted)', padding: 4 }}
        >
          <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>{op.title}</h3>
      <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-sub)', lineHeight: 1.5 }}>{op.description}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--text-sub)', marginTop: 2 }}>
        <span style={metaRow}><Building2 size={14} /> {op.organizer}</span>
        <span style={metaRow}><MapPin size={14} /> {op.format} · {op.grades[0]}–{op.grades[op.grades.length - 1]} класс</span>
        <span style={{ ...metaRow, color: `var(--s-${tone}-text)`, fontWeight: 600 }}>
          <Calendar size={14} /> Дедлайн: {formatDeadline(op.deadline)}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
        <button
          onClick={() => applyOpportunity(op.id)}
          className={applied ? 'btn btn-ghost' : 'btn btn-primary'}
          style={{ flex: 1 }}
          disabled={applied}
        >
          {applied ? (<><Check size={15} /> Заявка подана</>) : (<><ExternalLink size={15} /> Подать заявку</>)}
        </button>
        <button onClick={() => toggleSave(op.id)} className="btn btn-ghost">
          <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

const metaRow: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 7 };
