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
      label: `Long-term capital provision`,
      description:
        `Provision of long-term, additional capital (equity, debt, mezzanine) to funds and financial institutions with limited commercial financing, structured to be market-building in developing markets. Capital is provided through fund managers to expand investment capacity and strengthen the local private-asset management ecosystem, and directly to financial institutions to increase liquidity for micro and small businesses, households and priority sectors.`,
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
      label: `Private capital mobilisation`,
      description:
        `Mobilisation of private capital through co-investment and risk-sharing structures, to generate a multiplier effect consistent with Switzerland's IC mandate to leverage public capital.`,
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
      label: `Technical assistance and capacity building`,
      description:
        `Technical assistance and capacity building for fund managers and financial institutions to enhance governance, operational performance, gender and climate integration, and risk management.`,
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
      label: `ESG and impact standards promotion`,
      description:
        `Promotion of ESG and impact management standards, aligned with EDFI-harmonised criteria and IFC Performance Standards, with active governance and engagement through fund advisory committees, including E&S committees, and structured monitoring of ESG and impact performance.`,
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
      label: `Knowledge transfer and data sharing`,
      description:
        `Knowledge transfer and data sharing, including annual standardised impact reporting.`,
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
      label: `DFI and impact investor collaboration`,
      description:
        `Collaboration with peer DFIs and impact investors using shared standards and joint approaches that align incentives and reduce perceived risks for private investors.`,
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
      label: `Industry and policy network engagement`,
      description:
        `Engagement in industry and policy networks to advance responsible investment norms, promote an enabling investment environment and support Switzerland's contribution to international development finance.`,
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
      label: `Capital deployed to SMEs and enterprises`,
      description:
        `Capital deployed through fund managers and financial intermediaries to SMEs and growth-oriented enterprises in developing countries. This includes equity, debt, and mezzanine instruments channelled through the portfolio to high-impact sectors.`,
      evidence: [
        { text: `Finance drives SME growth: access to new credit increases MSME profits and enables formalisation and innovation.`, refs: [{ label: `IFC`, url: `https://documents1.worldbank.org/curated/en/653831510568517947/pdf/121264-WP-PUBLIC-MSMEReportFINAL.pdf` }, { label: `Ziegler et al.`, url: `https://www.jbs.cam.ac.uk/wp-content/uploads/2022/12/2022-ccaf-asean-access-to-digital-finance-study.pdf` }], strength: `strong` },
        { text: `SMEs create most jobs: SMEs provide roughly two-thirds of formal employment in developing countries and up to 80% in low-income economies.`, refs: [{ label: `ILO`, url: `https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_emp/%40emp_ent/%40ifp_seed/documents/publication/wcms_216909.pdf` }], strength: `strong` },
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
      label: `Workers and entrepreneurs trained`,
      description:
        `Workers and entrepreneurs trained or upskilled, strengthening skills, employability, and business capabilities, including for women.`,
      evidence: [
        { text: `Training is a key determinant of job quality and wage growth in small firms.`, refs: [{ label: `ILO`, url: `https://www.ilo.org/media/308391/download` }], strength: `strong` },
        { text: `Non-discrimination and fair-wage policies improve performance: investing in fair wages, benefits and worker protection yields higher productivity.`, refs: [{ label: `IFC`, url: `https://www.ifc.org/content/dam/ifc/doc/2023/inclusive-employment-advancing-economic-opportunities-at-bop.pdf` }], strength: `strong` },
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
      label: `Labour and management standards improved`,
      description:
        `Investee companies implementing improved labour practices and management systems, through stronger worker protection mechanisms, employee benefits, and responsive grievance management systems.`,
      evidence: [
        { text: `Non-discrimination and fair-wage policies improve performance.`, refs: [{ label: `IFC`, url: `https://www.ifc.org/content/dam/ifc/doc/2023/inclusive-employment-advancing-economic-opportunities-at-bop.pdf` }], strength: `strong` },
      ],
      assumptions: [
        `Labour and management standards are effectively implemented by investees.`,
        `Benefits of formalisation outweigh compliance costs.`,
      ],
      risks: [
        `Labour-standard enforcement weak; poor working conditions persist.`,
        `Formalisation adds cost burden, reducing enterprise competitiveness.`,
      ],
      sdgs: [8],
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
      label: `Capital channelled to climate-aligned projects`,
      description:
        `Capital channelled to climate-aligned projects, green infrastructure, renewable energy, and green finance products. This includes climate-smart agriculture, energy efficiency, circular economy solutions, and other climate-related investments.`,
      evidence: [
        { text: `Green finance channels capital to low-carbon, circular and resource-efficient projects.`, refs: [{ label: `IFC`, url: `https://documents1.worldbank.org/curated/en/788041573021878350/pdf/Full-Report.pdf` }], strength: `strong` },
        { text: `Annual clean-energy investment in EMDEs must more than triple from USD 770 billion to USD 2.8 trillion by the early 2030s.`, refs: [{ label: `IEA`, url: `https://www.iea.org/news/iea-ifc-joint-report-calls-for-ramping-up-clean-energy-investments-in-emerging-and-developing-economies` }], strength: `strong` },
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
      label: `Climate risk assessment integrated`,
      description:
        `Fund managers and financial institutions integrate climate risk assessment into investment processes.`,
      evidence: [
        { text: `Annual clean-energy investment in EMDEs must more than triple from USD 770 billion to USD 2.8 trillion by the early 2030s.`, refs: [{ label: `IEA`, url: `https://www.iea.org/news/iea-ifc-joint-report-calls-for-ramping-up-clean-energy-investments-in-emerging-and-developing-economies` }], strength: `strong` },
      ],
      assumptions: [
        `Fund managers and FIs have capacity to implement climate-risk tools and taxonomy and report transparently.`,
      ],
      risks: [
        `Mistargeted "green" products lead to low uptake or greenwashing; weak climate-risk integration at FIs.`,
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
      label: `Renewable energy capacity installed`,
      description:
        `Renewable energy plants and clean infrastructure funded through SIFEM-backed financial intermediaries, generating clean energy and displacing fossil fuels.`,
      evidence: [
        { text: `770 million people still lack electricity access, mostly in Asia and Africa, and renewable-energy capacity per capita in low-income countries is less than 5% of that in high-income economies.`, refs: [] },
        { text: `Low-carbon investments create new business opportunities and diversify the economy.`, refs: [{ label: `World Bank`, url: `https://documents1.worldbank.org/curated/en/426851614809793867/pdf/Unlocking-Private-Sector-Investment-for-Low-Carbon-Transition-in-South-Africa-Assessing-Investment-Climate-for-Climate-Investments.pdf` }, { label: `OECD`, url: `https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/investing-in-climate-for-growth-and-development_9ce9b093/16b7cbc7-en.pdf` }], strength: `emerging` },
      ],
      assumptions: [
        `Local businesses and workers can supply, install, operate, and maintain required inputs for climate-aligned projects.`,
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
      label: `Access to finance expanded for underserved groups`,
      description:
        `Expanding access to finance for underserved groups, including women, youth, rural populations, and low-income clients.`,
      evidence: [
        { text: `Access to accounts drives financial use and inclusion: digital-payment adoption rose and the gender gap in account ownership narrowed to 6 p.p.`, refs: [{ label: `World Bank`, url: `https://www.worldbank.org/en/publication/globalfindex/brief/the-global-findex-database-2021-chapter-2-use-of-accounts` }], strength: `strong` },
        { text: `Financial inclusion reduces inequality and boosts growth: closing gender gaps in finance could raise GDP by up to 23%.`, refs: [{ label: `Cihak & Sahay`, url: `https://www.imf.org/-/media/Files/Publications/SDN/2020/English/SDNEA2020001.ashx` }], strength: `strong` },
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
      label: `Gender-smart and inclusive financial products`,
      description:
        `Financial institutions launch gender-smart and inclusive financial products for micro and small businesses and households.`,
      evidence: [
        { text: `Well-designed women-focused products perform better, with lower default rates and stronger repayment, and women-led MSME outreach rises sharply where banks adopt tailored strategies.`, refs: [{ label: `IFC`, url: `https://www.ifc.org/content/dam/ifc/doc/2024/banking-on-women-who-trade-across-borders.pdf` }, { label: `We-Fi`, url: `https://we-fi.org/evidence-paper/` }], strength: `emerging` },
      ],
      assumptions: [
        `Intermediaries can segment clients, manage credit and conduct risk, and track inclusion outcomes.`,
        `Enabling regulation ensures interoperable payments, competition, and incentives for gender-smart finance.`,
      ],
      risks: [
        `Weak monitoring of "gender-smart" labels reduces credibility and impact.`,
        `Mistargeted or poorly designed products lead to over-indebtedness or low take-up among women and vulnerable clients.`,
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
      label: `Gender and inclusion criteria applied`,
      description:
        `Fund managers and financial institutions apply gender and other inclusion criteria in their investment processes and portfolio monitoring. Includes 2X Challenge criteria and gender-disaggregated reporting.`,
      assumptions: [
        `Fund managers actively apply and report on gender-lens criteria.`,
        `Complementary training and non-financial services enhance women's entrepreneurial capacity.`,
      ],
      risks: [
        `Persistent structural barriers (collateral, mobility, social norms) limit effective reach.`,
        `Weak monitoring of "gender-smart" labels reduces credibility and impact.`,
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
      label: `Fund manager and FI governance strengthened`,
      metric: `Cross-cutting across all themes`,
      description:
        `Fund manager and FI governance strengthened through technical assistance and the adoption of stronger ESG and impact management systems, governance structures, and reporting practices. This cross-cutting output underpins all thematic pathways by raising the baseline quality of investment management and social and environmental performance.`,
      evidence: [
        { text: `Harmonised IMM practices improve transparency and comparability across investments, reducing information asymmetry and supporting investor confidence.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/content/dam/oecd/en/publications/reports/2021/12/towards-harmonised-management-and-measurement-of-impact_46e2f586/6c9891e9-en.pdf` }], strength: `emerging` },
      ],
      assumptions: [
        `Local fund managers and FIs have capacity to absorb TA and apply improved practices.`,
        `Policy environment supports fund formation, capital mobility, and financial sector development.`,
      ],
      risks: [
        `Brain drain or turnover in fund manager teams reduces institutional gains.`,
        `Weak regulatory environment for private funds limits long-term effectiveness.`,
        `TA not tailored to actual capacity constraints → limited uptake.`,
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
      label: `Local investment ecosystems strengthened`,
      metric: `Cross-cutting across all themes`,
      description:
        `Local private fund manager and FI ecosystems strengthened, with more diversified and sustained capital flows to high-impact sectors. Demonstration effects and co-investment signals from SIFEM and peer DFIs reduce perceived risks and support first closes and fundraising by local managers.`,
      evidence: [
        { text: `Anchor investments by DFIs materially improve fund viability, support first closes and catalyse private capital.`, refs: [{ label: `IFC / DFI Blended Finance WG`, url: `https://www.ifc.org/content/dam/ifc/doc/mgrt/2023-03-dfi-bcf-joint-report.pdf` }], strength: `emerging` },
        { text: `Demonstration effects from early-stage DFI commitments reduce risk perception and attract private LPs.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/content/dam/oecd/en/publications/reports/2018/01/making-blended-finance-work-for-the-sustainable-development-goals_g1g88c68/9789264288768-en.pdf` }, { label: `World Bank`, url: `https://documents1.worldbank.org/curated/en/099921401092428546/pdf/SECBOS188761f900d1a394150090aacfd53.pdf` }], strength: `emerging` },
        { text: `DFI support enables intermediaries to use their own capital to attract additional local commercial finance, an emerging concept called 'secondary mobilisation'.`, refs: [{ label: `GSG Impact`, url: `https://www.gsgimpact.org/resources/gsg-impact-publications-reports/a-new-lens-on-sme-mobilisation-how-to-maximise-private-capital-flows-to-smes/` }], strength: `emerging` },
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
      label: `More and better jobs created and sustained`,
      description:
        `More and better jobs created and sustained across investee companies. Quality employment increases income opportunities and strengthens job security, including for women and young people.`,
      evidence: [
        { text: `SMEs provide roughly two-thirds of formal employment in developing countries and up to 80% in low-income economies.`, refs: [{ label: `ILO`, url: `https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_emp/%40emp_ent/%40ifp_seed/documents/publication/wcms_216909.pdf` }], strength: `strong` },
        { text: `Finance drives SME growth: access to new credit increases MSME profits and enables formalisation and job creation.`, refs: [{ label: `IFC`, url: `https://documents1.worldbank.org/curated/en/653831510568517947/pdf/121264-WP-PUBLIC-MSMEReportFINAL.pdf` }, { label: `Ziegler et al.`, url: `https://www.jbs.cam.ac.uk/wp-content/uploads/2022/12/2022-ccaf-asean-access-to-digital-finance-study.pdf` }], strength: `strong` },
        { text: `Quality jobs enhance household income stability, resilience, inclusion and productivity, and are a driver of development.`, refs: [{ label: `World Bank`, url: `https://openknowledge.worldbank.org/entities/publication/c7bc435a-d635-5136-aacf-7cf0f5f3c6cf` }], strength: `strong` },
      ],
      assumptions: [
        `Market demand supports enterprise growth and job creation.`,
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
      label: `Working conditions improved`,
      description:
        `Working conditions improved across investee portfolio companies through implementation of labour standards, fair wages, inclusive workplaces, and career advancement opportunities, including for women.`,
      assumptions: [
        `Labour and management standards are effectively implemented and monitored.`,
        `Macroeconomic stability allows enterprises to consolidate improvements.`,
      ],
      risks: [
        `Labour-standard enforcement weak; poor conditions persist despite policies.`,
        `Inequality widens if productivity gains accrue disproportionately to capital owners.`,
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
      label: `Enterprises grow and formalise`,
      description:
        `Enterprises grow and formalise, increasing productivity, turnover, and taxes paid.`,
      evidence: [
        { text: `Formalisation increases fiscal contribution: formal firms are 20% more likely to pay taxes and raise tax amounts by up to 93%.`, refs: [{ label: `ADB`, url: `https://www.adb.org/sites/default/files/publication/575101/adr-vol37no1-6-formalization-sme-tax-payments.pdf` }], strength: `emerging` },
        { text: `Finance drives SME growth: credit enables formalisation and innovation.`, refs: [{ label: `IFC`, url: `https://documents1.worldbank.org/curated/en/653831510568517947/pdf/121264-WP-PUBLIC-MSMEReportFINAL.pdf` }], strength: `strong` },
        { text: `More inclusive income growth, where gains are broadly shared, is linked with stronger, more sustainable economic performance.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/en/publications/in-it-together-why-less-inequality-benefits-all_9789264235120-en.html` }], strength: `strong` },
      ],
      assumptions: [
        `Growth benefits are broad-based, not captured by a narrow segment of firms or regions.`,
        `Benefits of formalisation outweigh compliance costs.`,
      ],
      risks: [
        `Formalisation adds cost burden, reducing competitiveness.`,
        `Weak demand or business failure limits enterprise growth.`,
        `Macroeconomic instability (inflation, FX shocks) erodes income gains.`,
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
      label: `Local value creation increases`,
      description:
        `Greater local value creation through SME expansion and linkages with local suppliers, generating increased tax contributions.`,
      evidence: [
        { text: `More inclusive income growth, where gains are broadly shared, is linked with stronger, more sustainable economic performance.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/en/publications/in-it-together-why-less-inequality-benefits-all_9789264235120-en.html` }], strength: `strong` },
      ],
      assumptions: [
        `Governments can capture tax revenues through effective administration.`,
        `Macro conditions support sustained enterprise investment.`,
      ],
      risks: [
        `Weak tax systems prevent revenue mobilisation.`,
        `Weak governance limits development spillovers.`,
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
      label: `Cleaner technologies adopted`,
      description:
        `More businesses and consumers adopt cleaner and resource-efficient technologies.`,
      evidence: [
        { text: `Energy efficiency delivers near-term emissions and resilience gains.`, refs: [{ label: `IEA`, url: `https://iea.blob.core.windows.net/assets/dfd9134f-12eb-4045-9789-9d6ab8d9fbf4/EnergyEfficiency2023.pdf` }], strength: `strong` },
        { text: `Green finance channels capital to low-carbon, circular and resource-efficient projects.`, refs: [{ label: `IFC`, url: `https://documents1.worldbank.org/curated/en/788041573021878350/pdf/Full-Report.pdf` }], strength: `strong` },
        { text: `Energy efficiency measures cut consumption and emissions, supporting climate goals.`, refs: [{ label: `IEA`, url: `https://www.iea.org/reports/net-zero-by-2050` }], strength: `strong` },
      ],
      assumptions: [
        `Infrastructure and skills exist to deploy and maintain new technologies.`,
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
      label: `Expanded access to renewable energy`,
      description:
        `Expanded access to affordable, reliable, and renewable energy services for SMEs and households in underserved markets.`,
      evidence: [
        { text: `770 million people still lack electricity access, and renewable-energy capacity per capita in low-income countries is less than 5% of that in high-income economies.`, refs: [] },
        { text: `Low-carbon investments create new business opportunities and diversify the economy.`, refs: [{ label: `World Bank`, url: `https://documents1.worldbank.org/curated/en/426851614809793867/pdf/Unlocking-Private-Sector-Investment-for-Low-Carbon-Transition-in-South-Africa-Assessing-Investment-Climate-for-Climate-Investments.pdf` }, { label: `OECD`, url: `https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/investing-in-climate-for-growth-and-development_9ce9b093/16b7cbc7-en.pdf` }], strength: `emerging` },
      ],
      assumptions: [
        `Policy and regulation enable pipeline; RE/EE targets are in place.`,
        `Investments are planned with community consultation and worker protections.`,
        `Policy and regulatory frameworks support renewable energy and resilience investment.`,
      ],
      risks: [
        `Grid constraints curtail RE output, weakening outcome signals.`,
        `High cost of capital limits affordability for end users.`,
        `Physical climate risks outpace adaptation investments.`,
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
      label: `Just transition to low-carbon economies supported`,
      description:
        `Investments support a just transition to low-carbon and climate-resilient economies, balancing decarbonisation with social equity.`,
      evidence: [
        { text: `Clean energy and resilience measures are central to shifting economies toward low-carbon, resilient pathways while supporting sustainable growth.`, refs: [{ label: `IPCC`, url: `https://report.ipcc.ch/` }], strength: `strong` },
        { text: `Low-carbon investments create new business opportunities and diversify the economy.`, refs: [{ label: `World Bank`, url: `https://documents1.worldbank.org/curated/en/426851614809793867/pdf/Unlocking-Private-Sector-Investment-for-Low-Carbon-Transition-in-South-Africa-Assessing-Investment-Climate-for-Climate-Investments.pdf` }, { label: `OECD`, url: `https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/investing-in-climate-for-growth-and-development_9ce9b093/16b7cbc7-en.pdf` }], strength: `emerging` },
        { text: `Adoption of resilience practices improves adaptive capacity, supporting more resilient economic and social systems.`, refs: [{ label: `UNEP`, url: `https://www.unep.org/en/publications/report/adaptation-gap-report-2024` }], strength: `emerging` },
      ],
      assumptions: [
        `Investments are planned with community consultation and worker protections to realise just-transition benefits.`,
      ],
      risks: [
        `Environmental damage or social harm if projects lack robust E&S due diligence.`,
        `Transition risks lead to stranded assets or job losses without just-transition measures.`,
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
      label: `Household incomes improve`,
      description:
        `Household incomes improve through inclusive and sustainable enterprise growth, increasing income opportunities, strengthening livelihoods, and enhancing household resilience through better employment and productive activities.`,
      evidence: [
        { text: `Financial inclusion reduces inequality and boosts growth.`, refs: [{ label: `Cihak & Sahay`, url: `https://www.imf.org/-/media/Files/Publications/SDN/2020/English/SDNEA2020001.ashx` }], strength: `strong` },
        { text: `Finance supports resilience and essential services: credit, savings and insurance allow households to absorb shocks and invest in health, education and assets.`, refs: [{ label: `CGAP`, url: `https://www.cgap.org/sites/default/files/publications/FocusNote_ClimateSynthesis_Final.pdf` }], strength: `emerging` },
        { text: `Broad access to finance, particularly for women, is associated with lower income inequality and narrower gender gaps.`, refs: [{ label: `World Bank`, url: `https://www.worldbank.org/en/publication/poverty-and-shared-prosperity-2018` }], strength: `emerging` },
      ],
      assumptions: [
        `Increased access leads to productive and welfare-enhancing use, not over-indebtedness.`,
        `Women and underserved groups can retain control over financial resources.`,
      ],
      risks: [
        `Macroeconomic or climate shocks reduce household incomes and negate gains.`,
        `Social norms limit women's and other vulnerable groups' control over financial resources.`,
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
      label: `Women's economic participation strengthened`,
      description:
        `Women's entrepreneurship and participation in the formal economy strengthened. More women access senior positions and build financial assets.`,
      evidence: [
        { text: `Gender equality accelerates macroeconomic growth: reducing gender inequality raises annual GDP per-capita growth.`, refs: [{ label: `Hakura et al.`, url: `https://www.imf.org/external/pubs/ft/wp/2016/wp16111.pdf` }], strength: `strong` },
        { text: `Well-designed women-focused products perform better, with lower default rates and stronger repayment.`, refs: [{ label: `IFC`, url: `https://www.ifc.org/content/dam/ifc/doc/2024/banking-on-women-who-trade-across-borders.pdf` }, { label: `We-Fi`, url: `https://we-fi.org/evidence-paper/` }], strength: `emerging` },
        { text: `Broad access to finance, particularly for women, is associated with lower income inequality and narrower gender gaps.`, refs: [{ label: `World Bank`, url: `https://www.worldbank.org/en/publication/poverty-and-shared-prosperity-2018` }], strength: `emerging` },
      ],
      assumptions: [
        `Women and underserved groups can retain control over financial resources.`,
        `Complementary training and non-financial services enhance women's capacity and confidence.`,
      ],
      risks: [
        `Persistent structural barriers (collateral, mobility, social norms) limit effective reach.`,
        `Macroeconomic shocks disproportionately affect women workers and entrepreneurs.`,
        `Social norms limit women's and other vulnerable groups' control over financial resources.`,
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
      label: `Access to essential goods and services improved`,
      description:
        `Improved access to affordable goods and services (e.g. health, education) for underserved populations.`,
      evidence: [
        { text: `Improved access to affordable goods and services reduces inequality and improves well-being.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/en/publications/how-s-life/volume-/issue-_9870c393-en.html` }, { label: `UNDP`, url: `https://hdr.undp.org/system/files/documents/global-report-document/hdr2023-24reporten.pdf` }], strength: `strong` },
      ],
      assumptions: [
        `Increased access leads to productive and welfare-enhancing use, not over-indebtedness.`,
      ],
      risks: [
        `Persistent structural barriers (collateral, mobility, social norms) limit effective access and use.`,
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
      label: `Sustainable and inclusive economic growth and decent work`,
      description:
        `Long-term, sustainable, and inclusive economic growth accompanied by decent work -- SIFEM's primary development objective. Increased enterprise productivity, formalisation, and job quality expand household incomes and local tax bases. Contributes directly to Switzerland's IC Strategy pillar on sustainable economic development and SDG 8.`,
      evidence: [
        { text: `Quality jobs enhance household income stability, resilience, inclusion and productivity, and are a driver of development.`, refs: [{ label: `World Bank`, url: `https://openknowledge.worldbank.org/entities/publication/c7bc435a-d635-5136-aacf-7cf0f5f3c6cf` }], strength: `strong` },
        { text: `More inclusive income growth, where gains are broadly shared, is linked with stronger, more sustainable economic performance.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/en/publications/in-it-together-why-less-inequality-benefits-all_9789264235120-en.html` }], strength: `strong` },
      ],
      assumptions: [
        `Growth benefits are broad-based, not captured by a narrow segment of firms or regions.`,
        `Governments can capture tax revenues through effective administration.`,
      ],
      risks: [
        `Weak tax systems prevent revenue mobilisation.`,
        `Macroeconomic instability (inflation, FX shocks) erodes income gains.`,
      ],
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
      label: `Low-carbon and climate-resilient economies`,
      description:
        `Economies transitioning to low-carbon pathways with enhanced climate resilience. Adoption of clean technologies, renewable energy, and resilient practices reduces emissions and vulnerability. Aligns with Switzerland's climate finance commitments under the Paris Agreement and the Federal Council's climate strategy.`,
      evidence: [
        { text: `Energy efficiency measures cut consumption and emissions, supporting climate goals.`, refs: [{ label: `IEA`, url: `https://www.iea.org/reports/net-zero-by-2050` }], strength: `strong` },
        { text: `Adoption of resilience practices improves adaptive capacity, supporting more resilient economic and social systems.`, refs: [{ label: `UNEP`, url: `https://www.unep.org/resources/adaptation-gap-report-2024` }], strength: `emerging` },
      ],
      assumptions: [
        `Policy and regulatory frameworks support renewable energy and resilience investments.`,
        `Infrastructure and skills exist to deploy and maintain new technologies.`,
      ],
      risks: [
        `Transition risks lead to stranded assets or job losses without just-transition measures.`,
        `Physical climate risks outpace adaptation investments.`,
      ],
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
      label: `Reduced social and gender inequalities`,
      description:
        `Inclusive and gender-smart finance improves access to essential services, smooths economic shocks, and reduces structural barriers facing women, youth, and low-income populations. Contributes to Switzerland's IC objective of reduced inequality and human development.`,
      evidence: [
        { text: `Broad access to finance, particularly for women, is associated with lower income inequality and narrower gender gaps.`, refs: [{ label: `World Bank`, url: `https://www.worldbank.org/en/publication/poverty-and-shared-prosperity-2018` }], strength: `emerging` },
        { text: `Improved access to affordable goods and services reduces inequality and improves well-being.`, refs: [{ label: `OECD`, url: `https://www.oecd.org/en/publications/how-s-life/volume-/issue-_9870c393-en.html` }, { label: `UNDP`, url: `https://hdr.undp.org/system/files/documents/global-report-document/hdr2023-24reporten.pdf` }], strength: `strong` },
      ],
      assumptions: [
        `Women and underserved groups can retain control over financial resources.`,
        `Increased access leads to productive and welfare-enhancing use, not over-indebtedness.`,
      ],
      risks: [
        `Inequality widens if productivity gains accrue disproportionately to capital owners.`,
        `Social norms limit women's and other vulnerable groups' control over financial resources.`,
      ],
      sdgs: [1, 3, 4, 5, 10],
    },
  },
]

export const tocEdges = [
  // ── Financial Instruments → Outputs
  { id: "e-fi1-eco1",  source: "inp-fi-1", target: "out-eco-1", type: "smoothstep" },
  { id: "e-fi1-cli1",  source: "inp-fi-1", target: "out-cli-1", type: "smoothstep" },
  { id: "e-fi1-soc1",  source: "inp-fi-1", target: "out-soc-1", type: "smoothstep" },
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
