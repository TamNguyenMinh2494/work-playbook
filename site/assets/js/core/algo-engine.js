/**
 * Work Playbook — Zero-Build Algorithmic Core Engine (pure ES module).
 * Implements practical CS algorithms tailored to Hub scale (~100–5,000 docs):
 *  - Inverted Index + BM25 scoring (Vietnamese diacritic-insensitive)
 *  - Jaccard Similarity (related items recommendation)
 *  - Kahn's Topological Sort (prerequisite DAG ordering & cycle detection)
 *  - BFS Shortest Path (Atlas role/domain learning paths)
 *  - O(1) LRU Cache (bounded memory cache for Firestore reads)
 */

/** Lowercase and strip Vietnamese diacritics for forgiving matching. */
export function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Tokenize normalized text into searchable terms. */
export function tokenize(str) {
  const norm = normalizeText(str);
  if (!norm) return [];
  return norm.split(/[\s/-]+/).filter(Boolean);
}

/** Build an Inverted Index with BM25 term frequencies & document lengths. */
export function buildBm25Index(docs, getFieldWeights) {
  const postings = new Map(); // term -> Map<docIdx, weightedTf>
  const docLengths = new Float64Array(docs.length);
  let totalLen = 0;

  for (let i = 0; i < docs.length; i++) {
    const fields = getFieldWeights(docs[i]);
    let weightedLen = 0;
    const tfMap = new Map();

    for (const f of fields) {
      if (!f || !f.text) continue;
      const w = Number(f.weight) || 1;
      const tokens = tokenize(f.text);
      weightedLen += tokens.length * w;
      for (const tok of tokens) {
        tfMap.set(tok, (tfMap.get(tok) || 0) + w);
      }
    }

    docLengths[i] = weightedLen || 1;
    totalLen += docLengths[i];

    for (const [term, tf] of tfMap.entries()) {
      let bucket = postings.get(term);
      if (!bucket) {
        bucket = new Map();
        postings.set(term, bucket);
      }
      bucket.set(i, tf);
    }
  }

  return {
    docs,
    postings,
    docLengths,
    avgdl: docs.length ? totalLen / docs.length : 1,
    n: docs.length,
  };
}

/**
 * Query a BM25 inverted index. Returns a Map<docIdx, score>.
 * Uses exact token lookup O(1) + prefix scan only for partial tokens (>= 2 chars).
 */
export function queryBm25(index, rawQuery, { k1 = 1.5, b = 0.75 } = {}) {
  const qTokens = tokenize(rawQuery);
  const scores = new Map();
  if (!qTokens.length || !index || !index.n) return scores;

  const { postings, docLengths, avgdl, n } = index;

  for (const qt of qTokens) {
    const exactBucket = postings.get(qt);
    const matchedTerms = [];

    if (exactBucket) {
      matchedTerms.push([exactBucket, 1.0]);
    } else if (qt.length >= 2) {
      for (const [term, bucket] of postings.entries()) {
        if (term.startsWith(qt)) {
          matchedTerms.push([bucket, 0.75]);
        } else if (qt.length >= 3 && term.includes(qt)) {
          matchedTerms.push([bucket, 0.55]);
        }
      }
    }

    for (const [bucket, mult] of matchedTerms) {
      const df = bucket.size;
      const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
      for (const [docIdx, tf] of bucket.entries()) {
        const dl = docLengths[docIdx];
        const denom = tf + k1 * (1 - b + b * (dl / avgdl));
        const termScore = idf * ((tf * (k1 + 1)) / denom) * mult;
        scores.set(docIdx, (scores.get(docIdx) || 0) + termScore);
      }
    }
  }

  return scores;
}

/**
 * Recommend top-K related items using Jaccard similarity on normalized tags
 * with modest boosts for matching domain and complementary type.
 */
export function getRelatedItems(targetItem, allItems, limit = 4) {
  if (!targetItem || !Array.isArray(allItems)) return [];
  const tTags = new Set((targetItem.tags || []).map((x) => normalizeText(x)).filter(Boolean));

  return allItems
    .filter((it) => it && it.id !== targetItem.id)
    .map((it) => {
      const oTags = new Set((it.tags || []).map((x) => normalizeText(x)).filter(Boolean));
      let inter = 0;
      for (const tag of tTags) {
        if (oTags.has(tag)) inter++;
      }
      const union = tTags.size + oTags.size - inter;
      const jaccard = union > 0 ? inter / union : 0;
      const domainBoost = it.domain && it.domain === targetItem.domain ? 0.25 : 0;
      const sameTypePenalty = it.type && it.type === targetItem.type ? 0 : 0.05;
      const score = jaccard + domainBoost + (inter > 0 ? sameTypePenalty : 0);
      return { item: it, score, sharedTags: inter };
    })
    .filter((r) => r.sharedTags > 0 || (r.item.domain && r.item.domain === targetItem.domain))
    .sort((a, b) => b.score - a.score || (a.item.order ?? 999) - (b.item.order ?? 999))
    .slice(0, limit)
    .map((r) => r.item);
}

/**
 * Kahn's Topological Sort for prerequisite DAGs (`item.requires = [id, ...]`).
 * Returns { ordered, hasCycle, cycleIds }.
 */
export function topoSortItems(items, getDeps = (it) => it.requires || []) {
  const byId = new Map();
  const inDegree = new Map();
  const adj = new Map();

  for (const it of items || []) {
    byId.set(it.id, it);
    inDegree.set(it.id, 0);
    adj.set(it.id, []);
  }

  for (const it of items || []) {
    for (const dep of getDeps(it)) {
      if (!byId.has(dep) || dep === it.id) continue;
      adj.get(dep).push(it.id);
      inDegree.set(it.id, (inDegree.get(it.id) || 0) + 1);
    }
  }

  const queue = [];
  for (const it of items || []) {
    if ((inDegree.get(it.id) || 0) === 0) queue.push(it.id);
  }
  queue.sort((a, b) => (byId.get(a).order ?? 999) - (byId.get(b).order ?? 999));

  const ordered = [];
  while (queue.length) {
    const id = queue.shift();
    ordered.push(byId.get(id));
    for (const nextId of adj.get(id) || []) {
      const deg = inDegree.get(nextId) - 1;
      inDegree.set(nextId, deg);
      if (deg === 0) queue.push(nextId);
    }
  }

  const hasCycle = ordered.length < byId.size;
  const seen = new Set(ordered.map((x) => x.id));
  const cycleIds = hasCycle ? [...byId.keys()].filter((id) => !seen.has(id)) : [];
  return { ordered, hasCycle, cycleIds };
}

/**
 * BFS Shortest Path on an unweighted adjacency list / Map.
 * Useful for computing minimal learning paths between Atlas domains or roles.
 */
export function bfsShortestPath(adjacency, startId, goalId) {
  if (startId === goalId) return [startId];
  const getNeighbors = (id) =>
    adjacency instanceof Map ? adjacency.get(id) || [] : adjacency?.[id] || [];

  const visited = new Set([startId]);
  const parent = new Map();
  const queue = [startId];

  while (queue.length) {
    const curr = queue.shift();
    for (const next of getNeighbors(curr)) {
      if (visited.has(next)) continue;
      visited.add(next);
      parent.set(next, curr);
      if (next === goalId) {
        const path = [goalId];
        let step = curr;
        while (step !== undefined) {
          path.push(step);
          step = parent.get(step);
        }
        return path.reverse();
      }
      queue.push(next);
    }
  }
  return [];
}

/** Bounded O(1) LRU Cache backed by JavaScript Map insertion order. */
export class LRUCache {
  constructor(maxEntries = 120) {
    this.maxEntries = Math.max(1, maxEntries);
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.maxEntries) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
    return value;
  }

  delete(key) {
    return this.map.delete(key);
  }

  clear() {
    this.map.clear();
  }

  get size() {
    return this.map.size;
  }
}
