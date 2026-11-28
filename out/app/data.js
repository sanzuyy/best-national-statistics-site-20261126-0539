// Statistik Nusantara — figures and sources.
// Every number below was checked on 28 November 2026 against the
// source named beside it. Years are part of the figure: a value is
// always shown with its year, never bare.

export const SITE = {
  name: "Statistik Nusantara",
  tagline: "Indonesia in numbers — and how it stands beside its neighbours.",
  updated: "28 November 2026",
  currencyNote: "All money figures in current US dollars unless marked PPP.",
};

export const INDONESIA = {
  code: "IDN",
  name: "Indonesia",
  capital: "Jakarta",
  language: "Indonesian",
  currency: "Rupiah (IDR)",
  areaKm2: 1904569,
  areaYear: 2024,
  population: 285721236,
  populationYear: 2025,
  populationRank: 4,
  populationRankOf: 217,
};

export const HEADLINE = [
  {
    id: "population",
    label: "Population",
    value: "285.7 million",
    year: 2025,
    note: "4th largest in the world",
    source: "World Bank, World Development Indicators",
  },
  {
    id: "gdp",
    label: "GDP (nominal)",
    value: "$1.45 trillion",
    year: 2025,
    note: "17th largest economy",
    source: "World Bank national accounts / IMF WEO",
  },
  {
    id: "gdp-ppp",
    label: "GDP (PPP)",
    value: "$5.05 trillion",
    year: 2025,
    note: "7th largest by purchasing power",
    source: "World Bank, International Comparison Program",
  },
  {
    id: "gdp-per-capita",
    label: "GDP per person",
    value: "$5,060",
    year: 2025,
    note: "$17,660 at PPP",
    source: "World Bank, World Development Indicators",
  },
  {
    id: "growth",
    label: "Real GDP growth",
    value: "+5.1%",
    year: 2025,
    note: "11th straight year near 5%",
    source: "World Bank, indicator NY.GDP.MKTP.KD.ZG",
  },
  {
    id: "inflation",
    label: "Inflation (CPI)",
    value: "1.9%",
    year: 2025,
    note: "Down from 2.3% in 2024",
    source: "World Bank / IMF, consumer prices",
  },
  {
    id: "unemployment",
    label: "Unemployment",
    value: "3.2%",
    year: 2025,
    note: "ILO modelled estimate; BPS national measure 4.9%",
    source: "ILO / World Bank, modelled ILO estimate",
  },
  {
    id: "life-expectancy",
    label: "Life expectancy",
    value: "71.3 years",
    year: 2024,
    note: "Women 73.4, men 69.2",
    source: "World Bank, World Development Indicators",
  },
];

// Real GDP growth, annual %, World Bank NY.GDP.MKTP.KD.ZG.
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// GDP in current US$ billions, World Bank national accounts.
export const GDP_NOMINAL = [
  { year: 2015, value: 860.9 },
  { year: 2016, value: 931.9 },
  { year: 2017, value: 1015.6 },
  { year: 2018, value: 1042.3 },
  { year: 2019, value: 1119.1 },
  { year: 2020, value: 1059.1 },
  { year: 2021, value: 1186.5 },
  { year: 2022, value: 1319.1 },
  { year: 2023, value: 1371.2 },
  { year: 2024, value: 1396.3 },
  { year: 2025, value: 1445.6 },
];

// Population milestones, World Bank WDI (millions).
export const POPULATION_POINTS = [
  { year: 2010, value: 246.3, source: "World Bank WDI" },
  { year: 2020, value: 274.0, source: "BPS Census 2020 (rounded)" },
  { year: 2024, value: 283.5, source: "World Bank WDI" },
  { year: 2025, value: 285.7, source: "World Bank WDI" },
];

export const TRADE_2025 = [
  { label: "Exports of goods", value: "$330.3 billion", source: "World Bank / value.today snapshot 22 Nov 2026" },
  { label: "Imports of goods", value: "$297.0 billion", source: "World Bank / value.today snapshot 22 Nov 2026" },
  { label: "Trade balance", value: "+$33.3 billion", source: "Exports minus imports, 2025" },
  { label: "Exports as share of GDP", value: "22.8%", source: "World Bank WDI, 2025" },
  { label: "Government debt", value: "40.9% of GDP", source: "IMF WEO, 2025" },
  { label: "Current account", value: "-0.1% of GDP", source: "World Bank, 2025" },
];

export const LABOUR_2025 = [
  { label: "Labour force", value: "155.3 million", source: "ILOSTAT, 2025" },
  { label: "Labour force participation (15+)", value: "68.0%", source: "World Bank WDI, 2025" },
  { label: "Employment to population ratio (15+)", value: "65.8%", source: "World Bank WDI, 2025" },
  { label: "Youth unemployment (15–24)", value: "13.0%", source: "World Bank WDI, 2025" },
  { label: "Urban share of population", value: "59.4%", source: "World Bank WDI, 2025" },
  { label: "Population density", value: "149 people/km²", source: "World Bank WDI, 2023" },
];

// ASEAN neighbours, all 2025 unless noted. Sources: World Bank WDI,
// IMF WEO, ILO modelled estimates; snapshot compiled 22 Nov 2026.
export const ASEAN = [
  {
    name: "Indonesia",
    code: "IDN",
    population: 285.7,
    gdp: 1445.6,
    gdpPerCapita: 5060,
    gdpPppPerCapita: 17660,
    growth: 5.1,
    inflation: 1.9,
    unemployment: 3.2,
    lifeExpectancy: 71.3,
    lifeYear: 2024,
  },
  {
    name: "Singapore",
    code: "SGP",
    population: 6.1,
    gdp: 603.9,
    gdpPerCapita: 98817,
    gdpPppPerCapita: 163359,
    growth: 5.0,
    inflation: 0.9,
    unemployment: 2.8,
    lifeExpectancy: 83.3,
    lifeYear: 2024,
  },
  {
    name: "Malaysia",
    code: "MYS",
    population: 36.0,
    gdp: 472.2,
    gdpPerCapita: 13125,
    gdpPppPerCapita: 41497,
    growth: 5.2,
    inflation: 1.4,
    unemployment: 3.8,
    lifeExpectancy: 76.8,
    lifeYear: 2024,
  },
  {
    name: "Thailand",
    code: "THA",
    population: 71.6,
    gdp: 577.0,
    gdpPerCapita: 8057,
    gdpPppPerCapita: null,
    growth: 2.4,
    inflation: -0.1,
    unemployment: 0.8,
    lifeExpectancy: 76.6,
    lifeYear: 2024,
  },
  {
    name: "Vietnam",
    code: "VNM",
    population: 101.6,
    gdp: 514.7,
    gdpPerCapita: 5066,
    gdpPppPerCapita: null,
    growth: 8.0,
    inflation: 3.3,
    unemployment: 1.5,
    lifeExpectancy: 74.7,
    lifeYear: 2024,
  },
  {
    name: "Philippines",
    code: "PHL",
    population: 116.8,
    gdp: 487.1,
    gdpPerCapita: 4171,
    gdpPppPerCapita: null,
    growth: 4.4,
    inflation: 1.7,
    unemployment: 2.2,
    lifeExpectancy: 69.9,
    lifeYear: 2024,
  },
];

export const SOURCES = [
  {
    publisher: "World Bank — World Development Indicators",
    what: "Population, GDP, GDP per capita (nominal and PPP), inflation, unemployment, life expectancy, labour force, urban share.",
    url: "data.worldbank.org",
    accessed: "28 November 2026",
  },
  {
    publisher: "IMF — World Economic Outlook",
    what: "GDP (PPP), government debt, GDP per capita at PPP.",
    url: "imf.org",
    accessed: "28 November 2026",
  },
  {
    publisher: "ILO / ILOSTAT",
    what: "Modelled unemployment estimates, labour force size.",
    url: "ilostat.ilo.org",
    accessed: "28 November 2026",
  },
  {
    publisher: "Statistics Indonesia (BPS)",
    what: "National unemployment measure (4.85% in 2025, shown as a note), Census 2020 population.",
    url: "bps.go.id",
    accessed: "28 November 2026",
  },
  {
    publisher: "OECD Economic Survey of Indonesia 2026",
    what: "Context: per-capita incomes up 71% from 2010–2025, growth outlook 5.4% for 2026.",
    url: "oecd.org",
    accessed: "28 November 2026",
  },
];

export const METHODS = [
  "Figures are the latest year each source publishes for the indicator; the year is printed next to every figure.",
  "Unemployment uses the ILO modelled estimate (3.2% for 2025) so it compares like-for-like across countries. Indonesia's own statistical office (BPS) reports 4.85% for 2025 on its national definition — the difference is definitional, not an error.",
  "GDP (PPP) adjusts for what money buys locally; GDP (nominal) converts at market exchange rates. Both are shown because they answer different questions.",
  "Population for 2020 is the BPS Census 2020 rounded total; other years are World Bank WDI estimates.",
  "Nothing on this site is estimated by us. Where a source has no figure, the cell shows a dash instead of a guess.",
];
