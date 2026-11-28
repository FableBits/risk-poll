// --- Per-metric configuration ---
// Each metric defines: its own answer-code -> label map, which poll years
// to skip (e.g. incompatible coding schemes), which codes are not eligible
// to be ranked/shown (e.g. "Other"/"Nothing"/"Don't know"/"Refused"), and
// how many top categories to show per panel (null = show all categories).
const metricsConfig = {
  Greatest_Risk: {
    labels: {
      1: "Road-related transport accidents/injuries",
      2: "Other transportation-related accidents/injuries",
      3: "Crime/Violence",
      4: "War/Terrorism",
      5: "Personal health condition/illness",
      6: "Drugs, alcohol, smoking",
      7: "COVID-19/Coronavirus related",
      8: "Mental stress/exhaustion",
      9: "Not having enough money",
      10: "Economy-related (unemployment, high prices)",
      11: "Politics/political situation/corruption",
      12: "Internet/technology related risks",
      13: "Water supply or unclean water",
      14: "Unsafe or contaminated food",
      15: "Insufficient food (hunger)",
      16: "Cooking/household accidents",
      17: "Work-related accidents",
      18: "Pollution",
      19: "Climate change/severe weather",
      20: "Non-weather-related disasters",
      21: "Drowning",
      22: "Other",
      23: "Nothing/No risks",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019], // 2019 uses an incompatible coding scheme for this metric
    excludeFromRanking: [22, 23, 98, 99],
    topN: 5,
    rankedOrder: true
  },
  More_Safe: {
    labels: {
      1: "More safe",
      2: "Less safe",
      3: "About as safe",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Disaster5Y: {
    labels: {
      1: "Yes",
      2: "No",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
    Climate_Change: {
    labels: {
      1: "Very serious threat",
      2: " Somewhat serious threat",
      3: " Not a threat at all ",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Food: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Food: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Water: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Water: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Crime: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Crime: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Weather: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Weather: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Mental: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Mental: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Worried_Work: {
    labels: {
      1: "Very worried",
      2: "Somewhat worried",
      3: "Not worried",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Exp2Y_Work: {
    labels: {
      1: "Personally experienced",
      2: "Know someone who has",
      3: "Both",
      4: "Neither",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [98, 99],
    topN: null
  },
  Discrim_Color: {
    labels: {
      1: "Yes",
      2: "No",
      97: "Does not apply",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [97, 98, 99],
    topN: null
  },
  Discrim_Gender: {
    labels: {
      1: "Yes",
      2: "No",
      97: "Does not apply",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [97, 98, 99],
    topN: null
  },
  Discirm_Religion: {
    labels: {
      1: "Yes",
      2: "No",
      97: "Does not apply",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [97, 98, 99],
    topN: null
  },
  Discrim_Ethnic: {
    labels: {
      1: "Yes",
      2: "No",
      97: "Does not apply",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [97, 98, 99],
    topN: null
  },
  Discrim_Disability: {
    labels: {
      1: "Yes",
      2: "No",
      97: "Does not apply",
      98: "Don't know",
      99: "Refused"
    },
    skipYears: [2019],
    excludeFromRanking: [97, 98, 99],
    topN: null
  },
  Resilience_idv: {
    labels: {
      1: "Definitely",
      0.75: "Considerably",
      0.5: "Moderately",
      0.25: "Slightly",
      0: "Barely"  
    },
    order: [1, 0.75, 0.5, 0.25, 0],
    skipYears: [2019],
    excludeFromRanking: [],
    topN: null
  },
  Resilience_hhl: {
    labels: {
      1: "Definitely",
      0.75: "Considerably",
      0.5: "Moderately",
      0.25: "Slightly",
      0: "Barely"      
    },
    order: [1, 0.75, 0.5, 0.25, 0],
    skipYears: [2019],
    excludeFromRanking: [],
    topN: null,
    continuous: true
  },
  Resilience_com: {
    labels: {
      1: "Definitely",
      0.75: "Considerably",
      0.5: "Moderately",
      0.25: "Slightly",
      0: "Barely"      
    },
    order: [1, 0.75, 0.5, 0.25, 0],
    skipYears: [2019],
    excludeFromRanking: [],
    topN: null,
    continuous: true
  },
  Resilience_soc: {
    labels: {
      1: "Definitely",
      0.75: "Considerably",
      0.5: "Moderately",
      0.25: "Slightly",
      0: "Barely"      
    },
    order: [1, 0.75, 0.5, 0.25, 0],
    skipYears: [2019],
    excludeFromRanking: [],
    topN: null,
    continuous: true
  },
};

const ALL_COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belarus", "Belgium", "Benin", "Bolivia", "Bosnia Herzegovina",
  "Botswana", "Brazil", "Bulgaria", "Burkina Faso", "Cambodia", "Cameroon", "Canada", "Chad", "Chile", "China", "Colombia", "Congo Brazzaville", "Costa Rica", "Croatia", "Cyprus",
  "Denmark", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Estonia", "Eswatini", "Ethiopia", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana",
  "Greece", "Guatemala", "Guinea", "Honduras", "Hong Kong", "Hungary", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica",
  "Japan", "Jordan", "Kazakhstan", "Kenya", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Lithuania", "Luxembourg",
  "Madagascar", "Malawi", "Malaysia", "Mali", "Malta", "Mauritania", "Mauritius", "Mexico", "Moldova", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia",
  "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway", "Pakistan", "Palestine", "Panama", "Paraguay", "Peru", "Philippines", "Poland",
  "Portugal", "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "South Africa", "South Korea", "Spain", "Sri Lanka",
  "Sweden", "Switzerland", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tunisia", "Turkey", "Turkmenistan", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States",
  "Uruguay", "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe", "Czech Republic", "Iceland", "Comoros", "Congo Kinshasa", "Somalia", "Oman"
];

const GLOBAL_REGIONS = {
  1: "Eastern Africa", 2: "Central/Western Africa", 3: "Northern Africa", 4: "Southern Africa", 5: "Latin America & the Caribbean",
  6: "Northern America", 7: "Central Asia", 8: "Eastern Asia", 9: "Southeastern Asia", 10: "Southern Asia",
  11: "Middle East", 12: "Eastern Europe", 13: "Northern/Western Europe", 14: "Southern Europe", 15: "Australia & New Zealand"
};

const dimensionValueLabels = {
  Gender: { "1": "Male", "2": "Female" },
  "Age Group": { "1": "15-29", "2": "30-49", "3": "50-64", "4": "65 and over" },
  Education: { "1": "Primary or less (up to 8 years)", "2": "Secondary (9-15 years)", "3": "Tertiary (16 years or more)" },
  "Income Group": { "1": "Poorest 20%", "2": "Second 20%", "3": "Middle 20%", "4": "Fourth 20%", "5": "Richest 20%" },
  Urbanicity: { "1": "Rural area or small town", "2": "Large city or suburb" }
};

const DIMENSION_NAMES = Object.keys(dimensionValueLabels);

// --- Reader-driven place/dimension selection ---
// mode: "country" -> place is a country name, up to 1 dimension (dim1)
// mode: "region"  -> place is a GLOBAL_REGIONS code (1-15), up to 2
//                    dimensions (dim1 + dim2) can be combined
const selection = {
  mode: "country",
  country: "Afghanistan", // placeholder default until the dropdown is wired up
  region: 1,          // placeholder default (Eastern Africa) for region mode
  dim1: { name: "Gender", value: "2" }, // placeholder matches old sample
  dim2: { name: null, value: null }     // region mode only
};

// Known poll years across the whole dataset. Used when falling back to
// per-year country files (folder structure), since static hosting gives
// us no directory listing to discover years dynamically.
const ALL_KNOWN_YEARS = [2019, 2021, 2023, 2025];

// Ordered answer sets get fixed, meaningful colors; everything else
// (e.g. the Greatest_Risk answers) cycles a muted palette, consistently
// across panels.
const fixedColors = {
  "Very worried": "#d9663a", "Somewhat worried": "#d9b44a", "Not worried": "#6f8fa8",
  "Very serious threat": "#d9663a", "Somewhat serious threat": "#d9b44a", "Not a threat at all": "#6f8fa8",
  "Personally experienced": "#d9663a", "Know someone who has": "#d9b44a",
  "Both": "#a67bb5", "Neither": "#6f8fa8", "Yes": "#d9663a", "No": "#5f9fd1",
  "More safe": "#5aa5a0", "Less safe": "#d4694a", "About as safe": "#9a9a9a",
  "Definitely": "#5f9fd1", "Considerably": "#93bfd0", "Moderately": "#d9d2b0",
  "Slightly": "#e0a15a", "Barely": "#d4693a"
};
const fallbackScale = d3.scaleOrdinal([
  "#d9a24a", "#6fb0d8", "#4fa58a", "#c487a8", "#d0663a",
  "#8f9fd8", "#b8c46a", "#a0a0a0", "#4a7fb5", "#d98a8a"
]);
const colorScale = (label) => fixedColors[label.trim()] || fallbackScale(label.trim());

function labelFor(metric, code) {
  const cfg = metricsConfig[metric];
  return (cfg.labels[code] !== undefined ? cfg.labels[code] : String(code));
}

// --- Data loading ---

async function loadCountryFile(metric, country) {
  // Try the flat "one file per country" layout first (all years merged).
  try {
    const flatRes = await fetch(`data/country/${metric}/${country}.json`);
    if (flatRes.ok) return flatRes.json();
  } catch (e) {
    // fall through to folder attempt
  }

  // Fallback: folder-per-country, one file per year. Missing years for a
  // given country are expected (not every country is polled every year),
  // so 404s/errors there just contribute no rows.
  const yearResults = await Promise.all(
    ALL_KNOWN_YEARS.map(async (year) => {
      try {
        const res = await fetch(`data/country/${metric}/${country}/${year}.json`);
        if (!res.ok) return [];
        return res.json();
      } catch (e) {
        return [];
      }
    })
  );
  return yearResults.flat();
}

async function loadGlobalYear(metric, year, regionCode = "Global", dimensionName = "none") {
  // Defensive: not every metric/year combination has a corresponding
  // glregion file. Treat a missing/broken file as "no data for this
  // year" rather than letting one bad fetch break the whole panel.
  try {
    const res = await fetch(`data/glregion/${metric}/${regionCode}/${year}/${dimensionName}.json`);
    if (!res.ok) return [];
    const rows = await res.json();
    // These files don't include "year" or "dimension" fields (both are
    // implied by the folder/filename), so we attach them manually here.
    return rows.map((r) => ({ ...r, year, dimension: dimensionName, dimension_value: r.dimension_1_value }));
  } catch (e) {
    return [];
  }
}

function rankTopCodes(rows, metric) {
  const cfg = metricsConfig[metric];
  const sums = {};

  rows.forEach((row) => {
    const code = Number(row.value_label);
    if (cfg.excludeFromRanking.includes(code)) return;
    if (!sums[code]) sums[code] = { sum: 0, count: 0 };
    sums[code].sum += row.pct;
    sums[code].count += 1;
  });

  const ranked = Object.entries(sums)
    .map(([code, { sum, count }]) => ({ code: Number(code), avg: sum / count }))
    .sort((a, b) => b.avg - a.avg);

  let codes = ranked.map((d) => d.code);
  if (cfg.topN) codes = codes.slice(0, cfg.topN);

  if (!cfg.rankedOrder) {
    const configOrder = cfg.order || Object.keys(cfg.labels).map(Number);
    codes = configOrder.filter((c) => codes.includes(c));
  }

  return codes;
}

function bucketScore(value) {
  if (value < 0.125) return 0;
  if (value < 0.375) return 0.25;
  if (value < 0.625) return 0.5;
  if (value < 0.875) return 0.75;
  return 1;
}

function bucketRows(rows) {
  const grouped = {};
  rows.forEach((row) => {
    const bucket = bucketScore(Number(row.value_label));
    const key = `${row.year}|${row.dimension}|${row.dimension_value}|${row.dimension_2}|${row.dimension_2_value}|${bucket}`;
    if (!grouped[key]) {
      grouped[key] = { ...row, value_label: bucket, pct: 0 };
    }
    grouped[key].pct += row.pct;
  });
  return Object.values(grouped);
}

function lowSampleYears(rows) {
  return new Set(
    rows
      .filter((row) => row.low_sample === 1 || row.low_sample === "1")
      .map((row) => Number(row.year))
  );
}

function buildSeries(rows, codes, metric, years) {
  const byLabel = {};
  codes.forEach((code) => {
    byLabel[labelFor(metric, code)] = new Array(years.length).fill(0);
  });

  rows.forEach((row) => {
    const code = Number(row.value_label);
    if (!codes.includes(code)) return;
    const label = labelFor(metric, code);
    const yearIndex = years.indexOf(row.year);
    if (yearIndex !== -1 && byLabel[label] !== undefined) {
      byLabel[label][yearIndex] = Math.round(row.pct * 100) / 100;
    }
  });

  return Object.entries(byLabel).map(([label, values]) => ({ label, values }));
}

const bar = document.getElementById('controls-bar');
const chart = document.getElementById('chart-area');
const splitChart = document.getElementById('split-chart-area');
function syncChartTop() {
  const top = (58 + bar.offsetHeight + 8) + 'px';
  chart.style.top = top;
  splitChart.style.top = top;
}
syncChartTop();
window.addEventListener('resize', syncChartTop);

async function loadMetricData(metric) {
  const cfg = metricsConfig[metric];
  const isRegionMode = selection.mode === "region";

  let placeRows;
  let fileDim, otherDim; // fileDim = whichever dimension we fetch the file for; otherDim = the dimension_2 filter
  if (isRegionMode) {
    // Region mode: the export only generated each dimension PAIR once,
    // ordered by DIMENSION_NAMES. So regardless of which dropdown (dim1
    // or dim2) the reader put a dimension in, we must always fetch the
    // file for whichever one comes FIRST in that canonical order, and
    // treat the other as the dimension_2 filter - otherwise the file
    // simply won't contain that pairing.
    if (selection.dim1.name && selection.dim2.name) {
      const i1 = DIMENSION_NAMES.indexOf(selection.dim1.name);
      const i2 = DIMENSION_NAMES.indexOf(selection.dim2.name);
      if (i1 <= i2) {
        fileDim = selection.dim1;
        otherDim = selection.dim2;
      } else {
        fileDim = selection.dim2;
        otherDim = selection.dim1;
      }
    } else {
      fileDim = selection.dim1;
      otherDim = { name: null, value: null };
    }

    const regionDimFile = fileDim.name || "none";
    const rowsPerYear = await Promise.all(
      ALL_KNOWN_YEARS.map((year) => loadGlobalYear(metric, year, selection.region, regionDimFile))
    );
    placeRows = rowsPerYear.flat();
  } else {
    placeRows = await loadCountryFile(metric, selection.country);
  }

  // Drop any years this metric excludes (e.g. incompatible coding scheme)
  // before we even compute which years exist.
  let countryRows = placeRows.filter((r) => !cfg.skipYears.includes(r.year));
  const unbucketedCountryRows = countryRows;
  if (cfg.continuous) countryRows = bucketRows(countryRows);

  const years = [...new Set(countryRows.map((r) => r.year))].sort((a, b) => a - b);

  // "own" panel: filtered to the selected dimension(s)/value(s).
  // Country mode uses dim1 only; region mode can combine dim1 + dim2,
  // matched against dimension_2/dimension_2_value in the fetched file.
  const matchesOwnSelection = (r) => {
    if (!isRegionMode) {
      return r.dimension === selection.dim1.name && r.dimension_value === selection.dim1.value;
    }
    const fileDimMatch = r.dimension === fileDim.name && r.dimension_value === fileDim.value;
    if (!otherDim.name) return fileDimMatch && r.dimension_2 === "none" && r.dimension_2_value === "none";
    return fileDimMatch && r.dimension_2 === otherDim.name && r.dimension_2_value === otherDim.value;
  };

  const ownRows = countryRows.filter(matchesOwnSelection);
  const ownLowSampleYears = lowSampleYears(unbucketedCountryRows.filter(matchesOwnSelection));

  // "country"/"place average" panel: no dimensions at all (dimension ===
  // "none" in both country and region mode - region files use "none.json"
  // for this, fetched separately below since dim1 might differ).
  const countryAvgRowsPerYear = isRegionMode
    ? await Promise.all(years.map((year) => loadGlobalYear(metric, year, selection.region, "none")))
    : null;
  let countryAvgRows = isRegionMode
    ? countryAvgRowsPerYear.flat().filter((r) => !cfg.skipYears.includes(r.year))
    : countryRows.filter((r) => r.dimension === "none" && r.dimension_value === "none");
  const unbucketedCountryAvgRows = countryAvgRows;
  if (isRegionMode && cfg.continuous) countryAvgRows = bucketRows(countryAvgRows);

  // "global" panel: one glregion fetch per included year, dimension_2 === "none"
  const globalRowsPerYear = await Promise.all(
    years.map((year) => loadGlobalYear(metric, year))
  );
  let globalRows = globalRowsPerYear
    .flat()
    .filter((r) => r.dimension_2 === "none" && r.dimension_2_value === "none");
  const globalLowSampleYears = lowSampleYears(globalRows);
  if (cfg.continuous) globalRows = bucketRows(globalRows);

  // "dimglobal" panel: global average for the same dimension(s) as "own".
  const gDim1 = isRegionMode ? fileDim : selection.dim1;
  const gDim2 = isRegionMode ? otherDim : { name: null, value: null };
  const dimGlobalPerYear = await Promise.all(
    years.map((year) => loadGlobalYear(metric, year, "Global", gDim1.name))
  );
  let dimGlobalRows = dimGlobalPerYear.flat().filter((r) => {
    if (r.dimension_value !== gDim1.value) return false;
    if (!gDim2.name) return r.dimension_2 === "none" && r.dimension_2_value === "none";
    return r.dimension_2 === gDim2.name && r.dimension_2_value === gDim2.value;
  });
  const dimGlobalLowSampleYears = lowSampleYears(dimGlobalRows);
  if (cfg.continuous) dimGlobalRows = bucketRows(dimGlobalRows);
  const dimGlobalCodes = rankTopCodes(dimGlobalRows, metric);

  // Each panel picks its own top categories independently, ranked by
  // average pct across the included years.
  const ownCodes = rankTopCodes(ownRows, metric);
  const countryCodes = rankTopCodes(countryAvgRows, metric);
  const globalCodes = rankTopCodes(globalRows, metric);

  const countryLowSampleRows = isRegionMode
    ? unbucketedCountryAvgRows
    : unbucketedCountryRows.filter((r) => r.dimension === "none" && r.dimension_value === "none");

  const lowSamples = {
    own: ownLowSampleYears,
    country: lowSampleYears(countryLowSampleRows),
    dimglobal: dimGlobalLowSampleYears,
    global: globalLowSampleYears
  };

  const chartData = {
    own: buildSeries(ownRows, ownCodes, metric, years),
    country: buildSeries(countryAvgRows, countryCodes, metric, years),
    dimglobal: buildSeries(dimGlobalRows, dimGlobalCodes, metric, years),
    global: buildSeries(globalRows, globalCodes, metric, years)   
  };

  return { years, chartData, lowSamples };
}

// --- Metric switching / caching ---
const dataCache = {}; // metric -> { years, chartData }
let loadToken = 0;
let currentDisplayKey = null; // tracks whichever metric/combo is currently shown in the title

// Per-side state: "main" drives the single chart-area (Main Risks/More_Safe),
// "worry"/"experience" drive the split chart-area.
const sideState = {
  main:       { metric: null, years: [], chartData: { own: [], country: [], global: [] } },
  worry:      { metric: null, years: [], chartData: { own: [], country: [], global: [] } },
  experience: { metric: null, years: [], chartData: { own: [], country: [], global: [] } }
};

async function ensureMetricLoaded(metric) {
  if (!dataCache[metric]) {
    dataCache[metric] = await loadMetricData(metric);
  }
  return dataCache[metric];
}

// --- D3 chart drawing ---

let lowSampleOwner = null;

function showLowSampleTooltip(marker) {
  const tooltip = document.getElementById("low-sample-tooltip");
  lowSampleOwner = marker;
  tooltip.hidden = false;

  const markerBox = marker.getBoundingClientRect();
  const tipBox = tooltip.getBoundingClientRect();
  const left = Math.max(10, Math.min(markerBox.left, window.innerWidth - tipBox.width - 10));
  const top = markerBox.top - tipBox.height - 8;

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${Math.max(10, top)}px`;
}

function hideLowSampleTooltip() {
  document.getElementById("low-sample-tooltip").hidden = true;
  lowSampleOwner = null;
}

function drawChart(svgSelector, seriesData, chartYears, animate = false, flaggedYears) {
  const svg = d3.select(svgSelector);
  svg.selectAll("*").remove();

  const node = svg.node();
  const width = node.clientWidth || 300;
  const height = node.clientHeight || 100;
  // const margin = { top: 10, right: 10, bottom: 20, left: 30 };
  const wide = width >= 420; // enough room for series names at the line ends
  // Narrow (mobile) panels also get line-end names, except in the split
  // chart (worry/experience side by side), which has no room for them.
  const isSplit = /-(worry|experience)"/.test(svgSelector);
  const showEndLabels = wide || !isSplit;
  const maxChars = wide ? 18 : 11; // longer names keep their beginning + "…"
  const shortName = (label) => {
    const name = label.trim();
    return name.length > maxChars ? name.slice(0, maxChars - 1) + "…" : name;
  };
  let rightMargin = wide ? 120 : 14;
  if (showEndLabels && !wide) {
    // Reserve just enough room for the longest (shortened) name.
    const probe = svg.append("text").attr("font-size", "10px").attr("font-weight", "600");
    const longest = d3.max(seriesData, (s) => probe.text(shortName(s.label)).node().getComputedTextLength()) || 0;
    probe.remove();
    rightMargin = Math.ceil(longest) + 14;
  }
  const margin = { top: 10, right: rightMargin, bottom: 20, left: 34 };

  svg.attr("viewBox", `0 0 ${width} ${height}`);

  const x = d3.scalePoint()
    .domain(chartYears)
    .range([margin.left, width - margin.right]);

  const maxVal = d3.max(seriesData.flatMap(s => s.values.filter(v => v !== null))) || 10;
  const y = d3.scaleLinear()
    .domain([0, Math.min(100, maxVal * 1.2)]) // 20% headroom, capped at 100
    .range([height - margin.bottom, margin.top]);

  const line = d3.line()
    .defined((d) => d !== null)
    .x((d, i) => x(chartYears[i]))
    .y((d) => y(d));

  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickSize(0).tickPadding(8).tickFormat(d3.format("d")))
    .call((g) => g.select(".domain").attr("stroke", "#444"))
    .call((g) => g.selectAll("text").attr("fill", "#999").attr("font-size", "10px"))
    .call((g) => g.selectAll(".tick text")
      .filter((year) => flaggedYears.has(Number(year)))
      .insert("tspan", function () { return this.firstChild; })
      .attr("fill", "#ff8b6b")
      .attr("font-weight", "bold")
      .text("!\u00a0")
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", "Low sample: fewer than 30 respondents")
      .style("cursor", "pointer")
      .on("pointerenter", (event) => {
        if (event.pointerType === "mouse") showLowSampleTooltip(event.currentTarget);
      })
      .on("pointerleave", (event) => {
        if (document.activeElement !== event.currentTarget) hideLowSampleTooltip();
      })
      .on("focus", (event) => showLowSampleTooltip(event.currentTarget))
      .on("blur", hideLowSampleTooltip)
      .on("click", (event) => showLowSampleTooltip(event.currentTarget))
      .on("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showLowSampleTooltip(event.currentTarget);
        }
      }));

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).ticks(4).tickSize(-(width - margin.left - margin.right)).tickFormat((d) => d + "%"))
    .call((g) => g.select(".domain").remove())
    .call((g) => g.selectAll(".tick line").attr("stroke", "#fff").attr("stroke-opacity", 0.08))
    .call((g) => g.selectAll("text").attr("fill", "#999").attr("font-size", "10px"));

  seriesData.forEach((series) => {
    const path = svg.append("path")
      .datum(series.values)
      .attr("fill", "none")
      .attr("stroke", colorScale(series.label))
      .attr("stroke-width", 2)
      .attr("stroke-linecap", "round")
      .attr("stroke-linejoin", "round")
      .attr("d", line);

    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && path.attr("d")) {
      const length = path.node().getTotalLength();
      if (length > 0) {
        path.attr("stroke-dasharray", `${length} ${length}`)
          .attr("stroke-dashoffset", length)
          .transition()
          .duration(900)
          .ease(d3.easeCubicOut)
          .attr("stroke-dashoffset", 0)
          .on("end", function () {
            d3.select(this).attr("stroke-dasharray", null);
          });
      }
    }

    svg.selectAll(`.label-${series.label.replace(/\W/g, "")}`)
      .data(series.values)
      .enter()
      .filter((d) => d !== null)
      .append("text")
      .attr("x", (d, i) => x(chartYears[i]))
      .attr("y", (d) => y(d) - 8)
      .attr("text-anchor", "middle")
      .attr("font-size", "9px")
      .attr("fill", colorScale(series.label))
      .text((d) => d);

    svg.selectAll(`.dot-${series.label.replace(/\W/g, "")}`)
      .data(series.values)
      .enter()
      .filter((d) => d !== null)
      .append("circle")
      .attr("cx", (d, i) => x(chartYears[i]))
      .attr("cy", (d) => y(d))
      .attr("r", 3.5)
      .attr("fill", colorScale(series.label))
      .attr("stroke", "#1a1a1a")
      .attr("stroke-width", 1.5);
  });
    
  // End-of-line series names: always on wide panels; on narrow (mobile)
  // panels too, except in the split chart.
  if (showEndLabels) {
    const ends = seriesData
      .map((s) => ({ s, y: y(s.values[s.values.length - 1]) }))
      .sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) {
      if (ends[i].y - ends[i - 1].y < 12) ends[i].y = ends[i - 1].y + 12;
    }
    ends.forEach((e) => {
      const name = e.s.label.trim();
      svg.append("text")
        .attr("x", width - margin.right + 8)
        .attr("y", e.y + 3.5)
        .attr("font-size", "10px")
        .attr("font-weight", "600")
        .attr("fill", colorScale(e.s.label))
        .attr("class", "series-end-label")
        .text(shortName(name));
    });
  }
}

function renderLegend(key, seriesData) {
  const container = document.querySelector(`.panel-legend[data-legend="${key}"]`);
  if (!container) return;
  container.innerHTML = "";
  seriesData.forEach((series) => {
    const item = document.createElement("span");
    item.className = "legend-item";

    const swatch = document.createElement("span");
    swatch.className = "legend-swatch";
    swatch.style.backgroundColor = colorScale(series.label);

    const text = document.createElement("span");
    text.textContent = series.label;

    item.appendChild(swatch);
    item.appendChild(text);
    container.appendChild(item);
  });
}

function describeSelection() {
  const place = selection.mode === "country" ? selection.country : GLOBAL_REGIONS[selection.region];

  const dims = [];
  if (selection.dim1.name && selection.dim1.value) {
    dims.push(`${selection.dim1.name} = ${dimensionValueLabels[selection.dim1.name][selection.dim1.value]}`);
  }
  if (selection.mode === "region" && selection.dim2.name && selection.dim2.value) {
    dims.push(`${selection.dim2.name} = ${dimensionValueLabels[selection.dim2.name][selection.dim2.value]}`);
  }

  return { place, dimText: dims.join(", ") };
}

function updatePanelLabels(side) {
  const suffix = side === "main" ? "" : `-${side}`;
  const { place, dimText } = describeSelection();

  const ownEl = document.getElementById(`panel-label-own${suffix}`);
  const countryEl = document.getElementById(`panel-label-country${suffix}`);

  if (ownEl) ownEl.textContent = `Your selection`;
  if (countryEl) {
    countryEl.textContent = selection.mode === "country"
      ? `Country average`
      : `Region average`;
  }
  const dimGlobalEl = document.getElementById(`panel-label-dimglobal${suffix}`);
  if (dimGlobalEl) dimGlobalEl.textContent = `Dimension(s) global average`;

  const cmpText = document.getElementById("cmp-country-text");
  if (cmpText) cmpText.textContent = selection.mode === "country" ? "Country average" : "Region average";
}

const sharedLegendKeys = { main: "main-shared", worry: "worry-shared", experience: "experience-shared" };

function applyLegendMode(side, metric) {
  const suffix = side === "main" ? "" : `-${side}`;
  const panelKeys = ["own", "country", "dimglobal", "global"].map((k) => k + suffix);
  const isGreatestRisk = metric === "Greatest_Risk";

  // Per-panel legends: hidden whenever we're using the shared legend instead.
  panelKeys.forEach((key) => {
    const el = document.querySelector(`.panel-legend[data-legend="${key}"]`);
    if (el) el.classList.toggle("panel-legend-hidden", !isGreatestRisk);
  });

  // Shared legend: shown + populated whenever all 3 panels use the same
  // fixed category list (i.e. everything except Greatest_Risk).
  const sharedEl = document.querySelector(`.panel-legend[data-legend="${sharedLegendKeys[side]}"]`);
  if (!sharedEl) return;
  sharedEl.classList.toggle("visible", !isGreatestRisk);
  if (!isGreatestRisk) {
    // All 3 panels share identical categories for these metrics, so any
    // one panel's series (country panel is always populated) gives us
    // the full label set.
    const cd = sideState[side].chartData;
    const seriesData = [cd.own, cd.country, cd.dimglobal, cd.global]
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)[0] || [];
    renderLegend(sharedLegendKeys[side], seriesData);
  }
}

const panelIds = {
  own: "panel-own",
  country: "panel-country",
  dimglobal: "panel-dimglobal",
  global: "panel-global",
  "own-worry": "panel-own-worry",
  "country-worry": "panel-country-worry",
  "dimglobal-worry": "panel-dimglobal-worry",
  "global-worry": "panel-global-worry",
  "own-experience": "panel-own-experience",
  "country-experience": "panel-country-experience",
  "dimglobal-experience": "panel-dimglobal-experience",
  "global-experience": "panel-global-experience"
};

function redrawPanel(key, side = "main", animate = false) {
  const panelKey = side === "main" ? key : key.replace(`-${side}`, "");
  const data = sideState[side].chartData[panelKey];
  renderLegend(key, data);
  drawChart(`svg[data-series="${key}"]`, data, sideState[side].years, animate, sideState[side].lowSamples[panelKey]);
}

function redrawPanelWithFade(key, side, myLoadToken) {
  const panel = document.getElementById(panelIds[key]);
  if (!panel.classList.contains("visible")) return;
  if (!panel.classList.contains("shown")) { redrawPanel(key, side); return; }
  panel.classList.remove("shown");
  setTimeout(() => {
    if (myLoadToken !== loadToken) return; // a newer selection change took over
    redrawPanel(key, side, true);
    requestAnimationFrame(() => {
      if (myLoadToken === loadToken) panel.classList.add("shown");
    });
  }, 650);
}

// Which comparisons the reader has ticked, in scroll order.
const comparisonOrder = ["country", "dimglobal", "global"];
const enabledComparisons = new Set(comparisonOrder);
const slotState = { main: null, worry: null, experience: null };
const drawnMetric = { main: null, worry: null, experience: null };
let lastStage = 0;

// --- Crossfade logic:
// 1. Fade OUT every panel (opacity -> 0), wait for the fade to finish.
// 2. While invisible, instantly resize panels to the new stage AND
//    redraw their chart content at the new size (no visible deformation,
//    since nothing is visible at this moment).
// 3. Fade IN the panels that should be visible at this stage.
let transitionTokens = { main: 0, worry: 0, experience: 0 };

// If a transition gets interrupted (e.g. a fast mobile scroll fires a new
// stage before the previous one's deferred step runs), the function below
// is called to instantly finish it before the new transition starts - so
// panels are never left half-faded or half-resized.
const pendingCleanup = { main: null, worry: null, experience: null };

// --- Greatest_Risk-only "visible resize" for the own panel ---
// Instead of fading the own panel out/in whenever a comparison is
// added or removed, we let it stay visible and smoothly narrow/widen
// in place, using the FLIP technique: snap the layout + redraw at the
// final size (invisible to the eye, happens in one synchronous step),
// disguise it as the OLD size with a CSS transform, then animate that
// transform back to normal. The comparison panel still uses the
// existing fade in/out.
function flipRiskResize({ compareScope, ownPanel, ownKey, side, oldPanel, newPanel, wantedKey, myToken }) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = ownPanel.querySelector(".chart-svg");
  const adding = !!newPanel;
  const resizeMs = 950;

  function resetInlineStyles() {
    svg.style.transition = "none";
    svg.style.transform = "none";
    svg.style.transformOrigin = "";
    ownPanel.style.position = "";
    ownPanel.style.zIndex = "";
    ownPanel.style.overflow = "";
  }

  // Instantly finishes whatever doResize's animation was meant to settle
  // into, without playing the animation - used both as the interrupted-
  // transition fallback and as the normal "skip the flip" fallback.
  function finishResizeInstantly() {
    resetInlineStyles();
    compareScope.classList.toggle("compare", adding);
    redrawPanel(ownKey, side, false);
    drawnMetric[side] = sideState[side].metric;
  }

  // Resizes the own panel in place, then calls onDone once the
  // disguise-transform animation has actually finished (or immediately
  // if a flip isn't possible/wanted, e.g. reduced motion).
  function doResize(onDone) {
    if (myToken !== transitionTokens[side]) return;
    // Defensive: clear any leftover styles from a transition that got
    // interrupted earlier (interrupted CSS transitions don't always
    // fire transitionend, so stale styles can survive otherwise).
    resetInlineStyles();
    void svg.offsetWidth;
    const beforeRect = svg.getBoundingClientRect();

    compareScope.classList.toggle("compare", adding);
    redrawPanel(ownKey, side, false);
    drawnMetric[side] = sideState[side].metric;

    const afterRect = svg.getBoundingClientRect();
    const canFlip = !reduceMotion && beforeRect.width > 0 && afterRect.width > 0 &&
      beforeRect.height > 0 && afterRect.height > 0;

    if (!canFlip) {
      if (onDone) onDone();
      return;
    }

    const scaleX = beforeRect.width / afterRect.width;
    const scaleY = beforeRect.height / afterRect.height;
    ownPanel.style.position = "relative";
    ownPanel.style.zIndex = "5";
    ownPanel.style.overflow = "visible";
    svg.style.transition = "none";
    svg.style.transformOrigin = "left top";
    svg.style.transform = `scale(${scaleX}, ${scaleY})`;
    void svg.offsetWidth;

    let done = false;
    let fallbackTimer = null;
    const finish = () => {
      if (done) return;
      done = true;
      pendingCleanup[side] = null;
      clearTimeout(fallbackTimer);
      resetInlineStyles();
      svg.removeEventListener("transitionend", finish);
      if (onDone) onDone();
    };

    // If interrupted (a new stage fires before this finishes), cancel
    // this call's own pending listener/timer - otherwise they fire
    // later, on their own schedule, and can clobber whatever transition
    // the NEXT call has since started - then snap to the final state.
    pendingCleanup[side] = () => {
      done = true;
      clearTimeout(fallbackTimer);
      svg.removeEventListener("transitionend", finish);
      resetInlineStyles();
    };

    requestAnimationFrame(() => {
      if (myToken !== transitionTokens[side]) { finish(); return; }
      svg.style.transition = `transform ${resizeMs}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
      svg.style.transform = "scale(1, 1)";
    });

    svg.addEventListener("transitionend", finish);
    fallbackTimer = setTimeout(finish, resizeMs + 100);
  }

  if (adding) {
    // Resize first, and only once it's visibly finished, bring the
    // comparison panel in - so they read as two clearly separate steps.
    pendingCleanup[side] = () => {
      finishResizeInstantly();
      newPanel.classList.add("visible", "shown");
      redrawPanel(wantedKey, side, false);
    };
    doResize(() => {
      if (myToken !== transitionTokens[side]) return;
      newPanel.classList.add("visible");
      pendingCleanup[side] = () => {
        newPanel.classList.add("shown");
        if (!newPanel.dataset.riskDrawn) redrawPanel(wantedKey, side, false);
      };
      requestAnimationFrame(() => {
        if (myToken !== transitionTokens[side]) return;
        if (!newPanel.classList.contains("shown")) {
          redrawPanel(wantedKey, side, true);
        }
        pendingCleanup[side] = () => { newPanel.classList.add("shown"); };
        requestAnimationFrame(() => {
          if (myToken !== transitionTokens[side]) return;
          pendingCleanup[side] = null;
          newPanel.classList.add("shown");
        });
      });
    });
  } else {
    if (oldPanel) oldPanel.classList.remove("shown");
    pendingCleanup[side] = () => {};
    setTimeout(() => {
      if (myToken !== transitionTokens[side]) return;
      pendingCleanup[side] = null;
      if (oldPanel) oldPanel.classList.remove("visible", "shown");
      doResize();
    }, oldPanel ? 650 : 0);
  }
}

// stage 1 = own panel alone; stages 2-4 = own + one comparison.
// Own never fades after its first appearance; only the comparison swaps.
function showPanelsUpTo(stage, side = "main") {
  if (pendingCleanup[side]) {
    const run = pendingCleanup[side];
    pendingCleanup[side] = null;
    run();
  }
  const suffix = side === "main" ? "" : `-${side}`;
  const myToken = ++transitionTokens[side];
  const area = document.getElementById(side === "main" ? "chart-area" : "split-chart-area");
  const ownKey = "own" + suffix;
  const ownPanel = document.getElementById(panelIds[ownKey]);
  const compareScope = side === "main" ? area : ownPanel.closest(".chart-half");
  const wanted = stage >= 2 ? comparisonOrder[stage - 2] : null;
  const wantedKey = wanted && enabledComparisons.has(wanted) ? wanted + suffix : null;
  const prevKey = slotState[side];
  slotState[side] = wantedKey;

  const allPanels = comparisonOrder.map((k) => document.getElementById(panelIds[k + suffix]));
  const fadeMs = 650;

  // Stage 0 (intro): everything hidden.
  if (stage === 0) {
    [ownPanel, ...allPanels].forEach((p) => p.classList.remove("shown"));
    pendingCleanup[side] = () => {
      pendingCleanup[side] = null;
      [ownPanel, ...allPanels].forEach((p) => p.classList.remove("visible"));
      compareScope.classList.remove("compare");
    };
    setTimeout(() => {
      if (myToken !== transitionTokens[side]) return;
      pendingCleanup[side] = null;
      [ownPanel, ...allPanels].forEach((p) => p.classList.remove("visible"));
      compareScope.classList.remove("compare");
    }, fadeMs);
    return;
  }

  const oldPanel = prevKey ? document.getElementById(panelIds[prevKey]) : null;
  const newPanel = wantedKey ? document.getElementById(panelIds[wantedKey]) : null;
  const layoutChanged = compareScope.classList.contains("compare") !== !!newPanel;
  const metricChanged = drawnMetric[side] !== sideState[side].metric;
  const swapping = oldPanel && oldPanel !== newPanel;
  const needFade = ownPanel.classList.contains("visible") && (layoutChanged || metricChanged || swapping);

  const canFlipResize = layoutChanged && !metricChanged && ownPanel.classList.contains("shown");

  if (canFlipResize) {
    flipRiskResize({ compareScope, ownPanel, ownKey, side, oldPanel, newPanel, wantedKey, myToken });
    return;
  }

  if (needFade) {
    if (layoutChanged || metricChanged) ownPanel.classList.remove("shown");
    allPanels.forEach((p) => p.classList.remove("shown"));
  }

  pendingCleanup[side] = () => {
    pendingCleanup[side] = null;
    allPanels.forEach((p) => { if (p !== newPanel) p.classList.remove("visible", "shown"); });
    compareScope.classList.toggle("compare", !!newPanel);
    if (!ownPanel.classList.contains("shown")) redrawPanel(ownKey, side, false);
    drawnMetric[side] = sideState[side].metric;
    if (newPanel && !newPanel.classList.contains("shown")) redrawPanel(wantedKey, side, false);
    ownPanel.classList.add("visible", "shown");
    if (newPanel) newPanel.classList.add("visible", "shown");
  };

  setTimeout(() => {
    if (myToken !== transitionTokens[side]) return;
    pendingCleanup[side] = null;
    allPanels.forEach((p) => { if (p !== newPanel) p.classList.remove("visible", "shown"); });
    compareScope.classList.toggle("compare", !!newPanel);
    ownPanel.classList.add("visible");
    if (newPanel) newPanel.classList.add("visible");

    requestAnimationFrame(() => {
      if (myToken !== transitionTokens[side]) return;
      if (!ownPanel.classList.contains("shown")) {
        redrawPanel(ownKey, side, true);
      }
      drawnMetric[side] = sideState[side].metric;
      if (newPanel && !newPanel.classList.contains("shown")) {
        redrawPanel(wantedKey, side, true);
      }
      requestAnimationFrame(() => {
        if (myToken !== transitionTokens[side]) return;
        pendingCleanup[side] = null;
        ownPanel.classList.add("shown");
        if (newPanel) newPanel.classList.add("shown");
      });
    });
  }, needFade ? fadeMs : 0);
}

// --- Scrollama wiring ---
const titleEl = document.getElementById("question-title");
const categoryLinks = document.querySelectorAll(".category-link");

function setActiveCategory(category) {
  categoryLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.category === category);
  });
}

// --- Category menus (open upward from the bottom category bar) ---
// Hovering a category (mouse) or tapping it (touch) opens a menu with the
// category intro and every question in it. Picking one jumps there with
// the same smooth jump the category names used to do. The orange
// highlight on the bar is still set only by the step the reader lands on.
// Labels are shown as written here; "metric" is the step's data-metric
// (or data-metric-worry in the split category). No metric = the intro.
const CATEGORY_MENU = {
  "main-risks": [
    { label: "Category intro" },
    { label: "Greatest risk", metric: "Greatest_Risk" },
    { label: "Safer than 5 years ago", metric: "More_Safe" },
    { label: "Disaster in past five years", metric: "Disaster5Y" },
    { label: "Climate change", metric: "Climate_Change" }
  ],
  "worry-experience": [
    { label: "Category intro" },
    { label: "Food", metric: "Worried_Food" },
    { label: "Water", metric: "Worried_Water" },
    { label: "Violent crime", metric: "Worried_Crime" },
    { label: "Severe weather", metric: "Worried_Weather" },
    { label: "Mental health", metric: "Worried_Mental" },
    { label: "Work", metric: "Worried_Work" }
  ],
  discrimination: [
    { label: "Category intro" },
    { label: "Skin color", metric: "Discrim_Color" },
    { label: "Gender", metric: "Discrim_Gender" },
    { label: "Religion", metric: "Discirm_Religion" },
    { label: "Ethnicity", metric: "Discrim_Ethnic" },
    { label: "Disability", metric: "Discrim_Disability" }
  ],
  resilience: [
    { label: "Category intro" },
    { label: "Individual", metric: "Resilience_idv" },
    { label: "Household", metric: "Resilience_hhl" },
    { label: "Community", metric: "Resilience_com" },
    { label: "Society", metric: "Resilience_soc" }
  ]
};

// Set once the story is ready (see the Scrollama setup below).
let onCategoryMenuPick = null;
// The step the reader is on, used to mark the current item in orange.
let categoryMenuCurrentStep = null;

const categoryMenu = document.createElement("div");
categoryMenu.id = "category-menu";
categoryMenu.className = "category-menu";
categoryMenu.setAttribute("role", "menu");
categoryMenu.hidden = true;
document.body.appendChild(categoryMenu);

let categoryMenuOpenFor = null;
let categoryMenuCloseTimer = null;
let lastPointerType = "mouse";

function categoryMenuTargetStep(category, metric) {
  if (!metric) return document.querySelector(`.step[data-category="${category}"]`);
  return document.querySelector(
    `.step[data-type="reveal-1"][data-metric="${metric}"], ` +
    `.step[data-type="reveal-1"][data-metric-worry="${metric}"]`
  );
}

function markCategoryMenuCurrent() {
  const step = categoryMenuCurrentStep;
  const curCategory = step ? step.dataset.category : null;
  const curMetric = step ? (step.dataset.metric || step.dataset.metricWorry || null) : null;
  categoryMenu.querySelectorAll(".category-menu-item").forEach((item) => {
    const isCurrent = item.dataset.category === curCategory &&
      (item.dataset.metric || null) === curMetric;
    item.classList.toggle("current", isCurrent);
  });
}

function setCategoryMenuCurrent(stepEl) {
  categoryMenuCurrentStep = stepEl;
  if (!categoryMenu.hidden) markCategoryMenuCurrent();
}

function cancelCategoryMenuClose() {
  clearTimeout(categoryMenuCloseTimer);
  categoryMenuCloseTimer = null;
}

function closeCategoryMenu() {
  cancelCategoryMenuClose();
  categoryMenu.hidden = true;
  categoryMenuOpenFor = null;
  categoryLinks.forEach((link) => link.classList.remove("menu-open"));
}

function scheduleCategoryMenuClose() {
  cancelCategoryMenuClose();
  categoryMenuCloseTimer = setTimeout(closeCategoryMenu, 200);
}

function openCategoryMenu(link) {
  cancelCategoryMenuClose();
  const category = link.dataset.category;
  if (categoryMenuOpenFor !== category) {
    categoryMenu.innerHTML = "";
    (CATEGORY_MENU[category] || []).forEach((entry) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "category-menu-item";
      item.setAttribute("role", "menuitem");
      item.textContent = entry.label;
      item.dataset.category = category;
      if (entry.metric) item.dataset.metric = entry.metric;
      categoryMenu.appendChild(item);
    });
    categoryMenuOpenFor = category;
  }
  categoryLinks.forEach((l) => l.classList.toggle("menu-open", l === link));
  markCategoryMenuCurrent();

  categoryMenu.hidden = false;
  positionCategoryMenu(link);
}

// Place the open menu right above the category bar, centred on the
// category but kept inside the screen edges. Positioned from the top
// (top = bar top - menu height - gap), not from the bottom: on phones the
// screen height used for "bottom" changes as the address bar shows and
// hides, which pushed the menu down over the category names.
function positionCategoryMenu(link) {
  const r = link.getBoundingClientRect();
  const navTop = document.getElementById("category-nav").getBoundingClientRect().top;
  const viewW = document.documentElement.clientWidth;
  const w = categoryMenu.offsetWidth;
  const h = categoryMenu.offsetHeight;
  const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), viewW - w - 8);
  categoryMenu.style.left = `${Math.round(left)}px`;
  categoryMenu.style.top = `${Math.round(Math.min(r.top, navTop) - 8 - h)}px`;
}

// Keep an open menu in place if the screen size changes (rotating the
// phone, the address bar showing or hiding).
window.addEventListener("resize", () => {
  if (categoryMenu.hidden || !categoryMenuOpenFor) return;
  const link = document.querySelector(`.category-link[data-category="${categoryMenuOpenFor}"]`);
  if (link) positionCategoryMenu(link);
});

categoryLinks.forEach((link) => {
  link.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") openCategoryMenu(link);
  });
  link.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") scheduleCategoryMenuClose();
  });
  link.addEventListener("click", () => {
    // Mouse: hovering already opened it; a click just keeps it open.
    // Touch/pen: a tap toggles this category's menu.
    if (lastPointerType !== "mouse" && categoryMenuOpenFor === link.dataset.category && !categoryMenu.hidden) {
      closeCategoryMenu();
    } else {
      openCategoryMenu(link);
    }
  });
});

categoryMenu.addEventListener("pointerenter", cancelCategoryMenuClose);
categoryMenu.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "mouse") scheduleCategoryMenuClose();
});
categoryMenu.addEventListener("click", (e) => {
  const item = e.target.closest(".category-menu-item");
  if (!item) return;
  const step = categoryMenuTargetStep(item.dataset.category, item.dataset.metric);
  closeCategoryMenu();
  if (step && onCategoryMenuPick) onCategoryMenuPick(step);
});

document.addEventListener("pointerdown", (e) => {
  lastPointerType = e.pointerType || "mouse";
  if (categoryMenu.hidden) return;
  if (categoryMenu.contains(e.target) || e.target.closest("#category-nav")) return;
  closeCategoryMenu();
}, true);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !categoryMenu.hidden) closeCategoryMenu();
});

async function handleStepEnter(response) {
  const stepEl = response.element;
  setCategoryMenuCurrent(stepEl);
  const title = stepEl.dataset.title;
  const category = stepEl.dataset.category;
  const type = stepEl.dataset.type;
  const isSplit = category === "worry-experience";

  const isIntro = type === "category-intro";
  document.getElementById("chart-area").classList.toggle("active", !isSplit && !isIntro);
  document.getElementById("split-chart-area").classList.toggle("active", isSplit && !isIntro);

  const stage = type === "reveal-1" ? 1 : type === "reveal-2" ? 2 : type === "reveal-3" ? 3 : type === "reveal-4" ? 4 : 0;
  lastStage = stage;

  function playTitleSwap() {
    titleEl.classList.remove("title-in", "title-out");
    void titleEl.offsetWidth;
    titleEl.classList.add("title-out");
    titleEl.onanimationend = () => {
      titleEl.onanimationend = null;
      titleEl.textContent = title;
      titleEl.classList.remove("title-out");
      void titleEl.offsetWidth;
      titleEl.classList.add("title-in");
    };
  }

  if (!isSplit) {
    const metric = stepEl.dataset.metric;
    // Category-intro steps have a title but no metric - still swap the
    // title for them, just skip the chart-loading logic that follows.
    const titleKey = metric || `intro:${title}`;
    if (titleKey !== currentDisplayKey) {
      playTitleSwap();
      currentDisplayKey = titleKey;
    }
    if (metric && currentDisplayKey === metric) {
      const myLoadToken = ++loadToken;
      const data = await ensureMetricLoaded(metric);
      if (myLoadToken !== loadToken) return;
      sideState.main.metric = metric;
      sideState.main.years = data.years;
      sideState.main.chartData = data.chartData;
      sideState.main.lowSamples = data.lowSamples;
      applyLegendMode("main", metric);
      updatePanelLabels("main");
    }
    setActiveCategory(category);
    showPanelsUpTo(stage, "main");
  } else {
    const worryMetric = stepEl.dataset.metricWorry;
    const expMetric = stepEl.dataset.metricExperience;
    const splitKey = `${worryMetric}|${expMetric}`;
    if (splitKey !== currentDisplayKey) {
      playTitleSwap();
      currentDisplayKey = splitKey;
    }
    const myLoadToken = ++loadToken;
    const [worryData, expData] = await Promise.all([
      worryMetric ? ensureMetricLoaded(worryMetric) : null,
      expMetric ? ensureMetricLoaded(expMetric) : null
    ]);
    if (myLoadToken !== loadToken) return;
    if (worryData) { sideState.worry.metric = worryMetric; sideState.worry.years = worryData.years; sideState.worry.chartData = worryData.chartData; sideState.worry.lowSamples = worryData.lowSamples; applyLegendMode("worry", worryMetric); updatePanelLabels("worry"); }
    if (expData) { sideState.experience.metric = expMetric; sideState.experience.years = expData.years; sideState.experience.chartData = expData.chartData; sideState.experience.lowSamples = expData.lowSamples; applyLegendMode("experience", expMetric); updatePanelLabels("experience"); }

    setActiveCategory(category);
    showPanelsUpTo(stage, "worry");
    showPanelsUpTo(stage, "experience");
  }
}

const scroller = scrollama();

const IS_EMBEDDED = window.self !== window.top;

let lastEnteredStep = null;

// Preload the first metric before enabling scroll-triggered drawing
ensureMetricLoaded("Greatest_Risk").then((data) => {
  sideState.main.metric = "Greatest_Risk";
  sideState.main.years = data.years;
  sideState.main.chartData = data.chartData;
  sideState.main.lowSamples = data.lowSamples;

  scroller
    .setup({
      step: ".step",
      offset: 0.5,
      debug: false,
      ...(IS_EMBEDDED ? { root: document } : {})
    })
    .onStepEnter((response) => {
      if (response.element === lastEnteredStep) return;
      lastEnteredStep = response.element;
      handleStepEnter(response);
    });

  let lastResizeWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    scroller.resize();
    // Mobile browsers fire "resize" when the address bar shows/hides
    // during scroll - that only changes height, not width. Ignore those
    // so a mid-scroll flip-resize animation never gets wiped out by an
    // unrelated, instant redraw.
    const width = window.innerWidth;
    if (width === lastResizeWidth) return;
    lastResizeWidth = width;

    const allKeys = [
      "own", "country", "dimglobal", "global",
      "own-worry", "country-worry", "dimglobal-worry", "global-worry",
      "own-experience", "country-experience", "dimglobal-experience", "global-experience"
    ];
    allKeys.forEach((key) => {
      const panel = document.getElementById(panelIds[key]);
      if (panel.classList.contains("visible")) {
        const side = key.includes("-worry") ? "worry" : key.includes("-experience") ? "experience" : "main";
        redrawPanel(key, side);
      }
    });
  });

  // Smooth jump to a step, used by the category menus. For an intro step
  // the text is centred on screen; for a question it is the question's
  // first (single-panel) step, centred on the line where steps switch.
  let cancelActiveJump = null;

  function jumpToStep(targetStep) {
    // A new pick while a jump is still moving replaces the old jump.
    if (cancelActiveJump) cancelActiveJump();
    const jumpTarget = targetStep.querySelector("p") || targetStep;

    // Smooth scrolling crosses intermediate steps, causing scrollama to
    // fire onStepEnter repeatedly (blinking) and sometimes settle on the
    // wrong step. So: disable scrollama for the duration of the jump,
    // scroll, then manually trigger the correct step once settled.
    scroller.disable();

    let settled = false;
    let lastY = window.scrollY;
    let stableCount = 0;

    const stopTimers = () => {
      settled = true;
      clearInterval(pollId);
      clearTimeout(fallbackId);
      cancelActiveJump = null;
    };

    const finishJump = () => {
      if (settled) return;
      stopTimers();
      scroller.enable();
      lastEnteredStep = targetStep;
      handleStepEnter({ element: targetStep, direction: "down" });
    };

    // Poll scroll position instead of relying on a single scrollend
    // event, which can fire early due to leftover scroll momentum.
    const pollId = setInterval(() => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 1) {
        stableCount++;
        if (stableCount >= 3) finishJump(); // ~150ms of no movement
      } else {
        stableCount = 0;
      }
      lastY = y;
    }, 50);

    // Hard fallback in case something goes wrong.
    const fallbackId = setTimeout(finishJump, IS_EMBEDDED ? 2500 : 1500);

    cancelActiveJump = () => { if (!settled) stopTimers(); };

    if (IS_EMBEDDED && window.storyParentOrigin) {
      // Embedded: this page's scroll position is driven by the blog's
      // scroll, so scrolling here alone would be undone on the next
      // wheel/touch. Ask the blog to scroll to the matching point
      // instead; its progress messages then move this page there.
      const progress = window.storyProgressForStep(jumpTarget);
      parent.postMessage({ type: "story-scroll-to", progress }, window.storyParentOrigin);
    } else {
      jumpTarget.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  onCategoryMenuPick = jumpToStep;
});

// --- Controls bar: populate dropdowns + wire interactions ---

const modeButtons = document.querySelectorAll(".mode-btn");
const placeSelect = document.getElementById("place-select");
const placeSelectLabel = document.getElementById("place-select-label");
const dim1Select = document.getElementById("dimension1-select");
const dim1ValueSelect = document.getElementById("dimension1-value-select");
const dim2Group = document.getElementById("dimension2-group");
const dim2Select = document.getElementById("dimension2-select");
const dim2ValueSelect = document.getElementById("dimension2-value-select");

function populateSelect(selectEl, optionsMap, { includeNone = false, noneLabel = "None" } = {}) {
  selectEl.innerHTML = "";
  if (includeNone) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = noneLabel;
    selectEl.appendChild(opt);
  }
  Object.entries(optionsMap).forEach(([value, label]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    selectEl.appendChild(opt);
  });
}

function populatePlaceSelect() {
  if (selection.mode === "country") {
    placeSelectLabel.textContent = "Country";
    const sorted = [...ALL_COUNTRIES].sort((a, b) => a.localeCompare(b));
    populateSelect(placeSelect, Object.fromEntries(sorted.map((c) => [c, c])));
    placeSelect.value = selection.country;
  } else {
    placeSelectLabel.textContent = "Global region";
    placeSelect.innerHTML = "";
    Object.entries(GLOBAL_REGIONS)
      .sort((a, b) => a[1].localeCompare(b[1]))
      .forEach(([code, name]) => {
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = name;
        placeSelect.appendChild(opt);
      });
    placeSelect.value = String(selection.region);
  }
}

function populateDimensionValueSelect(valueSelectEl, dimensionName, currentValue) {
  if (!dimensionName) {
    valueSelectEl.innerHTML = "";
    valueSelectEl.disabled = true;
    return;
  }
  valueSelectEl.disabled = false;
  populateSelect(valueSelectEl, dimensionValueLabels[dimensionName]);
  if (currentValue) valueSelectEl.value = currentValue;
}

function populateDimensionControls() {
  const dimNameMap = Object.fromEntries(DIMENSION_NAMES.map((d) => [d, d]));

  // Dimension 1 is required in both modes (country-average/region-average
  // panels already cover the "no dimension" case), so no "None" option here.
  const dim1Options = selection.mode === "region" && selection.dim2.name
    ? Object.fromEntries(DIMENSION_NAMES.filter((d) => d !== selection.dim2.name).map((d) => [d, d]))
    : dimNameMap;
  populateSelect(dim1Select, dim1Options);
  if (!selection.dim1.name || !dim1Options[selection.dim1.name]) {
    selection.dim1.name = Object.keys(dim1Options)[0];
  }
  dim1Select.value = selection.dim1.name;
  populateDimensionValueSelect(dim1ValueSelect, selection.dim1.name, selection.dim1.value);
  if (!selection.dim1.value) {
    selection.dim1.value = dim1ValueSelect.value || null;
  }

  dim2Group.classList.toggle("hidden", selection.mode !== "region");
  if (selection.mode === "region") {
    // Dimension 2 keeps "None" (user may want just one dimension), but
    // excludes whatever is currently chosen as Dimension 1.
    const dim2Options = Object.fromEntries(
      DIMENSION_NAMES.filter((d) => d !== selection.dim1.name).map((d) => [d, d])
    );
    populateSelect(dim2Select, dim2Options, { includeNone: true });
    dim2Select.value = selection.dim2.name || "";
    populateDimensionValueSelect(dim2ValueSelect, selection.dim2.name, selection.dim2.value);
  }
}

function readDimensionFromControls(nameSelect, valueSelect) {
  const name = nameSelect.value || null;
  const value = name ? (valueSelect.value || null) : null;
  return { name, value };
}

async function refreshCurrentStep() {
  const myLoadToken = ++loadToken;
  delete dataCache[currentDisplayKey]; // old cache key is now stale for this selection
  Object.keys(dataCache).forEach((k) => delete dataCache[k]); // selection changed: whole cache is stale

  const activeStep = document.querySelector(".step.is-active") || document.querySelector(".step");
  // Re-run whichever side(s) are currently on screen by re-invoking the
  // same logic handleStepEnter uses, keyed off scrollama's last-known step.
  if (currentDisplayKey && currentDisplayKey.includes("|")) {
    const [worryMetric, expMetric] = currentDisplayKey.split("|");
    const [worryData, expData] = await Promise.all([
      worryMetric ? loadMetricData(worryMetric) : null,
      expMetric ? loadMetricData(expMetric) : null
    ]);
    if (myLoadToken !== loadToken) return;
    const [worryMetricName, expMetricName] = currentDisplayKey.split("|");
    if (worryData) { sideState.worry.years = worryData.years; sideState.worry.chartData = worryData.chartData; sideState.worry.lowSamples = worryData.lowSamples; applyLegendMode("worry", worryMetricName); updatePanelLabels("worry"); }
    if (expData) { sideState.experience.years = expData.years; sideState.experience.chartData = expData.chartData; sideState.experience.lowSamples = expData.lowSamples; applyLegendMode("experience", expMetricName); updatePanelLabels("experience"); }
    ["own-worry", "country-worry", "dimglobal-worry", "global-worry", "own-experience", "country-experience", "dimglobal-experience", "global-experience"].forEach((key) => {
      const side = key.includes("-worry") ? "worry" : "experience";
      const panel = document.getElementById(panelIds[key]);
      if (panel.classList.contains("visible")) redrawPanelWithFade(key, side, myLoadToken);
    });
  } else if (currentDisplayKey) {
    const data = await loadMetricData(currentDisplayKey);
    if (myLoadToken !== loadToken) return;
    sideState.main.years = data.years;
    sideState.main.chartData = data.chartData;
    sideState.main.lowSamples = data.lowSamples;
    applyLegendMode("main", currentDisplayKey);
    updatePanelLabels("main");
    ["own", "country", "dimglobal", "global"].forEach((key) => {
      const panel = document.getElementById(panelIds[key]);
      if (panel.classList.contains("visible")) redrawPanelWithFade(key, "main", myLoadToken);
    });
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selection.mode = btn.dataset.mode;
    populatePlaceSelect();
    populateDimensionControls();
    refreshCurrentStep();
  });
});

placeSelect.addEventListener("change", () => {
  if (selection.mode === "country") {
    selection.country = placeSelect.value;
  } else {
    selection.region = Number(placeSelect.value);
  }
  refreshCurrentStep();
});

dim1Select.addEventListener("change", () => {
  selection.dim1 = readDimensionFromControls(dim1Select, dim1ValueSelect);
  populateDimensionValueSelect(dim1ValueSelect, selection.dim1.name, null);
  selection.dim1.value = dim1ValueSelect.value || null;
  // If dim2 was set to the same dimension we just picked for dim1, clear it.
  if (selection.dim2.name === selection.dim1.name) {
    selection.dim2 = { name: null, value: null };
  }
  populateDimensionControls(); // refresh dim2's excluded-options list
  refreshCurrentStep();
});

dim1ValueSelect.addEventListener("change", () => {
  selection.dim1.value = dim1ValueSelect.value || null;
  refreshCurrentStep();
});

dim2Select.addEventListener("change", () => {
  selection.dim2 = readDimensionFromControls(dim2Select, dim2ValueSelect);
  populateDimensionValueSelect(dim2ValueSelect, selection.dim2.name, null);
  selection.dim2.value = dim2ValueSelect.value || null;
  populateDimensionControls(); // refresh dim1's excluded-options list
  refreshCurrentStep();
});

dim2ValueSelect.addEventListener("change", () => {
  selection.dim2.value = dim2ValueSelect.value || null;
  refreshCurrentStep();
});

populatePlaceSelect();
populateDimensionControls();
updatePanelLabels("main");

// --- Comparisons dropdown ---
const cmpBtn = document.getElementById("comparisons-btn");
const cmpMenu = document.getElementById("comparisons-menu");
const cmpBoxes = cmpMenu.querySelectorAll('input[type="checkbox"]');

function closeCmpMenu() { cmpMenu.hidden = true; }

cmpBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!cmpMenu.hidden) return closeCmpMenu();
  const r = cmpBtn.getBoundingClientRect();
  cmpMenu.style.left = `${r.left}px`;
  cmpMenu.style.top = `${r.bottom + 4}px`;
  cmpMenu.hidden = false;
});
cmpMenu.addEventListener("click", (e) => e.stopPropagation());
document.addEventListener("click", closeCmpMenu);

function applyComparisonChange() {
  // Hide the scroll steps of unticked comparisons (reveal-2/3/4 = country/dimglobal/global).
  document.querySelectorAll('.step[data-type^="reveal-"]').forEach((step) => {
    const n = Number(step.dataset.type.split("-")[1]);
    step.classList.toggle("step-skipped", n >= 2 && !enabledComparisons.has(comparisonOrder[n - 2]));
  });
  scroller.resize();

  cmpBtn.textContent = enabledComparisons.size === comparisonOrder.length
    ? "Comparisons"
    : `Comparisons (${enabledComparisons.size})`;

  if (lastStage > 0) {
    if (currentDisplayKey && currentDisplayKey.includes("|")) {
      showPanelsUpTo(lastStage, "worry");
      showPanelsUpTo(lastStage, "experience");
    } else {
      showPanelsUpTo(lastStage, "main");
    }
  }
}

cmpBoxes.forEach((box) => {
  box.addEventListener("change", () => {
    if (box.checked) enabledComparisons.add(box.value);
    else enabledComparisons.delete(box.value);
    applyComparisonChange();
  });
});

// Keep a gap between the chart box and the fixed category bar:
// available height = bar's top edge - chart's sticky top - gap.
const navEl = document.getElementById("category-nav");
function fitChartHeight() {
  const area = document.getElementById("chart-area");
  const top = parseFloat(getComputedStyle(area).top) || 100;
  const avail = navEl.getBoundingClientRect().top - top - 12;
  const h = Math.max(220, Math.min(window.innerHeight * 0.7, avail));
  document.documentElement.style.setProperty("--chart-h", `${h}px`);
}
fitChartHeight();
window.addEventListener("resize", fitChartHeight);
window.addEventListener("load", fitChartHeight);

document.addEventListener("click", (event) => {
  if (lowSampleOwner && event.target !== lowSampleOwner) hideLowSampleTooltip();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideLowSampleTooltip();
});
window.addEventListener("scroll", hideLowSampleTooltip, { passive: true });
window.addEventListener("resize", hideLowSampleTooltip);
