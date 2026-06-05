/**
 * SIFEM Theory of Change 2025--28
 * Source: SIFEM ToC document v251202, presented to Board of Directors
 *
 * Structure:
 *   tier    : 'input' | 'output' | 'outcome' | 'impact'
 *   theme   : 'economic' | 'climate' | 'social' | 'ecosystem' | 'financial' | 'nonfinancial' | 'partnership'
 *   label   : short card label
 *   metric  : optional one-line indicator shown on card
 *   description : full text for side panel
 *   assumptions : string[]
 *   risks       : string[]
 *   evidence    : string[]
 *   sdgs        : number[]
 */

// ─── THEME CONFIG ─────────────────────────────────────────────────────────────
// Update hex values to match SIFEM brand guide
export const THEME_CONFIG = {
  financial:    { label: "Financial Instruments",     color: "#0E2D5C" },
  nonfinancial: { label: "Non-Financial Instruments", color: "#1A5448" },
  partnership:  { label: "Partnership & Cooperation", color: "#3A5C7A" },
  economic:     { label: "Economic Opportunities",    color: "#1D4ED8" },
  climate:      { label: "Climate & Environment",     color: "#15803D" },
  social:       { label: "Social Responsibility",     color: "#B91C1C" },
  ecosystem:    { label: "Ecosystem Building",        color: "#92400E" },
}

export const tocNodes = [

  // ── INPUTS: FINANCIAL INSTRUMENTS ─────────────────────────────────────────

  {
    id: `inp-fi-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `financial`,
      label: `Long-term Capital Provision`,
      description:
        `Provision of long-term, additional capital -- equity, debt, and mezzanine -- to funds and financial institutions with limited commercial financing. Capital is structured to be catalytic and market-building in developing markets, provided through fund managers to expand investment capacity and strengthen the local private-asset management ecosystem, and directly to financial institutions to increase liquidity for SMEs, households, and priority sectors.`,
      assumptions: [
        `SIFEM's capital addresses real financing gaps and mobilises private co-investment without crowding out commercial funding.`,
        `Fund managers and FIs have governance, systems, and commitment to implement ESG, climate, and gender standards once supported.`,
        `SMEs and end-borrowers can absorb financing and use it productively under stable macro and regulatory conditions.`,
      ],
      risks: [
        `Limited investable pipeline in priority themes (gender, climate, LDCs).`,
        `Insufficient mobilisation of private investors in higher-risk markets.`,
        `Political or macroeconomic instability disrupts investment and deployment.`,
        `Data and reporting gaps hinder verification of results.`,
      ],
      sdgs: [8, 9, 17],
    },
  },
  {
    id: `inp-fi-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `financial`,
      label: `Private Capital Mobilisation`,
      description:
        `Mobilisation of private capital through co-investment and risk-sharing structures, to generate a multiplier effect consistent with Switzerland's IC mandate to leverage public capital. SIFEM's presence as a DFI co-investor reduces perceived risk for commercial investors.`,
      assumptions: [
        `Risk-adjusted returns are sufficient to attract commercial co-investors.`,
        `Private investors respond to signalling effects from SIFEM and other DFIs.`,
      ],
      risks: [
        `Macro shocks shrink private risk appetite despite DFI anchoring.`,
        `Crowding-out risk if DFI terms distort incentives or discourage private capital.`,
      ],
      sdgs: [17],
    },
  },

  // ── INPUTS: NON-FINANCIAL INSTRUMENTS ─────────────────────────────────────

  {
    id: `inp-nfi-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `nonfinancial`,
      label: `Technical Assistance & Capacity Building`,
      description:
        `Technical assistance and capacity building for fund managers and financial institutions to enhance governance, operational performance, gender and climate integration, and risk management. TA is demand-driven and targeted to clear institutional needs.`,
      assumptions: [
        `Technical assistance is demand-driven and targeted to clear institutional needs.`,
        `Local fund managers and FIs have capacity to absorb TA and apply improved practices.`,
      ],
      risks: [
        `Misaligned TA or product design limits adoption or scaling.`,
        `ESG and impact seen as compliance burden, reducing real behavioural change.`,
        `TA not tailored to actual capacity constraints -- limited uptake.`,
      ],
      sdgs: [8, 17],
    },
  },
  {
    id: `inp-nfi-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `nonfinancial`,
      label: `ESG & Impact Standards Promotion`,
      description:
        `Promotion of ESG and impact management standards, aligned with EDFI-harmonised criteria and IFC Performance Standards. Active governance and engagement through fund advisory committees, including E&S committees, and structured monitoring of ESG and impact performance.`,
      assumptions: [
        `DFIs maintain coordinated standards and co-investment strategies.`,
        `Policy environment supports fund formation, capital mobility, and financial sector development.`,
      ],
      risks: [
        `ESG and impact seen as compliance burden rather than value driver.`,
        `Brain drain or turnover in fund manager teams reduces institutional strengthening.`,
      ],
      sdgs: [17],
    },
  },
  {
    id: `inp-nfi-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `nonfinancial`,
      label: `Knowledge Transfer & Data Sharing`,
      description:
        `Annual standardised impact reporting and knowledge transfer initiatives to advance measurement, learning, and accountability across the portfolio. Harmonised IMM practices improve transparency and comparability across investments.`,
      assumptions: [
        `Data and reporting systems are sufficiently robust to generate reliable evidence.`,
        `Knowledge sharing creates spillover effects beyond direct investees.`,
      ],
      risks: [
        `Data and reporting gaps hinder verification of results.`,
        `Harmonisation efforts diluted across different DFI frameworks.`,
      ],
      sdgs: [17],
    },
  },

  // ── INPUTS: PARTNERSHIP & COOPERATION ─────────────────────────────────────

  {
    id: `inp-pc-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `partnership`,
      label: `DFI & Impact Investor Collaboration`,
      description:
        `Collaboration with peer DFIs and impact investors using shared standards and joint approaches that align incentives and reduce perceived risks for private investors. SIFEM's contribution is catalytic and complementary, relying on coordinated action with peers to generate the scale needed to reach broader development objectives.`,
      assumptions: [
        `DFIs maintain coordinated standards and co-investment strategies.`,
        `Private investors respond to signalling effects from SIFEM and other DFIs.`,
      ],
      risks: [
        `Crowding-out risk if DFI terms distort incentives or discourage private capital.`,
        `Weak regulatory environment for private funds limits long-term capital mobilisation.`,
      ],
      sdgs: [17],
    },
  },
  {
    id: `inp-pc-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `input`,
      theme: `partnership`,
      label: `Industry & Policy Network Engagement`,
      description:
        `Engagement in industry and policy networks to advance responsible investment norms, promote an enabling investment environment, and support Switzerland's contribution to international development finance under the IC Strategy 2025--28.`,
      assumptions: [
        `Policy environment supports fund formation, capital mobility, and financial sector development.`,
        `Switzerland's IC mandate provides a stable and credible institutional framework.`,
      ],
      risks: [
        `Policy/regulatory reversals in investee countries undermine results.`,
        `Limited influence of a smaller DFI on global policy norms.`,
      ],
      sdgs: [17],
    },
  },

  // ── OUTPUTS: ECONOMIC ─────────────────────────────────────────────────────

  {
    id: `out-eco-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `economic`,
      label: `Capital Deployed to SMEs & Enterprises`,
      description:
        `Capital deployed through fund managers and financial intermediaries to SMEs and growth-oriented enterprises in developing markets. This includes equity, debt, and mezzanine instruments channelled through the portfolio to high-impact sectors.`,
      evidence: [
        `Finance drives SME growth: Access to new credit increases MSME profits and enables formalisation and innovation. (IFC; Ziegler et al.)`,
        `SMEs create most jobs: SMEs provide roughly two-thirds of formal employment in developing countries and up to 80% in low-income economies. (ILO)`,
      ],
      assumptions: [
        `SMEs use financing productively to expand and innovate.`,
        `Market demand supports enterprise growth and job creation.`,
        `Macroeconomic stability allows enterprises to consolidate gains.`,
      ],
      risks: [
        `Weak demand or business failure limits SME growth.`,
        `Job creation skewed toward informal or low-quality work.`,
      ],
      sdgs: [8, 9],
    },
  },
  {
    id: `out-eco-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `economic`,
      label: `Workers & Entrepreneurs Trained`,
      description:
        `Workers and entrepreneurs trained or upskilled through capacity building programmes embedded in fund manager activities and TA initiatives. Training covers vocational skills, management practices, financial literacy, and entrepreneurship.`,
      evidence: [
        `Training is a key determinant of job quality and wage growth in small firms. (ILO)`,
        `Non-discrimination and fair-wage policies improve performance: Investing in fair wages, benefits, and worker protection yields higher productivity. (IFC)`,
      ],
      assumptions: [
        `Training and technical support are relevant, applied, and sustained after delivery.`,
        `Benefits of formalisation outweigh compliance costs for trained workers and managers.`,
      ],
      risks: [
        `Training fails to translate into productivity or wage gains.`,
        `Gains concentrated among better-off firms or workers; limited inclusion.`,
      ],
      sdgs: [8, 4],
    },
  },
  {
    id: `out-eco-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `economic`,
      label: `Labour & Management Standards Improved`,
      description:
        `Investee enterprises implementing improved labour practices, worker protection standards, and management systems. Standards are aligned with IFC Performance Standards and EDFI principles, promoted through active portfolio engagement.`,
      evidence: [
        `Non-discrimination and fair-wage policies improve performance. (IFC)`,
        `Formalisation increases fiscal contribution: Formal firms are 20% more likely to pay taxes and raise tax amounts by up to 93%. (ADB)`,
      ],
      assumptions: [
        `Labour and management standards are effectively implemented by investees.`,
        `Benefits of formalisation outweigh compliance costs.`,
      ],
      risks: [
        `Labour-standard enforcement weak; poor working conditions persist.`,
        `Formalisation adds cost burden, reducing enterprise competitiveness.`,
        `Safeguard failures or unintended exclusion (e.g., vulnerable groups left behind).`,
      ],
      sdgs: [8],
    },
  },
  {
    id: `out-eco-4`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `economic`,
      label: `Private Capital Mobilised; GPs Strengthened`,
      description:
        `Private capital mobilised through SIFEM's anchor role, and general partners (GPs) equipped with greater operational and management capacity. Demonstration effects from SIFEM commitments reduce risk perception and attract additional commercial LPs.`,
      evidence: [
        `Anchor investments by DFIs materially improve fund viability, support first closes, and catalyse private capital. (IFC, DFI Working Group on Blended Finance)`,
        `Demonstration effects from early-stage DFI commitments reduce risk perception and attract private LPs. (OECD, World Bank)`,
      ],
      assumptions: [
        `Private investors respond to signalling effects from SIFEM and other DFIs.`,
        `Local fund managers have capacity to absorb TA and scale operations.`,
      ],
      risks: [
        `Insufficient mobilisation of private investors in higher-risk markets.`,
        `Brain drain or turnover in fund manager teams reduces institutional strengthening.`,
      ],
      sdgs: [17],
    },
  },

  // ── OUTPUTS: CLIMATE ──────────────────────────────────────────────────────

  {
    id: `out-cli-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `climate`,
      label: `Capital Channelled to Climate-Aligned Projects`,
      description:
        `Capital channelled to climate-aligned projects, green infrastructure, renewable energy, and green finance products. This includes climate-smart agriculture, energy efficiency, circular economy solutions, and other climate-related investments.`,
      evidence: [
        `Green finance channels capital to low-carbon, circular, and resource-efficient projects. (IFC)`,
        `Annual clean-energy investment in EMDEs must more than triple from USD 770 billion to USD 2.8 trillion by early 2030s. (IEA)`,
      ],
      assumptions: [
        `Policy and regulation enable pipeline. Clear RE/EE targets and climate-risk disclosure standards allow projects to scale.`,
        `Local businesses and workers can supply, install, operate, and maintain required inputs for climate-aligned projects.`,
      ],
      risks: [
        `Policy/regulatory reversals or grid constraints delay connections and curtail RE output.`,
        `High cost of capital in EMDEs limits bankability and slows mobilisation despite SIFEM's anchor role.`,
        `Mistargeted "green" products lead to low uptake or greenwashing.`,
      ],
      sdgs: [7, 13],
    },
  },
  {
    id: `out-cli-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `climate`,
      label: `Climate Risk Assessment Integrated`,
      description:
        `Fund managers and FIs integrating climate risk assessment into investment processes, including Paris alignment tools, green taxonomies, and climate scenario analysis. Reflects EDFI requirements and TCFD alignment.`,
      evidence: [
        `Energy efficiency delivers near-term emissions and resilience gains: Efficiency improvements reduce energy intensity and curb energy bills and import dependence. (IEA)`,
        `Financial services support climate resilience: Credit, savings and insurance products help households and MSMEs absorb and adapt to climate shocks. (CGAP)`,
      ],
      assumptions: [
        `Fund managers and FIs have capacity to implement climate-risk tools and taxonomy and report transparently.`,
        `Local frameworks keep new clean energy services affordable while maintaining provider viability.`,
      ],
      risks: [
        `Technology and O&M gaps reduce performance of RE/EE assets; supply-chain issues stall deployment.`,
        `Weak climate-risk integration at FIs despite TA investment.`,
      ],
      sdgs: [13],
    },
  },
  {
    id: `out-cli-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `climate`,
      label: `Renewable Energy Capacity Installed`,
      description:
        `Renewable energy plants and clean infrastructure funded through SIFEM-backed infrastructure funds. Assets generate clean power, displace fossil fuels, and provide reliable energy access to underserved communities and enterprises.`,
      evidence: [
        `770 million people still lack electricity access, mostly in Asia and Africa. Renewable-energy capacity per capita in low-income countries is less than 5% of that in high-income economies.`,
        `Low-carbon investments create new business opportunities and diversify the economy. (World Bank)`,
      ],
      assumptions: [
        `Regulatory environment supports private infrastructure development.`,
        `Long-term offtake agreements or revenue models are in place.`,
        `Investments are planned with community consultation and worker protections.`,
      ],
      risks: [
        `Grid constraints curtail RE output.`,
        `Environmental damage or social harm from land use if projects lack robust E&S due diligence.`,
      ],
      sdgs: [7, 11, 13],
    },
  },

  // ── OUTPUTS: SOCIAL ───────────────────────────────────────────────────────

  {
    id: `out-soc-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `social`,
      label: `Access to Finance Expanded for Underserved Groups`,
      description:
        `Expanding access to finance for underserved groups, including women, youth, rural populations, and low-income clients. Financial intermediaries in the portfolio reach previously excluded individuals and enterprises with credit, savings, payments, and insurance.`,
      evidence: [
        `Access to accounts drives financial use and inclusion: Digital payments adoption rose from 35% and the gender gap in account ownership narrowed to 6 p.p. (World Bank)`,
        `Financial inclusion reduces inequality and boosts growth: Closing gender gaps in finance could raise GDP by up to 23%. (Čihák & Sahay)`,
      ],
      assumptions: [
        `Financial products are appropriately designed, affordable, and supported by client protection standards.`,
        `Women and low-income clients have agency, legal identification, and digital access to use services safely.`,
      ],
      risks: [
        `Mistargeted or poorly designed products lead to over-indebtedness or low take-up.`,
        `Persistent structural barriers (collateral, mobility, social norms) limit effective access.`,
        `Digital divides (devices, connectivity, financial literacy) widen exclusion despite product availability.`,
      ],
      sdgs: [1, 8, 10],
    },
  },
  {
    id: `out-soc-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `social`,
      label: `Gender-Smart & Inclusive Financial Products`,
      description:
        `FIs launching gender-smart and inclusive financial products tailored to women's needs. Products include women-focused MSME lending, collateral-light instruments, digital wallets, and microinsurance with strong client-protection standards.`,
      evidence: [
        `Well-designed women-focused products perform better: lower default rates, stronger repayment. Women-led MSME outreach rises sharply where banks adopt tailored strategies. (IFC; We-Fi)`,
        `Gender equality accelerates macro growth: Countries with lower gender inequality achieve ~2 p.p. higher annual GDP growth. (Hakura et al.)`,
      ],
      assumptions: [
        `Intermediaries can segment clients, manage credit and conduct risk, and track inclusion outcomes.`,
        `Enabling regulation ensures interoperable payments, competition, and incentives for gender-smart finance.`,
      ],
      risks: [
        `Weak monitoring of "gender-smart" labels reduces credibility and impact.`,
        `Macroeconomic or climate shocks reduce repayment capacity and negatively affect inclusion gains.`,
      ],
      sdgs: [5, 8, 10],
    },
  },
  {
    id: `out-soc-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `social`,
      label: `Gender & Inclusion Criteria Applied`,
      description:
        `Fund managers and FIs applying gender and other inclusion criteria in their investment processes, due diligence, and portfolio monitoring. Includes 2X Challenge criteria, gender-disaggregated reporting, and inclusion of rural and low-income client segments.`,
      assumptions: [
        `Fund managers actively apply and report on gender-lens criteria.`,
        `Complementary training and non-financial services enhance women's entrepreneurial capacity.`,
      ],
      risks: [
        `Persistent structural barriers (collateral, mobility, social norms) limit effective reach.`,
        `Weak reporting on gender criteria reduces accountability.`,
      ],
      sdgs: [5, 10],
    },
  },

  // ── OUTPUTS: ECOSYSTEM / CROSS-CUTTING ────────────────────────────────────

  {
    id: `out-cc-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `ecosystem`,
      label: `Fund Manager & FI Governance Strengthened`,
      metric: `Cross-cutting across all themes`,
      description:
        `Fund managers and FIs strengthen governance, risk management and ESG practices across the portfolio. This cross-cutting output underpins all thematic pathways by raising the baseline quality of investment management and social/environmental performance.`,
      evidence: [
        `Local fund manager capabilities correlate with deeper domestic capital markets and SME financing volume. (World Bank)`,
        `Harmonised IMM practices improve transparency and comparability across investments, reducing information asymmetry and supporting investor confidence. (OECD)`,
      ],
      assumptions: [
        `Local fund managers and FIs have capacity to absorb TA and apply improved practices.`,
        `Policy environment supports fund formation, capital mobility, and financial sector development.`,
      ],
      risks: [
        `ESG seen as compliance burden rather than value driver -- limited behavioural change.`,
        `Brain drain or turnover in fund manager teams reduces institutional gains.`,
        `Weak regulatory environment for private funds limits long-term effectiveness.`,
      ],
      sdgs: [17],
    },
  },
  {
    id: `out-cc-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `output`,
      theme: `ecosystem`,
      label: `Local Investment Ecosystems Strengthened`,
      metric: `Cross-cutting across all themes`,
      description:
        `Local private fund manager and FI ecosystems strengthened, with more diversified and sustained capital flows to high-impact sectors. Demonstration effects and co-investment signals from SIFEM and peer DFIs reduce perceived risks and support first closes and fundraising by local managers.`,
      evidence: [
        `Anchor investments by DFIs materially improve fund viability, support first closes, and catalyse private capital. (IFC, DFI Working Group on Blended Finance)`,
        `Demonstration effects from early-stage DFI commitments reduce risk perception and attract private LPs. (OECD, World Bank)`,
      ],
      assumptions: [
        `Private investors respond to signalling effects from SIFEM and other DFIs.`,
        `DFIs maintain coordinated standards and co-investment strategies.`,
      ],
      risks: [
        `Macro shocks shrink private risk appetite despite DFI anchoring.`,
        `Crowding-out risk if DFI terms distort incentives or discourage private capital.`,
        `Weak regulatory environment for private funds limits long-term capital mobilisation.`,
      ],
      sdgs: [17],
    },
  },

  // ── OUTCOMES: ECONOMIC ────────────────────────────────────────────────────

  {
    id: `oc-eco-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `economic`,
      label: `More and Better Jobs Created and Sustained`,
      description:
        `More and better jobs created and sustained across investee enterprises. Quality jobs deliver income, social protection, and career pathways -- particularly for young people in markets with high unemployment and informality.`,
      evidence: [
        `SMEs provide roughly two-thirds of formal employment in developing countries and up to 80% in low-income economies. (ILO)`,
        `Finance drives SME growth: Access to new credit increases MSME profits and enables formalisation and job creation. (IFC; Ziegler et al.)`,
      ],
      assumptions: [
        `Market demand supports enterprise growth and job creation.`,
        `Jobs created are formal, stable, and offer fair wages relative to local standards.`,
      ],
      risks: [
        `Job creation skewed toward informal or low-quality work.`,
        `Gains concentrated among better-off firms or workers; limited inclusion.`,
      ],
      sdgs: [1, 8],
    },
  },
  {
    id: `oc-eco-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `economic`,
      label: `Working Conditions Improved`,
      description:
        `Working conditions improved across investee portfolio companies through implementation of labour standards, fair wages, and worker protection policies. Improvements in health and safety, non-discrimination, and grievance mechanisms raise job quality.`,
      assumptions: [
        `Labour and management standards are effectively implemented and monitored.`,
        `Macroeconomic stability allows enterprises to consolidate improvements.`,
      ],
      risks: [
        `Labour-standard enforcement weak; poor conditions persist despite policies.`,
        `Formalisation pressure adds cost burden, reducing enterprise competitiveness.`,
      ],
      sdgs: [8],
    },
  },
  {
    id: `oc-eco-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `economic`,
      label: `Enterprises Grow and Formalise`,
      description:
        `Enterprises grow and formalise, increasing productivity, turnover, and taxes paid. Formalisation improves access to credit, social protection, and export markets, contributing to broader structural economic development.`,
      evidence: [
        `Formalisation increases fiscal contribution: Formal firms are 20% more likely to pay taxes and raise tax amounts by up to 93%. (ADB)`,
        `Finance drives SME growth: Credit enables formalisation and innovation. (IFC)`,
      ],
      assumptions: [
        `SMEs use financing productively to expand and innovate.`,
        `Benefits of formalisation outweigh compliance costs.`,
      ],
      risks: [
        `Formalisation adds cost burden, reducing competitiveness.`,
        `Weak demand or business failure limits enterprise growth.`,
      ],
      sdgs: [8, 9],
    },
  },
  {
    id: `oc-eco-4`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `economic`,
      label: `Local Value Creation Increases`,
      description:
        `Greater local value creation through SME expansion and linkages with local suppliers. As investee enterprises grow, they source from local supply chains, train local workers, and pay taxes, generating multiplier effects in the local economy.`,
      assumptions: [
        `Local supply chains have capacity to respond to increased enterprise demand.`,
        `Macro conditions support sustained enterprise investment.`,
      ],
      risks: [
        `Import substitution may be limited; local supply chains may be underdeveloped.`,
        `Tax payments limited by incentive regimes or transfer pricing.`,
      ],
      sdgs: [8, 9, 10],
    },
  },

  // ── OUTCOMES: CLIMATE ─────────────────────────────────────────────────────

  {
    id: `oc-cli-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `climate`,
      label: `Cleaner Technologies Adopted`,
      description:
        `More businesses and consumers adopt cleaner and resource-efficient technologies through portfolio enterprises and FIs offering green products. Includes energy-efficient equipment, clean cooking, climate-smart agriculture, and circular economy solutions.`,
      evidence: [
        `Energy efficiency delivers near-term emissions and resilience gains. (IEA)`,
        `Green finance channels capital to low-carbon, circular, and resource-efficient projects. (IFC)`,
      ],
      assumptions: [
        `Fund managers and FIs have capacity to implement climate-risk tools and taxonomy.`,
        `Local frameworks keep clean energy services affordable.`,
      ],
      risks: [
        `Technology and O&M gaps reduce asset performance.`,
        `Mistargeted "green" products lead to low uptake or greenwashing.`,
      ],
      sdgs: [7, 12, 13],
    },
  },
  {
    id: `oc-cli-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `climate`,
      label: `Expanded Access to Renewable Energy`,
      description:
        `Expanded access to affordable, reliable, and renewable energy services for households and enterprises in underserved markets. Clean energy access enables productive use (agro-processing, cold chains, digital services) and displaces expensive fossil-fuel alternatives.`,
      evidence: [
        `770 million people still lack electricity access, mostly in Asia and Africa. RE capacity per capita in low-income countries is less than 5% of high-income levels.`,
        `Low-carbon investments create new business opportunities and diversify the economy. (World Bank)`,
      ],
      assumptions: [
        `Policy and regulation enable pipeline; RE/EE targets are in place.`,
        `Investments are planned with community consultation and worker protections.`,
      ],
      risks: [
        `Grid constraints curtail RE output, weakening outcome signals.`,
        `High cost of capital limits affordability for end users.`,
      ],
      sdgs: [7, 11],
    },
  },
  {
    id: `oc-cli-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `climate`,
      label: `Just Transition to Low-Carbon Economies Supported`,
      description:
        `Investments support a just transition to low-carbon and climate-resilient economies, balancing decarbonisation with social equity. Includes worker transition support, community benefit agreements, and climate-resilient livelihoods.`,
      evidence: [
        `Financial services support climate resilience: Credit, savings and insurance products help households and MSMEs absorb and adapt to climate shocks. (CGAP)`,
        `Low-carbon investments create new business opportunities and diversify the economy. (World Bank)`,
      ],
      assumptions: [
        `Investments are planned with community consultation and worker protections to realise just-transition benefits.`,
        `Policy environment supports a managed transition without stranded assets.`,
      ],
      risks: [
        `Environmental damage or social harm if projects lack robust E&S due diligence.`,
        `Transition pace too fast or too slow for affected communities.`,
      ],
      sdgs: [7, 13, 11],
    },
  },

  // ── OUTCOMES: SOCIAL ──────────────────────────────────────────────────────

  {
    id: `oc-soc-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `social`,
      label: `Household Incomes Improve`,
      description:
        `Household incomes improve through inclusive and sustainable enterprise growth. As enterprises grow and formalise, wages rise, employment becomes more stable, and financial inclusion enables households to invest in productive assets.`,
      evidence: [
        `Financial inclusion reduces inequality and boosts growth. (Čihák & Sahay)`,
        `Finance supports resilience and essential services: Credit, savings, and insurance allow households to absorb shocks and invest in health, education, and assets. (CGAP)`,
      ],
      assumptions: [
        `Wage and income gains are sustained over time and not offset by cost-of-living increases.`,
        `Financial products enable savings and investment, not just consumption.`,
      ],
      risks: [
        `Macroeconomic or climate shocks reduce household incomes and negate gains.`,
        `Gains concentrated among already-included households; extreme poverty not reached.`,
      ],
      sdgs: [1, 8, 10],
    },
  },
  {
    id: `oc-soc-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `social`,
      label: `Women's Economic Participation Strengthened`,
      description:
        "Women's entrepreneurship and participation in the formal economy strengthened. More women access formal employment, start or expand enterprises, and build financial assets through gender-smart financial services and inclusive workplace policies.",
      evidence: [
        `Gender equality accelerates macro growth: Countries with lower gender inequality achieve ~2 p.p. higher annual GDP growth. (Hakura et al.)`,
        `Well-designed women-focused products perform better: lower default rates, stronger repayment. (IFC; We-Fi)`,
      ],
      assumptions: [
        `Social and legal norms allow women to access employment and financial services.`,
        `Complementary training and non-financial services enhance women's capacity and confidence.`,
      ],
      risks: [
        `Persistent structural barriers (collateral, mobility, social norms) limit effective reach.`,
        `Macroeconomic shocks disproportionately affect women workers and entrepreneurs.`,
      ],
      sdgs: [5, 8, 10],
    },
  },
  {
    id: `oc-soc-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `outcome`,
      theme: `social`,
      label: `Access to Essential Goods & Services Improved`,
      description:
        `Improved access to affordable goods and services -- including health, education, and clean water -- for underserved populations. As incomes rise and enterprise ecosystems develop, affordability and availability of essential services improve.`,
      assumptions: [
        `Enterprise growth generates spillover effects on local service availability.`,
        `Financial inclusion enables households to invest in health and education.`,
      ],
      risks: [
        `Income gains may not translate into improved service access if supply constraints persist.`,
        `Governance failures or corruption undermine service quality.`,
      ],
      sdgs: [1, 3, 4, 10],
    },
  },

  // ── IMPACT ────────────────────────────────────────────────────────────────

  {
    id: `imp-1`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `impact`,
      theme: `economic`,
      label: `Sustainable & Inclusive Economic Growth and Decent Work`,
      description:
        `Long-term, sustainable, and inclusive economic growth accompanied by decent work -- SIFEM's primary development objective. Increased enterprise productivity, formalisation, and job quality expand household incomes and local tax bases. Contributes directly to Switzerland's IC Strategy pillar on sustainable economic development and SDG 8.`,
      sdgs: [1, 8, 9, 10, 17],
    },
  },
  {
    id: `imp-2`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `impact`,
      theme: `climate`,
      label: `Low-Carbon & Climate-Resilient Economies`,
      description:
        `Economies transitioning to low-carbon pathways with enhanced climate resilience. Adoption of clean technologies, renewable energy, and resilient practices reduces emissions and vulnerability. Aligns with Switzerland's climate finance commitments under the Paris Agreement and the Federal Council's climate strategy.`,
      sdgs: [7, 11, 12, 13, 15],
    },
  },
  {
    id: `imp-3`,
    type: `tocNode`,
    position: { x: 0, y: 0 },
    data: {
      tier: `impact`,
      theme: `social`,
      label: `Reduced Social & Gender Inequalities`,
      description:
        `Inclusive and gender-smart finance improves access to essential services, smooths economic shocks, and reduces structural barriers facing women, youth, and low-income populations. Contributes to Switzerland's IC objective of reduced inequality and human development.`,
      sdgs: [1, 3, 4, 5, 10],
    },
  },
]

export const tocEdges = [
  // ── Financial Instruments → Outputs
  { id: "e-fi1-eco1",  source: "inp-fi-1", target: "out-eco-1", type: "smoothstep" },
  { id: "e-fi1-cli1",  source: "inp-fi-1", target: "out-cli-1", type: "smoothstep" },
  { id: "e-fi1-soc1",  source: "inp-fi-1", target: "out-soc-1", type: "smoothstep" },
  { id: "e-fi2-eco4",  source: "inp-fi-2", target: "out-eco-4", type: "smoothstep" },
  { id: "e-fi2-cc2",   source: "inp-fi-2", target: "out-cc-2",  type: "smoothstep" },

  // ── Non-Financial Instruments → Outputs
  { id: "e-nfi1-eco2", source: "inp-nfi-1", target: "out-eco-2", type: "smoothstep" },
  { id: "e-nfi1-eco3", source: "inp-nfi-1", target: "out-eco-3", type: "smoothstep" },
  { id: "e-nfi1-cli2", source: "inp-nfi-1", target: "out-cli-2", type: "smoothstep" },
  { id: "e-fi1-cli3",  source: "inp-fi-1",  target: "out-cli-3", type: "smoothstep" },
  { id: "e-nfi1-soc2", source: "inp-nfi-1", target: "out-soc-2", type: "smoothstep" },
  { id: "e-nfi2-cc1",  source: "inp-nfi-2", target: "out-cc-1",  type: "smoothstep" },
  { id: "e-nfi2-soc3", source: "inp-nfi-2", target: "out-soc-3", type: "smoothstep" },
  { id: "e-nfi3-cc1",  source: "inp-nfi-3", target: "out-cc-1",  type: "smoothstep" },
  { id: "e-nfi3-cc2",  source: "inp-nfi-3", target: "out-cc-2",  type: "smoothstep" },

  // ── Partnership → Outputs
  { id: "e-pc1-eco4",  source: "inp-pc-1", target: "out-eco-4", type: "smoothstep" },
  { id: "e-pc1-cc2",   source: "inp-pc-1", target: "out-cc-2",  type: "smoothstep" },
  { id: "e-pc2-cc1",   source: "inp-pc-2", target: "out-cc-1",  type: "smoothstep" },
  { id: "e-pc2-cc2",   source: "inp-pc-2", target: "out-cc-2",  type: "smoothstep" },

  // ── Economic Outputs → Outcomes
  { id: "e-eco1-oc1",  source: "out-eco-1", target: "oc-eco-1", type: "smoothstep" },
  { id: "e-eco1-oc3",  source: "out-eco-1", target: "oc-eco-3", type: "smoothstep" },
  { id: "e-eco2-oc1",  source: "out-eco-2", target: "oc-eco-1", type: "smoothstep" },
  { id: "e-eco2-oc2",  source: "out-eco-2", target: "oc-eco-2", type: "smoothstep" },
  { id: "e-eco3-oc2",  source: "out-eco-3", target: "oc-eco-2", type: "smoothstep" },
  { id: "e-eco3-oc3",  source: "out-eco-3", target: "oc-eco-3", type: "smoothstep" },
  { id: "e-eco4-oc3",  source: "out-eco-4", target: "oc-eco-3", type: "smoothstep" },
  { id: "e-eco4-oc4",  source: "out-eco-4", target: "oc-eco-4", type: "smoothstep" },

  // ── Climate Outputs → Outcomes
  { id: "e-cli1-oc1",  source: "out-cli-1", target: "oc-cli-1", type: "smoothstep" },
  { id: "e-cli1-oc3",  source: "out-cli-1", target: "oc-cli-3", type: "smoothstep" },
  { id: "e-cli2-oc1",  source: "out-cli-2", target: "oc-cli-1", type: "smoothstep" },
  { id: "e-cli2-oc3",  source: "out-cli-2", target: "oc-cli-3", type: "smoothstep" },
  { id: "e-cli3-oc2",  source: "out-cli-3", target: "oc-cli-2", type: "smoothstep" },
  { id: "e-cli3-oc3",  source: "out-cli-3", target: "oc-cli-3", type: "smoothstep" },

  // ── Social Outputs → Outcomes
  { id: "e-soc1-oc1",  source: "out-soc-1", target: "oc-soc-1", type: "smoothstep" },
  { id: "e-soc1-oc3",  source: "out-soc-1", target: "oc-soc-3", type: "smoothstep" },
  { id: "e-soc2-oc1",  source: "out-soc-2", target: "oc-soc-1", type: "smoothstep" },
  { id: "e-soc2-oc2",  source: "out-soc-2", target: "oc-soc-2", type: "smoothstep" },
  { id: "e-soc3-oc2",  source: "out-soc-3", target: "oc-soc-2", type: "smoothstep" },

  // ── Ecosystem Outputs → Outcomes (cross-cutting)
  { id: "e-cc1-eco1",  source: "out-cc-1", target: "oc-eco-1", type: "smoothstep" },
  { id: "e-cc1-eco3",  source: "out-cc-1", target: "oc-eco-3", type: "smoothstep" },
  { id: "e-cc1-cli3",  source: "out-cc-1", target: "oc-cli-3", type: "smoothstep" },
  { id: "e-cc2-eco4",  source: "out-cc-2", target: "oc-eco-4", type: "smoothstep" },
  { id: "e-cc2-soc1",  source: "out-cc-2", target: "oc-soc-1", type: "smoothstep" },

  // ── Economic Outcomes → Impact
  { id: "e-oeco1-imp1", source: "oc-eco-1", target: "imp-1", type: "smoothstep" },
  { id: "e-oeco2-imp1", source: "oc-eco-2", target: "imp-1", type: "smoothstep" },
  { id: "e-oeco3-imp1", source: "oc-eco-3", target: "imp-1", type: "smoothstep" },
  { id: "e-oeco4-imp1", source: "oc-eco-4", target: "imp-1", type: "smoothstep" },

  // ── Climate Outcomes → Impact
  { id: "e-ocli1-imp2", source: "oc-cli-1", target: "imp-2", type: "smoothstep" },
  { id: "e-ocli2-imp2", source: "oc-cli-2", target: "imp-2", type: "smoothstep" },
  { id: "e-ocli3-imp2", source: "oc-cli-3", target: "imp-2", type: "smoothstep" },

  // ── Social Outcomes → Impact
  { id: "e-osoc1-imp3", source: "oc-soc-1", target: "imp-3", type: "smoothstep" },
  { id: "e-osoc2-imp3", source: "oc-soc-2", target: "imp-3", type: "smoothstep" },
  { id: "e-osoc3-imp3", source: "oc-soc-3", target: "imp-3", type: "smoothstep" },

  // ── Cross-theme connections (outcomes feed into multiple impacts)
  { id: "e-osoc1-imp1", source: "oc-soc-1", target: "imp-1", type: "smoothstep" },
  { id: "e-oeco3-imp3", source: "oc-eco-3", target: "imp-3", type: "smoothstep" },
]
