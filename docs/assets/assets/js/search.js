// Simple client-side search for OpenBot Vault Library
// Uses the community.json data for indexing

export function buildIndex(bots) {
  const index = {};
  for (const bot of bots) {
    const terms = [
      (bot.name || '').toLowerCase(),
      (bot.symbol || '').toLowerCase(),
      (bot.family || '').toLowerCase(),
      (bot.id || '').toLowerCase()
    ];
    for (const term of terms) {
      if (!term.trim()) continue;
      if (!index[term]) index[term] = [];
      index[term].push(bot);
    }
  }
  return index;
}

export function search(index, query) {
  if (!query || !query.trim()) return [];
  const q = query.toLowerCase().trim();
  const results = new Set();
  
  // Exact term match
  if (index[q]) {
    index[q].forEach(b => results.add(b.id));
  }
  
  // Substring search across all indexed terms
  for (const term of Object.keys(index)) {
    if (term.includes(q)) {
      index[term].forEach(b => results.add(b.id));
    }
  }
  
  // Score results by relevance
  const scored = Array.from(results).map(id => {
    const bot = /* would need bot lookup */ null;
    return { id, score: 1 }; // placeholder
  });
  
  return Array.from(results);
}
