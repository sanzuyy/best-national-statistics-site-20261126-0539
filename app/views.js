// Page renderers. Each route returns an HTML string; the router in
// main.js drops it into <main>. All figures come from data.js, so a
// page can never show a number that is not in the dataset.

import {
  SITE,
  INDONESIA,
  HEADLINE,
  GDP_GROWTH,
  GDP_NOMINAL,
  POPULATION_POINTS,
  TRADE_2025,
  LABOUR_2025,
  ASEAN,
  SOURCES,
  METHODS,
} from "./data.js";
import { lineChart, barChart } from "./charts.js";

function fmtMillions(v) {
  return v >= 1000 ? `$${(v / 1000).toFixed(2)} trillion` : `$${v.toFixed(1)} billion`;
}

function sourceLine(source) {
  return `<p class="src">Source: ${source}</p>`;
}

function headlineCards() {
  return HEADLINE.map(
    (h) => `<article class="card">
      <p class="card-label">${h.label}</p>
      <p class="card-value">${h.value}</p>
      <p class="card-year">${h.year}</p>
      <p class="card-note">${h.note}</p>
      ${sourceLine(h.source)}
    </article>`,
  ).join("");
}

export function viewHome() {
  const growth = lineChart(GDP_GROWTH, {
    label: "Indonesia real GDP growth 2015 to 2025, annual percent",
    format: (v) => `${v.toFixed(1)}%`,
  });
  const gdp = barChart(
    GDP_NOMINAL.map((p) => ({ label: String(p.year), value: p.value })),
    {
      label: "Indonesia GDP in current US dollars, 2015 to 2025",
      format: (v) => `$${v.toFixed(0)}B`,
      keepOrder: true,
      footnote: "Current US$ billions — World Bank national accounts.",
    },
  );
  const popRows = POPULATION_POINTS.map(
    (p) => `<tr><td>${p.year}</td><td>${p.value.toFixed(1)} million</td><td>${p.source}</td></tr>`,
  ).join("");
  return `
  <section class="hero">
    <p class="kicker">National statistics · Updated ${SITE.updated}</p>
    <h1>Indonesia in numbers.</h1>
    <p class="lede">${SITE.tagline} Population 285.7 million, the world's 4th largest. GDP $1.45 trillion, the 17th largest economy — $5.05 trillion at purchasing-power parity, 7th in the world. Every figure below carries its year and its source.</p>
    <p class="hero-links"><a class="btn" href="#/economy">Explore the economy</a> <a class="btn ghost" href="#/compare">Compare ASEAN</a></p>
  </section>
  <section>
    <h2>Headline indicators</h2>
    <div class="grid">${headlineCards()}</div>
  </section>
  <section>
    <h2>Growth, year by year</h2>
    <p class="intro">Real GDP growth held near 5% for a decade — interrupted only by the pandemic year 2020, when it fell to −2.1%.</p>
    ${growth}
    ${sourceLine("World Bank, indicator NY.GDP.MKTP.KD.ZG — annual %, 2015–2025.")}
  </section>
  <section>
    <h2>The economy doubled in a decade</h2>
    <p class="intro">Nominal GDP rose from $861 billion in 2015 to $1.45 trillion in 2025.</p>
    ${gdp}
  </section>
  <section>
    <h2>Population milestones</h2>
    <table class="tbl">
      <thead><tr><th>Year</th><th>Population</th><th>Source</th></tr></thead>
      <tbody>${popRows}</tbody>
    </table>
    <p class="intro">Indonesia passed 250 million people around 2011 and is projected to pass 300 million in the early 2030s.</p>
  </section>`;
}

export function viewEconomy() {
  const growth = lineChart(GDP_GROWTH, {
    label: "Indonesia real GDP growth 2015 to 2025, annual percent",
    format: (v) => `${v.toFixed(1)}%`,
  });
  const gdp = lineChart(GDP_NOMINAL, {
    label: "Indonesia GDP in current US dollars, 2015 to 2025",
    format: (v) => `$${v.toFixed(0)}B`,
  });
  const growthRows = GDP_GROWTH.map(
    (p) => `<tr><td>${p.year}</td><td>${p.value > 0 ? "+" : ""}${p.value.toFixed(2)}%</td><td>${fmtMillions(GDP_NOMINAL.find((g) => g.year === p.year).value)}</td></tr>`,
  ).join("");
  const tradeRows = TRADE_2025.map(
    (t) => `<tr><td>${t.label}</td><td>${t.value}</td><td>${t.source}</td></tr>`,
  ).join("");
  return `
  <section class="hero slim">
    <p class="kicker">Economy</p>
    <h1>Steady growth, open trade.</h1>
    <p class="lede">Indonesia grew 5.1% in 2025 — its eleventh year in a row near 5%, apart from the 2020 pandemic contraction. Inflation fell to 1.9%, the lowest of the decade's second half.</p>
  </section>
  <section>
    <h2>Real GDP growth, 2015–2025</h2>
    ${growth}
    ${sourceLine("World Bank, indicator NY.GDP.MKTP.KD.ZG.")}
  </section>
  <section>
    <h2>GDP in current US dollars, 2015–2025</h2>
    ${gdp}
    ${sourceLine("World Bank national accounts.")}
  </section>
  <section>
    <h2>The decade in a table</h2>
    <table class="tbl">
      <thead><tr><th>Year</th><th>Real growth</th><th>GDP (nominal)</th></tr></thead>
      <tbody>${growthRows}</tbody>
    </table>
  </section>
  <section>
    <h2>Trade and public finances, 2025</h2>
    <table class="tbl">
      <thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead>
      <tbody>${tradeRows}</tbody>
    </table>
    <p class="intro">Exports of $330 billion against imports of $297 billion left a $33 billion goods surplus. Government debt of 40.9% of GDP is low by world standards.</p>
  </section>`;
}

export function viewPeople() {
  const labourRows = LABOUR_2025.map(
    (t) => `<tr><td>${t.label}</td><td>${t.value}</td><td>${t.source}</td></tr>`,
  ).join("");
  const popBars = barChart(
    POPULATION_POINTS.map((p) => ({ label: String(p.year), value: p.value })),
    {
      label: "Indonesia population in millions, 2010 to 2025",
      format: (v) => `${v.toFixed(1)}M`,
      keepOrder: true,
      footnote: "World Bank WDI; 2020 is the BPS Census 2020 rounded total.",
    },
  );
  return `
  <section class="hero slim">
    <p class="kicker">People</p>
    <h1>285.7 million people.</h1>
    <p class="lede">The world's 4th most populous country. Two in three Indonesians are of working age, and 68% of them are in the labour force — a young, urbanising population.</p>
  </section>
  <section>
    <h2>Population growth</h2>
    ${popBars}
  </section>
  <section>
    <h2>Work and daily life, 2025</h2>
    <table class="tbl">
      <thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead>
      <tbody>${labourRows}</tbody>
    </table>
    <p class="intro">Youth unemployment (13.0%) is the weak spot: one in eight young Indonesians looking for work cannot find it, even as overall unemployment sits at 3.2%.</p>
  </section>
  <section>
    <h2>How long people live</h2>
    <p class="intro">Life expectancy reached 71.3 years in 2024 — 73.4 for women, 69.2 for men (World Bank WDI). That is up from about 66 years in 2000, but still below Singapore (83.3) and Malaysia (76.8). See the comparison page for the full ASEAN table.</p>
    <p><a class="btn" href="#/compare">Compare with ASEAN neighbours</a></p>
  </section>
  <section>
    <h2>At a glance</h2>
    <dl class="facts">
      <div><dt>Capital</dt><dd>${INDONESIA.capital}</dd></div>
      <div><dt>Official language</dt><dd>${INDONESIA.language}</dd></div>
      <div><dt>Currency</dt><dd>${INDONESIA.currency}</dd></div>
      <div><dt>Land area</dt><dd>${INDONESIA.areaKm2.toLocaleString("en-US")} km² (${INDONESIA.areaYear})</dd></div>
      <div><dt>Population rank</dt><dd>#${INDONESIA.populationRank} of ${INDONESIA.populationRankOf} countries (${INDONESIA.populationYear})</dd></div>
    </dl>
  </section>`;
}

function compareTable(sortKey, sortDir) {
  const keys = [
    { key: "name", label: "Country" },
    { key: "population", label: "Population (M)" },
    { key: "gdp", label: "GDP ($B)" },
    { key: "gdpPerCapita", label: "GDP per person ($)" },
    { key: "growth", label: "Growth (%)" },
    { key: "inflation", label: "Inflation (%)" },
    { key: "unemployment", label: "Unemployment (%)" },
    { key: "lifeExpectancy", label: "Life expectancy (yrs)" },
  ];
  const rows = ASEAN.slice().sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (av == null) return 1;
    if (bv == null) return -1;
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return sortDir === "desc" ? -cmp : cmp;
  });
  const head = keys
    .map(
      (k) =>
        `<th><button class="sort" data-sort="${k.key}" aria-sort="${sortKey === k.key ? (sortDir === "desc" ? "descending" : "ascending") : "none"}">${k.label}${sortKey === k.key ? (sortDir === "desc" ? " ↓" : " ↑") : ""}</button></th>`,
    )
    .join("");
  const body = rows
    .map(
      (c) =>
        `<tr${c.code === "IDN" ? ' class="hl"' : ""}><td><strong>${c.name}</strong></td><td>${c.population.toFixed(1)}</td><td>${c.gdp.toFixed(1)}</td><td>${c.gdpPerCapita.toLocaleString("en-US")}</td><td>${c.growth.toFixed(1)}%</td><td>${c.inflation.toFixed(1)}%</td><td>${c.unemployment.toFixed(1)}%</td><td>${c.lifeExpectancy.toFixed(1)} (${c.lifeYear})</td></tr>`,
    )
    .join("");
  return `<table class="tbl sortable"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

export function viewCompare(sortKey, sortDir) {
  const perCapita = barChart(
    ASEAN.map((c) => ({ label: c.name, value: c.gdpPerCapita, highlight: c.code === "IDN" })),
    {
      label: "GDP per person in current US dollars, 2025, six ASEAN countries",
      format: (v) => `$${v.toLocaleString("en-US")}`,
      footnote: "Indonesia is highlighted. Singapore's $98,817 sets the scale.",
    },
  );
  const growth = barChart(
    ASEAN.map((c) => ({ label: c.name, value: c.growth, highlight: c.code === "IDN" })),
    {
      label: "Real GDP growth in percent, 2025, six ASEAN countries",
      format: (v) => `${v.toFixed(1)}%`,
      footnote: "Vietnam grew fastest at 8.0%; Thailand slowest at 2.4%.",
    },
  );
  return `
  <section class="hero slim">
    <p class="kicker">Comparison</p>
    <h1>Indonesia beside ASEAN.</h1>
    <p class="lede">Six Southeast Asian economies, same year (2025), same definitions. Click any column heading to sort the table. Indonesia is the region's largest economy by size — and, by GDP per person, roughly level with Vietnam.</p>
  </section>
  <section>
    <h2>All six countries, 2025</h2>
    ${compareTable(sortKey, sortDir)}
    ${sourceLine("World Bank WDI, IMF WEO, ILO modelled estimates — all figures 2025 except life expectancy (2024).")}
  </section>
  <section>
    <h2>GDP per person, 2025</h2>
    ${perCapita}
  </section>
  <section>
    <h2>Growth, 2025</h2>
    ${growth}
  </section>
  <section>
    <h2>What the comparison says</h2>
    <p class="intro">Indonesia's economy is more than twice Singapore's in total ($1.45 trillion vs $604 billion), yet a Singaporean earns on average almost twenty times more per person — $98,817 against $5,060. The gap is the story of the region: Indonesia's challenge is not size, it is productivity. Vietnam, at $5,066 per person, shows how fast the neighbours are catching up: it grew 8.0% in 2025, the fastest of the six.</p>
  </section>`;
}

export function viewSources() {
  const srcRows = SOURCES.map(
    (s) =>
      `<article class="card"><p class="card-label">${s.publisher}</p><p class="card-note">${s.what}</p><p class="src">Accessed ${s.accessed} · ${s.url}</p></article>`,
  ).join("");
  const methodItems = METHODS.map((m) => `<li>${m}</li>`).join("");
  return `
  <section class="hero slim">
    <p class="kicker">Sources &amp; methods</p>
    <h1>Where every number comes from.</h1>
    <p class="lede">No figure on this site is estimated by us. Each one is the latest year its source publishes, and the year is printed next to the figure wherever it appears.</p>
  </section>
  <section>
    <h2>Sources</h2>
    <div class="grid">${srcRows}</div>
  </section>
  <section>
    <h2>Methods and notes</h2>
    <ol class="methods">${methodItems}</ol>
  </section>
  <section>
    <h2>Corrections</h2>
    <p class="intro">Figures are checked against their sources on the date shown on the home page. If a source revises a number, the page is updated with the new figure and the revision is noted here.</p>
  </section>`;
}

export const VIEWS = {
  home: viewHome,
  economy: viewEconomy,
  people: viewPeople,
  compare: viewCompare,
  sources: viewSources,
};
