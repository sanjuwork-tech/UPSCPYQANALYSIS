// UPSC Prelims 2015 PYQ Analysis
// English Questions Only
// 100 Valid Questions - No Dropped Questions

export interface Question {
  q: number;
  theme: string;
  whyAsked: string;
  language: string;
  diagnosis: string;
  ans: string;
  subject: string;
}

export const questions2015: Question[] = [
  {
    q: 1,
    theme: "Economy - Financial Inclusion",
    whyAsked: "Probes flagship scheme's core objective for unbanked population",
    language: "'Housing loan' trap - Jan Dhan is BANK ACCOUNTS, not loans! 'Self-Help Groups' - different scheme. Decode 'financial inclusion' = banking access.",
    diagnosis: "STEP 1: Jan Dhan Yojana launched for zero-balance bank accounts. STEP 2: Financial inclusion = bringing unbanked into formal banking. STEP 3: Not about housing loans (A), not SHGs (B), not financial help (D). Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 2,
    theme: "Polity - Finance Commission",
    whyAsked: "Traces fiscal federalism evolution through Finance Commission",
    language: "'32% to 42%' = dramatic jump! Check if this is 14th FC's actual recommendation. 'Sector-specific grants' - does FC recommend these?",
    diagnosis: "STEP 1: 14th FC increased devolution from 32% to 42% - CORRECT. S1 ✓. STEP 2: FC recommends vertical/horizontal devolution, NOT sector-specific grants. S2 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 3,
    theme: "International - BRICS",
    whyAsked: "Maps major international declarations to organizations",
    language: "Fortaleza = Brazilian city. BRICS Summit location! Not ASEAN, not OECD, not WTO. Decode geographical hint.",
    diagnosis: "STEP 1: Fortaleza is in Brazil. STEP 2: 2014 BRICS Summit held in Fortaleza - created New Development Bank. STEP 3: Not ASEAN (A), not OECD (C), not WTO (D). Answer → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 4,
    theme: "Economy - Tax-GDP Ratio",
    whyAsked: "Decodes relationship between taxation and economic indicators",
    language: "'Decrease in tax to GDP' = falling tax collection relative to economy. What does this signal? Slow growth? Income distribution?",
    diagnosis: "STEP 1: Tax-GDP falling = government collecting LESS tax as economy grows. STEP 2: Slowing economic growth reduces tax base → S1 ✓. STEP 3: Less equitable distribution? Not directly indicated - could be multiple reasons. S2 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 5,
    theme: "Geography - Tropical Cyclones",
    whyAsked: "Examines atmospheric conditions for cyclone formation",
    language: "'South Atlantic' cyclones = RARE! Why? ITCZ position is key. Coriolis force at equator = zero! Decode each factor.",
    diagnosis: "STEP 1: South Atlantic has WARM water (SST not low). Eliminate (A). STEP 2: ITCZ seldom reaches South Atlantic = ITCZ stays NORTH. S2 ✓. STEP 3: Coriolis force NOT weak there. Eliminate (C). STEP 4: Land absence doesn't prevent cyclones. Eliminate (D). Answer → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 6,
    theme: "Geography - Indian States Extremes",
    whyAsked: "Tests geographical coordinates knowledge",
    language: "Easternmost = Arunachal Pradesh. Westernmost = Gujarat (not Rajasthan!). Decode: Arunachal is far east, Gujarat extends far west.",
    diagnosis: "STEP 1: Easternmost state = Arunachal Pradesh (Kibithu). STEP 2: Westernmost point = Gujarat (Sir Creek). NOT Rajasthan - Rajasthan is north-west but Gujarat extends further west. STEP 3: Arunachal Pradesh + Gujarat → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 7,
    theme: "Polity - Directive Principles",
    whyAsked: "Clarifies constitutional vision of socio-economic democracy",
    language: "'Spell out socio-economic democracy' = DPSP describe the vision. 'Not enforceable' = key feature distinguishing from Fundamental Rights.",
    diagnosis: "STEP 1: DPSPs outline socio-economic democracy vision. S1 ✓. STEP 2: DPSPs are NOT enforceable by courts - Article 37. S2 ✓. Both correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 8,
    theme: "Economy - Index of Core Industries",
    whyAsked: "Tests knowledge of industrial sector weightage",
    language: "'Highest weight' in Core Industries = which sector dominates? Electricity powers everything! Check weightages.",
    diagnosis: "STEP 1: Eight Core Industries weightages: Electricity (~28%), Steel (~17%), Coal (~11%), Fertilizers (~3%). STEP 2: Electricity has HIGHEST weight. STEP 3: Not coal (A), not fertilizer (C), not steel (D). Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 9,
    theme: "Environment - Wetland Ecosystems",
    whyAsked: "Highlights unique floating wetland ecosystem",
    language: "'Swamp with floating vegetation' = phumdis! Keibul Lamjao = ONLY floating national park in world. Decode 'floating' keyword.",
    diagnosis: "STEP 1: Keibul Lamjao = floating national park on Loktak Lake, Manipur. STEP 2: Famous for Sangai deer (brow-antlered deer). STEP 3: Not Bhitarkanika (A) - mangroves, not Keoladeo (C) - bird sanctuary, not Sultanpur (D). Answer → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 10,
    theme: "Science - Research Institutions",
    whyAsked: "Distinguishes actual mandate of scientific bodies",
    language: "'Autonomous body of DST' = check organizational structure. 'Collaboration with foreign institutions' = is this NIF's purpose?",
    diagnosis: "STEP 1: NIF is autonomous body under Department of Science and Technology. S1 ✓. STEP 2: NIF focuses on grassroots innovations, NOT 'highly advanced scientific research with foreign collaboration'. S2 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 11,
    theme: "Environment - Agricultural Pollution",
    whyAsked: "Examines environmental impact of fertilizer overuse",
    language: "'Nitrogen-fixing microorganisms' trap - fertilizers DON'T increase nitrogen-fixers! They add nitrogen directly. 'Acidity' and 'leaching' are real problems.",
    diagnosis: "STEP 1: Nitrogenous fertilizers DON'T increase nitrogen-fixing organisms - they add N directly. S1 ✗. STEP 2: Excessive N causes soil ACIDITY. S2 ✓. STEP 3: Nitrates LEACH into groundwater. S3 ✓. Answer: 2 and 3 → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 12,
    theme: "Environment - Conservation Organizations",
    whyAsked: "Clarifies nature of major conservation bodies",
    language: "'IUCN is UN organ' trap - IUCN is NOT UN body! It's independent NGO-government network. 'CITES legally binding' = yes but doesn't replace national laws.",
    diagnosis: "STEP 1: IUCN is NOT a UN organ - it's independent union. S1 ✗. STEP 2: IUCN does run field projects worldwide. S2 ✓. STEP 3: CITES is legally binding on parties BUT doesn't replace national laws. S3 ✓. Answer: 2 and 3 → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 13,
    theme: "Economy - Agricultural Pricing",
    whyAsked: "Identifies authority fixing sugarcane price",
    language: "'FRP' = Fair and Remunerative Price. Who approves? Cabinet Committee on Economic Affairs, NOT CACP which recommends MSP for other crops.",
    diagnosis: "STEP 1: FRP for sugarcane approved by Cabinet Committee on Economic Affairs (CCEA). STEP 2: NOT CACP (B) - CACP recommends MSP for other crops. STEP 3: NOT Directorate of Marketing (C) or APMC (D). Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 14,
    theme: "Geography - Ocean Currents",
    whyAsked: "Explains counter-current formation mechanism",
    language: "'Eastward flow of equatorial counter-current' = flows AGAINST prevailing winds. Why? Water piling up creates pressure gradient!",
    diagnosis: "STEP 1: Equatorial counter-current flows EASTWARD against westward currents. STEP 2: Caused by CONVERGENCE of two equatorial currents piling up water. S2 ✓. STEP 3: Not Earth's rotation directly (A), not salinity (C), not calm belt (D). Answer → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 15,
    theme: "Geography - Pilgrimage Sites",
    whyAsked: "Maps religious sites to geographical features",
    language: "Srisailam = Nallamala Hills ✓. Omkareshwar = on Narmada, NOT Satmala Hills! Pushkar = Rajasthan hills, not Mahadeo Hills. Decode each pair.",
    diagnosis: "STEP 1: Srisailam in Nallamala Hills. Pair 1 ✓. STEP 2: Omkareshwar on Narmada River, NOT Satmala Hills. Pair 2 ✗. STEP 3: Pushkar in Rajasthan, NOT Mahadeo Hills (which are in MP). Pair 3 ✗. Only Pair 1 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 16,
    theme: "History - Rowlatt Satyagraha",
    whyAsked: "Examines early nationalist response to colonial repression",
    language: "'Sedition Committee' = Rowlatt Committee. 'Home Rule League' = Gandhi tried to use its network. 'Simon Commission' = 1928, Rowlatt was 1919 - timing trap!",
    diagnosis: "STEP 1: Rowlatt Act based on Sedition Committee recommendations. S1 ✓. STEP 2: Gandhi tried to use Home Rule League networks. S2 ✓. STEP 3: Simon Commission demonstrations were 1928 - NOT during Rowlatt Satyagraha (1919). S3 ✗. Answer: 1 and 2 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 17,
    theme: "Current Affairs - Disease Outbreaks",
    whyAsked: "Maps recent epidemic hotspots",
    language: "Ebola outbreak 2014-15 = West Africa. Guinea, Sierra Leone, Liberia were epicenter. Not Syria/Jordan, not Philippines, not Caribbean.",
    diagnosis: "STEP 1: 2014-15 Ebola outbreak centered in West Africa. STEP 2: Guinea, Sierra Leone, Liberia were worst affected. STEP 3: Not Middle East (A), not Southeast Asia (C), not Caribbean (D). Answer → B",
    ans: "B",
    subject: "currentAffairs"
  },
  {
    q: 18,
    theme: "Science - Industrial Waste",
    whyAsked: "Examines fly ash composition and applications",
    language: "'Silicon dioxide and calcium oxide ONLY' trap - fly ash contains MANY elements including toxic ones! 'Bricks' and 'cement replacement' = correct uses.",
    diagnosis: "STEP 1: Fly ash CAN be used for bricks. S1 ✓. STEP 2: Fly ash CAN replace some Portland cement. S2 ✓. STEP 3: Fly ash does NOT contain 'only silicon dioxide and calcium oxide' - contains many elements including toxic metals. S3 ✗. Answer: 1 and 2 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 19,
    theme: "Environment - Marine Mammals",
    whyAsked: "Highlights conservation status of dugong",
    language: "'Along entire coast of India' trap - Dugong found ONLY in specific areas like Gulf of Kutch, Gulf of Mannar, NOT entire coast! Schedule I protection = correct.",
    diagnosis: "STEP 1: Dugong IS herbivorous marine mammal. S1 ✓. STEP 2: NOT found along ENTIRE coast - only specific areas. S2 ✗. STEP 3: Protected under Schedule I of Wildlife Protection Act. S3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 20,
    theme: "History - Economic Nationalism",
    whyAsked: "Identifies early critics of colonial economic policies",
    language: "Dadabhai Naoroji = 'Grand Old Man', G. Subramania Iyer, R.C. Dutt - ALL wrote extensively criticizing colonial economic exploitation. All three correct.",
    diagnosis: "STEP 1: Dadabhai Naoroji wrote 'Poverty and Un-British Rule'. ✓. STEP 2: G. Subramania Iyer criticized colonial economy. ✓. STEP 3: R.C. Dutt wrote 'Economic History of India'. ✓. All three → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 21,
    theme: "Economy - Global Reports",
    whyAsked: "Maps major reports to publishing institutions",
    language: "'Global Economic Prospects' = World Bank's flagship report. Not ADB, not European Bank, not US Federal Reserve.",
    diagnosis: "STEP 1: Global Economic Prospects is WORLD BANK publication. STEP 2: Not Asian Development Bank (A), not European Bank (B), not US Federal Reserve (C). Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 22,
    theme: "Economy - Monetary Policy Tools",
    whyAsked: "Decodes impact of SLR changes on banking",
    language: "'SLR reduced' = banks need to keep LESS money with RBI. More money available for lending! Lending rates may fall.",
    diagnosis: "STEP 1: SLR reduction = banks keep less with RBI, have more to lend. STEP 2: Banks MAY cut lending rates due to lower cost of funds. ✓. STEP 3: GDP growth won't 'increase drastically' (A). FIIs don't bring more capital directly from SLR cut (B). Liquidity INCREASES, not reduces (D). Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 23,
    theme: "Science - Medical Technology",
    whyAsked: "Explores nanotechnology applications in medicine",
    language: "'Targeted drug delivery' = nanoparticles deliver drugs to specific cells. 'Gene therapy' = nanoparticles can deliver genes. Both are real applications.",
    diagnosis: "STEP 1: Nanotechnology enables targeted drug delivery - nanoparticles reach specific cells. S1 ✓. STEP 2: Nanotechnology contributes to gene therapy - delivering genetic material. S2 ✓. Both correct → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 24,
    theme: "Economy - Agricultural Marketing",
    whyAsked: "Identifies legislation governing agricultural markets",
    language: "'APMC Act' = Agricultural Produce Market Committee. State-level legislation regulating mandis. Not Essential Commodities Act, not central acts.",
    diagnosis: "STEP 1: Agricultural markets regulated under APMC Acts enacted by STATES. STEP 2: Not Essential Commodities Act (A), not central grading act (C), not food orders (D). Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 25,
    theme: "Environment - National Symbols",
    whyAsked: "Tests knowledge of India's national aquatic animal",
    language: "'National aquatic animal' = Gangetic Dolphin declared in 2010. Not crocodile, not turtle, not gharial. River dolphin = indicator species.",
    diagnosis: "STEP 1: Gangetic Dolphin (Platanista gangetica) declared national aquatic animal in 2010. STEP 2: Not crocodile (A), not olive ridley (B), not gharial (D). Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 26,
    theme: "History - Congress Socialist Party",
    whyAsked: "Examines leftist movement within Congress",
    language: "'Boycott British goods' = part of broader movement. 'Dictatorship of proletariat' = communist ideology, NOT CSP. 'Separate electorate' = NOT CSP demand. Decode actual CSP positions.",
    diagnosis: "STEP 1: CSP did advocate boycott. But check details. STEP 2: CSP did NOT want dictatorship of proletariat - they were democratic socialists. S2 ✗. STEP 3: CSP did NOT advocate separate electorates. S3 ✗. STEP 4: ALL three wrong → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 27,
    theme: "Polity - Rajya Sabha Powers",
    whyAsked: "Distinguishes Upper House's financial limitations",
    language: "'No power to reject Money Bill' = correct, can only recommend. 'Cannot vote Demands for Grants' = correct. 'Cannot discuss Annual Financial Statement' = WRONG, can discuss!",
    diagnosis: "STEP 1: Rajya Sabha cannot reject or amend Money Bill - only 14 days. S1 ✓. STEP 2: Rajya Sabha CANNOT vote on Demands for Grants - Lok Sabha only. S2 ✓. STEP 3: Rajya Sabha CAN discuss Budget (Annual Financial Statement). S3 ✗. Answer: 1 and 2 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 28,
    theme: "History - Constitutional Development",
    whyAsked: "Traces evolution of federal structure in India",
    language: "'GOI Act 1919 clearly defined' = defined what? Separation of powers? Central-provincial jurisdiction? Secretary of State's powers? Check actual provisions.",
    diagnosis: "STEP 1: GOI Act 1919 introduced dyarchy in provinces. STEP 2: CLEARLY DEFINED jurisdiction of central and provincial governments (devolution rules). ✓. STEP 3: Not judiciary-legislature separation (A), not Secretary of State powers specifically (C). Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 29,
    theme: "Economy - Price Indices",
    whyAsked: "Identifies agency compiling industrial workers' CPI",
    language: "'Consumer Price Index for Industrial Workers' = compiled by Labour Bureau. Not RBI, not DEA, not DoPT. Labour Bureau in Shimla/Chandigarh.",
    diagnosis: "STEP 1: CPI for Industrial Workers compiled by LABOUR BUREAU. STEP 2: Labour Bureau under Ministry of Labour. STEP 3: Not RBI (A), not DEA (B), not DoPT (D). Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 30,
    theme: "Science - Antarctic Research",
    whyAsked: "Explores cutting-edge particle physics experiments",
    language: "IceCube = neutrino detector in Antarctic ice. 'Largest' = yes. 'Dark matter telescope' = possible. 'Buried deep in ice' = yes. Check all three.",
    diagnosis: "STEP 1: IceCube is world's largest neutrino detector, cubic kilometer. S1 ✓. STEP 2: Can search for dark matter indirectly. S2 ✓. STEP 3: Buried deep in Antarctic ice. S3 ✓. All three → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 31,
    theme: "International - Trade Agreements",
    whyAsked: "Identifies WTO agricultural agreement terminology",
    language: "'Agreement on Agriculture', 'Sanitary and Phytosanitary', 'Peace Clause' = ALL WTO terms. Not FAO, not UNFCCC, not UNEP. Trade context.",
    diagnosis: "STEP 1: Agreement on Agriculture = WTO agreement. STEP 2: SPS Agreement = WTO agreement. STEP 3: Peace Clause = WTO agricultural peace clause. STEP 4: All three terms relate to WTO. Not FAO (A), not UNFCCC (B), not UNEP (D). Answer → C",
    ans: "C",
    subject: "international"
  },
  {
    q: 32,
    theme: "Science - Communication Technology",
    whyAsked: "Decodes Near Field Communication capabilities",
    language: "'Distance of even a metre' trap - NFC is for VERY short range (centimeters), NOT metres! 'Contactless' = yes. 'Encryption' = yes.",
    diagnosis: "STEP 1: NFC is contactless communication using electromagnetic fields. S1 ✓. STEP 2: NFC is designed for CENTIMETERS, NOT metres! S2 ✗. STEP 3: NFC CAN use encryption. S3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 33,
    theme: "International - Middle East Geography",
    whyAsked: "Maps geopolitical hotspots to regions",
    language: "Golan Heights = disputed territory between Israel and Syria. Middle East region! Not Central Asia, not Southeast Asia, not Africa.",
    diagnosis: "STEP 1: Golan Heights = strategic plateau between Israel and Syria. STEP 2: Located in MIDDLE EAST. STEP 3: Not Central Asia (A), not Southeast Asia (C), not Central Africa (D). Answer → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 34,
    theme: "Economy - Currency Markets",
    whyAsked: "Clarifies concept of rupee convertibility",
    language: "'Convert rupee to gold' = NO, not gold standard! 'Fixed by market forces' = partial truth. 'Freely permitting conversion to other currencies' = correct definition.",
    diagnosis: "STEP 1: Convertibility = ability to freely convert currency. STEP 2: Freely permitting conversion of rupee to other currencies and vice versa. ✓. STEP 3: Not about gold (A), not just market forces (B), not international market creation (D). Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 35,
    theme: "History - Medieval Kingdoms",
    whyAsked: "Maps historical regions to present geography",
    language: "Champaka = Chamba in Himachal, NOT Central India! Durgara = Jammu region ✓. Kuluta = Kullu in Himachal, not Malabar! Decode each pair.",
    diagnosis: "STEP 1: Champaka = Chamba (Himachal), NOT Central India. Pair 1 ✗. STEP 2: Durgara = Jammu region. Pair 2 ✓. STEP 3: Kuluta = Kullu (Himachal), NOT Malabar (Kerala). Pair 3 ✗. Only Pair 2 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 36,
    theme: "Geography - River Tributaries",
    whyAsked: "Maps tributaries of major peninsular rivers",
    language: "Godavari tributaries = Pranahita, Indravati, Manjira. Vamsadhara = independent river to Bay of Bengal. Pennar = separate east-flowing river. Check each.",
    diagnosis: "STEP 1: Vamsadhara = NOT Godavari tributary, flows directly to sea. S1 ✗. STEP 2: Indravati = Godavari tributary. S2 ✓. STEP 3: Pranahita = Godavari tributary. S3 ✓. STEP 4: Pennar = NOT Godavari tributary. S4 ✗. Answer: 2 and 3 → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 37,
    theme: "Polity - Parliamentary Procedures",
    whyAsked: "Clarifies voting requirements for joint sitting",
    language: "'Joint sitting' = both Houses together. What majority needed? Simple majority of members present and voting! Not special majority.",
    diagnosis: "STEP 1: Article 108 - Joint sitting for disputed bills. STEP 2: Decision by SIMPLE MAJORITY of members present and voting. STEP 3: Not 3/4th (B), not 2/3rd (C), not absolute majority (D). Answer → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 38,
    theme: "Geography - Forest Types",
    whyAsked: "Identifies region with maximum forest diversity",
    language: "'Mangrove + evergreen + deciduous' combination = tropical island ecosystem with varied elevation. Andaman & Nicobar has all three!",
    diagnosis: "STEP 1: Andaman & Nicobar Islands have tropical evergreen, deciduous, AND mangrove forests. STEP 2: Coastal Andhra (A) = mostly deciduous. West Bengal (B) = mangrove + some deciduous. Saurashtra (C) = limited diversity. STEP 3: Andaman's varied elevation and location gives maximum diversity. Answer → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 39,
    theme: "History - Buddha's Times",
    whyAsked: "Maps kingdoms associated with Buddha's life",
    language: "Avanti = NOT directly associated with Buddha (in central India). Gandhara = northwest, not direct. Kosala and Magadha = directly associated! Check each.",
    diagnosis: "STEP 1: Avanti (Ujjain region) = NOT directly associated with Buddha's life. Eliminate. STEP 2: Gandhara = northwest, Buddhism spread there LATER. Eliminate. STEP 3: Kosala = YES (Shravasti, Buddha's rainy season residence). STEP 4: Magadha = YES (Rajgir, Bodh Gaya). Answer: 3 and 4 → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 40,
    theme: "Environment - Ozone Protection",
    whyAsked: "Links environmental protocol to its purpose",
    language: "'Ozone-depleting substances' = Montreal Protocol 1987. Not Bretton Woods (economics), not Kyoto (climate), not Nagoya (biodiversity).",
    diagnosis: "STEP 1: Montreal Protocol (1987) = control and phase out ozone-depleting substances. STEP 2: Not Bretton Woods (A) - financial institutions. Not Kyoto (C) - climate change. Not Nagoya (D) - genetic resources. Answer → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 41,
    theme: "History - Mughal India",
    whyAsked: "Distinguishes Mughal contributions from earlier influences",
    language: "'Introduction of gunpowder' = pre-Mughal, used by Delhi Sultanate! 'Arch and dome' = pre-Mughal. 'Timurid dynasty' = YES, Babur established it.",
    diagnosis: "STEP 1: Gunpowder was ALREADY present - Delhi Sultanate used it. S1 ✗. STEP 2: Arch and dome ALREADY present in India. S2 ✗. STEP 3: Babur established TIMURID dynasty in India. S3 ✓. Only Statement 3 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 42,
    theme: "Polity - Planning Institutions",
    whyAsked: "Chronicles transition from Planning Commission to NITI Aayog",
    language: "NITI Aayog replaced Planning Commission in 2015. Not Finance Commission, not Law Commission, not Human Rights Commission.",
    diagnosis: "STEP 1: NITI Aayog established January 2015. STEP 2: Replaced Planning Commission (1950-2014). STEP 3: Not Human Rights Commission (A), not Finance Commission (B), not Law Commission (C). Answer → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 43,
    theme: "Environment - Sustainable Development",
    whyAsked: "Identifies major UN conference on sustainability",
    language: "'Rio+20' = 20 years after 1992 Rio Earth Summit. UN Conference on Sustainable Development in 2012. Not WTO, not IPCC, not CBD.",
    diagnosis: "STEP 1: Rio+20 = 2012 UN Conference on Sustainable Development in Rio. STEP 2: Marked 20 years after 1992 Earth Summit. STEP 3: Not WTO meeting (B), not IPCC (C), not CBD (D). Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 44,
    theme: "Polity - Executive Power",
    whyAsked: "Clarifies constitutional provisions on executive authority",
    language: "'Executive Power vested in Prime Minister' trap - NO! Vested in PRESIDENT! 'PM is ex officio Chairman of Civil Services Board' = NO, Cabinet Secretary chairs!",
    diagnosis: "STEP 1: Executive Power vested in PRESIDENT, not PM (Article 53). S1 ✗. STEP 2: Cabinet Secretary chairs Civil Services Board, not PM. S2 ✗. Both wrong → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 45,
    theme: "Science - Astronomy",
    whyAsked: "Decodes habitable zone concept in exoplanet research",
    language: "'Goldilocks Zone' = not too hot, not too cold - just right for life! Search for Earth-like planets in this habitable zone around stars.",
    diagnosis: "STEP 1: Goldilocks Zone = habitable zone around a star where liquid water can exist. STEP 2: Used in SEARCH FOR EARTH-LIKE PLANETS. STEP 3: Not about Earth's limits (A), not shale gas (B), not meteorites (D). Answer → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 46,
    theme: "History - Civil Disobedience Movement",
    whyAsked: "Maps regional leaders of Salt Satyagraha",
    language: "Tanjore coast Salt Law break = Rajaji's march! C. Rajagopalachari led Vedaranyam march. Not V.O. Chidambaram, not Kamaraj, not Annie Besant.",
    diagnosis: "STEP 1: April 1930 - Salt Satyagraha on Tanjore coast. STEP 2: C. RAJAGOPALACHARI led Vedaranyam Salt March. STEP 3: Not V.O. Chidambaram (A), not Kamaraj (C), not Annie Besant (D). Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 47,
    theme: "History - Vijayanagara Empire",
    whyAsked: "Identifies founder of Vijayanagara's successor state",
    language: "'Agent of a deity' = ruled on behalf of Virupaksha (patron deity). Harihara I founded Vijayanagara on Tungabhadra's south bank. Sangama dynasty.",
    diagnosis: "STEP 1: Founded city on south bank of Tungabhadra tributary. STEP 2: Ruled as agent of deity Virupaksha. STEP 3: HARIHARA I, first Sangama ruler. STEP 4: Not Amoghavarsha (A), not Ballala II (B), not Prataparudra (D). Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 48,
    theme: "History - Indian National Congress",
    whyAsked: "Tests chronological knowledge of INC presidents",
    language: "'First woman President' = Annie Besant 1917, NOT Sarojini Naidu (she was first Indian woman president in 1925)! 'First Muslim President' = Badruddin Tyabji 1887.",
    diagnosis: "STEP 1: First woman President = Annie Besant (1917), NOT Sarojini Naidu. S1 ✗. STEP 2: First Muslim President = Badruddin Tyabji (1887). S2 ✓. Only Statement 2 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 49,
    theme: "Environment - Climate Finance",
    whyAsked: "Examines international climate funding mechanism",
    language: "'Under aegis of UNEP, OECD, ADB, World Bank' trap - NO! Green Climate Fund is under UNFCCC, not these organizations. 'Assist developing countries' = correct.",
    diagnosis: "STEP 1: GCF assists developing countries in climate adaptation and mitigation. S1 ✓. STEP 2: GCF is NOT under UNEP/OECD/ADB/World Bank - it's under UNFCCC. S2 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 50,
    theme: "Current Affairs - National Awards",
    whyAsked: "Tests knowledge of prestigious Indian awards",
    language: "Indira Gandhi Prize 2014 = ISRO. Not BARC, not IISc, not TIFR. ISRO recognized for Mars Orbiter Mission achievement.",
    diagnosis: "STEP 1: Indira Gandhi Prize for Peace, Disarmament and Development 2014. STEP 2: Awarded to INDIAN SPACE RESEARCH ORGANIZATION. STEP 3: Not BARC (A), not IISc (B), not TIFR (D). Answer → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 51,
    theme: "History - Cabinet Mission",
    whyAsked: "Examines last attempt at united India",
    language: "'Recommended federal government' = YES. 'Enlarged powers of Indian courts' = NO, not part of Mission. 'More Indians in ICS' = NO, not recommended.",
    diagnosis: "STEP 1: Cabinet Mission recommended federal structure with provinces and states. S1 ✓. STEP 2: Did NOT enlarge powers of courts. S2 ✗. STEP 3: Did NOT provide for more Indians in ICS. S3 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 52,
    theme: "Geography - National Parks",
    whyAsked: "Identifies park with maximum climatic variation",
    language: "'Tropical to subtropical, temperate and arctic' = extreme elevation range! Namdapha in Arunachal has this unique range due to altitude variation.",
    diagnosis: "STEP 1: Need park with multiple climate zones due to elevation. STEP 2: NAMDAPHA National Park in Arunachal Pradesh ranges from tropical to alpine/arctic at higher elevations. STEP 3: Not Khangchendzonga (A), not Nanda Devi (B), not Neora Valley (C). Answer → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 53,
    theme: "Current Affairs - International Organizations",
    whyAsked: "Clarifies nature of Amnesty International",
    language: "'Agency of UN' trap - Amnesty is NGO, NOT UN agency! 'Global Human Rights Movement' = correct. Not for refugees specifically, not for medical emergencies.",
    diagnosis: "STEP 1: Amnesty International = non-governmental organization. STEP 2: GLOBAL HUMAN RIGHTS MOVEMENT. STEP 3: Not UN agency (A), not poverty-focused (C), not medical emergency (D). Answer → B",
    ans: "B",
    subject: "currentAffairs"
  },
  {
    q: 54,
    theme: "History - Art Chronology",
    whyAsked: "Sequences major Indian art monuments",
    language: "'Made earliest' = chronology question. Rock-cut Elephant at Dhauli = Mauryan (3rd century BCE), EARLIEST! Lingaraja = 11th century. Mahabalipuram = 7th century. Udayagiri Varaha = 5th century.",
    diagnosis: "STEP 1: Rock-cut Elephant at Dhauli = Mauryan, circa 260 BCE. EARLIEST. STEP 2: Varaha at Udayagiri = Gupta, 5th century CE. STEP 3: Mahabalipuram = Pallava, 7th century CE. STEP 4: Lingaraja Temple = 11th century CE. Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 55,
    theme: "History - Feudal System",
    whyAsked: "Clarifies essential elements of feudalism",
    language: "'Strong centralized authority' trap - feudalism has WEAK central, STRONG local! 'Land-based administration' = yes. 'Lord-vassal relationship' = yes.",
    diagnosis: "STEP 1: Feudalism = DECENTRALIZED, not strong central authority. S1 ✗. STEP 2: Administrative structure based on land control. S2 ✓. STEP 3: Lord-vassal relationship = core feature. S3 ✓. Answer: 2 and 3 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 56,
    theme: "Environment - Climate Funds",
    whyAsked: "Identifies managing institution of carbon fund",
    language: "BioCarbon Fund Initiative for Sustainable Forest Landscapes = managed by WORLD BANK. Not ADB, not IMF, not UNEP.",
    diagnosis: "STEP 1: BioCarbon Fund Initiative supports forest landscapes. STEP 2: Managed by WORLD BANK. STEP 3: Not ADB (A), not IMF (B), not UNEP (C). Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 57,
    theme: "International - Regional Groupings",
    whyAsked: "Tests India's membership in regional organizations",
    language: "India NOT member of APEC. NOT member of ASEAN. India IS member of East Asia Summit. Check each grouping.",
    diagnosis: "STEP 1: APEC = India is NOT member. S1 ✗. STEP 2: ASEAN = India is NOT member (Dialogue Partner, not member). S2 ✗. STEP 3: East Asia Summit = India IS member. S3 ✓. Only Statement 3 → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 58,
    theme: "Geography - Industrial Resources",
    whyAsked: "Examines import dependencies for steel industry",
    language: "Steel production imports = what does India lack? COKING COAL! India imports significant coking coal for steel. Saltpetre and rock phosphate = different industries.",
    diagnosis: "STEP 1: India's steel industry requires coking coal. STEP 2: India IMPORTS coking coal (low domestic reserves of quality coking coal). STEP 3: Not saltpetre (A), not rock phosphate (B), not all three (D). Answer → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 59,
    theme: "Polity - Constitutional Safeguards",
    whyAsked: "Clarifies purpose of Fifth and Sixth Schedules",
    language: "Fifth Schedule = Scheduled Areas administration. Sixth Schedule = Tribal areas in Northeast. Both protect tribal interests.",
    diagnosis: "STEP 1: Fifth and Sixth Schedules deal with tribal areas. STEP 2: Purpose = PROTECT INTERESTS OF SCHEDULED TRIBES. STEP 3: Not about state boundaries (B), not Panchayat powers (C), not border states (D). Answer → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 60,
    theme: "Polity - Budgetary Process",
    whyAsked: "Tests understanding of parliamentary control over finances",
    language: "'Department of Revenue prepares Budget' trap - NO! Budget Division in DEA prepares. 'Consolidated Fund needs authorization' = YES. 'Public Account needs authorization' = NO!",
    diagnosis: "STEP 1: Budget prepared by Budget Division in DEA, NOT Revenue Department. S1 ✗. STEP 2: Consolidated Fund withdrawal needs Parliament authorization. S2 ✓. STEP 3: Public Account withdrawals do NOT need Parliament authorization. S3 ✗. Only Statement 2 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 61,
    theme: "Polity - Constitutional Guardian",
    whyAsked: "Identifies ultimate interpreter of Constitution",
    language: "'Custodian of Constitution' = who has final say? SUPREME COURT through judicial review! Not President, not PM, not Lok Sabha Secretariat.",
    diagnosis: "STEP 1: Who guards the Constitution? STEP 2: SUPREME COURT through judicial review power is ultimate custodian. STEP 3: Not President (A), not PM (B), not Lok Sabha Secretariat (C). Answer → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 62,
    theme: "Economy - Irrigation Programs",
    whyAsked: "Distinguishes objectives of major irrigation schemes",
    language: "AIBP = launched 1996-97, provides loan assistance to STATES, not poor farmers directly! CADP = launched 1974-75 for water-use efficiency.",
    diagnosis: "STEP 1: AIBP provides loan assistance to STATES, not poor farmers. S1 ✗. STEP 2: CADP launched for development of water-use efficiency. S2 ✓. Only Statement 2 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 63,
    theme: "Environment - Regulatory Bodies",
    whyAsked: "Identifies parent legislation for GEAC",
    language: "GEAC = Genetic Engineering Appraisal Committee. Constituted under Environment Protection Act 1986. Not Food Safety Act, not GI Act, not Wildlife Act.",
    diagnosis: "STEP 1: GEAC evaluates GM crops. STEP 2: Constituted under ENVIRONMENT (PROTECTION) ACT, 1986. STEP 3: Not Food Safety Act (A), not GI Act (B), not Wildlife Act (D). Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 64,
    theme: "International - Regional Cooperation",
    whyAsked: "Tests knowledge of Mekong-Ganga Cooperation membership",
    language: "Mekong-Ganga Cooperation = India + Southeast Asian countries. Bangladesh and China are NOT members! Check each country.",
    diagnosis: "STEP 1: MGC members = India, Thailand, Myanmar, Cambodia, Laos, Vietnam. STEP 2: Bangladesh = NOT member. S1 ✗. STEP 3: Cambodia = member. S2 ✓. STEP 4: China = NOT member. S3 ✗. STEP 5: Myanmar = member. S4 ✓. STEP 6: Thailand = member. S5 ✓. Answer: 1 and 3 (Bangladesh and China not members) → C",
    ans: "C",
    subject: "international"
  },
  {
    q: 65,
    theme: "Economy - Banking Regulations",
    whyAsked: "Identifies purpose of Basel III framework",
    language: "Basel III = banking sector resilience after 2008 crisis. Better risk management, stress handling. Not biodiversity, not climate, not technology transfer.",
    diagnosis: "STEP 1: Basel III = international banking regulatory framework. STEP 2: Purpose = IMPROVE BANKING SECTOR'S ABILITY TO DEAL WITH STRESS AND RISK MANAGEMENT. STEP 3: Not biodiversity (A), not climate emissions (C), not CFC transfer (D). Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 66,
    theme: "Geography - Wind Patterns",
    whyAsked: "Clarifies westerlies and their role in Indian climate",
    language: "'30° N and 60° S' = westerlies belt in BOTH hemispheres? NO! Between 30°-60° in BOTH hemispheres, but statement says '60° S' incorrectly. 'Winter rains in NW India' = Western Disturbances, part of westerlies system.",
    diagnosis: "STEP 1: Westerlies blow between 30°-60° in BOTH hemispheres. Statement says '30° N and 60° S' - INCOMPLETE, should mention both hemispheres' zones. S1 ✗. STEP 2: Western Disturbances (part of westerlies) cause winter rains in NW India. S2 ✓. Only Statement 2 → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 67,
    theme: "International - Maritime Cooperation",
    whyAsked: "Examines IOR-ARC's purpose and evolution",
    language: "'Established recently for piracy' trap - IOR-ARC established in 1997, much before piracy surge! 'Maritime security only' = NO, broader economic cooperation.",
    diagnosis: "STEP 1: IOR-ARC established in 1997, NOT recently. S1 ✗. STEP 2: IOR-ARC covers broader economic cooperation, NOT just maritime security. S2 ✗. Both wrong → D",
    ans: "D",
    subject: "international"
  },
  {
    q: 68,
    theme: "History - Congress Split",
    whyAsked: "Identifies movement causing Moderates-Extremists divide",
    language: "Congress split into Moderates and Extremists = 1907 Surat Split. Which movement preceded? SWADESHI MOVEMENT (1905) caused the rift. Not Quit India, not Non-Cooperation, not Civil Disobedience.",
    diagnosis: "STEP 1: Moderates vs Extremists split = 1907 Surat Session. STEP 2: Caused by SWADESHI MOVEMENT differences. STEP 3: Not Quit India (B), not Non-Cooperation (C), not Civil Disobedience (D). Answer → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 69,
    theme: "Geography - Unique Ecosystems",
    whyAsked: "Highlights indigenous ecological engineering",
    language: "'Living root bridges' = Ficus elastica roots trained across streams. Found in MEGHALAYA (Khasi and Jaintia hills). Not HP, not Jharkhand, not TN.",
    diagnosis: "STEP 1: Living root bridges = rubber fig tree roots trained to form bridges. STEP 2: Found in MEGHALAYA. STEP 3: Not Himachal Pradesh (B), not Jharkhand (C), not Tamil Nadu (D). Answer → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 70,
    theme: "Geography - Ocean Tides",
    whyAsked: "Explains causes of tidal phenomenon",
    language: "Tides caused by gravitational pull. Sun's gravity = yes. Moon's gravity = yes. Earth's centrifugal force = also contributes. All three factors!",
    diagnosis: "STEP 1: Sun's gravitational pull causes tides. S1 ✓. STEP 2: Moon's gravitational pull causes tides. S2 ✓. STEP 3: Earth's centrifugal force contributes to tide formation. S3 ✓. All three → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 71,
    theme: "Science - Satellite Applications",
    whyAsked: "Explores diverse uses of IRS satellites",
    language: "IRS satellites = remote sensing. Crop productivity = yes. Groundwater = yes. Minerals = yes. Telecommunications = NO (communication satellites). Traffic = not directly.",
    diagnosis: "STEP 1: IRS used for crop productivity assessment. S1 ✓. STEP 2: IRS used for groundwater resources. S2 ✓. STEP 3: IRS used for mineral exploration. S3 ✓. STEP 4: Telecommunications = NOT IRS, uses different satellites. S4 ✗. STEP 5: Traffic studies = limited use. S5 ✗. Answer: 1, 2 and 3 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 72,
    theme: "Geography - Forest Distribution",
    whyAsked: "Maps tropical wet evergreen forest distribution",
    language: "Tropical Wet Evergreen = high rainfall areas. Arunachal Pradesh = yes. Himachal Pradesh = NO (temperate). Mizoram = yes. Check each state.",
    diagnosis: "STEP 1: Tropical Wet Evergreen = high rainfall, low elevation tropics. STEP 2: Arunachal Pradesh = has these forests. ✓. STEP 3: Himachal Pradesh = temperate, NOT tropical wet evergreen. ✗. STEP 4: Mizoram = has these forests. ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 73,
    theme: "Science - Arctic Research",
    whyAsked: "Identifies India's Arctic research facility",
    language: "'IndARC' = India's underwater observatory. Location = ARCTIC region (Svalbard). Not radar system, not satellite, not Antarctic.",
    diagnosis: "STEP 1: IndARC = India's underwater observatory. STEP 2: Located in ARCTIC region for scientific study. STEP 3: Not radar system (A), not satellite for Indian Ocean (B), not Antarctic (C). Answer → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 74,
    theme: "Environment - Carbon Finance",
    whyAsked: "Examines forest carbon partnership mechanism",
    language: "FCPF = global partnership for REDD+. Supports countries in forest emission reduction. 'Provides aid to universities' = NO, aids countries! Check each statement.",
    diagnosis: "STEP 1: FCPF is global partnership of governments, businesses, civil society. S1 ✓. STEP 2: Does NOT provide aid to universities/scientists directly - helps COUNTRIES. S2 ✗. STEP 3: Assists countries in REDD+ efforts with financial/technical assistance. S3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 75,
    theme: "Current Affairs - Language Status",
    whyAsked: "Tests knowledge of classical language designations",
    language: "Odia = became 6th classical language in 2014. 'Recently' = relative to exam date. Konkani, Bhojpuri, Assamese = not classical status at that time.",
    diagnosis: "STEP 1: Classical language status = Odia received in 2014. STEP 2: Odia became 6th classical language after Tamil, Sanskrit, Kannada, Telugu, Malayalam. STEP 3: Not Konkani (B), not Bhojpuri (C), not Assamese (D - received later). Answer → A",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 76,
    theme: "Environment - Conservation Organizations",
    whyAsked: "Examines BirdLife International's role",
    language: "'Biodiversity hotspots originated from BirdLife' = NO! Norman Myers concept, not BirdLife specifically. 'Global Partnership' = yes. 'Important Bird Areas' = yes.",
    diagnosis: "STEP 1: BirdLife is Global Partnership of Conservation Organizations. S1 ✓. STEP 2: Biodiversity hotspots concept = Norman Myers/Conservation International, NOT BirdLife specifically. S2 ✗. STEP 3: BirdLife identifies Important Bird and Biodiversity Areas (IBAs). S3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 77,
    theme: "Geography - Middle East Geography",
    whyAsked: "Maps Mediterranean Sea access",
    language: "Southwest Asia countries with Mediterranean coast? Syria = YES (small coast). Jordan = NO, landlocked! Lebanon = YES. Israel = YES. Find the one WITHOUT access.",
    diagnosis: "STEP 1: Syria has Mediterranean coast. Eliminate. STEP 2: JORDAN = LANDLOCKED, no Mediterranean access! STEP 3: Lebanon has Mediterranean coast. Eliminate. STEP 4: Israel has Mediterranean coast. Eliminate. Answer → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 78,
    theme: "Geography - Forest Types",
    whyAsked: "Identifies dominant tree species by forest type",
    language: "Teak = dominant in TROPICAL MOIST DECIDUOUS forests. Not tropical rain forest, not thorn scrub, not temperate. Central Indian forests famous for teak.",
    diagnosis: "STEP 1: Teak is dominant species in tropical moist deciduous forests. STEP 2: Found in central India, parts of Western Ghats. STEP 3: Not tropical rain forest (B), not thorn scrub (C), not temperate (D). Answer → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 79,
    theme: "Current Affairs - International Conferences",
    whyAsked: "Identifies landmark women's rights declaration",
    language: "Beijing Declaration = 1995 World Conference on WOMEN. UN conference. Not terrorism, not economic growth, not wildlife trafficking.",
    diagnosis: "STEP 1: Beijing Declaration = outcome of 1995 Fourth World Conference on Women. STEP 2: Agenda for WOMEN'S EMPOWERMENT. STEP 3: Not terrorism strategy (A), not economic growth (B), not wildlife (D). Answer → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 80,
    theme: "Geography - Climate Types",
    whyAsked: "Decodes climate from daily weather description",
    language: "'Morning clear, heat mounts, dark clouds form, thunder and lightning, rain soon over' = EQUATORIAL climate! Daily convectional rainfall. Not savannah, not monsoon, not Mediterranean.",
    diagnosis: "STEP 1: Description shows daily cycle of heating → convection → thunderstorm → rain. STEP 2: This is EQUATORIAL climate - daily convectional rainfall. STEP 3: Not Savannah (A) - distinct wet/dry seasons. Not Monsoon (C) - seasonal, not daily. Not Mediterranean (D) - dry summers. Answer → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 81,
    theme: "Economy - GDP Trends",
    whyAsked: "Tests factual knowledge of economic growth",
    language: "'Real GDP growth steadily increased' = NO! Fluctuated, not steady increase. 'GDP at market prices steadily increased' = YES, nominal GDP has grown.",
    diagnosis: "STEP 1: Real GDP growth has fluctuated, NOT steadily increased. S1 ✗. STEP 2: GDP at market prices (nominal) has steadily increased. S2 ✓. Only Statement 2 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 82,
    theme: "Polity - Legislative Council",
    whyAsked: "Clarifies constitutional provisions for Vidhan Parishad",
    language: "'Larger than half of Assembly' trap - Council MAX size is 1/3 of Assembly, NOT larger than half! 'Governor nominates Chairman' = NO, Council elects Chairman!",
    diagnosis: "STEP 1: Legislative Council MAX size = 1/3 of Assembly, NOT larger than half. S1 ✗. STEP 2: Council ELECTS its Chairman, Governor does NOT nominate. S2 ✗. Both wrong → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 83,
    theme: "Polity - Fundamental Duties",
    whyAsked: "Locates constitutional provision on national integrity",
    language: "'Uphold and protect Sovereignty, Unity and Integrity of India' = Fundamental Duty! Article 51A. Not Preamble, not DPSP, not Fundamental Rights.",
    diagnosis: "STEP 1: Provision to uphold sovereignty, unity, integrity = FUNDAMENTAL DUTIES. STEP 2: Article 51A(c). STEP 3: Not in Preamble (A), not DPSP (B), not Fundamental Rights (C). Answer → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 84,
    theme: "Environment - Ecological Concepts",
    whyAsked: "Defines ecosystem comprehensively",
    language: "'Community of organisms' = incomplete (missing environment). 'Part of Earth inhabited by organisms' = biosphere, not ecosystem. 'Community + environment' = correct definition!",
    diagnosis: "STEP 1: Option (A) = only organisms, missing environment. Eliminate. STEP 2: Option (B) = biosphere definition, not ecosystem. Eliminate. STEP 3: Option (C) = COMMUNITY OF ORGANISMS + ENVIRONMENT = ECOSYSTEM. ✓. STEP 4: Option (D) = flora and fauna only. Eliminate. Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 85,
    theme: "Polity - Panchayati Raj",
    whyAsked: "Examines objectives of democratic decentralization",
    language: "'Fundamental object' = core purpose. People's participation = yes. Political accountability = yes. Democratic decentralization = yes. Financial mobilization = NOT fundamental object.",
    diagnosis: "STEP 1: People's participation in development = YES. S1 ✓. STEP 2: Political accountability = YES. S2 ✓. STEP 3: Democratic decentralization = YES. S3 ✓. STEP 4: Financial mobilization = NOT fundamental object, it's a function. S4 ✗. Answer: 1, 2 and 3 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 86,
    theme: "Economy - Monetary Policy",
    whyAsked: "Identifies tools of monetary policy",
    language: "Monetary Policy tools = controlled by RBI. Bank rate = YES. Open market operations = YES. Public debt/revenue = FISCAL policy, not monetary!",
    diagnosis: "STEP 1: Bank rate = MONETARY POLICY tool. ✓. STEP 2: Open market operations = MONETARY POLICY tool. ✓. STEP 3: Public debt = FISCAL policy, not monetary. ✗. STEP 4: Public revenue = FISCAL policy, not monetary. ✗. Answer: 1 and 2 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 87,
    theme: "Economy - Inflation Control",
    whyAsked: "Clarifies inflation management mechanisms",
    language: "'RBI has no role' trap - RBI plays major role through monetary policy! 'Decreased money circulation helps control inflation' = YES, reduces demand.",
    diagnosis: "STEP 1: Inflation control = BOTH Government AND RBI have roles. (A) wrong. STEP 2: RBI DOES have role through monetary policy. (B) wrong. STEP 3: DECREASED money circulation = REDUCES demand = CONTROLS inflation. ✓. STEP 4: Increased circulation = WORSENS inflation. (D) wrong. Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 88,
    theme: "International - Nuclear Treaty",
    whyAsked: "Distinguishes NPT-recognized nuclear states",
    language: "NPT recognizes ONLY 5 nuclear weapons states: USA, Russia, China, UK, France. India, Pakistan, Israel = NOT recognized by NPT!",
    diagnosis: "STEP 1: NPT Nuclear Weapons States = USA, UK, France, Russia, China. STEP 2: From given list - China (1) and France (2) ARE recognized. ✓. STEP 3: India (3), Israel (4), Pakistan (5) = NOT NPT-recognized. ✗. Answer: 1 and 2 → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 89,
    theme: "Polity - Welfare State",
    whyAsked: "Locates welfare provisions in Constitution",
    language: "'Welfare State' ideal = enshrined in DPSP! Directive Principles outline welfare state vision. Not Preamble, not Fundamental Rights, not Seventh Schedule.",
    diagnosis: "STEP 1: Welfare State provisions = DIRECTIVE PRINCIPLES OF STATE POLICY. STEP 2: Articles 38, 39, 41-47 outline welfare goals. STEP 3: Not in Preamble (A), not Fundamental Rights (C), not Seventh Schedule (D). Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 90,
    theme: "Economy - Technological Progress",
    whyAsked: "Classifies types of technological advancement",
    language: "Steel ploughs replacing wooden ploughs = MORE CAPITAL used per worker. CAPITAL-AUGMENTING progress. Not labor-augmenting, not capital-reducing.",
    diagnosis: "STEP 1: Wooden plough = less capital, more labor. Steel plough = more capital. STEP 2: Substitution = CAPITAL-AUGMENTING technological progress. STEP 3: Not labor-augmenting (A), not capital-reducing (C), not 'none of above' (D). Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 91,
    theme: "Polity - Parliamentary System",
    whyAsked: "Identifies core feature of parliamentary democracy",
    language: "'Lok Sabha directly elected' = feature but NOT why it's parliamentary. 'Council of Ministers responsible to Lok Sabha' = CORE feature of parliamentary system!",
    diagnosis: "STEP 1: Parliamentary System = Executive responsible to Legislature. STEP 2: Council of Ministers RESPONSIBLE TO LOK SABHA = defining feature. ✓. STEP 3: Lok Sabha election (A) = not unique to parliamentary. Constitution amendment (B) = irrelevant. Rajya Sabha dissolution (C) = wrong anyway. Answer → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 92,
    theme: "Science - Viral Diseases",
    whyAsked: "Links virus names to diseases",
    language: "H1N1 = Influenza A virus. Commonly called SWINE FLU. Not AIDS, not bird flu (H5N1), not dengue.",
    diagnosis: "STEP 1: H1N1 virus = Influenza A (H1N1). STEP 2: Associated with SWINE FLU. STEP 3: Not AIDS (A), not bird flu (B), not dengue (C). Answer → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 93,
    theme: "Science - Bio-toilets",
    whyAsked: "Examines technology used in railway sanitation",
    language: "'Fungal inoculum' trap = BACTERIA, not fungi! 'Only ammonia and water vapour' = NO, multiple products. Both statements wrong.",
    diagnosis: "STEP 1: Bio-toilets use BACTERIAL inoculum, NOT fungal. S1 ✗. STEP 2: End products include multiple compounds, NOT just ammonia and water vapour. S2 ✗. Both wrong → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 94,
    theme: "Economy - International Finance",
    whyAsked: "Clarifies international liquidity concept",
    language: "International liquidity problem = shortage of internationally accepted currencies. DOLLARS AND HARD CURRENCIES. Not goods, not gold, not exportable surplus.",
    diagnosis: "STEP 1: International liquidity = reserves of acceptable currencies. STEP 2: Problem = NON-AVAILABILITY OF DOLLARS AND HARD CURRENCIES. STEP 3: Not goods (A), not gold/silver (B), not exportable surplus (D). Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 95,
    theme: "Science - Fuel Cells",
    whyAsked: "Examines hydrogen fuel cell characteristics",
    language: "'Pure hydrogen emits heat and water' = YES. 'Only for buildings, not small devices' = NO, works for both! 'AC output' = NO, produces DC!",
    diagnosis: "STEP 1: Pure hydrogen fuel cell = heat + water as by-products. S1 ✓. STEP 2: Fuel cells CAN power small devices like laptops. S2 ✗. STEP 3: Fuel cells produce DC, NOT AC. S3 ✗. Only Statement 1 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 96,
    theme: "History - Art Forms",
    whyAsked: "Identifies traditional textile art form",
    language: "Kalamkari = 'pen work' on cotton textile. HAND-PAINTED cotton in South India (Andhra Pradesh). Not bamboo, not woollen, not silk.",
    diagnosis: "STEP 1: Kalamkari = hand-painted or block-printed cotton textile. STEP 2: From SOUTH INDIA (Andhra Pradesh - Machilipatnam, Srikalahasti). STEP 3: Not bamboo handicrafts (B), not woollen (C), not silk (D). Answer → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 97,
    theme: "Economy - Agricultural Initiatives",
    whyAsked: "Clarifies Seed Village Concept objective",
    language: "'Seed Village' = involving farmers in quality seed production. Making quality seeds available at affordable cost. Not about own seeds only, not certified seeds only, not entrepreneurs.",
    diagnosis: "STEP 1: Seed Village = farmers trained in quality seed production. STEP 2: Objective = make quality seeds available at appropriate time and affordable cost. ✓. STEP 3: Not about using own seeds only (A), not exclusive villages (C), not entrepreneurs (D). Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 98,
    theme: "Economy - Fiscal Policy",
    whyAsked: "Identifies deficit reduction measures",
    language: "'New welfare schemes' = INCREASES spending, worsens deficit! 'Expanding industries' = long-term, not immediate. Reducing revenue expenditure and rationalizing subsidies = correct measures.",
    diagnosis: "STEP 1: Reducing revenue expenditure = CUTS spending. ✓. S1 ✓. STEP 2: New welfare schemes = INCREASES spending, worsens deficit. ✗. S2 ✗. STEP 3: Rationalizing subsidies = reduces expenditure. ✓. S3 ✓. STEP 4: Expanding industries = long-term, not immediate deficit measure. ✗. S4 ✗. Answer: 1 and 3 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 99,
    theme: "Current Affairs - Geographical Indications",
    whyAsked: "Tests knowledge of GI-tagged products",
    language: "Banaras Brocades and Sarees = YES, GI status. Tirupathi Laddu = YES, GI status. Rajasthani Daal-Bati-Churma = NO GI status at that time!",
    diagnosis: "STEP 1: Banaras Brocades and Sarees = GI status. ✓. S1 ✓. STEP 2: Rajasthani Daal-Bati-Churma = NO GI status. ✗. S2 ✗. STEP 3: Tirupathi Laddu = GI status. ✓. S3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 100,
    theme: "Economy - Renewable Energy Agency",
    whyAsked: "Examines nature of IREDA",
    language: "IREDA = Indian Renewable Energy Development Agency. Public Limited Government Company = YES. NBFC = YES. Both correct.",
    diagnosis: "STEP 1: IREDA is Public Limited Government Company under Ministry of New and Renewable Energy. S1 ✓. STEP 2: IREDA is registered as Non-Banking Financial Company (NBFC). S2 ✓. Both correct → C",
    ans: "C",
    subject: "economy"
  }
];

// Subject count for 2015
export const subjectCount2015 = {
  polity: 16,
  economy: 25,
  geography: 14,
  history: 14,
  environment: 16,
  science: 10,
  currentAffairs: 6,
  international: 9
};
