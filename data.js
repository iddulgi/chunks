// 폴더: [id, 한글, 영문]
const CATS = [
  ['daily', '일상', 'Daily'],
  ['travel', '여행', 'Travel'],
  ['biz', '비즈니스', 'Business'],
  ['react', '리액션', 'Reactions'],
];

// 레벨 (code_artifact.md 기준 5단계)
const LEVELS = [
  null,
  { n: 'Lv.1', t: '왕초보', c: 'A0~A1', d: '단어만 바꿔 끼우는 짧은 현재형 표현' },
  { n: 'Lv.2', t: '초보',   c: 'A2',    d: '과거·미래·진행·경험, 간단한 이유와 부탁' },
  { n: 'Lv.3', t: '중급',   c: 'B1~B2', d: '구동사·완곡 표현·가정·의견 조율' },
  { n: 'Lv.4', t: '고급',   c: 'C1',    d: '논리 전개·정중한 반박·관용 표현' },
];

// chunks1~5.js 의 줄: 패턴 | 뜻 | 영어 / 한국어 | 영어 / 한국어 | 영어 / 한국어
// 원래 파일의 분류를 3개 폴더로 옮기는 기본 규칙
const DEFAULT_CAT = { react:'react', daily:'daily', feel:'daily', opinion:'daily', social:'daily', ask:'daily', food:'daily', work:'biz', travel:'travel', biz:'biz' };
// 식당 주문·길 묻기·쇼핑처럼 "밖에서 이용하는" 표현은 여행으로
const TO_TRAVEL = [
  "i'll have ~","can i have ~?","can i get ~?","i'd like to order ~","a table for ~","can we see ~?","what do you recommend?","what's in ~?",
  "i'm allergic to ~","i don't eat ~","no ~, please","with ~, please","extra ~, please","more ~, please","another ~, please","for here or ~?",
  "is it ready ~?","it's delicious ~","it's a little ~","check, please","i'll pay ~","is there ~?","we're out of ~","enjoy your ~","bon appetit ~",
  "it's hot ~","it's cold ~","let's order ~","let's split ~","let's share ~","what would you like ~?","would you like ~?",
  "is it okay to ~?","could you say ~?","could you show me ~?","could you tell me ~?","can you speak ~?","can you take ~?","excuse me, ~",
  "where should i ~?","how do you say ~?","please show me ~","can i try ~?","is it possible ~?","can you bring ~?","can you pass ~?",
  "please give me ~","please bring ~"
];
const TO_TRAVEL_SET = new Set(TO_TRAVEL);
// 맞장구·말 이어가기 표현은 리액션으로
const TO_REACT_SET = new Set(["me too ~","me neither ~","i see ~","that's true ~","that's right ~","that makes sense ~","of course ~","maybe ~","probably ~",
  "actually, ~","anyway, ~","also, ~","because ~","but ~","so ~","for example, ~","i agree ~","i disagree ~","honestly, ~","i think so ~","i don't think so ~",
  "that sounds ~","that's so ~","let me think ~","no problem ~","you're welcome ~","come on ~","good job ~","great work ~","it's okay ~","don't worry ~",
  "cheer up ~","sorry, ~","i know ~","i don't know ~","that's a good ~","that's not ~","what's up ~","to me, ~","for me, ~","in my opinion, ~"]);

// 레벨 규칙: chunks7·8.js 는 파일에서 레벨을 직접 지정해요.
// chunks1~6.js 는 아래 목록(과거·미래·완료·진행·부탁 등 A2 문형)만 Lv.2, 나머지는 Lv.1.
const LV2_SET = new Set([
  "I'm trying to","I'm going to","I used to","I forgot to","I didn't","I woke up","I'm on my way to","I've been ~ing","I've never","I've already","I haven't ~ yet","I just","I should","I'm good at","I usually","I always","I never","I sometimes","I'm busy with","It's time to","It's getting","I'm learning","I'm ready to","I'm getting","I'm going out","I'm staying","I turned","I lost","I found","I bought","I'm looking forward to","I can't wait","It makes me","I feel like","I'm so glad","I enjoyed","I'm in a good mood","I'm in a bad mood","I'm having a ~ day","I'm having fun","It hurts","How's","What are you up to","Have you","Did you","Where did you","When did you","Why don't we","I haven't seen you","I'll call you","I'll see you","I prefer","I'm not sure","Is it true","I'm craving","I'm on a diet","What do you want to","I'm a big fan of","Would you","Will you","May I","Could I","Do you mind","Can you tell me","Can you help me","Can you give me","Let me","Let me help","What does","What should I","When should I","How long does it take","Could you","Does this","I'm staying at","I booked","I missed","My flight","I'd like to rent","Sorry, I don't","Where are you","I'm traveling","I love ~ here","Is it ~ to walk","What would you like","I'll pay","The ~ doesn't work","I have nothing to","It's my first time","I'm enjoying","How was","Where should I","I'll send","I sent","I'll do","I'll take care of","I'll let you know","Let me know","I'm working on","I'm done with","I'm almost done","I'm late for","I'll be","I'll be back","I'm out of the office","I'm on a day off","It's my job to","I have a lot of","Is it okay if","What do you think ~?","Let me check","I'm sorry about","I'm sorry, he's not","I started","We need to","We should","It's urgent","I'm on a business trip","I'll be on leave","I'm working from home","Could you repeat","Can you explain","I'm in a meeting","Let me introduce","Let me think","I think so","To me","For me","For example","That's a shame","That's a relief","Lucky you","By the way","Let me see","Just kidding","Oh, I forgot","Hang on","I don't have to","How do you say","Do you have time","It's on me"
].map(x => x.toLowerCase().replace(/[ ~?,.]+$/g, '')));
const normP = p => p.toLowerCase().replace(/[ ~?,.]+$/g, '');
const LV3_SET = ["i'm about to", "i'm in the middle of", "i'm not good at", "in my opinion", "i'm in charge of", "i'm not in the mood", "i'm calling about", "i'll put you through", "i'm in the", "i'm responsible for", "i'm so sorry to hear", "i can't believe", "fair enough", "let's move on", "let's go over", "i totally agree", "as you can see", "i'd like to talk about", "i believe", "i don't think", "it seems", "i guess so", "it looks", "it sounds", "is it okay to", "does that work", "it's pretty", "what time works", "could you say", "it's kind of", "i hope", "could you show me", "i'm available", "that makes sense", "honestly", "actually", "anyway", "i wish"];
const levelOf = p => {
  const k = normP(p);
  if (LV3_SET.some(x => k === x || k.startsWith(x + ' '))) return 3;
  if (LV2_SET.has(k)) return 2;
  for (const x of LV2_SET) if (k.startsWith(x + ' ')) return 2;
  return 1;
};


const CHUNKS = (() => {
  const seen = new Set(), byCat = {};
  (window.RAWL || []).forEach(([cat, text, lvO]) => {
    text.split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
      const f = line.split(' | ').map(s => s.trim());
      const key = f[0].toLowerCase();
      if (f.length < 3 || seen.has(key)) return;
      seen.add(key);
      let c = DEFAULT_CAT[cat] || cat;
      if (c === 'daily' && TO_TRAVEL_SET.has(key)) c = 'travel';
      else if (TO_REACT_SET.has(key)) c = 'react';
      const ex = f.slice(2).map(e => e.split(' / ')).filter(e => e.length === 2);
      (byCat[c] = byCat[c] || []).push({ cat: c, p: f[0], ko: f[1], tip: '', ex, lv: lvO || levelOf(f[0]) });
    });
  });
  // 폴더별 개수 비율에 맞춰 골고루 섞기 (쉬운 순서는 각 폴더 안에서 유지)
  const all = [];
  CATS.forEach((c, ci) => {
    const a = byCat[c[0]] || [];
    a.forEach((x, i) => all.push({ x, k: (i + .5) / a.length, ci }));
  });
  all.sort((a, b) => a.k - b.k || a.ci - b.ci);
  return all.map((o, id) => (o.x.id = id, o.x));
})();

// 상황별 예문(chunks_sx.js)을 청크에 붙이기
(() => {
  const m = {};
  (window.SXRAW || '').split('\n').map(l => l.trim()).filter(Boolean).forEach(line => {
    const f = line.split(' | ').map(x => x.trim());
    if (f.length < 3) return;
    const ex = f.slice(2).map(e => e.split(' / ')).filter(e => e.length === 2);
    (m[f[0].toLowerCase()] = m[f[0].toLowerCase()] || {})[f[1]] = ex;
  });
  CHUNKS.forEach(c => { const e = m[c.p.toLowerCase()]; if (e) c.sx = e; });
})();
