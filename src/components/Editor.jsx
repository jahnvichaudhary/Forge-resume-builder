import React from 'react';
import { Plus, Trash2, Sparkles } from 'lucide-react';
import { rewriteBullet, rewriteSummary } from '../utils/ai.js';

const uid = () => Math.random().toString(36).slice(2, 9);

export default function Editor({ resume, setResume }) {
  const update = (patch) => setResume({ ...resume, ...patch });
  const updateBasics = (k, v) => update({ basics: { ...resume.basics, [k]: v } });

  // ---- Experience helpers ----
  const addExperience = () => update({
    experience: [...resume.experience, { id: uid(), role: '', company: '', location: '', start: '', end: '', bullets: [''] }],
  });
  const updateExperience = (id, patch) =>
    update({ experience: resume.experience.map(e => e.id === id ? { ...e, ...patch } : e) });
  const removeExperience = (id) => update({ experience: resume.experience.filter(e => e.id !== id) });

  // ---- Education ----
  const addEducation = () => update({
    education: [...resume.education, { id: uid(), school: '', degree: '', location: '', start: '', end: '', notes: '' }],
  });
  const updateEducation = (id, patch) =>
    update({ education: resume.education.map(e => e.id === id ? { ...e, ...patch } : e) });
  const removeEducation = (id) => update({ education: resume.education.filter(e => e.id !== id) });

  // ---- Projects ----
  const addProject = () => update({ projects: [...resume.projects, { id: uid(), name: '', link: '', description: '' }] });
  const updateProject = (id, patch) => update({ projects: resume.projects.map(p => p.id === id ? { ...p, ...patch } : p) });
  const removeProject = (id) => update({ projects: resume.projects.filter(p => p.id !== id) });

  // ---- Skills ----
  const addSkill = () => update({ skills: [...resume.skills, { id: uid(), group: '', items: '' }] });
  const updateSkill = (id, patch) => update({ skills: resume.skills.map(s => s.id === id ? { ...s, ...patch } : s) });
  const removeSkill = (id) => update({ skills: resume.skills.filter(s => s.id !== id) });

  return (
    <div className="space-y-6">
      {/* Basics */}
      <Block title="Who you are" subtitle="The header of every resume. Make the title match the job you want, not the one you have.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Full name" value={resume.basics.name} onChange={v => updateBasics('name', v)} />
          <Field label="Target title" value={resume.basics.title} onChange={v => updateBasics('title', v)} placeholder="Senior Product Engineer" />
          <Field label="Email" value={resume.basics.email} onChange={v => updateBasics('email', v)} />
          <Field label="Phone" value={resume.basics.phone} onChange={v => updateBasics('phone', v)} />
          <Field label="Location" value={resume.basics.location} onChange={v => updateBasics('location', v)} />
          <Field label="Website" value={resume.basics.website} onChange={v => updateBasics('website', v)} placeholder="okonkwo.dev" />
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <span className="label">Summary</span>
            <button className="text-xs font-semibold text-accent inline-flex items-center gap-1 hover:underline"
              onClick={() => updateBasics('summary', rewriteSummary(resume.basics.summary))}>
              <Sparkles size={12} /> Tighten with AI
            </button>
          </div>
          <textarea
            className="field min-h-[100px] resize-y"
            value={resume.basics.summary}
            placeholder="Two or three sentences. What you do, who you do it for, and a number if you have one."
            onChange={e => updateBasics('summary', e.target.value)}
          />
        </div>
      </Block>

      {/* Experience */}
      <Block title="Experience" subtitle="One role per block. Lead each bullet with a verb, end with a number." action={<AddBtn onClick={addExperience} label="Add role" />}>
        {resume.experience.length === 0 && <Empty text="No roles yet. Add one to start." />}
        {resume.experience.map(e => (
          <div key={e.id} className="border-2 border-ink p-3 mb-3 bg-paper">
            <div className="flex justify-end mb-1">
              <button className="text-xs text-ink/60 hover:text-accent" onClick={() => removeExperience(e.id)}><Trash2 size={14} /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field label="Role" value={e.role} onChange={v => updateExperience(e.id, { role: v })} />
              <Field label="Company" value={e.company} onChange={v => updateExperience(e.id, { company: v })} />
              <Field label="Location" value={e.location} onChange={v => updateExperience(e.id, { location: v })} />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Start" value={e.start} onChange={v => updateExperience(e.id, { start: v })} placeholder="Jan 2022" />
                <Field label="End" value={e.end} onChange={v => updateExperience(e.id, { end: v })} placeholder="Present" />
              </div>
            </div>
            <div className="mt-3">
              <span className="label">Bullets</span>
              {e.bullets.map((b, idx) => (
                <div key={idx} className="flex gap-2 items-start mb-2">
                  <textarea
                    className="field min-h-[52px] resize-y"
                    value={b}
                    onChange={ev => {
                      const next = [...e.bullets]; next[idx] = ev.target.value;
                      updateExperience(e.id, { bullets: next });
                    }}
                    placeholder="Led migration of checkout to streaming SSR, cutting median LCP from 2.1s to 0.7s."
                  />
                  <div className="flex flex-col gap-1">
                    <button title="Rewrite with AI" className="btn-ghost !p-2"
                      onClick={() => {
                        const next = [...e.bullets]; next[idx] = rewriteBullet(b);
                        updateExperience(e.id, { bullets: next });
                      }}>
                      <Sparkles size={14} />
                    </button>
                    <button title="Remove bullet" className="btn-ghost !p-2"
                      onClick={() => {
                        const next = e.bullets.filter((_, i) => i !== idx);
                        updateExperience(e.id, { bullets: next.length ? next : [''] });
                      }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              <button className="text-xs font-semibold text-ink/70 hover:text-accent inline-flex items-center gap-1"
                onClick={() => updateExperience(e.id, { bullets: [...e.bullets, ''] })}>
                <Plus size={12} /> Add bullet
              </button>
            </div>
          </div>
        ))}
      </Block>

      {/* Projects */}
      <Block title="Projects" subtitle="Optional but punchy. Side projects count." action={<AddBtn onClick={addProject} label="Add project" />}>
        {resume.projects.length === 0 && <Empty text="No projects yet." />}
        {resume.projects.map(p => (
          <div key={p.id} className="border-2 border-ink p-3 mb-3 bg-paper">
            <div className="flex justify-end mb-1">
              <button className="text-xs text-ink/60 hover:text-accent" onClick={() => removeProject(p.id)}><Trash2 size={14} /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field label="Name" value={p.name} onChange={v => updateProject(p.id, { name: v })} />
              <Field label="Link" value={p.link} onChange={v => updateProject(p.id, { link: v })} placeholder="github.com/..." />
            </div>
            <div className="mt-2">
              <span className="label">Description</span>
              <textarea className="field min-h-[60px] resize-y" value={p.description}
                onChange={ev => updateProject(p.id, { description: ev.target.value })} />
            </div>
          </div>
        ))}
      </Block>

      {/* Skills */}
      <Block title="Skills" subtitle="Group them. Recruiters skim." action={<AddBtn onClick={addSkill} label="Add group" />}>
        {resume.skills.length === 0 && <Empty text="No skills yet." />}
        {resume.skills.map(s => (
          <div key={s.id} className="flex gap-2 items-end mb-2">
            <div className="w-40">
              <Field label="Group" value={s.group} onChange={v => updateSkill(s.id, { group: v })} placeholder="Languages" />
            </div>
            <div className="flex-1">
              <Field label="Items" value={s.items} onChange={v => updateSkill(s.id, { items: v })} placeholder="TypeScript, Python, Go" />
            </div>
            <button className="btn-ghost !p-2" onClick={() => removeSkill(s.id)}><Trash2 size={14} /></button>
          </div>
        ))}
      </Block>

      {/* Education */}
      <Block title="Education" action={<AddBtn onClick={addEducation} label="Add school" />}>
        {resume.education.length === 0 && <Empty text="No education yet." />}
        {resume.education.map(e => (
          <div key={e.id} className="border-2 border-ink p-3 mb-3 bg-paper">
            <div className="flex justify-end mb-1">
              <button className="text-xs text-ink/60 hover:text-accent" onClick={() => removeEducation(e.id)}><Trash2 size={14} /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field label="School" value={e.school} onChange={v => updateEducation(e.id, { school: v })} />
              <Field label="Degree" value={e.degree} onChange={v => updateEducation(e.id, { degree: v })} />
              <Field label="Location" value={e.location} onChange={v => updateEducation(e.id, { location: v })} />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Start" value={e.start} onChange={v => updateEducation(e.id, { start: v })} />
                <Field label="End" value={e.end} onChange={v => updateEducation(e.id, { end: v })} />
              </div>
            </div>
            <div className="mt-2">
              <span className="label">Notes</span>
              <textarea className="field min-h-[50px] resize-y" value={e.notes}
                onChange={ev => updateEducation(e.id, { notes: ev.target.value })} />
            </div>
          </div>
        ))}
      </Block>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <span className="label">{label}</span>
      <input className="field" value={value} placeholder={placeholder} onChange={e => onChange(e.target.value)} />
    </div>
  );
}

function Block({ title, subtitle, action, children }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-display text-xl font-bold">{title}</h3>
          {subtitle && <p className="text-xs text-ink/60 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function AddBtn({ onClick, label }) {
  return (
    <button className="btn-dark !py-1.5 !px-3 text-xs" onClick={onClick}>
      <Plus size={14} /> {label}
    </button>
  );
}

function Empty({ text }) {
  return <p className="text-sm text-ink/50 italic py-2">{text}</p>;
}
