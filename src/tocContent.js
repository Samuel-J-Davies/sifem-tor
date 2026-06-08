/**
 * Content + asset layer for the guided Theory of Change experience.
 * Maps the SIFEM one-pager summaries to the detailed nodes in tocData.js,
 * and carries the brand palette, stage definitions, causal transitions,
 * SDG mappings and the official SDG / logo SVG assets.
 *
 * All strings use backtick template literals to avoid quote-escaping issues.
 */
import { tocNodes } from './tocData'

import logo from './assets/Logo_SIFEM.svg'
import sdg1 from './assets/sdg/SDG_1.svg'
import sdg3 from './assets/sdg/SDG_3.svg'
import sdg4 from './assets/sdg/SDG_4.svg'
import sdg5 from './assets/sdg/SDG_5.svg'
import sdg7 from './assets/sdg/SDG_7.svg'
import sdg8 from './assets/sdg/SDG_8.svg'
import sdg9 from './assets/sdg/SDG_9.svg'
import sdg10 from './assets/sdg/SDG_10.svg'
import sdg13 from './assets/sdg/SDG_13.svg'
import sdg15 from './assets/sdg/SDG_15.svg'

export const LOGO = logo
export const SDG = { 1: sdg1, 3: sdg3, 4: sdg4, 5: sdg5, 7: sdg7, 8: sdg8, 9: sdg9, 10: sdg10, 13: sdg13, 15: sdg15 }

const pick = (tier, theme) => tocNodes.filter(n => n.data.tier === tier && n.data.theme === theme)
const byId = id => tocNodes.find(n => n.id === id)

// ── Pathways (the three strategic objectives) ────────────────────────────────
export const PATH = {
  economic: { name: `Economic Opportunities`, sub: `& Decent Jobs`,              icon: `TrendingUp`, accent: `#2f6ea5`, accentDark: `#245a86`, tint: `#eef4fb`, tintStrong: `#dde9f7`, ink: `#1f4a73` },
  climate:  { name: `Climate Change`,          sub: `& Environmental Protection`, icon: `Leaf`,       accent: `#40926b`, accentDark: `#347a59`, tint: `#edf5f1`, tintStrong: `#d7ece1`, ink: `#1d4a36` },
  social:   { name: `Social Responsibility`,   sub: ``,                           icon: `Users`,      accent: `#9c7f57`, accentDark: `#836a47`, tint: `#f5f2ec`, tintStrong: `#e9e1d3`, ink: `#5c4a2f` },
}
export const ORDER = [`economic`, `climate`, `social`]

export const STAGES = [
  { key: `input`,   step: `Inputs`,   eyebrow: `Inputs & Activities`, title: `Where the pathway begins` },
  { key: `output`,  step: `Outputs`,  eyebrow: `Outputs`,             title: `What SIFEM's support produces` },
  { key: `outcome`, step: `Outcomes`, eyebrow: `Outcomes`,            title: `The changes that follow` },
  { key: `impact`,  step: `Impact`,   eyebrow: `Impact`,              title: `The lasting impact` },
]

export const INPUT_CATEGORIES = [
  { key: `financial`,    title: `Financial Instruments`,                icon: `Banknote`,       summary: `Provision of long-term capital and mobilisation of private capital.`, nodes: pick(`input`, `financial`) },
  { key: `nonfinancial`, title: `Expertise, Governance & ESG Support`,  icon: `GraduationCap`,  summary: `Active governance, knowledge transfer and capacity building.`,         nodes: pick(`input`, `nonfinancial`) },
  { key: `partnership`,  title: `Partnerships & Cooperation`,           icon: `Handshake`,      summary: `Collaboration with peer DFIs, private investors and industry networks.`, nodes: pick(`input`, `partnership`) },
]

export const SUMMARY = {
  'input': `Every pathway starts from the same foundation: SIFEM's core activities and the capital, expertise and partnerships it brings to each investment.`,
  'economic-output':  `Capital is channelled to SMEs through funds and financial institutions, enabling enterprise investment, expansion, skills development, and improved labour and management practices.`,
  'economic-outcome': `Enterprises grow and formalise, productivity rises, and working conditions improve, leading to stronger local value creation and the creation of more and better jobs.`,
  'economic-impact':  `Sustainable and inclusive economic growth, and decent work.`,
  'climate-output':   `Capital is directed to climate-aligned projects, green infrastructure and green finance products, while fund managers and FIs integrate climate-risk management tools.`,
  'climate-outcome':  `Investments support a just transition to low-carbon, climate-resilient economies, expanding access to affordable, reliable renewable energy and cleaner technologies for enterprises and communities.`,
  'climate-impact':   `Low-carbon and climate-resilient economies.`,
  'social-output':    `Underserved groups gain expanded access to inclusive financial products as fund managers and financial institutions apply gender and inclusion criteria and strengthen client-protection practices.`,
  'social-outcome':   `Access to inclusive financial services improves, strengthening household resilience, supporting women's entrepreneurship and labour participation, and expanding access to essential goods and services for underserved populations.`,
  'social-impact':    `Reduced social and gender inequalities.`,
}

export const ECOSYSTEM = {
  output:  { summary: `Fund managers and financial institutions improve governance, investment capacity and ESG systems, while private capital mobilisation increases through co-investment.`, node: byId(`out-cc-1`) },
  outcome: { summary: `Local fund manager and financial institution ecosystems are strengthened, enabling sustained private capital mobilisation and diversified investment flows into high-impact sectors.`, node: byId(`out-cc-2`) },
}

export const TRANSITIONS = {
  economic: [`With capital, expertise and partnerships in place, SIFEM channels investment into enterprises.`, `As investment and capacity reach SMEs, those enterprises begin to grow and improve.`, `Sustained enterprise growth and better jobs compound into lasting economic transformation.`],
  climate:  [`Those same inputs are steered toward climate-aligned investment and green finance.`, `As green capital flows and climate risk is managed, a just low-carbon transition takes hold.`, `Cleaner energy and resilient investment converge on low-carbon, climate-resilient economies.`],
  social:   [`SIFEM applies gender and inclusion criteria to direct its inputs toward underserved groups.`, `As inclusive financial products expand, access and resilience improve for those populations.`, `Broader inclusion and stronger household resilience reduce social and gender inequalities.`],
}

export const IMPACT_SDGS = { economic: [1, 8, 9], climate: [7, 13, 15], social: [3, 4, 5, 10] }

export const SDG_LABELS = {
  1: `No Poverty`, 3: `Good Health & Well-being`, 4: `Quality Education`, 5: `Gender Equality`,
  7: `Affordable & Clean Energy`, 8: `Decent Work & Growth`, 9: `Industry & Innovation`,
  10: `Reduced Inequalities`, 13: `Climate Action`, 15: `Life on Land`,
}

export const nodesFor = (tier, theme) => pick(tier, theme)
export const nodeById = byId
