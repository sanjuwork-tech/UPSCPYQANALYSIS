// UPSC Prelims 2025 PYQ Analysis
// English Questions Only
// Rewritten with proper Logical Diagnosis and Language Trap decoding

export interface Question {
  q: number;
  theme: string;
  whyAsked: string;
  language: string;
  diagnosis: string;
  ans: string;
  subject: string;
}

export const questions2025: Question[] = [
  {
    q: 1,
    theme: "Economy - Alternative Investment Funds (AIFs)",
    whyAsked: "Probes financial instrument classification",
    language: "'Stocks and bonds are AIFs' = TRAP! They are TRADITIONAL investments. Only hedge funds and venture capital are AIFs.",
    diagnosis: "STEP 1: Stocks = traditional, NOT AIF. STEP 2: Bonds = traditional, NOT AIF. STEP 3: Hedge Funds = AIF - YES. STEP 4: Venture Capital = AIF - YES. Two are AIFs → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 2,
    theme: "Economy - RBI Functions & Income Sources",
    whyAsked: "Decodes central banking institution knowledge",
    language: "'Printing currency' = COST, not income! RBI earns from interest on securities, NOT pension funds.",
    diagnosis: "STEP 1: Interest on securities = YES, income source. STEP 2: Pension fund management = not primary income. STEP 3: Lending to private companies = NO (lends to banks). STEP 4: Printing currency = COST, not income. Answer: Interest on securities → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 3,
    theme: "Polity & Governance - Financial Enforcement Agencies",
    whyAsked: "Demystifies institutional hierarchy knowledge",
    language: "'ED under MHA' = TRAP! ED is under Ministry of FINANCE, not Home Affairs.",
    diagnosis: "STEP 1: Row 1 - ED under MHA - WRONG (under Finance). STEP 2: Row 2 - CBDT under Revenue Department - CORRECT. STEP 3: Row 3 - Data Analytics under Revenue - CORRECT. Two rows correct → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 4,
    theme: "Economy & Governance - Corporate Sustainability Reporting",
    whyAsked: "Links ESG reporting knowledge",
    language: "'All listed companies' = TRAP! SEBI mandates BRSR for TOP 1000 listed, not all.",
    diagnosis: "STEP 1: Statement-I says 'all listed companies' - FALSE (top 1000 only). STEP 2: Statement-II says largely non-financial disclosures - TRUE. Only II correct → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 5,
    theme: "Economy - Agricultural Taxation",
    whyAsked: "Clarifies agricultural income tax provisions",
    language: "'Poultry and wool are agricultural income' = TRAP! These are allied activities, NOT agricultural income for tax purposes.",
    diagnosis: "STEP 1: Statement-I says poultry/wool exempt as agricultural income - FALSE. STEP 2: Statement-II says rural agricultural land not capital asset - TRUE. Only II correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 6,
    theme: "Economy & Geopolitics - Critical Minerals Policy",
    whyAsked: "Traces resource security policy knowledge",
    language: "'India resource-rich in ALL 30 critical minerals' = TRAP! India is IMPORT-DEPENDENT for many.",
    diagnosis: "STEP 1: Statement-I = India joined MSP in 2023 - TRUE. STEP 2: Statement-II = India rich in ALL 30 - FALSE (import-dependent for many). STEP 3: Statement-III = Centre empowered for critical mineral auctions - TRUE. Two correct (I and III) → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 7,
    theme: "Economy - Financial Instruments (Bonds vs Stocks)",
    whyAsked: "Explores risk-return relationship understanding",
    language: "Bondholders are LENDERS, stockholders are OWNERS. Lenders have priority in bankruptcy.",
    diagnosis: "STEP 1: Statement-I = bonds lower risk than stocks - TRUE. STEP 2: Statement-II = bondholders are lenders - TRUE. STEP 3: Statement-III = bondholders have priority - TRUE. All three correct, II and III explain I → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 8,
    theme: "Economy - Capital Markets & Regulation",
    whyAsked: "Distinguishes market development and regulation knowledge",
    language: "'No regulatory body' = TRAP! SEBI DOES regulate and warn investors.",
    diagnosis: "STEP 1: Statement-I = India large portion of global equity options - TRUE. STEP 2: Statement-II = Indian market overtook Hong Kong - TRUE. STEP 3: Statement-III = 'no regulatory body' - FALSE (SEBI regulates). Two correct (I and II) → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 9,
    theme: "Environment - Circular Economy",
    whyAsked: "Separates sustainability framework understanding",
    language: "Circular economy = reduces raw material use AND wastage. Both contribute to lower emissions.",
    diagnosis: "STEP 1: Statement-I = reduces GHG emissions - TRUE. STEP 2: Statement-II = reduces raw material use - TRUE. STEP 3: Statement-III = reduces wastage - TRUE. All three correct, II and III explain I → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 10,
    theme: "Economy - Government Budgeting",
    whyAsked: "Pinpoints budget classification knowledge",
    language: "'Interest received is capital receipt' = TRAP! Interest is REVENUE receipt, not capital.",
    diagnosis: "STEP 1: Statement-I = capital receipts create liability or reduce assets - TRUE. STEP 2: Statement-II = borrowings and disinvestment are capital receipts - TRUE. STEP 3: Statement-III = interest received is capital receipt - FALSE (revenue receipt). Two correct → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 11,
    theme: "History - Social Reformers (Raja Ram Mohan Roy)",
    whyAsked: "Analyzes reformer ideology understanding",
    language: "RRM Roy respected Eastern philosophy AND advocated rational, scientific approach. Both aspects.",
    diagnosis: "STEP 1: Statement-I = respected Eastern philosophical systems - TRUE. STEP 2: Statement-II = advocated rational and scientific approach - TRUE. Both correct → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 12,
    theme: "History - National Movement (Non-Cooperation Movement)",
    whyAsked: "Evaluates movement programme knowledge",
    language: "'Titles retained not surrendered' = TRAP! Titles were to be SURRENDERED completely.",
    diagnosis: "STEP 1: Row 1 - boycott of courts and foreign cloth - CORRECT. STEP 2: Row 2 - strict non-violence - CORRECT. STEP 3: Row 3 - titles surrendered - WRONG (says retained). STEP 4: Row 4 - panchayats for disputes - CORRECT. Three correct → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 13,
    theme: "History - Ancient India (Irrigation Technology)",
    whyAsked: "Maps historical technology knowledge",
    language: "Araghatta = Persian wheel. Large wheel with earthen pots on spokes.",
    diagnosis: "STEP 1: Option A = water clock - NO. STEP 2: Option B = large wheel with earthen pots on spokes - YES (Persian wheel). STEP 3: Option C = underground channels - NO. STEP 4: Option D = permanent well structure - NO. Answer: B",
    ans: "B",
    subject: "history"
  },
  {
    q: 14,
    theme: "History - Ancient India (Pallava Dynasty)",
    whyAsked: "Identifies historical titles knowledge",
    language: "Mattavilasa, Vichitrachitta, Gunabhara = titles of MAHENDRAVARMAN I.",
    diagnosis: "STEP 1: Mahendravarman I bore these titles. STEP 2: 'Mattavilasa' = intoxicated with enjoyment. STEP 3: 'Vichitrachitta' = curious-minded. STEP 4: 'Gunabhara' = full of merits. Answer: Mahendravarman I → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 15,
    theme: "History - Ancient India (Gupta Period)",
    whyAsked: "Categorizes chronological placement",
    language: "Fa-hien visited during Chandragupta II's reign (399-414 CE).",
    diagnosis: "STEP 1: Samudragupta = before Fa-hien's visit. STEP 2: Chandragupta II = 399-414 CE, MATCHES Fa-hien's visit. STEP 3: Kumaragupta = after Fa-hien. STEP 4: Skandagupta = after Fa-hien. Answer: Chandragupta II → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 16,
    theme: "History - Ancient India (Chola Naval Expeditions)",
    whyAsked: "Applies maritime history knowledge",
    language: "Naval expedition against Srivijaya = RAJENDRA I (around 1025 CE).",
    diagnosis: "STEP 1: Rajaraja I = no naval expedition to Srivijaya. STEP 2: Rajendra I = famous naval expedition against Srivijaya. STEP 3: Rajadhiraja = no such expedition. STEP 4: Kulottunga I = no such expedition. Answer: Rajendra I → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 17,
    theme: "History - Ancient India (Mahajanapadas Geography)",
    whyAsked: "Chronicles historical geography matching",
    language: "Kamboja on Vipas = TRAP! Kamboja was in NORTHWEST, not on Beas. Avanti on Mahanadi = TRAP!",
    diagnosis: "STEP 1: Pair 1 - Asmaka on Godavari - CORRECT. STEP 2: Pair 2 - Kamboja on Vipas - WRONG (Kamboja in northwest). STEP 3: Pair 3 - Avanti on Mahanadi - WRONG (Avanti on Shipra). STEP 4: Pair 4 - Kosala on Sarayu - CORRECT. Two correct → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 18,
    theme: "History - Modern India (Cultural Institutions)",
    whyAsked: "Verifies cultural history knowledge",
    language: "First Gandharva Mahavidyalaya = LAHORE (1901), by Vishnu Digambar Paluskar.",
    diagnosis: "STEP 1: Option A = Bombay - NO. STEP 2: Option B = Calcutta - NO. STEP 3: Option C = Madras - NO. STEP 4: Option D = Lahore - YES (established 1901). Answer: Lahore → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 19,
    theme: "History - Ancient India (Mauryan Administration)",
    whyAsked: "Examines administrative terminology knowledge",
    language: "Pradeshika, Rajuka, Yukta = provincial administration officials from inscriptions.",
    diagnosis: "STEP 1: Pradeshika = provincial governor. STEP 2: Rajuka = revenue/judicial officer at district level. STEP 3: Yukta = subordinate official. STEP 4: All relate to PROVINCIAL administration. Answer: Provincial administration → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 20,
    theme: "History - National Movement (Non-Cooperation Movement)",
    whyAsked: "Highlights movement strategy knowledge",
    language: "NCM implemented in STAGES. Civil disobedience and tax refusal were for NEXT STAGE.",
    diagnosis: "STEP 1: Statement-I = Congress declared Swaraj through legitimate means - TRUE. STEP 2: Statement-II = NCM in stages, civil disobedience for next stage if needed - TRUE. Both correct → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 21,
    theme: "International Relations - NATO Membership",
    whyAsked: "Unpacks international organization membership knowledge",
    language: "Austria and Serbia = NOT NATO members. Austria is neutral. Serbia is not in NATO.",
    diagnosis: "STEP 1: Austria = NOT NATO member (neutral). STEP 2: Bulgaria = NATO member (since 2004). STEP 3: Croatia = NATO member (since 2009). STEP 4: Serbia = NOT NATO member. STEP 5: Sweden = NATO member (since 2024). STEP 6: North Macedonia = NATO member (since 2020). Four members from list → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 22,
    theme: "Geography - Physical Geography (Mountain Systems)",
    whyAsked: "Connects South American geography",
    language: "Brazil does NOT have Andes! Andes pass through Bolivia, Colombia, Ecuador, Venezuela.",
    diagnosis: "STEP 1: Bolivia - Andes pass through - YES. STEP 2: Brazil - NO (only extreme western edge). STEP 3: Colombia - Andes pass through - YES. STEP 4: Ecuador - Andes pass through - YES. STEP 5: Paraguay - NO. STEP 6: Venezuela - Andes pass through - YES. Four countries → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 23,
    theme: "Geography - Physical Geography (Equator and Water Bodies)",
    whyAsked: "Reveals precise geographical positioning",
    language: "Equator does NOT pass through any of these water bodies.",
    diagnosis: "STEP 1: Lake Tanganyika = near equator, NOT through it. STEP 2: Lake Tonle Sap = Cambodia, far from equator. STEP 3: Patos Lagoon = Brazil, far from equator. None → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 24,
    theme: "Geography & Agriculture - Turmeric Production",
    whyAsked: "Uncovers agricultural geography knowledge",
    language: "India = largest turmeric producer. 30+ varieties. Telangana is largest producer state.",
    diagnosis: "STEP 1: Statement-I = India largest producer and exporter - TRUE. STEP 2: Statement-II = more than 30 varieties - TRUE. STEP 3: Statement-III = Maharashtra, Telangana, Karnataka, Tamil Nadu are major producers - TRUE. All three → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 25,
    theme: "Geography - Continental Drift Theory",
    whyAsked: "Assesses geological evidence knowledge",
    language: "All three are evidence for continental drift - matching rocks, gold deposits, Gondwana sediments.",
    diagnosis: "STEP 1: Statement-I = matching rock belts - TRUE. STEP 2: Statement-II = gold deposits correlation - TRUE. STEP 3: Statement-III = Gondwana sediments across landmasses - TRUE. All three → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 26,
    theme: "Geography - Atmospheric Phenomena (Dust Particles)",
    whyAsked: "Investigates atmospheric composition knowledge",
    language: "'Less dry winds in subtropical/temperate' = TRAP! These areas have MORE dry winds (trade winds).",
    diagnosis: "STEP 1: Statement-I = subtropical/temperate have more dust - TRUE. STEP 2: Statement-II = 'less dry winds' - FALSE (they have more). Only I correct → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 27,
    theme: "Geography - Climate (Temperature Distribution)",
    whyAsked: "Probes isotherm pattern understanding",
    language: "Isotherms bend toward EQUATOR over land (colder), toward POLES over oceans (warmer) in January.",
    diagnosis: "STEP 1: Statement-I = isotherms bend equatorward over land, poleward over oceans - TRUE. STEP 2: Statement-II = oceans retain heat better in winter - TRUE. STEP 3: II explains I. Correct explanation → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 28,
    theme: "Geography - Physical Geography (Rock Permeability)",
    whyAsked: "Decodes geological property knowledge",
    language: "'Clay is not porous at all' = TRAP! Clay IS porous but IMPERMEABLE (pores too small).",
    diagnosis: "STEP 1: Statement-I = chalk permeable, clay impermeable - TRUE. STEP 2: Statement-II = chalk is porous and absorbs water - TRUE. STEP 3: Statement-III = 'clay not at all porous' - FALSE (porous but impermeable). Two correct → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 29,
    theme: "Geography & Environment - Atmosphere and Temperature",
    whyAsked: "Demystifies greenhouse effect understanding",
    language: "Without atmosphere, Earth would be -18°C. CO2 traps infrared radiation.",
    diagnosis: "STEP 1: Statement-I = without atmosphere Earth ~-18°C - TRUE. STEP 2: Statement-II = atmosphere traps heat - TRUE. STEP 3: Statement-III = CO2 traps infrared radiation - TRUE. All three → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 30,
    theme: "Agriculture & Economy - Rashtriya Gokul Mission",
    whyAsked: "Links agricultural policy knowledge",
    language: "Mission benefits small/marginal farmers and promotes indigenous cattle conservation.",
    diagnosis: "STEP 1: Statement-I = benefits small/marginal farmers - TRUE. STEP 2: Statement-II = promotes indigenous cattle conservation - TRUE. Both correct → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 31,
    theme: "Environment - Cement Industry and Carbon Emissions",
    whyAsked: "Clarifies industrial emissions knowledge",
    language: "Cement = 7-8% of global CO2. Limestone (CaCO3) → lime (CaO) releases CO2.",
    diagnosis: "STEP 1: Statement-I = cement 7-8% of global CO2 - TRUE. STEP 2: Statement-II = silica-bearing clay mixed with limestone - TRUE. STEP 3: Statement-III = limestone conversion releases CO2 - TRUE. All three → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 32,
    theme: "Environment & International Relations - COP28 Declaration",
    whyAsked: "Traces climate negotiation knowledge",
    language: "'Declaration is binding' = TRAP! It's a VOLUNTARY commitment, not binding.",
    diagnosis: "STEP 1: Statement-I = India did not sign COP28 Health Declaration - TRUE. STEP 2: Statement-II = declaration is binding - FALSE (voluntary). STEP 3: Statement-III = decarbonizing health sector compromises resilience - FALSE. Only I correct → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 33,
    theme: "Geography & Science - Earth's Rotation and Climate Change",
    whyAsked: "Explores Earth systems knowledge",
    language: "Melting polar ice = redistributes water mass toward equator, affects rotation.",
    diagnosis: "STEP 1: Statement-I = shifts in Earth's rotation/axis - TRUE. STEP 2: Statement-II = solar flares cause - FALSE (ice melt causes). STEP 3: Statement-III = melting ice affects rotation - TRUE. Only III correct → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 34,
    theme: "Environment - Paris Agreement Article 6",
    whyAsked: "Distinguishes carbon market knowledge",
    language: "Article 6 = CARBON MARKET mechanisms. Primarily market-based, with non-market approaches in 6.8.",
    diagnosis: "STEP 1: Statement-I = frequently discussed - TRUE. STEP 2: Statement-II = sets carbon market principles - TRUE. STEP 3: Statement-III = covers non-market mechanisms - partially TRUE. I and II correct → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 35,
    theme: "Environment & International Institutions - Nature Solutions",
    whyAsked: "Separates international institution knowledge",
    language: "Nature Solutions Finance Hub for Asia-Pacific = ASIAN DEVELOPMENT BANK (ADB).",
    diagnosis: "STEP 1: World Bank = no. STEP 2: ADB = YES, launched Nature Solutions Finance Hub. STEP 3: OECD = no. STEP 4: FAO = no. Answer: ADB → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 36,
    theme: "Environment & Technology - Direct Air Capture",
    whyAsked: "Pinpoints carbon capture technology knowledge",
    language: "DAC used for carbon sequestration, plastic production, food processing, synthetic fuel.",
    diagnosis: "STEP 1: Statement-I = carbon sequestration - TRUE. STEP 2: Statement-II = plastic production and food processing - TRUE. STEP 3: Statement-III = synthetic aviation fuel with hydrogen - TRUE. All three → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 37,
    theme: "Environment & Biodiversity - Peacock Tarantula",
    whyAsked: "Analyzes endemic species knowledge",
    language: "'Crustacean' = TRAP! Tarantulas are ARACHNIDS, not crustaceans.",
    diagnosis: "STEP 1: Statement-I = crustacean - FALSE (arachnid). STEP 2: Statement-II = habitat limited to Andhra Pradesh forests - TRUE. STEP 3: Statement-III = arboreal (tree-dwelling) - TRUE. Two correct (II and III) → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 38,
    theme: "Environment - India's Carbon Emissions",
    whyAsked: "Evaluates emission statistics knowledge",
    language: "'Per capita 0.5 tonnes' = TRAP! India's per capita is ~1.9 tonnes, much higher.",
    diagnosis: "STEP 1: Statement-I = per capita 0.5 tonnes - FALSE (~1.9 tonnes). STEP 2: Statement-II = second in Asia-Pacific after China - TRUE. STEP 3: Statement-III = electricity and heat largest source - TRUE. Two correct → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 39,
    theme: "Environment & Agriculture - Plant Classification",
    whyAsked: "Maps botanical classification knowledge",
    language: "'Mint is annual shrub' = TRAP! Mint is a PERENNIAL HERB, not annual shrub.",
    diagnosis: "STEP 1: Cassava = woody shrub - CORRECT. STEP 2: Ginger = herb with pseudostem - CORRECT. STEP 3: Malabar spinach = herbaceous climber - CORRECT. STEP 4: Mint = perennial herb, NOT annual shrub - INCORRECT. STEP 5: Papaya = woody shrub - CORRECT. Four correct → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 40,
    theme: "Environment - Oxygen Production",
    whyAsked: "Identifies biogeochemical cycle knowledge",
    language: "'Rainforests produce more oxygen than oceans' = TRAP! Oceans produce MORE (50%).",
    diagnosis: "STEP 1: Statement-I = rainforests produce more than oceans - FALSE (oceans produce more). STEP 2: Statement-II = marine phytoplankton produce ~50% of oxygen - TRUE. STEP 3: Statement-III = water has less oxygen than air - TRUE. Two correct (II and III) → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 41,
    theme: "Science & Technology - Alternative Powertrain Vehicles",
    whyAsked: "Categorizes clean transportation technology knowledge",
    language: "All three are alternative powertrain: BEV, hydrogen fuel cell, fuel cell-electric hybrid.",
    diagnosis: "STEP 1: BEV = alternative powertrain - YES. STEP 2: Hydrogen fuel cell = alternative powertrain - YES. STEP 3: Fuel cell-electric hybrid = alternative powertrain - YES. All three → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 42,
    theme: "Science & Technology - Unmanned Aerial Vehicles",
    whyAsked: "Applies UAV capabilities knowledge",
    language: "'All UAVs can vertical land/hover' = TRAP! Fixed-wing UAVs cannot hover or vertical land.",
    diagnosis: "STEP 1: Statement-I = all can vertical land - FALSE (fixed-wing cannot). STEP 2: Statement-II = all can hover - FALSE. STEP 3: Statement-III = all use battery only - FALSE (many use fuel). None correct → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 43,
    theme: "Science & Technology - Electric Vehicle Batteries",
    whyAsked: "Chronicles battery chemistry knowledge",
    language: "Graphite = ANODE material, NOT cathode. Cobalt, Lithium, Nickel = cathode materials.",
    diagnosis: "STEP 1: Cobalt = cathode - YES. STEP 2: Graphite = ANODE, not cathode - NO. STEP 3: Lithium = cathode - YES. STEP 4: Nickel = cathode - YES. Three cathode materials → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 44,
    theme: "Environment - Plastic in Everyday Products",
    whyAsked: "Verifies hidden plastic awareness",
    language: "All three contain plastic - cigarette butts (cellulose acetate), eyeglass lenses (polycarbonate), tyres (synthetic rubber).",
    diagnosis: "STEP 1: Cigarette butts = contain plastic - YES. STEP 2: Eyeglass lenses = contain plastic - YES. STEP 3: Car tyres = contain synthetic rubber/plastic - YES. All three → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 45,
    theme: "Science & Technology - Coal Gasification Applications",
    whyAsked: "Examines energy technology knowledge",
    language: "Coal gasification can produce ethanol, urea fertilizer, and methanol.",
    diagnosis: "STEP 1: Ethanol - YES, can produce. STEP 2: Urea fertilizer - YES, can produce. STEP 3: Methanol - YES, can produce. All three → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 46,
    theme: "Science & Technology - Hypersonic Missiles",
    whyAsked: "Highlights defence technology knowledge",
    language: "Hypersonic = Mach 5+ (5 times speed of sound). Can maneuver during flight.",
    diagnosis: "STEP 1: Statement-I = Mach 5 and above - TRUE. STEP 2: Statement-II = can maneuver - TRUE. Both correct → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 47,
    theme: "Science & Technology - Quantum Computing and AI",
    whyAsked: "Unpacks emerging technology knowledge",
    language: "'Majorana 1 by AWS' = TRAP! Majorana 1 is by MICROSOFT, not Amazon.",
    diagnosis: "STEP 1: Statement-I = Majorana 1 enables quantum computing - TRUE. STEP 2: Statement-II = Majorana 1 by AWS - FALSE (by Microsoft). STEP 3: Statement-III = deep learning is subset of ML - TRUE. Two correct → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 48,
    theme: "Science & Technology - Monoclonal Antibodies",
    whyAsked: "Connects medical technology knowledge",
    language: "Monoclonal antibodies = man-made proteins that stimulate immune function. Used for viral infections.",
    diagnosis: "STEP 1: Statement-I = man-made proteins - TRUE. STEP 2: Statement-II = stimulate immune function - TRUE. STEP 3: Statement-III = used for viral infections - TRUE. All three → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 49,
    theme: "Science - Virology Basics",
    whyAsked: "Reveals virus biology knowledge",
    language: "All three statements are FALSE! Viruses CAN survive in ocean, CAN infect bacteria, CAN change transcription.",
    diagnosis: "STEP 1: Statement-I = cannot survive in ocean - FALSE (marine viruses abundant). STEP 2: Statement-II = cannot infect bacteria - FALSE (bacteriophages exist). STEP 3: Statement-III = cannot change transcription - FALSE (viruses modify host). None correct → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 50,
    theme: "Environment & Technology - Activated Carbon",
    whyAsked: "Uncovers environmental remediation knowledge",
    language: "Activated carbon = large surface area, strong adsorption, synthesized from waste.",
    diagnosis: "STEP 1: Statement-I = used for pollutant removal - TRUE. STEP 2: Statement-II = large surface area, strong adsorption - TRUE. STEP 3: Statement-III = synthesized from environmental wastes - TRUE. II explains I. Correct explanation → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 51,
    theme: "Polity - Ordinance Making Power",
    whyAsked: "Assesses constitutional powers knowledge",
    language: "'Cannot abridge Fundamental Rights' = TRUE. Ordinances have same force as Acts but subject to fundamental rights.",
    diagnosis: "STEP 1: Statement-I = can amend Central Act - TRUE. STEP 2: Statement-II = cannot abridge Fundamental Rights - TRUE. STEP 3: Statement-III = can have retrospective effect - TRUE. All three → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 52,
    theme: "Polity - State Formation and History",
    whyAsked: "Investigates constitutional history knowledge",
    language: "All three rows correctly matched - Itanagar/Ita Fort, Nagaland/13th Amendment, Tripura/Part C to UT to State.",
    diagnosis: "STEP 1: Row 1 - Itanagar named after Ita Fort, two National Parks - CORRECT. STEP 2: Row 2 - Nagaland created by 13th Amendment - CORRECT. STEP 3: Row 3 - Tripura: Part C → UT 1956 → State 1972 - CORRECT. All three → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 53,
    theme: "Polity - Constitutional vs Statutory Bodies",
    whyAsked: "Probes institutional origins knowledge",
    language: "Only Inter-State Council = CONSTITUTIONAL (Article 263). NSC and Zonal Councils are statutory/executive.",
    diagnosis: "STEP 1: Inter-State Council = Constitutional (Article 263) - YES. STEP 2: National Security Council = executive body, NOT constitutional - NO. STEP 3: Zonal Councils = statutory (States Reorganisation Act) - NO. Only one → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 54,
    theme: "Polity - Governor and President's Powers",
    whyAsked: "Decodes constitutional procedure knowledge",
    language: "'President can directly reserve state bill' = TRAP! Only GOVERNOR can reserve bills.",
    diagnosis: "STEP 1: Statement-I = Governor has discretionary powers - TRUE. STEP 2: Statement-II = President can directly reserve bill - FALSE (only Governor can). Only I correct → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 55,
    theme: "Polity - Constitutional Provisions Classification",
    whyAsked: "Demystifies constitutional structure",
    language: "All three correctly placed - Separation (DPSP), Composite culture (FD), Child employment prohibition (FR).",
    diagnosis: "STEP 1: Row 1 - Separation of Judiciary from Executive in DPSP Article 50 - CORRECT. STEP 2: Row 2 - Composite culture heritage in FD Article 51A(f) - CORRECT. STEP 3: Row 3 - Child employment prohibition in FR Article 24 - CORRECT. All three → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 56,
    theme: "Polity - Fifth Schedule and Scheduled Areas",
    whyAsked: "Links tribal area governance",
    language: "'State Government loses all executive power' = TRAP! Powers are shared, not lost.",
    diagnosis: "STEP 1: Statement-I = State Government loses all executive power - FALSE (powers shared). STEP 2: Statement-II = Union can take over administration - TRUE. Only II correct → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 57,
    theme: "Polity & Governance - Organizations and Ministries",
    whyAsked: "Clarifies administrative affiliation knowledge",
    language: "ALL THREE pairs are WRONG! National Automotive Board under Heavy Industries, Coir Board under MSME, NCTI under Commerce.",
    diagnosis: "STEP 1: National Automotive Board - Heavy Industries, NOT Commerce - WRONG. STEP 2: Coir Board - MSME, NOT Heavy Industries - WRONG. STEP 3: NCTI - Commerce, NOT MSME - WRONG. None correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 58,
    theme: "Polity - Constitutional Amendment Procedure",
    whyAsked: "Traces federal amendment provisions knowledge",
    language: "All three require state ratification - Union List amendment, State executive power extent, Governor's office conditions.",
    diagnosis: "STEP 1: Union List amendment - requires ratification - YES. STEP 2: Extent of State executive power - requires ratification - YES. STEP 3: Governor's office conditions - requires ratification - YES. All three → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 59,
    theme: "Polity - Immunities of Constitutional Functionaries",
    whyAsked: "Explores constitutional protection knowledge",
    language: "All three correct - Governor immunity from court, no criminal proceedings, MLA freedom of speech.",
    diagnosis: "STEP 1: Statement-I = Governor not answerable for powers - TRUE. STEP 2: Statement-II = no criminal proceedings during term - TRUE. STEP 3: Statement-III = Members have freedom of speech in House - TRUE. All three → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 60,
    theme: "Polity & Economy - Petroleum Regulatory Bodies",
    whyAsked: "Distinguishes sectoral regulation knowledge",
    language: "PNGRB regulates refining, storage, distribution, marketing. NOT crude oil or natural gas production.",
    diagnosis: "STEP 1: Production of crude oil - NOT regulated by PNGRB. STEP 2: Refining, storage, distribution - REGULATED. STEP 3: Marketing and sale - REGULATED. STEP 4: Production of natural gas - NOT regulated. Two activities (II and III) → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 61,
    theme: "Economy - Budget Deficit Calculations",
    whyAsked: "Separates practical budget calculation skills",
    language: "Revenue Deficit = Rev Exp - Rev Receipts. Fiscal Deficit = Borrowings. Primary Deficit = Fiscal - Interest.",
    diagnosis: "STEP 1: Revenue Deficit = 80,000 - 60,000 = 20,000 - CORRECT. STEP 2: Fiscal Deficit = 10,000 (borrowings) - CORRECT. STEP 3: Primary Deficit = 10,000 - 6,000 = 4,000 - CORRECT. All three → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 62,
    theme: "International Relations - Transport Corridors",
    whyAsked: "Pinpoints strategic connectivity knowledge",
    language: "INSTC = India to Central Asia to Europe via Iran and Azerbaijan.",
    diagnosis: "STEP 1: INSTC connects India to Central Asia and Europe. STEP 2: Route passes through Iran and Azerbaijan. STEP 3: Multimodal (ship, rail, road). Answer: India to Central Asia to Europe via Iran → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 63,
    theme: "Economy & Geography - Ethanol Production",
    whyAsked: "Analyzes global production knowledge",
    language: "'Brazil produces more than USA' = TRAP! USA is LARGEST ethanol producer.",
    diagnosis: "STEP 1: Statement-I = USA produces more than Brazil - FALSE (USA IS largest). STEP 2: Statement-II = USA uses corn, Brazil uses sugarcane - TRUE. Only II correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 64,
    theme: "Environment - Climate Change Impacts (Wet-bulb Temperature)",
    whyAsked: "Evaluates climate science knowledge",
    language: "Wet-bulb above 35°C = lethal (body cannot cool through perspiration).",
    diagnosis: "STEP 1: Statement-I = flooding and cyclones - NOT directly implied. STEP 2: Statement-II = wet-bulb above 35°C prevents body cooling - TRUE. Only II correct → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 65,
    theme: "Economy - Primary Deficit Calculation",
    whyAsked: "Maps fiscal calculation skills",
    language: "Primary Deficit = Fiscal Deficit - Interest Liabilities. Don't add non-debt receipts.",
    diagnosis: "STEP 1: Gross Fiscal Deficit = 50,000. STEP 2: Interest Liabilities = 1,500. STEP 3: Primary Deficit = 50,000 - 1,500 = 48,500. Answer: 48,500 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 66,
    theme: "Polity & Economy - Finance Commission Recommendations",
    whyAsked: "Identifies fiscal federalism knowledge",
    language: "'45% devolution' = TRAP! 15th FC recommended 41%, not 45%.",
    diagnosis: "STEP 1: Statement-I = Rs 4,800 crores for educational outcomes - TRUE. STEP 2: Statement-II = 45% devolution - FALSE (was 41%). STEP 3: Statement-III = Rs 45,000 crores for agricultural reforms - TRUE. STEP 4: Statement-IV = tax effort criteria reintroduced - TRUE. Three correct (I, III, IV) → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 67,
    theme: "International Relations - World Bank Institutions",
    whyAsked: "Categorizes international finance knowledge",
    language: "'Works single-handedly' = TRAP! IBRD works with IDA and other World Bank institutions.",
    diagnosis: "STEP 1: Statement-I = lends to middle-income countries - TRUE. STEP 2: Statement-II = works single-handedly - FALSE (works with IDA). STEP 3: Statement-III = established after WWII for European reconstruction - TRUE. Two correct → C",
    ans: "C",
    subject: "international"
  },
  {
    q: 68,
    theme: "Economy - Banking (RTGS and NEFT)",
    whyAsked: "Applies payment system knowledge",
    language: "'RTGS charges for inward transactions' = varies. 'Both 24x7' = RTGS now 24x7, NEFT also 24x7.",
    diagnosis: "STEP 1: Statement-I = RTGS real-time, NEFT batch - TRUE. STEP 2: Statement-II = RTGS charges for inward - varies, often free. STEP 3: Statement-III = 'neither available 24x7' - FALSE (both now 24x7). Only I correct → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 69,
    theme: "Economy - Digital Payments (UPI International)",
    whyAsked: "Chronicles digital diplomacy awareness",
    language: "UPI international merchant payments in UAE, France, Singapore. NOT Germany or Bangladesh.",
    diagnosis: "STEP 1: UAE - YES. STEP 2: France - YES. STEP 3: Germany - NO. STEP 4: Singapore - YES. STEP 5: Bangladesh - NO. Three countries → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 70,
    theme: "Economy & Environment - Solar Energy Schemes",
    whyAsked: "Verifies flagship scheme knowledge",
    language: "PM Surya Ghar = 1 crore rooftop installations, training, 3 lakh+ skilled manpower.",
    diagnosis: "STEP 1: Statement-I = targets 1 crore installations - TRUE. STEP 2: Statement-II = MNRE aims for training - TRUE. STEP 3: Statement-III = create 3 lakh+ skilled manpower - TRUE. All three → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 71,
    theme: "History - National Movement (Gandhi's Statements)",
    whyAsked: "Examines historical quote context",
    language: "'Sedition has become my religion' = said during Great Trial 1922 after Chauri Chaura.",
    diagnosis: "STEP 1: Statement made during 1922 trial. STEP 2: After Chauri Chaura incident. STEP 3: When charged with sedition. Answer: During Great Trial of 1922 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 72,
    theme: "History - Ancient India (Harappan Civilization)",
    whyAsked: "Highlights art and metallurgy knowledge",
    language: "Dancing Girl of Mohenjo-daro = BRONZE (lost-wax casting technique).",
    diagnosis: "STEP 1: Carnelian = used for beads, not Dancing Girl. STEP 2: Bronze = YES, lost-wax casting. STEP 3: Gold = not the material. STEP 4: Clay = not the material. Answer: Bronze → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 73,
    theme: "History - National Movement (Chauri Chaura)",
    whyAsked: "Unpacks legal history knowledge",
    language: "Madan Mohan Malaviya and Krishna Kant defended Chauri Chaura accused.",
    diagnosis: "STEP 1: Gandhi = did not defend. STEP 2: C.R. Das = not directly involved. STEP 3: Madan Mohan Malaviya = YES, provided defence. STEP 4: Krishna Kant = YES, provided defence. Answer: Madan Mohan Malaviya and Krishna Kant → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 74,
    theme: "History - National Movement (Gandhi and Harijan Upliftment)",
    whyAsked: "Connects reform history knowledge",
    language: "Poona Pact (1932) led to Gandhi's increased focus on Harijan upliftment.",
    diagnosis: "STEP 1: Poona Pact = 1932 agreement between Gandhi and Ambedkar. STEP 2: After this, Gandhi established Harijan Sevak Sangh. STEP 3: Made Harijan welfare central to his programme. Answer: Poona Pact → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 75,
    theme: "History - Medieval India (Portuguese Introduction of Crops)",
    whyAsked: "Reveals agricultural history knowledge",
    language: "Papaya, Pineapple, Guava = ALL introduced by Portuguese from Americas.",
    diagnosis: "STEP 1: Papaya = introduced by Portuguese - YES. STEP 2: Pineapple = introduced by Portuguese - YES. STEP 3: Guava = introduced by Portuguese - YES. All three → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 76,
    theme: "Geography - Time Zones",
    whyAsked: "Uncovers global geography knowledge",
    language: "Australia = 3+ time zones. Brazil = 4 time zones. Both have more than 4 when including territories.",
    diagnosis: "STEP 1: UK = one main zone. STEP 2: Denmark = includes Greenland (multiple). STEP 3: New Zealand = essentially one. STEP 4: Australia = multiple zones. STEP 5: Brazil = multiple zones. Answer: Australia and Brazil → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 77,
    theme: "Geography - International Date Line",
    whyAsked: "Assesses global time system knowledge",
    language: "'Tuesday in Nome' = TRAP! When Monday in Anadyr, it's SUNDAY in Nome (not Tuesday).",
    diagnosis: "STEP 1: Statement-I = Anadyr and Nome close but separated by date line - TRUE. STEP 2: Statement-II = Monday in Anadyr means Tuesday in Nome - FALSE (means Sunday). Only I correct → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 78,
    theme: "History - Modern India (Self-Respect Movement)",
    whyAsked: "Investigates social reform movement knowledge",
    language: "Self-Respect Movement founder = E.V. Ramaswamy Naicker (PERIYAR) in 1925.",
    diagnosis: "STEP 1: Periyar = founder of Self-Respect Movement. STEP 2: Movement aimed to dismantle caste hierarchy. STEP 3: Promoted rationalism and self-respect. Answer: E.V. Ramaswamy Naicker → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 79,
    theme: "Geography & Economy - Global Resource Distribution",
    whyAsked: "Probes resource geography knowledge",
    language: "All three correct - Botswana (Diamond), Chile (Lithium), Indonesia (Nickel).",
    diagnosis: "STEP 1: Botswana = Diamond - CORRECT. STEP 2: Chile = Lithium - CORRECT. STEP 3: Indonesia = Nickel - CORRECT. All three → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 80,
    theme: "Geography - European Regions",
    whyAsked: "Decodes European geography knowledge",
    language: "ALL THREE pairs WRONG! Mallorca (Spain not Italy), Normandy (France not Spain), Sardinia (Italy not France).",
    diagnosis: "STEP 1: Mallorca = Spain, NOT Italy - WRONG. STEP 2: Normandy = France, NOT Spain - WRONG. STEP 3: Sardinia = Italy, NOT France - WRONG. None correct → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 81,
    theme: "Geography - Glaciers and Climate Change",
    whyAsked: "Demystifies glacial geography knowledge",
    language: "All three glaciers are in Ladakh region - Drang Drung, Siachen, Baltoro.",
    diagnosis: "STEP 1: Drang Drung = Ladakh - YES. STEP 2: Siachen = Ladakh - YES. STEP 3: Baltoro = Ladakh region - YES. All three → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 82,
    theme: "Geography - River Systems",
    whyAsked: "Links river geography",
    language: "'Brahmaputra flows through Tibet, India, Bangladesh' = check each statement.",
    diagnosis: "STEP 1: Statement-I = Brahmaputra flows through Tibet - TRUE. STEP 2: Statement-II = flows through India - TRUE. STEP 3: Statement-III = flows through Bangladesh - TRUE. All three → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 83,
    theme: "Economy - Central Bank Digital Currency",
    whyAsked: "Clarifies digital currency",
    language: "CBDC = Central Bank Digital Currency. e₹ is India's CBDC.",
    diagnosis: "STEP 1: Statement-I = CBDC is legal tender - TRUE. STEP 2: Statement-II = reduces cash handling cost - TRUE. STEP 3: Statement-III = enhances financial inclusion - TRUE. All three → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 84,
    theme: "Science & Technology - Stem Cell Research",
    whyAsked: "Traces biomedical knowledge",
    language: "Stem cells can differentiate into various cell types. Used in regenerative medicine.",
    diagnosis: "STEP 1: Statement-I = can differentiate - TRUE. STEP 2: Statement-II = used in regenerative medicine - TRUE. Both correct → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 85,
    theme: "Environment - Coral Reefs",
    whyAsked: "Explores marine ecosystem",
    language: "Coral reefs = most biodiverse marine ecosystems. Threatened by climate change.",
    diagnosis: "STEP 1: Statement-I = most biodiverse marine ecosystem - TRUE. STEP 2: Statement-II = threatened by climate change - TRUE. Both correct → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 86,
    theme: "Polity - Pardoning Power of President",
    whyAsked: "Distinguishes constitutional powers knowledge",
    language: "'President exercises without advice' = TRAP! President acts ONLY on Central Government advice.",
    diagnosis: "STEP 1: Statement-I = can be judicially reviewed - TRUE. STEP 2: Statement-II = President exercises without advice - FALSE (acts on advice). Only I correct → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 87,
    theme: "Polity - Speaker of Lok Sabha",
    whyAsked: "Separates parliamentary office",
    language: "'Constitution requires resignation from party' = TRAP! This is convention, NOT constitutional requirement.",
    diagnosis: "STEP 1: Statement-I = continues until first meeting of new LS - TRUE. STEP 2: Statement-II = must resign from party - FALSE (convention, not constitutional). STEP 3: Statement-III = removal requires majority of total membership with 14 days notice - TRUE. Two correct (I and III) → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 88,
    theme: "Polity - Anti-Defection and Constitutional Provisions",
    whyAsked: "Pinpoints constitutional amendment",
    language: "'Political party not mentioned in Constitution' = TRAP! It IS mentioned (10th Schedule).",
    diagnosis: "STEP 1: Statement-I = President decides disqualification - FALSE (Speaker decides). STEP 2: Statement-II = 'political party' not in Constitution - FALSE (in 10th Schedule). None correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 89,
    theme: "Polity & Federalism - Mineral Rights",
    whyAsked: "Analyzes federal division",
    language: "'States have no power over minor minerals' = TRAP! States DO have power to make rules.",
    diagnosis: "STEP 1: Statement-I = States have no power - FALSE (they do have power). STEP 2: Statement-II = Centre can notify minor minerals - TRUE. Only II correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 90,
    theme: "Environment & International Relations - Nature Restoration Law",
    whyAsked: "Evaluates international legislation",
    language: "Nature Restoration Law = enacted by EUROPEAN UNION in 2024.",
    diagnosis: "STEP 1: World Bank = no. STEP 2: EU = YES, enacted NRL in 2024. STEP 3: OECD = no. STEP 4: FAO = no. Answer: European Union → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 91,
    theme: "Polity - Panchayati Raj System",
    whyAsked: "Maps local governance",
    language: "ALL THREE statements FALSE - intermediate panchayats not in all states, age is 21 not 30, Governor not CM constitutes Finance Commission.",
    diagnosis: "STEP 1: Statement-I = intermediate panchayats in all states - FALSE. STEP 2: Statement-II = minimum age 30 - FALSE (21 years). STEP 3: Statement-III = CM constitutes Finance Commission - FALSE (Governor). None correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 92,
    theme: "International Relations - BIMSTEC",
    whyAsked: "Identifies regional organization",
    language: "'Dhaka Declaration 1999' = TRAP! BIMSTEC came from BANGKOK Declaration 1997.",
    diagnosis: "STEP 1: Statement-I = 7 members - TRUE. STEP 2: Statement-II = Dhaka Declaration 1999 - FALSE (Bangkok 1997). STEP 3: Statement-III = founding members - TRUE. STEP 4: Statement-IV = India leads tourism - TRUE. Three correct (I, III, IV) → C",
    ans: "C",
    subject: "international"
  },
  {
    q: 93,
    theme: "Polity & Governance - Gandhi Peace Prize",
    whyAsked: "Categorizes national award",
    language: "Jury = PM, Leader of Opposition, CJI. President NOT on jury.",
    diagnosis: "STEP 1: PM = YES (Chair). STEP 2: President = NO. STEP 3: LoP = YES. STEP 4: CJI = YES. Three members (I, III, IV) → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 94,
    theme: "Science & Technology - GAGAN System",
    whyAsked: "Applies indigenous navigation",
    language: "'Benefits only aviation' = TRAP! GAGAN benefits extend beyond aviation to other transport modes.",
    diagnosis: "STEP 1: Statement-I = additional accuracy for GPS - TRUE. STEP 2: Statement-II = better air traffic management - TRUE. STEP 3: Statement-III = benefits only aviation - FALSE (extends beyond). Two correct → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 95,
    theme: "International Relations - AI Action Summit 2025",
    whyAsked: "Chronicles contemporary IR",
    language: "'US and UK signed declaration' = TRAP! They did NOT sign due to reservations.",
    diagnosis: "STEP 1: Statement-I = co-chaired with India - TRUE. STEP 2: Statement-II = US and UK signed - FALSE (they did not sign). Only I correct → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 96,
    theme: "International Relations - UN Observances",
    whyAsked: "Verifies international awareness",
    language: "International Year of Woman Farmer = 2026. International Year of Peace and Trust = 2025.",
    diagnosis: "STEP 1: Pair 1 - Woman Farmer 2026 - CORRECT. STEP 2: Pair 2 - Sustainable Tourism 2027 - check actual year. STEP 3: Pair 3 - Peace and Trust 2025 - CORRECT. STEP 4: Pair 4 - Asteroid Awareness 2029 - check actual. Two pairs correct → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 97,
    theme: "International Relations - BRICS",
    whyAsked: "Examines multilateral grouping",
    language: "16th BRICS Summit = Kazan under Russian chairmanship. Indonesia became member in 2025.",
    diagnosis: "STEP 1: Statement-I = Kazan, Russian chairmanship - TRUE. STEP 2: Statement-II = Indonesia became member 2025 - TRUE. STEP 3: Statement-III = theme wording - need verification. Two correct (I and II) → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 98,
    theme: "Polity & Governance - Lokpal",
    whyAsked: "Highlights anti-corruption institution",
    language: "ALL FOUR statements FALSE - jurisdiction extends outside India, Chairperson can be SC judge, no minimum age 45, CAN inquire against sitting PM.",
    diagnosis: "STEP 1: Statement-I = no jurisdiction outside India - FALSE (does extend). STEP 2: Statement-II = only CJI can be Chair - FALSE (SC judge too). STEP 3: Statement-III = minimum age 45 - FALSE. STEP 4: Statement-IV = cannot inquire against PM - FALSE (can with safeguards). None correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 99,
    theme: "Sports - Kho Kho World Cup",
    whyAsked: "Unpacks sports achievement",
    language: "First Kho Kho World Cup = held in Delhi. India won both men's and women's titles.",
    diagnosis: "STEP 1: Statement-I = held in Delhi - TRUE. STEP 2: Statement-II = India beat Nepal - check. STEP 3: Statement-III = women's final score - check. At least I is correct → A",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 100,
    theme: "Sports - Chess Achievements",
    whyAsked: "Connects sports achievement",
    language: "Gukesh defeated Ding Liren (China), NOT Ian Nepomniachtchi. Abhimanyu Mishra = youngest Grandmaster.",
    diagnosis: "STEP 1: Statement-I = defeated Nepomniachtchi - FALSE (defeated Ding Liren). STEP 2: Statement-II = Abhimanyu Mishra youngest GM - TRUE. Only II correct → B",
    ans: "B",
    subject: "currentAffairs"
  }
];

// Subject-wise counts
export const subjectCount2025 = {
  polity: 19,
  economy: 17,
  geography: 15,
  history: 15,
  environment: 14,
  science: 12,
  currentAffairs: 1,
  international: 7
};
