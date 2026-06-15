import React from 'react';

export default function ModernTemplate({ resume }) {
  const { basics, experience, education, projects, skills, meta } = resume;
  const accent = meta?.accent || '#ff5a36';

  return (
    <div className="bg-white text-[#11131a] font-sans text-[12px] leading-relaxed w-full max-w-[8.5in] mx-auto grid grid-cols-[1fr_2fr]" style={{ minHeight: '11in' }}>
      <aside className="p-7 text-white" style={{ background: '#11131a' }}>
        <h1 className="font-display text-3xl font-extrabold leading-tight">{basics.name || 'Your Name'}</h1>
        {basics.title && <p className="text-xs mt-2" style={{ color: accent }}>{basics.title}</p>}
        <div className="mt-6 space-y-1 text-[11px] text-neutral-300">
          {basics.email && <p>{basics.email}</p>}
          {basics.phone && <p>{basics.phone}</p>}
          {basics.location && <p>{basics.location}</p>}
          {basics.website && <p>{basics.website}</p>}
        </div>

        {skills.length > 0 && (
          <div className="mt-7">
            <h2 className="text-[10px] uppercase tracking-[0.25em] mb-2" style={{ color: accent }}>Skills</h2>
            {skills.map(s => (
              <div key={s.id} className="mb-2">
                <p className="font-semibold text-[11px]">{s.group}</p>
                <p className="text-[11px] text-neutral-300">{s.items}</p>
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div className="mt-7">
            <h2 className="text-[10px] uppercase tracking-[0.25em] mb-2" style={{ color: accent }}>Education</h2>
            {education.map(ed => (
              <div key={ed.id} className="mb-2 text-[11px]">
                <p className="font-semibold">{ed.school}</p>
                <p className="text-neutral-300">{ed.degree}</p>
                <p className="text-neutral-400 font-mono text-[10px]">{ed.start} – {ed.end}</p>
              </div>
            ))}
          </div>
        )}
      </aside>

      <main className="p-7">
        {basics.summary && (
          <section className="mb-5">
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] mb-2" style={{ color: accent }}>Profile</h2>
            <p>{basics.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] mb-3" style={{ color: accent }}>Experience</h2>
            {experience.map(e => (
              <div key={e.id} className="mb-3 pl-3 border-l-2" style={{ borderColor: accent }}>
                <h3 className="font-semibold">{e.role}</h3>
                <p className="text-[11px] text-neutral-600">{e.company} · {e.location} · <span className="font-mono">{e.start} – {e.end}</span></p>
                <ul className="list-disc ml-4 mt-1 space-y-0.5">
                  {e.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] mb-2" style={{ color: accent }}>Projects</h2>
            {projects.map(p => (
              <div key={p.id} className="mb-2">
                <p><span className="font-semibold">{p.name}</span>{p.link && <span className="text-neutral-500"> — {p.link}</span>}</p>
                {p.description && <p className="text-neutral-700">{p.description}</p>}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
