// UPSC Prelims 2022 PYQ Analysis
// English Questions Only

export interface Question {
  q: number;
  theme: string;
  whyAsked: string;
  language: string;
  diagnosis: string;
  ans: string;
  subject: string;
}

export const questions2022: Question[] = [
  {
    q: 1,
    theme: "International Finance (IMF)",
    whyAsked: "Probes global financial safety net mechanisms",
    language: "PAIR trap – both instruments sound similar; eliminate options without IMF connection",
    diagnosis: "Rapid = Emergency = IMF's quick lending. World Bank is development-focused, not crisis. Eliminate ADB (regional), UNEP (environment). Keywords 'Rapid' point to IMF.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 2,
    theme: "Economics - Exchange Rates",
    whyAsked: "Decodes currency dynamics & trade competitiveness",
    language: "Technical jargon – link NEER/REER to simple concepts: NEER = nominal rate, REER = real + inflation adjusted",
    diagnosis: "NEER up = Rupee stronger (correct). REER up = exports expensive = competitiveness DOWN (S2 wrong). Eliminate options with S2. High inflation widens NEER-REER gap (S3 correct).",
    ans: "C",
    subject: "economy"
  },
  {
    q: 3,
    theme: "RBI Monetary Policy",
    whyAsked: "Demystifies central bank's crisis toolkit",
    language: "Reverse logic trap – RBI BUYS securities to inject money (not sell). Counter-intuitive actions during crises",
    diagnosis: "High inflation → RBI sells securities (absorb money) → S1 WRONG. Rupee falling → RBI sells dollars (support rupee) → S2 CORRECT. Foreign rates falling → RBI buys dollars (prevent appreciation) → S3 CORRECT.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 4,
    theme: "Global Debt Framework",
    whyAsked: "Links G20 initiatives to debt vulnerabilities",
    language: "Both statements appear independent – verify each separately; 'endorsed by G20 + Paris Club' suggests collaboration",
    diagnosis: "G20 Common Framework = G20 + Paris Club initiative → S1 CORRECT. Supports LICs with debt issues → S2 CORRECT. 'Common' suggests joint effort, 'Framework' = structured approach.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 5,
    theme: "Economy - Inflation-Indexed Bonds (IIBs)",
    whyAsked: "Probes government debt instruments with inflation protection",
    language: "'Interest and capital gains not taxable' = TRAP! IIBs do NOT have full tax exemption; verify each statement separately",
    diagnosis: "STEP 1: Government CAN reduce coupon rates because inflation protection lowers investor risk → S1 CORRECT. STEP 2: IIBs protect investors from inflation uncertainty (principal adjusted) → S2 CORRECT. STEP 3: Interest and capital gains ARE taxable (no special exemption) → S3 WRONG. Answer: 1 and 2 only → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 6,
    theme: "Economy - Foreign E-commerce Regulations",
    whyAsked: "Decodes FDI policy for e-commerce sector",
    language: "'Can sell their own goods' = TRAP! FDI policy PROHIBITS marketplace entities from selling their own goods",
    diagnosis: "STEP 1: Foreign e-commerce firms CANNOT sell their own goods on their platforms (marketplace model restriction) → S1 WRONG. STEP 2: Ownership of big sellers IS limited to prevent circumvention of FDI rules → S2 CORRECT. Answer: 2 only → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 7,
    theme: "Economy - Real Sector Classification",
    whyAsked: "Distinguishes real sector from financial sector activities",
    language: "Real sector = production of goods & services; financial sector = intermediation, lending, capital markets",
    diagnosis: "STEP 1: Farmers harvesting crops = REAL sector (agricultural production) → CORRECT. STEP 2: Textile mills converting cotton = REAL sector (manufacturing) → CORRECT. STEP 3: Commercial bank lending = FINANCIAL sector (intermediation) → WRONG. STEP 4: Corporate issuing bonds = FINANCIAL sector (capital raising) → WRONG. Answer: 1 and 2 only → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 8,
    theme: "Economy - Indirect Transfers",
    whyAsked: "Clarifies taxation of cross-border share transfers",
    language: "Indirect transfer = foreign company shares derive value from Indian assets; tax jurisdiction based on underlying asset location",
    diagnosis: "STEP 1: Indian company investing abroad paying taxes abroad = NOT indirect transfer (direct foreign investment). STEP 2: Foreign company investing in India paying taxes to home country = NOT indirect transfer. STEP 3: Indian company buying/selling foreign assets = NOT indirect transfer. STEP 4: Foreign company transfers shares that derive substantial value from Indian assets = INDIRECT TRANSFER. This triggers Indian tax jurisdiction. Answer: D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 9,
    theme: "Economics - Expenditure Types",
    whyAsked: "Clarifies accounting fundamentals",
    language: "Debt vs Equity confusion – Debt financing is capital (creates liability), Equity is also capital (ownership), NOT revenue",
    diagnosis: "New technology = Capital expenditure (long-term asset) → S1 CORRECT. Both debt AND equity are capital, not revenue → S2 WRONG. Revenue = day-to-day expenses like salaries.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 10,
    theme: "Government Borrowings",
    whyAsked: "Traces household savings to government debt",
    language: "Both statements seem positive – verify each; 'market-related rates' suggests market-determined pricing",
    diagnosis: "Household savings fund government via small savings, bonds → S1 CORRECT. Dated securities = long-term bonds, major internal debt component → S2 CORRECT. Both fundamental concepts.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 11,
    theme: "Polity - Contempt of Court",
    whyAsked: "Explores judicial powers & parliamentary authority",
    language: "'Defines' trap – Constitution empowers but doesn't DEFINE civil/criminal contempt; that's in the Act",
    diagnosis: "H.N. Sanyal Committee → 1971 Act → S1 CORRECT. Constitution empowers SC/HC for contempt → S2 CORRECT. Constitution doesn't DEFINE contempt types → S3 WRONG. Parliament can legislate → S4 CORRECT.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 12,
    theme: "Legal Profession Regulation",
    whyAsked: "Distinguishes advocates from other legal professionals",
    language: "'Excluded' – verify if corporate lawyers/patent attorneys can be advocates; Bar Councils regulate legal education",
    diagnosis: "Corporate lawyers & patent attorneys CAN become advocates → S1 WRONG. Bar Councils DO regulate legal education → S2 CORRECT. Statement 1 too absolute with 'excluded'.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 13,
    theme: "Constitution Amendment Process",
    whyAsked: "Tests procedural nuances of constitutional changes",
    language: "'Prior recommendation' vs 'obligatory assent' – President's role differs for ordinary vs constitutional bills",
    diagnosis: "President's prior recommendation NOT required for constitutional amendments → S1 WRONG. President MUST give assent (no veto) → S2 CORRECT. Special majority required, no joint sitting → S3 CORRECT.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 14,
    theme: "Polity - Council of Ministers",
    whyAsked: "Separates constitutional provisions from conventions",
    language: "'Classifies' trap – Constitution mentions ministers but doesn't CLASSIFY into four ranks; that's by law/convention",
    diagnosis: "Constitution doesn't classify ministers into four ranks → S1 WRONG. 15% limit is constitutional (91st Amendment) → S2 CORRECT. Statement 1 is over-classification not found in Constitution.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 15,
    theme: "Lok Sabha Exclusive Powers",
    whyAsked: "Distinguishes exclusive powers from shared powers",
    language: "Eliminate powers requiring both Houses – impeachment & emergency ratification need Rajya Sabha too",
    diagnosis: "Emergency ratification – both Houses → NOT exclusive. No-confidence – only Lok Sabha → EXCLUSIVE. Impeachment – both Houses → NOT exclusive. Only option B works.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 16,
    theme: "Anti-Defection Law",
    whyAsked: "Pinpoints gaps in anti-defection framework",
    language: "'Six months' and 'time-frame' – look for specific durations mentioned in law; absence of timeline is key issue",
    diagnosis: "Nominated member CAN join party AFTER six months (not within) → S1 WRONG. No time-frame for presiding officer decision → S2 CORRECT. This is a known criticism of the law.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 17,
    theme: "Attorney General of India",
    whyAsked: "Clarifies constitutional functionaries' privileges",
    language: "'Only officers' – too restrictive; AG resignation linked to government's tenure?",
    diagnosis: "AG not the ONLY one – other officers can also participate → S1 WRONG. AG's resignation convention, not constitutional requirement → S2 WRONG. Both statements use absolute language incorrectly.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 18,
    theme: "Writs - Mandamus & Quo Warranto",
    whyAsked: "Decodes writ jurisdiction boundaries",
    language: "'Will not lie' – identify exceptions; public duty exception for private bodies; any citizen can file quo warranto",
    diagnosis: "Mandamus against private body WITH public duty – CAN be issued → S1 CORRECT. Mandamus against government company – CAN be issued → S2 WRONG. Any public-minded person can file quo warranto → S3 CORRECT.",
    ans: "C",
    subject: "polity"
  },
  {
    q: 19,
    theme: "Ayushman Bharat Digital Mission",
    whyAsked: "Analyzes healthcare digital infrastructure",
    language: "'Must adopt' and 'every citizen' – look for mandatory vs voluntary; 'should' vs 'must'",
    diagnosis: "Private hospitals NOT mandated – voluntary → S1 WRONG. Universal health coverage goal – but not mandatory for every citizen → S2 WRONG. Portability is key feature → S3 CORRECT.",
    ans: "B",
    subject: "science"
  },
  {
    q: 20,
    theme: "Deputy Speaker of Lok Sabha",
    whyAsked: "Distinguishes rules from conventions",
    language: "'Mandatory' and 'well-established practice' – verify if something is required by rule or just tradition",
    diagnosis: "Speaker fixes date – CORRECT per rules → S1 CORRECT. No mandatory provision for opposition → S2 WRONG. Same powers when presiding → S3 CORRECT. Motion by Speaker & PM – this is convention, not rule → S4 WRONG.",
    ans: "A",
    subject: "polity"
  },
  {
    q: 21,
    theme: "Environment - GHG Emissions",
    whyAsked: "Links agriculture to climate change",
    language: "Associate crops with growing conditions – rice = flooded fields = anaerobic = methane; also needs nitrogen fertilizers",
    diagnosis: "Rice grown in flooded fields → anaerobic conditions → methane production. Nitrogen fertilizers → nitrous oxide. Other crops don't have both. Rice is the answer.",
    ans: "B",
    subject: "environment"
  },
  {
    q: 22,
    theme: "Agriculture - SRI Method",
    whyAsked: "Evaluates innovative farming techniques",
    language: "Alternate wetting-drying = less water = less methane; also reduces inputs naturally",
    diagnosis: "Less seed needed (wider spacing) → S1 CORRECT. Less methane (not continuously flooded) → S2 CORRECT. Less electricity (less pumping) → S3 CORRECT. All three benefits from SRI method.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 23,
    theme: "Geography - African Lakes",
    whyAsked: "Maps environmental degradation hotspots",
    language: "Eliminate famous lakes – Victoria (still exists), Volta (man-made, exists); look for Sahel region lake",
    diagnosis: "Lake Faguibine in Mali (Sahel region) – dried up due to desertification. Victoria (East Africa) – still exists. Volta (Ghana) – reservoir exists. Oguta (Nigeria) – still exists.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 24,
    theme: "Geography - Indian Landforms",
    whyAsked: "Identifies lesser-known geological features",
    language: "Gandikota = 'Grand Canyon of India' – associate with Pennar river in Andhra Pradesh",
    diagnosis: "Gandikota canyon in Andhra Pradesh – formed by Pennar River. Cauvery (Karnataka/TN), Manjira (tributary of Godavari), Tungabhadra (Karnataka) – not associated with Gandikota.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 25,
    theme: "Geography - Himalayan Peaks",
    whyAsked: "Tests mountain geography precision",
    language: "Match peaks to correct Himalayan sections – Namcha Barwa is in Arunachal (easternmost), not Garhwal",
    diagnosis: "Namcha Barwa – Arunachal (NE Himalaya), not Garhwal → S1 WRONG. Nanda Devi – Kumaon Himalaya → S2 CORRECT. Nokrek – Meghalaya (not Sikkim) → S3 WRONG. Only pair 2 correct.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 26,
    theme: "Geography - Middle East Regions",
    whyAsked: "Clarifies geopolitical terminology",
    language: "Levant = 'rising' (sunrise) = eastern Mediterranean; not North Africa or Gulf",
    diagnosis: "Levant historically means 'land of the rising sun' – eastern Mediterranean shores (Lebanon, Syria, Israel, Palestine, Jordan). Not North Africa (Maghreb) or Persian Gulf.",
    ans: "A",
    subject: "geography"
  },
  {
    q: 27,
    theme: "Geography - Afghanistan Borders",
    whyAsked: "Maps Central Asian geopolitics",
    language: "Count Afghanistan's neighbors – Pakistan, Iran, Turkmenistan, Uzbekistan, Tajikistan, China (tiny border); NOT Azerbaijan, Kyrgyzstan",
    diagnosis: "Azerbaijan – NO border. Kyrgyzstan – NO border. Tajikistan – YES border. Turkmenistan – YES border. Uzbekistan – YES border. Only 3, 4, 5 have borders.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 28,
    theme: "Geography - Mineral Resources",
    whyAsked: "Connects geology to strategic resources",
    language: "Monazite = thorium = rare earths; 'entire coastal sands' and 'government bodies only' are extreme claims",
    diagnosis: "Monazite contains rare earths & thorium → S1, S2 CORRECT. Not found in 'ENTIRE' coastal sands → S3 WRONG. Private sector can also process now → S4 CORRECT. Government monopoly ended.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 29,
    theme: "Geography - Earth's Seasons",
    whyAsked: "Tests astronomical basics",
    language: "Longest day = summer solstice = June 20-22; first half or second half of June?",
    diagnosis: "Summer solstice occurs around June 21 – second half of June. First half of July is after solstice. Simple astronomical fact.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 30,
    theme: "Geography - Wetlands Location",
    whyAsked: "Maps Ramsar sites across India",
    language: "Match wetlands to correct states – Hokera (J&K), Renuka (HP), Rudrasagar (Tripura), Sasthamkotta (Kerala)",
    diagnosis: "Hokera – J&K, not Punjab → WRONG. Renuka – Himachal Pradesh → CORRECT. Rudrasagar – Tripura → CORRECT. Sasthamkotta – Kerala, not Tamil Nadu → WRONG. Only 2 pairs correct.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 31,
    theme: "Technology - Digital Platforms",
    whyAsked: "Identifies open-source government initiatives",
    language: "All these are government digital platforms – likely built on open-source for transparency & cost",
    diagnosis: "Aarogya Setu, CoWIN, DigiLocker, DIKSHA – all built on open-source platforms (Indian government policy). All four are correct.",
    ans: "D",
    subject: "science"
  },
  {
    q: 32,
    theme: "Technology - Web 3.0",
    whyAsked: "Decodes next-generation internet concepts",
    language: "Web 3.0 = decentralization, blockchain, user control; opposite of current corporate-controlled Web 2.0",
    diagnosis: "User control over data → S1 CORRECT. Blockchain-based social networks → S2 CORRECT. Operated by users, not corporations → S3 CORRECT. All features of decentralized web.",
    ans: "D",
    subject: "science"
  },
  {
    q: 33,
    theme: "Technology - SaaS Model",
    whyAsked: "Clarifies cloud computing fundamentals",
    language: "SaaS = access via internet, not full customization; common examples: email services",
    diagnosis: "SaaS allows some customization, but not full data field changes → S1 WRONG. Mobile access is standard SaaS feature → S2 CORRECT. Outlook, Hotmail, Yahoo are SaaS email → S3 CORRECT.",
    ans: "B",
    subject: "science"
  },
  {
    q: 34,
    theme: "Defence Technology",
    whyAsked: "Analyzes space-based weapons concepts",
    language: "Fractional = partial orbit; bombardment = attack; system = weapon. Missile orbits then de-orbits over target",
    diagnosis: "FOBS = missile placed in orbit, then de-orbits over target. Not about asteroids (A) or landing (B). Comet following (D) is unrelated. Key: orbital weapon system.",
    ans: "C",
    subject: "science"
  },
  {
    q: 35,
    theme: "Technology - Quantum Computing",
    whyAsked: "Tests emerging technology vocabulary",
    language: "Qubit = quantum bit; associate with quantum computing, not regular computing or communications",
    diagnosis: "Qubit (quantum bit) is fundamental unit of quantum computing. Not cloud services (A), not visible light (C), not wireless (D). Quantum = quantum computing.",
    ans: "B",
    subject: "science"
  },
  {
    q: 36,
    theme: "Technology - Communication",
    whyAsked: "Categorizes technologies by range",
    language: "Short-range = limited distance; CCTV (local), RFID (nearby), WiFi WLAN (local area)",
    diagnosis: "CCTV – short-range (local monitoring) → CORRECT. RFID – short-range (nearby reading) → CORRECT. Wireless LAN – short-range (local network) → CORRECT. All three are short-range.",
    ans: "D",
    subject: "science"
  },
  {
    q: 37,
    theme: "Science - Microbiology",
    whyAsked: "Explores microbial community behavior",
    language: "Biofilms = microbial communities; can form on surfaces, show resistance; medical implants are surfaces",
    diagnosis: "Medical implants (surface in body) – biofilms can form → S1 CORRECT. Food processing surfaces – biofilms can form → S2 CORRECT. Antibiotic resistance – characteristic of biofilms → S3 CORRECT.",
    ans: "D",
    subject: "science"
  },
  {
    q: 38,
    theme: "Science - Probiotics",
    whyAsked: "Distinguishes beneficial from harmful microbes",
    language: "Probiotics = beneficial gut bacteria; 'do not naturally occur in our gut' contradicts their purpose",
    diagnosis: "Probiotics contain bacteria & sometimes yeast → S1 CORRECT. They DO naturally occur in gut (that's the point) → S2 WRONG. They help digest milk sugars (lactose) → S3 CORRECT.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 39,
    theme: "Science - Vaccine Technology",
    whyAsked: "Classifies COVID vaccines by platform",
    language: "Match vaccines to technology: Covishield = viral vector, Sputnik V = vector, Covaxin = inactivated virus",
    diagnosis: "Covishield is viral vector, NOT mRNA → S1 WRONG. Sputnik V is vector-based → S2 CORRECT. Covaxin is inactivated pathogen → S3 CORRECT. mRNA = Pfizer/Moderna (foreign vaccines).",
    ans: "B",
    subject: "science"
  },
  {
    q: 40,
    theme: "Science - Solar Storms",
    whyAsked: "Links space weather to Earth impacts",
    language: "Solar storms affect electromagnetic systems; tsunamis and forest fires are NOT direct effects",
    diagnosis: "GPS failure – YES (radio disruption). Tsunamis – NO (not related). Power grid damage – YES. Auroras – YES. Forest fires – NO (not direct). Satellite orbits disturbed – YES. Radio disruption – YES.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 41,
    theme: "Environment - Climate Monitoring",
    whyAsked: "Identifies climate action trackers",
    language: "Climate Action Tracker = independent scientific analysis, not UN body; database of research organizations",
    diagnosis: "CAT is NOT IPCC wing (B), NOT UNFCCC committee (C), NOT UNEP/World Bank agency (D). It's an independent scientific database by research organizations.",
    ans: "A",
    subject: "geography"
  },
  {
    q: 42,
    theme: "Environment - Climate Initiatives",
    whyAsked: "Tests knowledge of global climate networks",
    language: "EP100 = Energy Productivity; Under2 Coalition = subnational governments; verify each statement",
    diagnosis: "Climate Group runs networks → S1 CORRECT. EP100 by Climate Group alone (not IEA partnership) → S2 WRONG. EP100 promotes energy efficiency → S3 CORRECT. Indian companies are members → S4 CORRECT. IEA is NOT Under2 secretariat → S5 WRONG.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 43,
    theme: "Environment - Wetland Functions",
    whyAsked: "Applies analogy to ecosystem services",
    language: "Kidneys = filter waste, remove toxins; wetlands filter water, absorb heavy metals & excess nutrients",
    diagnosis: "Kidneys filter blood, remove waste. Wetlands filter water, absorb heavy metals & excess nutrients (D). Other options describe different functions – but 'kidney' analogy specifically refers to filtration.",
    ans: "D",
    subject: "geography"
  },
  {
    q: 44,
    theme: "Environment - Air Quality",
    whyAsked: "Decodes WHO health guidelines",
    language: "PM2.5 limits, ozone timing, PM10 penetration, ozone health effects – verify each against WHO standards",
    diagnosis: "PM2.5 limits (15 µg/m³ 24-hr, 5 µg/m³ annual) → S1 CORRECT. Ozone highest in INCLEMENT weather – NO, actually in sunny/stagnant weather → S2 WRONG. PM10 doesn't penetrate to bloodstream (PM2.5 does) → S3 WRONG. Ozone triggers asthma → S4 CORRECT.",
    ans: "B",
    subject: "environment"
  },
  {
    q: 45,
    theme: "Biodiversity - Fungi",
    whyAsked: "Tests knowledge of Himalayan biodiversity",
    language: "Gucchi = Morel mushroom = expensive fungi; wild-harvested, not commercially cultivated",
    diagnosis: "Gucchi is a FUNGUS (morel mushroom) → S1 CORRECT. Grows in Himalayan forests → S2 CORRECT. NOT commercially cultivated (wild harvest only) → S3 WRONG. High value due to wild collection.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 46,
    theme: "Environment - Plastics",
    whyAsked: "Evaluates PET properties & sustainability",
    language: "PET = common plastic; verify recyclability, blending capability, alcohol storage, incineration impact",
    diagnosis: "PET blends with wool/cotton → S1 CORRECT. PET NOT suitable for ALL alcoholic beverages → S2 WRONG. PET bottles recyclable → S3 CORRECT. Incineration DOES produce greenhouse gases → S4 WRONG.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 47,
    theme: "Biodiversity - Species Identification",
    whyAsked: "Distinguishes birds from fish",
    language: "Golden Mahseer = fish (famous game fish); others are birds – Nightjar, Spoonbill, White Ibis",
    diagnosis: "Golden Mahseer is a FISH (mahseer = carp family, found in Himalayan rivers). Indian Nightjar (bird), Spoonbill (bird), White Ibis (bird) – all are birds except Mahseer.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 48,
    theme: "Agriculture - Nitrogen Fixation",
    whyAsked: "Identifies plants that enrich soil naturally",
    language: "Nitrogen-fixers = legumes (have Rhizobium bacteria); alfalfa, chickpea, clover are legumes",
    diagnosis: "Alfalfa (legume) – nitrogen fixer → CORRECT. Amaranth – NOT fixer → WRONG. Chickpea (legume) – fixer → CORRECT. Clover (legume) – fixer → CORRECT. Purslane – NOT fixer → WRONG. Spinach – NOT fixer → WRONG.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 49,
    theme: "Environment - Coral Restoration",
    whyAsked: "Applies technology to ecosystem restoration",
    language: "Biorock = electric current + seawater = mineral accretion = coral growth substrate",
    diagnosis: "Biorock technology uses low-voltage electric current to accelerate coral growth. It's specifically for RESTORING DAMAGED CORAL REEFS. Not for building materials, shale gas, or salt licks.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 50,
    theme: "Environment - Urban Forestry",
    whyAsked: "Identifies innovative afforestation methods",
    language: "Miyawaki = dense, fast-growing native forests in small urban spaces; Japan-origin technique",
    diagnosis: "Miyawaki method creates MINI FORESTS IN URBAN AREAS using native species, close planting. Not commercial farming (A), not GM plants (B), not wind energy (D). Key: urban mini forests.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 51,
    theme: "History - Government of India Act 1919",
    whyAsked: "Dyarchy - dividing subjects into reserved & transferred",
    language: "Reserved = important subjects kept with British (police, justice, revenue); Transferred = less important given to Indians (local self-govt, education)",
    diagnosis: "Administration of Justice – RESERVED. Local Self-Government – TRANSFERRED. Land Revenue – RESERVED. Police – RESERVED. Reserved subjects: 1, 3, 4.",
    ans: "C",
    subject: "history"
  },
  {
    q: 52,
    theme: "History - Medieval Currency",
    whyAsked: "Tests numismatic terminology",
    language: "Fanam = small gold/silver coin used in medieval South India; not clothing, ornaments, or weapons",
    diagnosis: "Fanam was a COIN – small denomination gold/silver coin used in medieval South India, especially Vijayanagara empire. Not clothing (A), ornaments (C), or weapons (D).",
    ans: "B",
    subject: "history"
  },
  {
    q: 53,
    theme: "History - Freedom Struggle",
    whyAsked: "Maps revolutionaries to organizations",
    language: "Ghadar Party = US-based anti-British organization; verify which fighters were actively associated",
    diagnosis: "Barindra Kumar Ghosh – Jugantar, not Ghadar → NO. Jogesh Chandra Chatterjee – NOT Ghadar → NO. Rash Behari Bose – ACTIVELY associated with Ghadar → YES. Only Rash Behari Bose.",
    ans: "D",
    subject: "history"
  },
  {
    q: 54,
    theme: "History - Cripps Mission",
    whyAsked: "Analyzes failed constitutional proposals",
    language: "Cripps offered Dominion Status + Constituent Assembly; provinces could opt out (Pakistan hint)",
    diagnosis: "Constituent Assembly with elected members, NOT nominated → S1 WRONG. Provinces could opt out and negotiate separately → S2 CORRECT. This was seen as 'post-dated cheque'.",
    ans: "B",
    subject: "history"
  },
  {
    q: 55,
    theme: "History - Jain Literature",
    whyAsked: "Identifies religious texts by tradition",
    language: "Parishishtaparvan = Jain text (Hemachandra); Trishashtilakshana Mahapurana = Jain text; Nettipakarana & Avadanashataka are Buddhist",
    diagnosis: "Nettipakarana – Buddhist text → WRONG. Parishishtaparvan – JAIN text (Hemachandra) → CORRECT. Avadanashataka – Buddhist text → WRONG. Trishashtilakshana Mahapurana – JAIN text → CORRECT.",
    ans: "B",
    subject: "history"
  },
  {
    q: 56,
    theme: "History - Scholars & Traditions",
    whyAsked: "Matches historical figures to their fields",
    language: "Aryadeva = Buddhist, Dignaga = Buddhist logician, Nathamuni = Vaishnava; verify each pairing",
    diagnosis: "Aryadeva – Buddhist scholar, NOT Jaina → WRONG. Dignaga – Buddhist scholar → CORRECT. Nathamuni – Vaishnava scholar → CORRECT. Two pairs correct.",
    ans: "C",
    subject: "history"
  },
  {
    q: 57,
    theme: "History - Mongol Invasions",
    whyAsked: "Chronicles Delhi Sultanate's external threats",
    language: "First invasion under Iltutmish, major siege under Alauddin, no permanent loss under Muhammad Tughlaq",
    diagnosis: "First Mongol invasion under Iltutmish, not Jalal-ud-din Khalji → S1 WRONG. Alauddin's reign saw Mongol siege of Delhi → S2 CORRECT. Muhammad Tughlaq didn't lose territory to Mongols → S3 WRONG.",
    ans: "B",
    subject: "history"
  },
  {
    q: 58,
    theme: "History - Medieval Social Groups",
    whyAsked: "Identifies historical social categories",
    language: "Kulah-Daran = 'wearers of caps' = Sayyids (descendants of Prophet), respected religious class",
    diagnosis: "Kulah-Daran (cap-wearers) refers to SAYYIDS – descendants of Prophet Muhammad, recognized by their distinctive caps. Not Arab merchants (A), Qalandars (B), or Persian calligraphists (C).",
    ans: "D",
    subject: "history"
  },
  {
    q: 59,
    theme: "History - European Trade",
    whyAsked: "Traces colonial commercial roots",
    language: "Dutch on east coast (Gajapati granted), Portuguese took Goa from Bijapur, English in Madras from Vijayanagara",
    diagnosis: "Dutch factories on east coast from Gajapati rulers → S1 CORRECT. Alfonso de Albuquerque captured Goa from Bijapur → S2 CORRECT. English factory in Madras from Vijayanagara representative → S3 CORRECT.",
    ans: "B",
    subject: "history"
  },
  {
    q: 60,
    theme: "History - Ancient Indian Law",
    whyAsked: "Explores ancient social structures",
    language: "Slavery in Arthashastra – judicial punishment, freedom for bearing master's son, child's status",
    diagnosis: "Judicial punishment could create slaves → S1 CORRECT. Female slave bearing master's son freed → S2 CORRECT. Child gets master's legal status → S3 CORRECT. All three provisions in Arthashastra.",
    ans: "B",
    subject: "history"
  },
  {
    q: 61,
    theme: "Economics - Capital Flows",
    whyAsked: "Links global monetary policy to emerging markets",
    language: "US Fed tightening = capital flight from emerging markets; devaluation INCREASES ECB cost",
    diagnosis: "US tight monetary policy → capital flight from emerging markets → S1 CORRECT. Capital flight + devaluation → higher ECB interest cost → S2 CORRECT. Devaluation INCREASES currency risk for ECBs → S3 WRONG.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 62,
    theme: "Geography - Tea Production",
    whyAsked: "Maps plantation crops across states",
    language: "Major tea states: Assam, West Bengal (Darjeeling), Tamil Nadu, Kerala, Himachal (Kangra), Tripura (small but exists)",
    diagnosis: "Andhra Pradesh – NOT major tea state → NO. Kerala – YES, tea state. Himachal Pradesh – YES (Kangra tea). Tripura – YES, tea state. All four mentioned produce tea.",
    ans: "D",
    subject: "geography"
  },
  {
    q: 63,
    theme: "Economics - Financial Regulation",
    whyAsked: "Identifies regulators & agencies",
    language: "Credit rating agencies regulated by SEBI (not RBI); ICRA is public limited; Brickwork is Indian",
    diagnosis: "CRAs regulated by SEBI, not RBI → S1 WRONG. ICRA is public limited company → S2 CORRECT. Brickwork Ratings is Indian CRA → S3 CORRECT.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 64,
    theme: "Economics - Banking Reforms",
    whyAsked: "Decodes banking governance bodies",
    language: "BBB = Banks Board Bureau; Chairman is NOT RBI Governor; recommends bank heads; helps PSBs with strategy",
    diagnosis: "Chairman is NOT RBI Governor (separate appointment) → S1 WRONG. BBB recommends PSB heads → S2 CORRECT. BBB helps with strategies & capital raising → S3 CORRECT.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 65,
    theme: "Economics - Financial Instruments",
    whyAsked: "Clarifies convertible bond features",
    language: "Convertible bond = bond + option to convert to equity; lower interest due to conversion benefit; some inflation protection",
    diagnosis: "Lower interest rate due to conversion option → S1 CORRECT. Equity conversion provides some inflation hedge → S2 CORRECT. Both features attract investors.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 66,
    theme: "International Organizations",
    whyAsked: "Verifies India's multilateral memberships",
    language: "India is member of AIIB, MTCR, SCO – all three; verify each membership",
    diagnosis: "AIIB – India is member (founding) → CORRECT. MTCR – India is member (joined 2016) → CORRECT. SCO – India is member (joined 2017) → CORRECT. All three.",
    ans: "D",
    subject: "international"
  },
  {
    q: 67,
    theme: "International - Vietnam Economy",
    whyAsked: "Analyzes Southeast Asian economic success",
    language: "Vietnam = single-party state (not multi-party); fast growth; manufacturing hub; but NOT highest e-services productivity",
    diagnosis: "Vietnam fast-growing economy → S1 CORRECT. Single-party system, NOT multi-party → S2 WRONG. Growth linked to supply chains & exports → S3 CORRECT. Low labor costs attracted manufacturers → S4 CORRECT. E-service sector productivity – NOT highest → S5 WRONG.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 68,
    theme: "Economics - Monetary Policy",
    whyAsked: "Identifies inflation-control authority",
    language: "Price stability = central bank mandate = RBI; not consumer affairs, expenditure commission, or FSDC",
    diagnosis: "RBI has mandate for price stability (inflation targeting). Department of Consumer Affairs (A) handles consumer issues. Expenditure Management Commission (B) deals with government spending. FSDC (C) is coordination body.",
    ans: "D",
    subject: "economy"
  },
  {
    q: 69,
    theme: "Technology - Digital Assets",
    whyAsked: "Decodes blockchain-based assets",
    language: "NFT = Non-Fungible Token = unique digital asset; NOT fungible (can't exchange equivalently like currency)",
    diagnosis: "NFTs represent digital/physical assets → S1 CORRECT. NFTs are unique tokens on blockchain → S2 CORRECT. NFTs are NOT fungible (can't exchange 1:1) → S3 WRONG. That's why they're 'non-fungible'.",
    ans: "A",
    subject: "science"
  },
  {
    q: 70,
    theme: "Geography - Dams & Reservoirs",
    whyAsked: "Maps water infrastructure across states",
    language: "Ghataprabha (Karnataka), Gandhi Sagar (MP), Indira Sagar (MP), Maithon (Jharkhand) – verify each",
    diagnosis: "Ghatapribha – Karnataka, NOT Telangana → WRONG. Gandhi Sagar – Madhya Pradesh → CORRECT. Indira Sagar – Madhya Pradesh, NOT Andhra Pradesh → WRONG. Maithon – Jharkhand, NOT Chhattisgarh → WRONG. Only 1 pair correct.",
    ans: "A",
    subject: "geography"
  },
  {
    q: 71,
    theme: "Economics - Labour Statistics",
    whyAsked: "Identifies official data compilers",
    language: "Industrial disputes data = Labour Bureau; not CSO (national accounts), not DPIIT (industry promotion)",
    diagnosis: "Labour Bureau compiles industrial disputes, closures, retrenchments data. Central Statistics Office (A) handles national accounts. DPIIT (B) promotes industry. NTMIS (D) handles manpower information.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 72,
    theme: "Economics - Coal Sector",
    whyAsked: "Clarifies coal sector regulatory functions",
    language: "Coal Controller = statistics source, monitors captive blocks, hears objections; ensures supply but not specific delivery timeframes",
    diagnosis: "CCO is major coal statistics source → S1 CORRECT. CCO monitors captive coal block development → S2 CORRECT. CCO hears objections on coal-bearing areas → S3 CORRECT. Ensuring timely delivery – NOT specifically CCO's role → S4 WRONG.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 73,
    theme: "Polity - Fifth Schedule",
    whyAsked: "Analyzes tribal area protections",
    language: "Fifth Schedule = tribal area protection = land transfer restrictions to non-tribals; NOT Union Territory creation",
    diagnosis: "Fifth Schedule prevents tribal land transfer to non-tribals → CORRECT (A). Does NOT create local body (B), does NOT make Union Territory (C), does NOT create Special Category State (D).",
    ans: "A",
    subject: "polity"
  },
  {
    q: 74,
    theme: "Policy - Urban Development",
    whyAsked: "Verifies government-civil society partnerships",
    language: "India Sanitation Coalition = private initiative (not government-funded); NIUA is indeed apex body under Housing Ministry",
    diagnosis: "India Sanitation Coalition – NOT funded by government/WHO → S1 WRONG. NIUA is apex body under Housing Ministry → S2 CORRECT. ISC is a platform, but funding is different.",
    ans: "B",
    subject: "currentAffairs"
  },
  {
    q: 75,
    theme: "Environment - Legal Framework",
    whyAsked: "Traces statutory body origins",
    language: "Central Ground Water Authority created under Environment (Protection) Act 1986; not Water Commission or Board",
    diagnosis: "Central Ground Water Authority (CGWA) was constituted under Environment (Protection) Act, 1986. Central Water Commission (A) and CGWB (B) are different bodies. NWDA (D) is under Ministry of Water Resources.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 76,
    theme: "International - UN Bodies",
    whyAsked: "Decodes UN procedural mechanisms",
    language: "Credentials Committee = General Assembly committee (not Security Council); meets during UNGA session; assesses credentials",
    diagnosis: "Credentials Committee is GA committee, NOT Security Council → S1 WRONG. Meets during GA session (September), not March/June → S2 WRONG. Assesses credentials of all members → S3 CORRECT.",
    ans: "A",
    subject: "international"
  },
  {
    q: 77,
    theme: "International - Maritime Safety",
    whyAsked: "Identifies polar shipping regulations",
    language: "Polar Code = safety standards for ships in Arctic/Antarctic waters; developed by IMO",
    diagnosis: "Polar Code is international code for SHIP SAFETY in polar waters (A). Not about territory demarcation (B), not research norms (C), not Arctic Council agreement (D). It's about maritime safety.",
    ans: "A",
    subject: "international"
  },
  {
    q: 78,
    theme: "International - UN Procedures",
    whyAsked: "Clarifies UN membership & observer status",
    language: "GA can grant observer status to non-member states and IGOs; observers can maintain missions at UN HQ",
    diagnosis: "GA can grant observer status to non-member states → S1 CORRECT. IGOs can seek observer status → S2 CORRECT. Permanent observers can maintain missions → S3 CORRECT.",
    ans: "D",
    subject: "international"
  },
  {
    q: 79,
    theme: "Economy - Commodity Boards",
    whyAsked: "Verifies statutory body features",
    language: "Tea Board = statutory body under Commerce Ministry; HQ in Kolkata; has overseas offices; regulator role",
    diagnosis: "Tea Board is statutory body → S1 CORRECT. Under Commerce Ministry, NOT Agriculture Ministry → S2 WRONG. HQ in Kolkata, NOT Bengaluru → S3 WRONG. Has offices in Dubai & Moscow → S4 CORRECT.",
    ans: "D",
    subject: "economy"
  },
  {
    q: 80,
    theme: "Environment - Corporate Sustainability",
    whyAsked: "Identifies deceptive environmental claims",
    language: "Greenwashing = false/misleading environmental claims; making products seem eco-friendly when they're not",
    diagnosis: "Greenwashing = conveying FALSE impression of eco-friendliness (A). Not about excluding costs (B), not about infrastructure (C), not about mandatory provisions (D). Key word: FALSE IMPRESSION.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 81,
    theme: "Geography - Climate Science",
    whyAsked: "Clarifies cloud-radiation interactions",
    language: "High clouds trap heat (warm); low clouds reflect sunlight (cool); opposite of what statements suggest",
    diagnosis: "High clouds trap infrared (warming), NOT reflect → S1 WRONG. Low clouds reflect sunlight (cooling), NOT absorb infrared for warming → S2 WRONG. Both statements have reversed the actual effects.",
    ans: "D",
    subject: "geography"
  },
  {
    q: 82,
    theme: "International - Refugee Settlements",
    whyAsked: "Maps humanitarian crisis locations",
    language: "Bidibidi = Uganda (not Kenya); South Sudan refugees; Dadaab = Kenya with Somali refugees",
    diagnosis: "Bidibidi is in UGANDA, NOT Kenya → S1 WRONG. Bidibidi houses South Sudan refugees → S2 CORRECT. Dadaab in Kenya houses Somali refugees → S3 CORRECT.",
    ans: "C",
    subject: "international"
  },
  {
    q: 83,
    theme: "International - Regional Organizations",
    whyAsked: "Verifies Turkic States membership",
    language: "Organization of Turkic States = Turkey, Azerbaijan, Kazakhstan, Kyrgyzstan, Uzbekistan; NOT Armenia, Croatia, Romania",
    diagnosis: "Armenia – NOT member. Azerbaijan – MEMBER. Croatia – NOT member. Romania – NOT member. Uzbekistan – MEMBER. Only Azerbaijan (2) and Uzbekistan (5) are members.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 84,
    theme: "Geography - Solar Energy",
    whyAsked: "Maps India's renewable energy infrastructure",
    language: "Largest solar park (Rajasthan/Gujarat debate), Cochin Airport is solar-powered, largest floating solar (Telangana/Andhra)",
    diagnosis: "Largest solar park in Rajasthan (Bhadla), NOT Gujarat → S1 WRONG. Cochin Airport is fully solar-powered → S2 CORRECT. Largest floating solar in Telangana/Andhra, NOT Goa → S3 WRONG.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 85,
    theme: "International - Maritime Law",
    whyAsked: "Decodes UNCLOS provisions",
    language: "Territorial sea = 12 nautical miles; innocent passage for all; EEZ = 200 nautical miles; verify each",
    diagnosis: "Territorial sea up to 12 nm → S1 CORRECT. Innocent passage for all ships → S2 CORRECT. EEZ extends 200 nm → S3 CORRECT. All three are correct UNCLOS provisions.",
    ans: "D",
    subject: "international"
  },
  {
    q: 86,
    theme: "International - Territorial Disputes",
    whyAsked: "Analyzes East China Sea tensions",
    language: "Senkaku/Diaoyu islands = China vs Japan dispute in East China Sea; not South China Sea artificial islands",
    diagnosis: "Senkaku Islands are disputed between CHINA AND JAPAN in EAST CHINA SEA (B). Not artificial islands in South China Sea (A), not US base (C), not ICJ-declared no man's land (D).",
    ans: "B",
    subject: "international"
  },
  {
    q: 87,
    theme: "International - Current Affairs",
    whyAsked: "Links countries to recent events",
    language: "Chad (French base, not Chinese), Guinea (military coup), Lebanon (economic crisis), Tunisia (President suspended Parliament)",
    diagnosis: "Chad – French base, NOT Chinese → WRONG. Guinea – military suspended constitution → CORRECT. Lebanon – economic depression → CORRECT. Tunisia – President suspended Parliament → CORRECT. Three pairs correct.",
    ans: "C",
    subject: "international"
  },
  {
    q: 88,
    theme: "Geography - World Regions",
    whyAsked: "Matches regions to countries",
    language: "Anatolia = Turkey, Amhara = Ethiopia, Cabo Delgado = Mozambique (not Spain), Catalonia = Spain (not Italy)",
    diagnosis: "Anatolia – Turkey → CORRECT. Amhara – Ethiopia → CORRECT. Cabo Delgado – Mozambique, NOT Spain → WRONG. Catalonia – Spain, NOT Italy → WRONG. Two pairs correct.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 89,
    theme: "Environment - Wildlife Law",
    whyAsked: "Clarifies legal protection framework",
    language: "Wild animals = government property; equal protection inside/outside protected areas; killing only for immediate threat, not mere apprehension",
    diagnosis: "Wild animals are government property → S1 CORRECT. Equal protection whether inside or outside → S2 CORRECT. Mere apprehension NOT sufficient ground for killing → S3 WRONG. Need actual threat.",
    ans: "B",
    subject: "environment"
  },
  {
    q: 90,
    theme: "Science - Symbiosis",
    whyAsked: "Identifies fungal cultivators in nature",
    language: "Ants (leaf-cutter ants) cultivate fungi for food; this is famous symbiotic relationship",
    diagnosis: "ANTS (especially leaf-cutter ants) cultivate fungi in their colonies. Cockroaches (B), crabs (C), spiders (D) don't cultivate fungi. This is a well-known example of insect-fungus mutualism.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 91,
    theme: "History - Ashokan Edicts",
    whyAsked: "Maps Mauryan inscriptions",
    language: "Dhauli = Odisha, Erragudi = Andhra Pradesh, Jaugada = Odisha (not MP), Kalsi = Uttarakhand (not Karnataka)",
    diagnosis: "Dhauli – Odisha → CORRECT. Erragudi – Andhra Pradesh → CORRECT. Jaugada – Odisha, NOT Madhya Pradesh → WRONG. Kalsi – Uttarakhand, NOT Karnataka → WRONG. Two pairs correct.",
    ans: "B",
    subject: "history"
  },
  {
    q: 92,
    theme: "History - Dynasties",
    whyAsked: "Matches kings to their dynasties",
    language: "Nannuka = Chandela, Jayashakti = Chandela (not Paramara), Nagabhata II = Gurjara-Pratihara, Bhoja = Paramara (not Rashtrakuta)",
    diagnosis: "Nannuka – Chandela → CORRECT. Jayashakti – Chandela, NOT Paramara → WRONG. Nagabhata II – Gurjara-Pratihara → CORRECT. Bhoja – Paramara, NOT Rashtrakuta → WRONG. Two pairs correct.",
    ans: "B",
    subject: "history"
  },
  {
    q: 93,
    theme: "History - Sangam Literature",
    whyAsked: "Decodes ancient Tamil texts",
    language: "Sangam poems DO mention material culture, Varna was known, warrior ethic exists; magical forces NOT called irrational",
    diagnosis: "Sangam poems ARE devoid of material culture reference – WRONG (they do mention). Varna classification WAS known to Sangam poets → CORRECT (B). Warrior ethic DOES exist in poems. Magical forces were NOT called irrational.",
    ans: "B",
    subject: "history"
  },
  {
    q: 94,
    theme: "History - Medieval Translations",
    whyAsked: "Tracks cultural exchanges under Mughals",
    language: "Yogavasistha translation = Akbar's reign; Nizamuddin Panipati translated it; religious text translation project",
    diagnosis: "Yogavasistha was translated into Persian by Nizamuddin Panipati during AKBAR's reign (A). Part of Akbar's translation bureau initiative. Not Humayun (B), Shahjahan (C), or Aurangzeb (D).",
    ans: "A",
    subject: "history"
  },
  {
    q: 95,
    theme: "History - Bhakti Movement",
    whyAsked: "Identifies Ramanuja's philosophy",
    language: "Ramanuja = Vishishtadvaita = devotion (prapatti) as means of salvation; NOT meditation alone, NOT Vedas alone as authority",
    diagnosis: "Ramanuja taught DEVOTION (prapatti) as best means of salvation (A). Vedas are NOT self-existent for him (B). Logical arguments NOT essential (C). Meditation alone NOT sufficient (D). Key: DEVOTION.",
    ans: "A",
    subject: "history"
  },
  {
    q: 96,
    theme: "History - Temple Architecture",
    whyAsked: "Verifies famous temple facts",
    language: "Somnath = Jyotirlinga; Al-Biruni described it; Pran Pratishtha by President Rajendra Prasad (not Radhakrishnan)",
    diagnosis: "Somnath is Jyotirlinga shrine → S1 CORRECT. Al-Biruni described Somnath Temple → S2 CORRECT. Pran Pratishtha by Dr. Rajendra Prasad, NOT Radhakrishnan → S3 WRONG.",
    ans: "A",
    subject: "history"
  },
  {
    q: 97,
    theme: "Science - Immunology",
    whyAsked: "Clarifies adaptive immunity components",
    language: "B cells & T cells = lymphocytes protecting against PATHOGENS; not allergen protection, not pain relief, not immunosuppression",
    diagnosis: "B cells & T cells protect body from PATHOGEN-CAUSED DISEASES (D). They don't protect from allergens specifically (A). They don't alleviate pain (B). They're NOT immunosuppressants (C).",
    ans: "D",
    subject: "science"
  },
  {
    q: 98,
    theme: "Science - Nanotechnology",
    whyAsked: "Evaluates nanoparticle safety & applications",
    language: "Nanoparticles DO exist naturally (volcanic ash, sea spray); used in cosmetics; some can be unsafe in environment",
    diagnosis: "Nanoparticles DO exist in nature → S1 WRONG. Used in cosmetics → S2 CORRECT. Some nanoparticles in environment are unsafe → S3 CORRECT.",
    ans: "D",
    subject: "science"
  },
  {
    q: 99,
    theme: "Science - DNA Technology",
    whyAsked: "Identifies DNA barcoding applications",
    language: "DNA barcoding = species identification, NOT age determination; useful for distinguishing look-alikes, identifying processed food",
    diagnosis: "DNA barcoding CANNOT assess age → S1 WRONG. CAN distinguish similar species → S2 CORRECT. CAN identify undesirable materials in processed foods → S3 CORRECT.",
    ans: "D",
    subject: "science"
  },
  {
    q: 100,
    theme: "Environment - Acid Rain",
    whyAsked: "Identifies acid rain precursors",
    language: "Acid rain = sulfur dioxide + nitrogen oxides react with water; NOT carbon monoxide, NOT ozone",
    diagnosis: "Carbon monoxide – NOT acid rain cause. Nitrogen oxide – YES, causes acid rain. Ozone – NOT acid rain cause. Sulphur dioxide – YES, causes acid rain. Only 2 and 4.",
    ans: "B",
    subject: "environment"
  }
];

// Subject-wise counts
export const subjectCount2022 = {
  polity: 10,
  economy: 16,
  geography: 18,
  history: 16,
  environment: 14,
  science: 13,
  currentAffairs: 1,
  international: 8
};

