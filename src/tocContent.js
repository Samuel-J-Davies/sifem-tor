/**
 * Presentation layer for the Theory of Change.
 *
 * Maps the clean, one-pager summaries (SIFEM official 1-pager) to the
 * detailed underlying nodes in tocData.js. Each visible "cell" shows a
 * concise summary; clicking it reveals the detailed nodes (description,
 * evidence, assumptions, risks) in the side panel.
 *
 * All strings use backtick template literals to avoid any quote-escaping issues.
 */

import { tocNodes } from './tocData'

const pick = (tier, theme) =>
  tocNodes.filter(n => n.data.tier === tier && n.data.theme === theme)

const byId = id => tocNodes.filter(n => n.id === id)

// ─── Palette (derived from SIFEM brand: navy #1c3d57, green #40926b) ──────────
export const THEME = {
  economic:  { name: `Economic`,      accent: `#2f6ea5`, tint: `#eef4fb`, tintStrong: `#dde9f7`, ink: `#1f4a73` },
  climate:   { name: `Climate`,       accent: `#40926b`, tint: `#edf5f1`, tintStrong: `#d7ece1`, ink: `#1d4a36` },
  social:    { name: `Social`,        accent: `#9c7f57`, tint: `#f5f2ec`, tintStrong: `#e9e1d3`, ink: `#5c4a2f` },
  ecosystem: { name: `Cross-cutting`, accent: `#64748b`, tint: `#f1f4f6`, tintStrong: `#e3e8ec`, ink: `#3a4651` },
  input:     { name: `Inputs`,        accent: `#1c3d57`, tint: `#eef2f5`, tintStrong: `#dde4ea`, ink: `#1c3d57` },
}

// ─── Lanes (the three strategic objectives) ───────────────────────────────────
export const LANES = [
  { key: `economic`, label: `Economic Opportunities`,  sublabel: `& Decent Jobs`,                 icon: `TrendingUp` },
  { key: `climate`,  label: `Climate Change`,          sublabel: `& Environmental Protection`,    icon: `Leaf` },
  { key: `social`,   label: `Social Responsibility`,   sublabel: ``,                              icon: `Users` },
]

export const TIERS = [
  { key: `output`,  label: `Outputs` },
  { key: `outcome`, label: `Outcomes` },
  { key: `impact`,  label: `Impact` },
]

// ─── Shared inputs & activities (3 categories) ────────────────────────────────
export const INPUT_CATEGORIES = [
  {
    key: `financial`,
    title: `Financial Instruments`,
    icon: `Banknote`,
    summary: `Provision of long-term capital and mobilisation of private capital.`,
    nodes: pick(`input`, `financial`),
  },
  {
    key: `nonfinancial`,
    title: `Expertise, Governance & ESG Support`,
    icon: `GraduationCap`,
    summary: `Active governance, knowledge transfer and capacity building.`,
    nodes: pick(`input`, `nonfinancial`),
  },
  {
    key: `partnership`,
    title: `Partnerships & Cooperation`,
    icon: `Handshake`,
    summary: `Collaboration with peer DFIs, private investors and industry networks.`,
    nodes: pick(`input`, `partnership`),
  },
]

// ─── Cell summaries (lane × tier), verbatim from the SIFEM one-pager ──────────
const SUMMARY = {
  'economic-output':  `Capital is channelled to SMEs through funds and financial institutions, enabling enterprise investment, expansion, skills development, and improved labour and management practices.`,
  'economic-outcome': `Enterprises grow and formalise, productivity rises, and working conditions improve, leading to stronger local value creation and the creation of more and better jobs.`,
  'economic-impact':  `Sustainable and inclusive economic growth. Decent work.`,

  'climate-output':   `Capital is directed to climate-aligned projects, green infrastructure and green finance products, while fund managers and FIs integrate climate-risk management tools.`,
  'climate-outcome':  `Investments support a just transition to low-carbon, climate-resilient economies, expanding access to affordable, reliable renewable energy and cleaner technologies for enterprises and communities.`,
  'climate-impact':   `Low-carbon and climate-resilient economies.`,

  'social-output':    `Underserved groups gain expanded access to inclusive financial products as fund managers and financial institutions apply gender and inclusion criteria and strengthen client-protection practices.`,
  'social-outcome':   `Access to inclusive financial services improves, strengthening household resilience, supporting women's entrepreneurship and labour participation, and expanding access to essential goods and services for underserved populations.`,
  'social-impact':    `Reduced social and gender inequalities.`,
}

// ─── Cross-cutting ecosystem bands ────────────────────────────────────────────
export const ECOSYSTEM = {
  output: {
    title: `Ecosystem strengthening`,
    summary: `Fund managers and financial institutions improve governance, investment capacity and ESG systems, while private capital mobilisation increases through co-investment.`,
    nodes: byId(`out-cc-1`),
  },
  outcome: {
    title: `Ecosystem strengthening`,
    summary: `Local fund manager and financial institution ecosystems are strengthened, enabling sustained private capital mobilisation and diversified investment flows into high-impact sectors.`,
    nodes: byId(`out-cc-2`),
  },
}

// ─── SDGs per impact lane ─────────────────────────────────────────────────────
export const IMPACT_SDGS = {
  economic: [1, 8, 9],
  climate:  [7, 13, 15],
  social:   [3, 4, 5, 10],
}

export const SDG_LABELS = {
  1: `No Poverty`, 2: `Zero Hunger`, 3: `Good Health & Well-being`, 4: `Quality Education`,
  5: `Gender Equality`, 7: `Affordable & Clean Energy`, 8: `Decent Work & Growth`,
  9: `Industry, Innovation & Infrastructure`, 10: `Reduced Inequalities`,
  11: `Sustainable Cities`, 12: `Responsible Consumption`, 13: `Climate Action`,
  15: `Life on Land`, 17: `Partnerships for the Goals`,
}

// Build a cell descriptor for the side panel.
export function buildCell(laneKey, tierKey) {
  const lane = LANES.find(l => l.key === laneKey)
  return {
    kind: `lane`,
    laneKey,
    tierKey,
    laneName: lane.label,
    tierLabel: TIERS.find(t => t.key === tierKey).label,
    title: tierKey === `impact` ? lane.label : `${lane.label} · ${TIERS.find(t => t.key === tierKey).label}`,
    summary: SUMMARY[`${laneKey}-${tierKey}`],
    nodes: pick(tierKey, laneKey),
    sdgs: tierKey === `impact` ? IMPACT_SDGS[laneKey] : [],
  }
}

export { SUMMARY }
