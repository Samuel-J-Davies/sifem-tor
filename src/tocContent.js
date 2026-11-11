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
  // Colours from SIFEM's brand tokens (sifem.ch) and the pillar colours of the
  // Theory of Change figure in the Business Report: blue, green, stone.
  economic: { name: `Economic Opportunities`, sub: `and Decent Jobs`,              accent: `#2B5175`, rule: `#3E6C98`, accentDark: `#203C56`, tint: `#EDF3F9`, tintStrong: `#C3D9EF`, ink: `#203C56` },
  climate:  { name: `Climate Change`,          sub: `and Environmental Protection`, accent: `#2F6D4D`, rule: `#429268`, accentDark: `#22543A`, tint: `#EEF6F1`, tintStrong: `#CDE9DB`, ink: `#183C29` },
  social:   { name: `Social Responsibility`,   sub: ``,                             accent: `#635C54`, rule: `#999087`, accentDark: `#47413B`, tint: `#F3F1EF`, tintStrong: `#E3DED7`, ink: `#47413B` },
}
export const ORDER = [`economic`, `climate`, `social`]

export const STAGES = [
  { key: `input`,   step: `Inputs`,   eyebrow: `Activities and inputs`, title: `What SIFEM brings to each investment` },
  { key: `output`,  step: `Outputs`,  eyebrow: `Outputs`,               title: `What SIFEM's support produces` },
  { key: `outcome`, step: `Outcomes`, eyebrow: `Outcomes`,              title: `The changes that follow` },
  { key: `impact`,  step: `Impact`,   eyebrow: `Impact`,                title: `The long-term impact` },
]

export const INPUT_CATEGORIES = [
  { key: `financial`,    title: `Financial instruments`,                summary: `Provision of long-term capital and mobilisation of private capital.`, nodes: pick(`input`, `financial`) },
  { key: `nonfinancial`, title: `Expertise, governance and ESG support`, summary: `Active governance, knowledge transfer and capacity building.`,         nodes: pick(`input`, `nonfinancial`) },
  { key: `partnership`,  title: `Partnerships and cooperation`,         summary: `Collaboration with peer DFIs, private investors and industry networks.`, nodes: pick(`input`, `partnership`) },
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

// ── Monitoring indicators (SIFEM ToC indicator mapping). Indicator sets are
// drawn from the SIFEM reporting templates and investment records and mapped to
// the input categories and the output/outcome nodes of each pathway.
export const INPUT_INDICATORS = {
  financial:    [`SIFEM commitments by instrument`, `Commitments to LDCs and priority countries`, `Commitments to climate targets`, `Commitments to gender/inclusion criteria (2X)`],
  nonfinancial: [`Number of LPAC/advisory committee seats`, `E&S/ESG committee participation`, `TA amount committed and projects approved`, `ESG/impact reporting completion`],
  partnership:  [`Number of co-investing DFIs/MDBs`, `Number of private co-investors`, `SIFEM participation in relevant DFI/industry initiatives`],
}

export const INDICATORS = {
  // Outputs
  'out-eco-1': [`Number of enterprises financed`, `Number of SMEs financed`, `Number and value of SME loans outstanding`],
  'out-eco-2': [`Employees trained, disaggregated by gender (number and hours)`],
  'out-eco-3': [`Workers' grievance mechanism in place`, `Number of complaints through grievance mechanism`, `Employee benefits`],
  'out-cli-1': [`Number and volume of climate-aligned investments`, `Number of FIs offering green finance products`, `Number and value of climate/green financing loans provided by FIs`],
  'out-cli-2': [`Climate resilience strategy in place`, `Climate risk assessment integrated into investment/credit processes`],
  'out-cli-3': [`Energy capacity installed`, `Type of energy`],
  'out-soc-1': [`Clients reached, including rural, smallholder and low-income beneficiaries and women-owned/led enterprises`, `Client protection certification`, `Client complaints mechanism`, `Product design and delivery training`, `Number and value of micro loans`, `Number and value of SME loans`],
  'out-soc-2': [`Products targeted to women`, `Number and value of loans to female and women-owned/led enterprise clients`, `Women-led SMEs financed`],
  'out-soc-3': [`Share of funds and FIs applying gender criteria (2X)`],
  'out-cc-1': [`Number of fund managers/FIs receiving TA`, `ESMS implemented or updated`, `ESG staff/responsible officer`, `Public ESG/impact reporting`, `Impact reporting completion rate`],

  // Outcomes
  'oc-eco-1': [`Jobs supported by type of contract, disaggregated by gender`, `Share of permanent employment`, `Youth employment`],
  'oc-eco-2': [`Employee voluntary and involuntary turnover rate`, `Number of women in senior management positions`, `Number of women on boards`, `Women's career advancement initiative in place`, `Average employee wage`],
  'oc-eco-3': [`Sales revenue`, `EBITDA`, `Net income`, `Retained earnings`],
  'oc-eco-4': [`Tax and other governmental fees paid`],
  'oc-cli-1': [`Wastewater treated`, `Sustainable management of natural resources`],
  'oc-cli-2': [`Clean energy produced`],
  'oc-cli-3': [`GHG emissions avoided`, `Scope 1, 2 and 3 emissions`, `Jobs supported in climate-aligned investments by contract type, disaggregated by gender`, `Share of permanent jobs in climate-aligned investments`, `Employees trained in climate-aligned investments`],
  'oc-soc-1': [`Number of farmers reached`, `Food produced and/or processed`, `Employee wage`],
  'oc-soc-2': [`Share of female ownership`, `Number of women founders`, `Number of women-led enterprises financed`, `Number of women on boards`],
  'oc-soc-3': [`Number of beneficiaries of healthcare products/services`, `Number of healthcare and education facilities served`, `Number of students enrolled`],
  'out-cc-2': [`Mobilisation ratio`, `Third-party capital raised`, `Number of co-investors`, `Funds reaching first close with SIFEM participation`, `Successor funds raised`, `Share of commitments to local/regional fund managers`],
}
