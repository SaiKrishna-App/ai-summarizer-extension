function tokenizeSentences(text) {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9\"'])/)
    .map(s => s.trim())
    .filter(s => s.length > 20);
}

function tokenizeWords(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function buildTf(sentences) {
  const tfs = [];
  const df = {};
  for (const s of sentences) {
    const w = tokenizeWords(s);
    const tf = {};
    const used = new Set();
    for (const token of w) {
      tf[token] = (tf[token] || 0) + 1;
      if (!used.has(token)) { df[token] = (df[token] || 0) + 1; used.add(token); }
    }
    tfs.push(tf);
  }
  return { tfs, df };
}

function scoreSentences(sentences) {
  const { tfs, df } = buildTf(sentences);
  const N = sentences.length;
  const scores = new Array(N).fill(0);

  const vectors = tfs.map((tf) => {
    const vec = {};
    let len = 0;
    for (const [token, count] of Object.entries(tf)) {
      const idf = Math.log((N + 1) / ((df[token] || 0) + 1));
      const val = count * idf;
      vec[token] = val;
      len += val * val;
    }
    return { vec, len: Math.sqrt(len) };
  });

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (i === j) continue;
      const vi = vectors[i], vj = vectors[j];
      if (vi.len === 0 || vj.len === 0) continue;
      let dot = 0;
      for (const [token, val] of Object.entries(vi.vec)) {
        if (vj.vec[token]) dot += val * vj.vec[token];
      }
      const sim = dot / (vi.len * vj.len);
      if (!Number.isFinite(sim)) continue;
      scores[i] += sim;
    }
  }
  return scores;
}

function summarizeText(text, numSentences = 3) {
  const sentences = tokenizeSentences(text);
  if (sentences.length <= numSentences) return sentences.join('\n\n');
  const scores = scoreSentences(sentences);
  const idx = scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s)
    .slice(0, numSentences)
    .sort((a, b) => a.i - b.i)
    .map(x => x.i);

  const result = idx.map(i => sentences[i]).join('\n\n');
  return result;
}

window.InBrowserSummarizer = { summarizeText };