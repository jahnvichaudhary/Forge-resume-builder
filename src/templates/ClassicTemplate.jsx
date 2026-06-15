import React from 'react';

export default function ClassicTemplate({ resume }) {
  const { basics, experience, education, projects, skills, meta } = resume;
  const accent = meta?.accent || '#ff5a36';

  return (
    <div className="bg-white text-[#11131a] p-10 font-sans text-[12px] leading-relaxed w-full max-w-[8.5in] mx-auto" style={{ minHeight: '11in' }}>
      <header className="border-b-2 pb-4 mb-5" style={{ borderColor: accent }}>
        <h1 className="font-display text-4xl font-extrabold tracking-tight">{basics.name || 'Your Name'}</h1>
        {basics.title && <p className="text-sm font-semibold uppercase tracking-[0.2em] mt-1" style={{ color: accent }}>{basics.title}</p>}
        <p className="text-[11px] text-neutral-600 mt-2 flex flex-wrap gap-x-3">
          {basics.email && <span>{basics.email}</span>}
          {basics.phone && <span>· {basics.phone}</span>}
          {basics.location && <span>· {basics.location}</span>}
          {basics.website && <span>· {basics.website}</span>}
        </p>
      </header>

      {basics.summary && (
        <Section title="Summary" accent={accent}>
          <p>{basics.summary}</p>
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Experience" accent={accent}>
          {experience.map(e => (
            <div key={e.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold">{e.role} <span className="font-normal text-neutral-600">· {e.company}</span></h3>
                <span className="text-[10px] text-neutral-500 font-mono">{e.start} – {e.end}</span>
              </div>
              {e.location && <p className="text-[10px] text-neutral-500 italic">{e.location}</p>}
              <ul className="list-disc ml-4 mt-1 space-y-0.5">
                {e.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects" accent={accent}>
          {projects.map(p => (
            <div key={p.id} className="mb-2">
              <p><span className="font-semibold">{p.name}</span>{p.link && <span className="text-neutral-500"> — {p.link}</span>}</p>
              {p.description && <p className="text-neutral-700">{p.description}</p>}
            </div>
          ))}
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills" accent={accent}>
          {skills.map(s => (
            <p key={s.id}><span className="font-semibold">{s.group}:</span> {s.items}</p>
          ))}
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education" accent={accent}>
          {education.map(ed => (
            <div key={ed.id} className="mb-2">
              <div className="flex justify-between">
                <h3 className="font-semibold">{ed.school} <span className="font-normal text-neutral-600">· {ed.degree}</span></h3>
                <span className="text-[10px] text-neutral-500 font-mono">{ed.start} – {ed.end}</span>
              </div>
              {ed.notes && <p className="text-neutral-700">{ed.notes}</p>}
            </div>
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({ title, accent, children }) {
  return (
    <section className="mb-4">
      <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] mb-2" style={{ color: accent }}>{title}</h2>
      <div className="text-[12px]">{children}</div>
    </section>
  );
}
