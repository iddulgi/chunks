// 카테고리: [id, 한글, 영문, 색]
const CATS = [
  ['daily', '일상', 'Daily', '#b4fb64'],
  ['travel', '여행', 'Travel', '#d3ecf9'],
  ['work', '회사', 'Work', '#7ac0f7'],
  ['feel', '감정', 'Feelings', '#eba957'],
  ['social', '친구', 'Friends', '#f6b9d5'],
  ['opinion', '의견', 'Opinions', '#cfc5f8'],
  ['food', '음식', 'Food', '#a6e7c3'],
  ['ask', '부탁', 'Requests', '#ffd89c'],
];

// chunks1~4.js 의 줄: 패턴 | 뜻 | 영어 / 한국어 | 영어 / 한국어 | 영어 / 한국어
const CHUNKS = (() => {
  const seen = new Set(), byCat = {};
  (window.RAWL || []).forEach(([cat, text]) => {
    text.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
      const f = line.split(' | ').map(s => s.trim());
      const key = f[0].toLowerCase();
      if (f.length < 3 || seen.has(key)) return;
      seen.add(key);
      const ex = f.slice(2).map(e => e.split(' / ')).filter(e => e.length === 2);
      (byCat[cat] = byCat[cat] || []).push({ cat, p: f[0], ko: f[1], tip: '', ex });
    });
  });
  const out = [], max = Math.max(...Object.values(byCat).map(a => a.length));
  for (let j = 0; j < max; j++) CATS.forEach(c => {
    const r = (byCat[c[0]] || [])[j];
    if (r) { r.id = out.length; out.push(r); }
  });
  return out;
})();
