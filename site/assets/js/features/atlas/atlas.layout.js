/**
 * Atlas Mind Map — Balanced dual-side tree layout & node matching helpers.
 */

export const BRANCH_COLORS = [
  "#0b9fb0", "#2563eb", "#0d9488", "#0284c7", "#4f46e5",
  "#e11d48", "#d97706", "#7c3aed", "#059669", "#db2777",
  "#0891b2", "#ea580c", "#65a30d", "#6366f1", "#ec4899",
  "#0f766e", "#b45309", "#16a34a",
];

/** @param {any} spec @param {string} lang */
export function shortTitle(spec, lang) {
  const raw = spec?.title?.[lang] || spec?.title?.vi || spec?.title?.en || "";
  return raw.split(" (")[0];
}

/** @param {any[]} specs @param {string} id */
export function domainColor(specs, id) {
  const idx = specs.findIndex((s) => s.id === id);
  return BRANCH_COLORS[(idx >= 0 ? idx : 0) % BRANCH_COLORS.length];
}

/**
 * Computes balanced 9-left / 9-right SVG Bézier mind-map positions.
 * Supports optional user drag offsets per domain branch via nodeOffsets Map.
 * @param {{
 *   atlas: any,
 *   lang: string,
 *   rootSub: string,
 *   expandedSpecs: Set<string>,
 *   expandedHorizons: Set<string>,
 *   nodeOffsets?: Map<string, { dx: number, dy: number }>,
 * }} params
 */
export function computeAtlasLayout({ atlas, lang, rootSub, expandedSpecs, expandedHorizons, nodeOffsets }) {
  const nodes = [];
  const edges = [];
  const specs = atlas?.specializations || [];
  const mid = Math.ceil(specs.length / 2);
  const rightSpecs = specs.slice(0, mid);
  const leftSpecs = specs.slice(mid);

  const ROOT_HALF_W = 58;
  const X_SPEC = 310;
  const X_HORIZON = 590;
  const X_LEAF_ANCHOR = 760;
  const LEAF_GAP = 58;
  const HORIZON_GAP = 58;
  const SPEC_MIN_GAP = 68;

  function measureSpecHeight(spec) {
    if (!expandedSpecs.has(spec.id)) return SPEC_MIN_GAP;
    let total = 0;
    spec.horizons.forEach((h) => {
      const hk = `${spec.id}::${h.level}`;
      if (!expandedHorizons.has(hk)) {
        total += HORIZON_GAP;
      } else {
        const count =
          h.certs.length +
          (h.level === "frontier" ? Math.min(2, spec.extensionPoints.length) : 0);
        total += Math.max(HORIZON_GAP, Math.max(1, count) * LEAF_GAP + 14);
      }
    });
    return Math.max(SPEC_MIN_GAP, total + 16);
  }

  function layoutSide(sideSpecs, dir, colorOffset) {
    const heights = sideSpecs.map(measureSpecHeight);
    let cursorY = -heights.reduce((a, b) => a + b, 0) / 2;

    sideSpecs.forEach((spec, idx) => {
      const color = BRANCH_COLORS[(colorOffset + idx) % BRANCH_COLORS.length];
      const off = nodeOffsets?.get(spec.id) || { dx: 0, dy: 0 };
      const h = heights[idx];
      const specY = cursorY + h / 2 + off.dy;
      const specX = dir * X_SPEC + off.dx;
      const isExp = expandedSpecs.has(spec.id);

      nodes.push({
        id: spec.id,
        type: "spec",
        x: specX,
        y: specY,
        dir,
        color,
        label: shortTitle(spec, lang),
        expanded: isExp,
        spec,
      });
      edges.push({
        fromX: dir * ROOT_HALF_W,
        fromY: 0,
        toX: specX - dir * 114,
        toY: specY,
        color,
        width: 2.2,
      });

      if (isExp) {
        const hHeights = spec.horizons.map((hz) => {
          const hk = `${spec.id}::${hz.level}`;
          if (!expandedHorizons.has(hk)) return HORIZON_GAP;
          const count =
            hz.certs.length +
            (hz.level === "frontier" ? Math.min(2, spec.extensionPoints.length) : 0);
          return Math.max(HORIZON_GAP, Math.max(1, count) * LEAF_GAP + 14);
        });
        let hy = specY - hHeights.reduce((a, b) => a + b, 0) / 2;

        spec.horizons.forEach((hz, hi) => {
          const hh = hHeights[hi];
          const hCenterY = hy + hh / 2;
          const hX = dir * X_HORIZON + off.dx;
          const hk = `${spec.id}::${hz.level}`;
          const hzExp = expandedHorizons.has(hk);
          const leafItems = [];
          hz.certs.forEach((c) =>
            leafItems.push({ kind: "cert", label: c.name.split(" / ")[0], full: c })
          );
          if (hz.level === "frontier") {
            spec.extensionPoints
              .slice(0, 2)
              .forEach((ep) => leafItems.push({ kind: "ext", label: ep }));
          }

          nodes.push({
            id: hk,
            type: "horizon",
            x: hX,
            y: hCenterY,
            dir,
            color,
            label: (hz.label[lang] || hz.label.vi || "").split(" — ")[0],
            expanded: hzExp,
            hasChildren: leafItems.length > 0,
            spec,
            horizon: hz,
          });
          edges.push({
            fromX: specX + dir * 114,
            fromY: specY,
            toX: hX - dir * 68,
            toY: hCenterY,
            color,
            width: 1.7,
          });

          if (hzExp && leafItems.length) {
            let ly = hCenterY - (leafItems.length * LEAF_GAP) / 2 + LEAF_GAP / 2;
            leafItems.forEach((li, liIdx) => {
              const lX = dir * X_LEAF_ANCHOR + off.dx;
              nodes.push({
                id: `${hk}::leaf::${liIdx}`,
                type: "leaf",
                kind: li.kind,
                x: lX,
                y: ly,
                dir,
                color,
                label: li.label,
                spec,
                horizon: hz,
                cert: li.full || null,
              });
              edges.push({
                fromX: hX + dir * 68,
                fromY: hCenterY,
                toX: lX,
                toY: ly,
                color,
                width: 1.3,
                dashed: li.kind === "cert",
              });
              ly += LEAF_GAP;
            });
          }
          hy += hh;
        });
      }
      cursorY += h;
    });
  }

  nodes.push({ id: "root", type: "root", x: 0, y: 0, label: "Atlas", sub: rootSub });
  layoutSide(rightSpecs, 1, 0);
  layoutSide(leftSpecs, -1, rightSpecs.length);
  return { nodes, edges };
}

/** @param {any} node @param {string} needle */
export function matchesAtlasNeedle(node, needle) {
  if (!needle || node.type === "root") return false;
  if (node.type === "spec") {
    const s = node.spec;
    return `${s.title.vi} ${s.title.en} ${s.summary.vi} ${s.summary.en} ${(s.roles || []).join(" ")} ${s.extensionPoints.join(" ")}`
      .toLowerCase()
      .includes(needle);
  }
  if (node.type === "horizon") {
    return `${node.horizon.label.vi} ${node.horizon.label.en} ${node.horizon.focus.vi} ${node.horizon.focus.en}`
      .toLowerCase()
      .includes(needle);
  }
  if (node.type === "leaf") {
    return `${node.label} ${node.cert ? `${node.cert.name} ${node.cert.issuer}` : ""}`
      .toLowerCase()
      .includes(needle);
  }
  return false;
}
