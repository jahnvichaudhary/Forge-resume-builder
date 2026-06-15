import React, { useMemo, useRef, useState } from 'react';
import { Download, FileDown, Printer, Sparkles, Trash2, Upload, FlaskConical, FileText } from 'lucide-react';
import Editor from './components/Editor.jsx';
import ClassicTemplate from './templates/ClassicTemplate.jsx';
import ModernTemplate from './templates/ModernTemplate.jsx';
import { sampleResume, emptyResume } from './utils/sample.js';
import { scoreResume } from './utils/ai.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';

export default function App() {
  const [resume, setResume] = useLocalStorage('forge.resume.v1', sampleResume);
  const [tab, setTab] = useState('edit'); // edit | preview
  const previewRef = useRef(null);

  const score = useMemo(() => scoreResume(resume), [resume]);
  const Template = resume.meta.template === 'modern' ? ModernTemplate : ClassicTemplate;

  const setTemplate = (t) => setResume({ ...resume, meta: { ...resume.meta, template: t } });
  const setAccent = (c) => setResume({ ...resume, meta: { ...resume.meta, accent: c } });

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${(resume.basics.name || 'resume').replace(/\s+/g, '_')}.json`;
    a.click(); URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try { setResume(JSON.parse(ev.target.result)); }
      catch { alert('That file is not valid JSON.'); }
    };
    reader.readAsText(file);
  };

  const handlePdf = async () => {
    const node = previewRef.current; if (!node) return;
    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);
    const canvas = await html2canvas(node, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ unit: 'pt', format: 'letter' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const ratio = canvas.height / canvas.width;
    const imgW = pageW;
    const imgH = pageW * ratio;
    let position = 0;
    let heightLeft = imgH;
    pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
    heightLeft -= pageH;
    while (heightLeft > 0) {
      position = heightLeft - imgH;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
      heightLeft -= pageH;
    }
    pdf.save(`${(resume.basics.name || 'resume').replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="grain min-h-screen">
      {/* Top bar */}
      <header className="no-print border-b-2 border-ink bg-paper sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4 flex-wrap">
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-ink text-accent grid place-items-center font-display font-extrabold text-xl shadow-softhard">F</div>
            <div>
              <p className="font-display text-lg font-extrabold leading-none">Forge</p>
              <p className="text-[10px] uppercase tracking-widest text-ink/60">Resumes, not novels.</p>
            </div>
          </a>

          <div className="flex-1" />

          <div className="hidden md:flex items-center gap-2 mr-2">
            <span className="text-xs font-semibold text-ink/60">Strength</span>
            <div className="w-40 h-2 bg-ink/10 border border-ink relative">
              <div className="h-full bg-accent transition-all" style={{ width: `${score.score}%` }} />
            </div>
            <span className="text-xs font-mono font-bold">{score.score}/100</span>
          </div>

          <button className="btn-ghost text-xs" onClick={() => setResume(sampleResume)} title="Load the sample resume">
            <FlaskConical size={14} /> Sample
          </button>
          <button className="btn-ghost text-xs" onClick={() => { if (confirm('Clear all fields?')) setResume(emptyResume); }}>
            <Trash2 size={14} /> Clear
          </button>
          <label className="btn-ghost text-xs cursor-pointer">
            <Upload size={14} /> Import
            <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
          </label>
          <button className="btn-ghost text-xs" onClick={handleExportJson}><FileDown size={14} /> JSON</button>
          <button className="btn-dark text-xs" onClick={() => window.print()}><Printer size={14} /> Print</button>
          <button className="btn-primary text-xs" onClick={handlePdf}><Download size={14} /> PDF</button>
        </div>

        {/* Mobile tabs */}
        <div className="lg:hidden border-t-2 border-ink flex">
          <button onClick={() => setTab('edit')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider ${tab==='edit' ? 'bg-ink text-paper' : ''}`}>Edit</button>
          <button onClick={() => setTab('preview')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider border-l-2 border-ink ${tab==='preview' ? 'bg-ink text-paper' : ''}`}>Preview</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6">
        {/* Editor side */}
        <section className={`${tab==='preview' ? 'hidden lg:block' : ''} min-w-0`}>
          <Hero />

          <div className="card p-4 mb-5 flex flex-wrap items-center gap-3">
            <div>
              <p className="label !mb-0.5">Template</p>
              <div className="flex gap-2">
                <TemplateChip active={resume.meta.template==='classic'} onClick={() => setTemplate('classic')} label="Classic" />
                <TemplateChip active={resume.meta.template==='modern'} onClick={() => setTemplate('modern')} label="Modern" />
              </div>
            </div>
            <div className="flex-1 min-w-[140px]">
              <p className="label !mb-0.5">Accent</p>
              <div className="flex gap-2 items-center">
                {['#ff5a36','#1f3d2b','#1d4ed8','#9333ea','#000000'].map(c => (
                  <button key={c} onClick={() => setAccent(c)}
                    className={`w-7 h-7 border-2 border-ink ${resume.meta.accent===c?'shadow-softhard -translate-y-0.5':''}`}
                    style={{ background: c }} aria-label={c} />
                ))}
                <input type="color" value={resume.meta.accent} onChange={e=>setAccent(e.target.value)}
                  className="w-7 h-7 border-2 border-ink bg-paper cursor-pointer" />
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="label !mb-0.5">Saved</p>
              <p className="text-xs font-mono text-ink/60">in your browser · no account</p>
            </div>
          </div>

          {score.tips.length > 0 && (
            <div className="card p-4 mb-5 bg-paper">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} className="text-accent" />
                <h3 className="font-display font-bold">Coach</h3>
              </div>
              <ul className="text-sm space-y-1">
                {score.tips.slice(0, 4).map((t, i) => <li key={i} className="flex gap-2"><span className="text-accent">→</span>{t}</li>)}
              </ul>
            </div>
          )}

          <Editor resume={resume} setResume={setResume} />
        </section>

        {/* Preview side */}
        <section className={`${tab==='edit' ? 'hidden lg:block' : ''} min-w-0`}>
          <div className="sticky top-[88px]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-xl font-bold flex items-center gap-2"><FileText size={18} /> Live preview</h2>
              <p className="text-xs text-ink/60 font-mono">US Letter · 8.5 × 11 in</p>
            </div>
            <div className="border-2 border-ink shadow-hard bg-white overflow-auto max-h-[calc(100vh-160px)]">
              <div ref={previewRef}>
                <Template resume={resume} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t-2 border-ink bg-ink text-paper mt-10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} Forge — built by hand. Runs entirely in your browser.</p>
          <p className="font-mono opacity-70">dev :5173 · preview :4173</p>
        </div>
      </footer>
    </div>
  );
}

function TemplateChip({ active, onClick, label }) {
  return (
    <button onClick={onClick}
      className={`px-3 py-1.5 text-xs font-semibold border-2 border-ink ${active ? 'bg-ink text-paper shadow-softhard -translate-y-0.5' : 'bg-paper'}`}>
      {label}
    </button>
  );
}

function Hero() {
  return (
    <div className="card p-6 mb-5 relative overflow-hidden">
      <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-accent/20" />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.25em] font-semibold text-accent">A resume builder for people who hate resume builders</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold mt-2 leading-tight">
          Stop fighting Word.<br/>Write the thing, print the PDF.
        </h1>
        <p className="text-sm text-ink/70 mt-3 max-w-xl">
          Forge is a single-page resume builder with two templates, a smart coach that scores your draft, and a one-click PDF export. No signup. No upsell. Your data stays on your machine.
        </p>
      </div>
    </div>
  );
}
