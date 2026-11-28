// Small SVG chart builders. No libraries: every chart is drawn from
// the data by these two functions, so the site stays dependency-free
// and loads nothing from the network.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm <= 1 ? mag : norm <= 2 ? 2 * mag : norm <= 5 ? 5 * mag : 10 * mag;
  const start = Math.floor(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + step * 0.5; v += step) ticks.push(v);
  return ticks;
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// A line chart with labelled axes, a zero line when the range crosses
// zero, and a dot + value label on every point.
export function lineChart(points, options) {
  const width = options.width || 720;
  const height = options.height || 300;
  const pad = { top: 18, right: 14, bottom: 30, left: 52 };
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.max(0, min - (max - min) * 0.15);
  if (max < 0) max = Math.min(0, max + (min - max) * 0.15);
  const ticks = niceTicks(min, max, 4);
  min = Math.min(min, ticks[0]);
  max = Math.max(max, ticks[ticks.length - 1]);
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const x = (i) => pad.left + (innerW * i) / (points.length - 1);
  const y = (v) => pad.top + innerH - ((v - min) / (max - min)) * innerH;
  const fmt = options.format || ((v) => String(v));
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`)
    .join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`;
  const zeroY = min < 0 && max > 0 ? y(0) : null;

  const grid = ticks
    .map(
      (t) =>
        `<line x1="${pad.left}" y1="${y(t).toFixed(1)}" x2="${width - pad.right}" y2="${y(t).toFixed(1)}" class="grid"/>` +
        `<text x="${pad.left - 8}" y="${(y(t) + 4).toFixed(1)}" class="axis" text-anchor="end">${esc(fmt(t))}</text>`,
    )
    .join("");
  const labels = points
    .map(
      (p, i) =>
        `<text x="${x(i).toFixed(1)}" y="${height - 8}" class="axis" text-anchor="middle">${p.year}</text>`,
    )
    .join("");
  const dots = points
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" class="dot"/>` +
        `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 9).toFixed(1)}" class="val" text-anchor="middle">${esc(fmt(p.value))}</text>`,
    )
    .join("");
  const zeroLine = zeroY
    ? `<line x1="${pad.left}" y1="${zeroY.toFixed(1)}" x2="${width - pad.right}" y2="${zeroY.toFixed(1)}" class="zero"/>`
    : "";

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(options.label || "Line chart")}" class="chart-svg">${grid}${zeroLine}<path d="${area}" class="area"/><path d="${line}" class="line" fill="none"/>${dots}${labels}</svg>`;
}

// A horizontal bar chart. Bars are sorted by value unless the caller
// says to keep the given order.
export function barChart(rows, options) {
  const width = options.width || 720;
  const rowH = 34;
  const height = options.height || rows.length * rowH + 34;
  const pad = { top: 10, right: 64, bottom: 26, left: 110 };
  const ordered = options.keepOrder ? rows.slice() : rows.slice().sort((a, b) => b.value - a.value);
  const max = Math.max(...ordered.map((r) => r.value));
  const innerW = width - pad.left - pad.right;
  const fmt = options.format || ((v) => String(v));
  const bars = ordered
    .map((r, i) => {
      const y = pad.top + i * rowH;
      const w = Math.max(2, (r.value / max) * innerW);
      const cls = r.highlight ? "bar hot" : "bar";
      return (
        `<text x="${pad.left - 10}" y="${y + 17}" class="axis" text-anchor="end">${esc(r.label)}</text>` +
        `<rect x="${pad.left}" y="${y + 4}" width="${w.toFixed(1)}" height="20" rx="4" class="${cls}"/>` +
        `<text x="${pad.left + w + 8}" y="${y + 19}" class="val">${esc(fmt(r.value))}</text>`
      );
    })
    .join("");
  const foot = options.footnote
    ? `<text x="${pad.left}" y="${height - 6}" class="axis">${esc(options.footnote)}</text>`
    : "";
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(options.label || "Bar chart")}" class="chart-svg">${bars}${foot}</svg>`;
}
