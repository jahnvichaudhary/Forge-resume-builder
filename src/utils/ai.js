// Heuristic "AI" rewriter. Runs entirely in the browser — no API keys, no network.
// It strengthens verbs, removes filler, adds quantification hints, and tightens length.

const STRONG_VERBS = {
  worked: 'led', helped: 'drove', did: 'shipped', made: 'built', created: 'designed',
  responsible: 'owned', handled: 'owned', managed: 'led', assisted: 'partnered on',
  used: 'leveraged', got: 'secured', wrote: 'authored', set: 'established',
};

const FILLER = [
  /\bvery\b/gi, /\breally\b/gi, /\bjust\b/gi, /\bbasically\b/gi,
  /\bactually\b/gi, /\bkind of\b/gi, /\bsort of\b/gi, /\bthat\b/gi,
];

const ACTION_STARTERS = [
  'Led', 'Shipped', 'Designed', 'Built', 'Drove', 'Owned', 'Reduced',
  'Increased', 'Launched', 'Migrated', 'Refactored', 'Scaled', 'Authored',
];

function startsWithAction(text) {
  return ACTION_STARTERS.some(v => text.trim().toLowerCase().startsWith(v.toLowerCase()));
}

export function rewriteBullet(text) {
  if (!text || !text.trim()) return text;
  let out = text.trim();

  // Replace weak verbs
  Object.entries(STRONG_VERBS).forEach(([weak, strong]) => {
    const re = new RegExp(`\\b${weak}\\b`, 'gi');
    out = out.replace(re, strong);
  });

  // Strip filler
  FILLER.forEach(re => { out = out.replace(re, ''); });
  out = out.replace(/\s{2,}/g, ' ').trim();

  // Capitalize first letter
  out = out.charAt(0).toUpperCase() + out.slice(1);

  // Promote to action verb start if it begins with "I "/ "We "
  out = out.replace(/^(I|We)\s+/i, '');
  if (!startsWithAction(out)) {
    const first = out.split(' ')[0];
    const cap = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
    out = cap + out.slice(first.length);
  }

  // Suggest quantification if no numbers
  if (!/\d/.test(out) && out.length < 180) {
    out += ' — [add a number: %, $, users, hours saved]';
  }

  // Trim trailing period duplicates
  out = out.replace(/\.+$/, '').trim();
  return out;
}

export function rewriteSummary(text) {
  if (!text) return text;
  let out = text.trim();
  FILLER.forEach(re => { out = out.replace(re, ''); });
  Object.entries(STRONG_VERBS).forEach(([weak, strong]) => {
    out = out.replace(new RegExp(`\\b${weak}\\b`, 'gi'), strong);
  });
  out = out.replace(/\s{2,}/g, ' ').trim();
  // Cap to ~3 sentences
  const sentences = out.split(/(?<=[.!?])\s+/).slice(0, 3);
  return sentences.join(' ');
}

export function scoreResume(resume) {
  let score = 0;
  const tips = [];
  const { basics, experience, skills, education } = resume;

  if (basics.name) score += 5; else tips.push('Add your name.');
  if (basics.title) score += 5; else tips.push('Add a target job title.');
  if (basics.email) score += 5;
  if (basics.summary && basics.summary.split(' ').length >= 25) score += 10;
  else tips.push('Write a 2–3 sentence summary (25+ words).');

  if (experience.length >= 1) score += 15; else tips.push('Add at least one role.');
  let bulletScore = 0;
  experience.forEach(role => {
    role.bullets.forEach(b => {
      if (b && b.length > 20) bulletScore += 3;
      if (/\d/.test(b)) bulletScore += 4;
      if (startsWithAction(b)) bulletScore += 2;
    });
  });
  score += Math.min(bulletScore, 40);

  if (skills.length >= 2) score += 10; else tips.push('Group your skills (Languages, Frameworks, etc).');
  if (education.length >= 1) score += 10;

  score = Math.min(score, 100);
  if (score >= 85) tips.unshift('Looking sharp. Ready to send.');
  return { score, tips };
}
