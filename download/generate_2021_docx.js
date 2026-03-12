import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, 
        AlignmentType, BorderStyle, WidthType, ShadingType, VerticalAlign, PageNumber,
        PageOrientation } from 'docx';
import fs from 'fs';

// Color scheme - "Ink & Zen" Palette
const colors = {
  primary: "0B1220",
  bodyText: "0F172A",
  secondary: "2B2B2B",
  accent: "9AA6B2",
  tableBg: "F1F5F9",
  headerBg: "D5E8F0"
};

// Table borders
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: colors.accent };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Column widths for 6 columns (total ~14000 DXA for landscape)
const colWidths = [600, 1800, 2400, 2400, 3200, 600]; // Q.No, Theme, Why Asked, Language, Diagnosis, Answer

// Analysis data - 99 valid English questions (Q.80 dropped)
const analysisData = [
  { q: 1, theme: "RBI Governance Structure", whyAsked: "Tests understanding of central bank's constitutional and statutory framework", language: "'Draws power from RBI Act' – verify if Governor's authority comes solely from RBI Act or also from other sources", diagnosis: "RBI Governor appointed by Central Government → S1 CORRECT. Constitution allows Centre to issue directions to RBI in public interest → S2 CORRECT. Governor's powers derive from RBI Act → S3 CORRECT. All three statements are correct.", ans: "D" },
  { q: 2, theme: "Labour Laws - Casual Workers", whyAsked: "Evaluates knowledge of social security coverage for informal workforce", language: "'All casual workers' – look for absolute terms that may be incorrect; EPF coverage has specific conditions", diagnosis: "Not ALL casual workers entitled for EPF → S1 WRONG (threshold-based). Regular working hours & overtime for all → S2 CORRECT (labour law provision). Government can mandate bank payments → S3 CORRECT (wage payment rules).", ans: "B" },
  { q: 3, theme: "Fiscal Policy - Recession", whyAsked: "Tests understanding of countercyclical economic measures", language: "Recession = need stimulus = increase spending, cut rates; eliminate contractionary options", diagnosis: "Cut tax rates + increase interest rate = MIXED signals → WRONG. Increase public project expenditure = STIMULUS → CORRECT. Increase taxes + reduce rates = CONTRADICTORY. Reduce expenditure = CONTRACTIONARY. Only option B provides pure stimulus.", ans: "B" },
  { q: 4, theme: "Microeconomics - Market Demand", whyAsked: "Decodes factors affecting consumer behavior and demand curves", language: "Substitute price UP → demand UP; Complement price UP → demand DOWN; Inferior good + income UP → demand DOWN; Price falls → quantity demanded UP", diagnosis: "Substitute price increases → demand for original good INCREASES → S1 CORRECT. Complement price increases → demand DECREASES → S2 WRONG. Inferior good + income up → demand DOWN → S3 WRONG. Price falls → demand UP → S4 CORRECT.", ans: "A" },
  { q: 5, theme: "Banking - Urban Cooperative Banks", whyAsked: "Clarifies regulatory framework for cooperative banking sector", language: "'Supervised by local boards set up by State Governments' – UCBs are regulated by RBI, not state boards", diagnosis: "UCBs regulated by RBI, NOT state boards → S1 WRONG. Can issue equity & preference shares → S2 CORRECT (amendment enabled). Brought under Banking Regulation Act 1949 in 1966 → S3 CORRECT. Key: RBI is regulator, not state governments.", ans: "B" },
  { q: 6, theme: "Financial Markets - Bond Yields", whyAsked: "Links global monetary policy to domestic interest rates", language: "Bond yields affected by: foreign central bank actions, domestic monetary policy, inflation expectations", diagnosis: "US Fed actions affect global flows → S1 CORRECT. RBI actions directly affect yields → S2 CORRECT. Inflation & short-term rates influence yields → S3 CORRECT. All three factors influence Indian government bond yields.", ans: "D" },
  { q: 7, theme: "Foreign Investment - FDI Components", whyAsked: "Distinguishes FDI from FII and other investment forms", language: "FCCBs, GDRs are FDI; FII with conditions may qualify; NRE deposits are NOT FDI", diagnosis: "FCCBs → FDI → CORRECT. FII with conditions → Can be FDI → CORRECT. GDRs → FDI → CORRECT. NRE deposits → NOT FDI (just deposits). Items 1, 2, 3 can be included in FDI.", ans: "A" },
  { q: 8, theme: "International Economics - Devaluation", whyAsked: "Tests understanding of exchange rate effects on trade", language: "Devaluation = domestic currency cheaper = exports competitive; but imports expensive; trade balance may OR may not improve", diagnosis: "Devaluation improves export competitiveness → S1 CORRECT. Devaluation REDUCES foreign value of domestic currency → S2 WRONG. Trade balance improvement NOT guaranteed → S3 WRONG (depends on elasticity).", ans: "A" },
  { q: 9, theme: "Black Money - Government Concerns", whyAsked: "Identifies primary fiscal impact of parallel economy", language: "Black money effects: investment diversion, luxury spending, political donations, tax evasion – which worries government MOST?", diagnosis: "Tax evasion causes DIRECT REVENUE LOSS to government → PRIMARY concern. Other options are secondary effects. Government's main worry is loss of revenue to State Exchequer due to tax evasion.", ans: "D" },
  { q: 10, theme: "Monetary Economics - Inflation", whyAsked: "Ranks deficit financing methods by inflationary impact", language: "Most inflationary = new money creation (monetization); borrowing from public = least inflationary", diagnosis: "Repayment = DEFLATIONARY. Borrowing from public = NEUTRAL (money already in system). Borrowing from banks = MODERATELY inflationary. Creation of NEW MONEY = MOST inflationary (increases money supply directly).", ans: "D" },
  { q: 11, theme: "Monetary Economics - Money Multiplier", whyAsked: "Tests understanding of credit creation mechanism", language: "Money multiplier = 1/CRR; higher multiplier from lower reserve ratios or more banking activity", diagnosis: "Increase in CRR → multiplier DECREASES → WRONG. Increase in SLR → multiplier DECREASES → WRONG. More banking habit = less cash holding = HIGHER multiplier → CORRECT. Population growth doesn't directly affect multiplier.", ans: "C" },
  { q: 12, theme: "Inflation - Demand-Pull Factors", whyAsked: "Identifies causes of demand-side inflationary pressure", language: "Demand-pull = too much money chasing too few goods; expansionary policies increase demand; rising rates REDUCE demand", diagnosis: "Expansionary policies → demand-pull inflation → S1 CORRECT. Fiscal stimulus → increases demand → S2 CORRECT. Inflation-indexed wages → spiral → S3 CORRECT. Higher purchasing power → more demand → S4 CORRECT. Rising interest rates → REDUCES demand → S5 WRONG.", ans: "A" },
  { q: 13, theme: "Financial Markets - Government Securities", whyAsked: "Tests knowledge of retail participation in G-Secs", language: "Retail investors CAN invest in T-Bills & G-Secs through demat; NDS-OM is RBI platform; CDSL is promoted by BSE, not RBI", diagnosis: "Retail investors can invest in T-Bills & G-Secs → S1 CORRECT. NDS-OM is RBI's trading platform → S2 CORRECT. CDSL promoted by BSE, NOT RBI → S3 WRONG. Only statements 1 and 2 correct.", ans: "B" },
  { q: 14, theme: "Development Economics - WaterCredit", whyAsked: "Links microfinance to water and sanitation access", language: "WaterCredit = microfinance for water; NOT WHO/World Bank initiative; aims to reduce subsidy dependence", diagnosis: "Microfinance tools for water sector → S1 CORRECT. NOT launched by WHO/World Bank → S2 WRONG (it's by Water.org). Enable poor to meet water needs without subsidies → S3 CORRECT.", ans: "C" },
  { q: 15, theme: "Central Banking - Lender of Last Resort", whyAsked: "Clarifies RBI's emergency role in financial system", language: "LOLR = providing liquidity to banks in crisis; NOT lending to industry or financing government deficits", diagnosis: "Lending to trade/industry = NOT LOLR function → S1 WRONG. Providing liquidity to banks in temporary crisis → S2 CORRECT (classic LOLR). Financing budget deficits = NOT LOLR → S3 WRONG. Only statement 2 is correct.", ans: "B" },
  { q: 16, theme: "Environment - E-Waste Recycling", whyAsked: "Identifies standards for responsible electronics disposal", language: "R2 = Responsible Recycling; specifically for electronics recycling industry standards", diagnosis: "R2 Code promotes ENVIRONMENTALLY RESPONSIBLE PRACTICES IN ELECTRONICS RECYCLING INDUSTRY. Not about wetlands (B), agricultural practices (C), or EIA (D). Key: R2 = Responsible Recycling.", ans: "A" },
  { q: 17, theme: "Environment - Industrial Pollution", whyAsked: "Examines environmental concerns from metal processing", language: "Copper smelting concerns: heavy metals, SO2; carbon monoxide is NOT a major concern from smelting", diagnosis: "Carbon monoxide in lethal quantities → S1 WRONG (not primary concern). Copper slag leaching heavy metals → S2 CORRECT. Sulphur dioxide as pollutant → S3 CORRECT. Statements 2 and 3 are correct concerns.", ans: "B" },
  { q: 18, theme: "Environment - Industrial Fuels", whyAsked: "Analyzes properties and environmental impact of furnace oil", language: "Furnace oil = refinery product; used for power generation; contains sulphur causing emissions", diagnosis: "Refinery product → S1 CORRECT. Used for power generation → S2 CORRECT. Sulphur emissions → S3 CORRECT. All three statements are correct about furnace oil.", ans: "D" },
  { q: 19, theme: "Environment - Blue Carbon", whyAsked: "Tests knowledge of carbon sequestration in marine ecosystems", language: "Blue = water/ocean; carbon captured by coastal and marine ecosystems", diagnosis: "Blue carbon = CARBON CAPTURED BY OCEANS AND COASTAL ECOSYSTEMS (mangroves, seagrasses, salt marshes). Not forest biomass (B), petroleum (C), or atmosphere (D). Key: Blue = marine.", ans: "A" },
  { q: 20, theme: "Environment - Pioneer Species", whyAsked: "Identifies organisms that can colonize bare surfaces", language: "Lichen and moss are pioneer species; can grow on rocks without soil; fern and mushroom need more substrate", diagnosis: "Fern – needs some soil → NOT pioneer. Lichen – grows on bare rock → PIONEER. Moss – grows on rock → PIONEER. Mushroom – needs organic matter → NOT pioneer. Lichen and moss can survive without soil.", ans: "C" },
  { q: 21, theme: "Environment - Natural Repellents", whyAsked: "Links traditional knowledge to practical applications", language: "Lemongrass = citronella = natural mosquito repellent; Congress grass is invasive weed", diagnosis: "LEMONGRASS contains citronella oil, a natural mosquito repellent. Congress grass (A) is invasive and causes allergies. Elephant grass (B) is fodder. Nut grass (D) is a weed.", ans: "C" },
  { q: 22, theme: "Environment - Marine Food Chains", whyAsked: "Identifies primary producers in ocean ecosystems", language: "Primary producers = photosynthetic organisms; cyanobacteria and diatoms are photosynthetic; copepods and foraminifera are consumers", diagnosis: "Copepods – consumers, NOT producers → WRONG. Cyanobacteria – PHOTOSYNTHETIC producers → CORRECT. Diatoms – PHOTOSYNTHETIC producers → CORRECT. Foraminifera – consumers → WRONG. Items 2 and 3 are primary producers.", ans: "B" },
  { q: 23, theme: "Environment - Animal Behavior", whyAsked: "Tests knowledge of defensive adaptations in animals", language: "Rolling up = defensive posture; hedgehog and pangolin do this; marmot does NOT", diagnosis: "Hedgehog – rolls up for defense → CORRECT. Marmot – runs to burrow, doesn't roll → WRONG. Pangolin – rolls into tight ball → CORRECT. Animals 1 and 3 roll up for protection.", ans: "D" },
  { q: 24, theme: "Environment - Forest Declaration", whyAsked: "Tests knowledge of international forest conservation initiatives", language: "NY Declaration 2014; not legally binding; voluntary commitment; India NOT a signatory at inception", diagnosis: "First endorsed at UN Climate Summit 2014 → S1 CORRECT. Endorses timeline to end forest loss → S2 CORRECT. NOT legally binding → S3 WRONG. Endorsed by governments, companies, communities → S4 CORRECT. India NOT signatory at inception → S5 WRONG.", ans: "A" },
  { q: 25, theme: "Environment - Air Pollution", whyAsked: "Identifies sources of magnetite nanoparticles", language: "Magnetite from combustion; brakes, engines, power plants emit; microwave stoves and telephone lines don't", diagnosis: "Vehicle brakes → CORRECT source. Vehicle engines → CORRECT source. Microwave stoves → NOT a source. Power plants → CORRECT source. Telephone lines → NOT a source. Items 1, 2, 4 are sources.", ans: "B" },
  { q: 26, theme: "Environment - Feeding Strategies", whyAsked: "Distinguishes filter feeders from other feeding types", language: "Filter feeder = strains food from water; oysters are classic filter feeders", diagnosis: "Catfish – bottom feeder, not filter feeder. Octopus – active hunter. OYSTER – FILTER FEEDER (strains plankton from water). Pelican – scoop feeder. Oyster is the filter feeder.", ans: "C" },
  { q: 27, theme: "Environment - Biogeochemical Cycles", whyAsked: "Links nutrient cycles to their primary sources", language: "Rock weathering = source of phosphorus; carbon from atmosphere; nitrogen from atmosphere; sulphur from multiple sources", diagnosis: "Carbon cycle – atmosphere/organisms → NOT rock weathering. Nitrogen cycle – atmosphere → NOT rock weathering. PHOSPHORUS CYCLE – ROCK WEATHERING is main source. Sulphur cycle – multiple sources. Phosphorus is the answer.", ans: "C" },
  { q: 28, theme: "Environment - Detritivores", whyAsked: "Identifies organisms that break down dead organic matter", language: "Detritivores = eat dead organic matter; earthworms, millipedes, woodlice; jellyfish and seahorses are NOT", diagnosis: "Earthworms – DETRITIVORES → CORRECT. Jellyfish – NOT detritivores → WRONG. Millipedes – DETRITIVORES → CORRECT. Seahorses – NOT detritivores → WRONG. Woodlice – DETRITIVORES → CORRECT. Items 1, 3, 5 are detritivores.", ans: "C" },
  { q: 29, theme: "Environment - Carbon Metrics", whyAsked: "Tests knowledge of building carbon footprint measurement", language: "Common Carbon Metric = measuring carbon footprint of buildings; UNEP supported; for building operations", diagnosis: "Common Carbon Metric = ASSESSING CARBON FOOTPRINT OF BUILDING OPERATIONS AROUND THE WORLD. Not for trading (B), not for governments (C), not for unit time measurement (D). Key: buildings.", ans: "A" },
  { q: 30, theme: "Environment - Symbiotic Relationships", whyAsked: "Identifies organisms capable of forming mutualistic associations", language: "Cnidarians (corals), Fungi (mycorrhiza, lichen), Protozoa (in termites) – all form symbioses", diagnosis: "Cnidarians – coral-zooxanthellae symbiosis → CORRECT. Fungi – mycorrhiza, lichen → CORRECT. Protozoa – termite gut symbionts → CORRECT. All three groups have symbiotic species.", ans: "D" },
  { q: 31, theme: "History - Temple Architecture", whyAsked: "Tests knowledge of unique circular temple design", language: "Chausath Yogini Temple = circular; inspired Parliament design; Kachchhapaghata dynasty; Shaiva not Vaishnava", diagnosis: "Circular temple, Kachchhapaghata dynasty → S1 CORRECT. NOT the only circular temple → S2 WRONG. Promoted Shaiva cult, not Vaishnava → S3 WRONG. Inspired Parliament building design → S4 CORRECT.", ans: "C" },
  { q: 32, theme: "History - Harappan Civilization", whyAsked: "Identifies advanced water management in ancient India", language: "Dholavira = famous for reservoir system; large-scale water harvesting; interconnected dams and channels", diagnosis: "DHOLAVIRA is famous for ELABORATE SYSTEM OF WATER HARVESTING AND MANAGEMENT – series of dams, channelized water into connected reservoirs. Kalibangan (B), Rakhigarhi (C), Ropar (D) don't have such elaborate systems.", ans: "A" },
  { q: 33, theme: "History - East India Company", whyAsked: "Maps early English trading presence in India", language: "Early 17th century factories: Broach existed; Chicacole and Trichinopoly came later", diagnosis: "Broach – factory existed in early 17th century → CORRECT. Chicacole – came later → WRONG. Trichinopoly – came later → WRONG. Only Broach had factory in first quarter of 17th century.", ans: "A" },
  { q: 34, theme: "History - Post-Gupta Kingdoms", whyAsked: "Identifies regional powers in post-Gupta period", language: "Post-Gupta powers: Guptas of Magadha, Pushyabhutis, Maukharis, Maitrakas; Paramaras and Yadavs came later", diagnosis: "Guptas of Magadha → CORRECT. Paramaras of Malwa → LATER period → WRONG. Pushyabhutis of Thanesar → CORRECT. Maukharis of Kanauj → CORRECT. Yadavas of Devagiri → LATER → WRONG. Maitrakas of Valabhi → CORRECT. Items 1, 3, 4, 6.", ans: "B" },
  { q: 35, theme: "History - Vijayanagara Society", whyAsked: "Tests knowledge of women's roles in medieval empire", language: "Portuguese writer Nuniz describes Vijayanagara women as skilled in multiple areas", diagnosis: "Wrestling → CORRECT (women participated). Astrology → CORRECT. Accounting → CORRECT. Soothsaying → CORRECT. All four areas mentioned by Nuniz as skills of Vijayanagara women.", ans: "D" },
  { q: 36, theme: "History - Freedom Struggle", whyAsked: "Links specific locations to independence movement events", language: "Madanapalle = where Tagore translated national anthem; not flag design, not Quit India, not Theosophical Society", diagnosis: "Pingali Venkayya designed flag – NOT in Madanapalle → WRONG. Pattabhi Sitaramaiah – NOT from Madanapalle → WRONG. RABINDRANATH TAGORE TRANSLATED NATIONAL ANTHEM FROM BENGALI TO ENGLISH IN MADANAPALLE → CORRECT. Theosophical Society – NOT Madanapalle → WRONG.", ans: "C" },
  { q: 37, theme: "History - Archaeological Sites", whyAsked: "Matches historical places with their significance", language: "Burzahom = Neolithic site (not rock-cut shrines); Chandraketugarh = Terracotta; Ganeshwar = Copper", diagnosis: "Burzahom – Neolithic site, NOT rock-cut shrines → WRONG. Chandraketugarh – TERRACOTTA ART → CORRECT. Ganeshwar – COPPER ARTEFACTS → CORRECT. Pairs 2 and 3 correctly matched.", ans: "D" },
  { q: 38, theme: "History - Medieval Invasions", whyAsked: "Chronicles foreign invasions and their timing", language: "Chengiz Khan reached Indus under Iltutmish; Taimur came AFTER Muhammad Tughlaq; Vasco da Gama came during Deva Raya I, not II", diagnosis: "Chengiz Khan reached Indus during Iltutmish's reign → S1 CORRECT. Taimur came AFTER Muhammad Tughlaq → S2 WRONG. Vasco da Gama came during Deva Raya I, NOT II → S3 WRONG. Only statement 1 correct.", ans: "A" },
  { q: 39, theme: "History - Christianity in India", whyAsked: "Tests knowledge of St. Francis Xavier's connection to Goa", language: "St. Francis Xavier = Jesuit founder; died in CHINA not Goa; body in Goa; feast celebrated annually", diagnosis: "Founding member of Jesuit Order → S1 CORRECT. Did NOT die in Goa (died in China) → S2 WRONG. Feast celebrated annually in Goa → S3 CORRECT. His body is preserved in Goa but he died elsewhere.", ans: "C" },
  { q: 40, theme: "History - Ancient Law Schools", whyAsked: "Distinguishes Mitakshara and Dayabhaga inheritance systems", language: "Mitakshara vs Dayabhaga: joint family rights, timing of inheritance claim, gender coverage", diagnosis: "NOT about upper/lower castes → S1 WRONG. Mitakshara = rights during father's life; Dayabhaga = only after death → S2 CORRECT. Mitakshara = males only; Dayabhaga = both genders → S3 WRONG (both deal with succession, Dayabhaga more flexible).", ans: "B" },
  { q: 41, theme: "History - Sanskrit Literature", whyAsked: "Identifies famous Sanskrit playwrights", language: "Bhavabhuti, Hastimalla, Kshemeshvara – all Sanskrit dramatists/playwrights", diagnosis: "Bhavabhuti (Uttararamacarita), Hastimalla, Kshemeshvara – all were SANSKRIT PLAYWRIGHTS. Not Jain monks (A), not temple architects (C), not philosophers (D).", ans: "B" },
  { q: 42, theme: "History - Constitutional Reforms", whyAsked: "Traces evolution of women's political rights", language: "1919 reforms did NOT grant universal suffrage; 1935 Act provided reserved seats for women", diagnosis: "1919 reforms did NOT grant voting rights to ALL women above 21 → S1 WRONG. 1935 Act DID provide reserved seats for women → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 43, theme: "History - Quit India Movement", whyAsked: "Tests specific knowledge of 8th August 1942 events", language: "8 August 1942 = Quit India Resolution adopted by AICC; not Cripps, not ministry resignations", diagnosis: "QUIT INDIA RESOLUTION ADOPTED BY AICC on 8th August 1942 → CORRECT. Council expansion (B), ministry resignations (C), Cripps proposal (D) are not 8th August events.", ans: "A" },
  { q: 44, theme: "History - Gandhian Literature", whyAsked: "Links freedom fighters to their literary works", language: "'Songs from Prison' = translation of Gita and other texts by Gandhi during his imprisonment", diagnosis: "MOHANDAS KARAMCHAND GANDHI translated 'Songs from Prison' – ancient Indian religious lyrics. Not Tilak (A), not Nehru (B), not Naidu (D).", ans: "C" },
  { q: 45, theme: "History - Medieval Administration", whyAsked: "Tests understanding of Mughal administrative units", language: "Ascending order: smallest to largest; Paragana < Sarkar < Suba", diagnosis: "PARAGANA (smallest) → SARKAR (district) → SUBA (province, largest). Correct ascending order: Paragana—Sarkar—Suba.", ans: "A" },
  { q: 46, theme: "History - Women's Education", whyAsked: "Identifies key figures in women's education movement", language: "Bethune Female School = first women's school; Ishwar Chandra Vidyasagar was secretary", diagnosis: "ISHWAR CHANDRA VIDYASAGAR was Secretary of Hindu Female School (later Bethune Female School). Not Annie Besant (A), not Debendranath Tagore (B), not Sarojini Naidu (D).", ans: "C" },
  { q: 47, theme: "History - Indian National Army", whyAsked: "Identifies INA officers from Red Fort trials", language: "Shah Nawaz Khan, Prem Kumar Sehgal, Gurbaksh Singh Dhillon = INA officers tried in Red Fort", diagnosis: "These three are remembered as OFFICERS OF THE INDIAN NATIONAL ARMY who were tried in the Red Fort trials of 1945-46. Not Swadeshi leaders (A), not Interim Government (B), not Constituent Assembly (C).", ans: "D" },
  { q: 48, theme: "History - Regional Kingdoms", whyAsked: "Traces origins of successor kingdoms", language: "Arcot from Hyderabad; Mysore from Vijayanagara; Rohilkhand from Durrani occupation", diagnosis: "Arcot emerged from Hyderabad → S1 CORRECT. Mysore emerged from Vijayanagara → S2 CORRECT. Rohilkhand was formed from territories occupied by Ahmad Shah Durrani → S3 WRONG (formed from Rohilla Afghans). Statements 1 and 2 correct.", ans: "A" },
  { q: 49, theme: "History - Ancient Monuments", whyAsked: "Tests geographical knowledge of historical sites", language: "Ajanta = Waghora river gorge; Sanchi = NOT in Chambal gorge; Pandu-lena = NOT Narmada; Amaravati = Krishna, not Godavari", diagnosis: "AJANTA CAVES LIE IN THE GORGE OF WAGHORA RIVER → CORRECT. Sanchi not in Chambal gorge → WRONG. Pandu-lena not in Narmada gorge → WRONG. Amaravati on Krishna, not Godavari → WRONG.", ans: "A" },
  { q: 50, theme: "Current Affairs - Language Movement", whyAsked: "Tests knowledge of language rights history", language: "International Mother Language Day = UNESCO, not UNICEF; Bangla demand was raised in Pakistan's Constituent Assembly", diagnosis: "UNESCO (not UNICEF) declared 21st February → S1 WRONG. Demand for Bangla was raised in Pakistan's Constituent Assembly → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 51, theme: "Geography - Sustainable Farming", whyAsked: "Compares conventional and permaculture farming", language: "Permaculture = sustainable, diverse; mulching important; monoculture discouraged", diagnosis: "Permaculture discourages monoculture → S1 CORRECT. Chemical farming causes salinity; permaculture doesn't → S2 CORRECT. Both can work in semi-arid regions → S3 WRONG. Mulching important in permaculture → S4 CORRECT.", ans: "B" },
  { q: 52, theme: "Geography - Palm Oil", whyAsked: "Tests knowledge of palm oil production and uses", language: "Palm oil native to Africa, not Southeast Asia; used in cosmetics; can produce biodiesel", diagnosis: "Native to Africa, NOT Southeast Asia → S1 WRONG. Raw material for lipstick & perfumes → S2 CORRECT. Can produce biodiesel → S3 CORRECT. Statements 2 and 3 correct.", ans: "B" },
  { q: 53, theme: "Geography - Indus River System", whyAsked: "Tests understanding of river tributary confluence", language: "Jhelum → Chenab → Ravi → Beas → Sutlej → Indus; Sutlej joins Indus directly", diagnosis: "Chenab – joins Indus via other rivers → WRONG. Jhelum – joins via Chenab → WRONG. Ravi – joins via Chenab → WRONG. SUTLEJ JOINS INDUS DIRECTLY → CORRECT.", ans: "D" },
  { q: 54, theme: "Geography - Saline Lakes", whyAsked: "Identifies saline lakes in Rajasthan", language: "Didwana, Kuchaman, Sargol, Khatu = saline lakes in Rajasthan; not glaciers, mangroves, or Ramsar sites", diagnosis: "Didwana, Kuchaman, Sargol, Khatu are SALINE LAKES in Rajasthan. Not glaciers (A), not mangrove areas (B), not all are Ramsar sites (C).", ans: "D" },
  { q: 55, theme: "Geography - Eastern Ghats Rivers", whyAsked: "Identifies rivers originating from Eastern Ghats", language: "Brahmani & Subarnarekha from Chotanagpur; Nagavali & Vamsadhara from Eastern Ghats", diagnosis: "Brahmani – from Chotanagpur, NOT Eastern Ghats → WRONG. Nagavali – from Eastern Ghats → CORRECT. Subarnarekha – from Chotanagpur → WRONG. Vamsadhara – from Eastern Ghats → CORRECT. Rivers 2 and 4 rise from Eastern Ghats.", ans: "B" },
  { q: 56, theme: "Geography - Deep Sea Mining", whyAsked: "Tests knowledge of international seabed resources", language: "International Seabed Authority (not Global Ocean Commission) grants licenses; India has licenses; rare earths on seafloor", diagnosis: "ISA (not Global Ocean Commission) grants licenses → S1 WRONG. India HAS received licenses → S2 CORRECT. Rare earth minerals present on seafloor → S3 CORRECT. Statements 2 and 3 correct.", ans: "B" },
  { q: 57, theme: "Geography - Water-Efficient Crops", whyAsked: "Identifies crops with high water requirements", language: "Least water-efficient = highest water need; sugarcane is most water-intensive", diagnosis: "SUGARCANE is the LEAST WATER-EFFICIENT crop (highest water requirement). Sunflower (B), Pearl millet (C), Red gram (D) are more water-efficient. Sugarcane needs 1500-2500mm water.", ans: "A" },
  { q: 58, theme: "Geography - Ocean Temperature", whyAsked: "Tests understanding of ocean current effects on temperature", language: "Trade winds push warm water west; westerlies make eastern sections warmer in temperate zone", diagnosis: "In tropical zone, western sections WARMER due to trade winds → S1 CORRECT. In temperate zone, westerlies make EASTERN sections warmer → S2 CORRECT. Both statements are correct.", ans: "C" },
  { q: 59, theme: "Geography - Climate-Smart Agriculture", whyAsked: "Tests knowledge of agricultural research institutions", language: "Climate-Smart Village = CCAFS project; CGIAR in France; ICRISAT is CGIAR center", diagnosis: "Climate-Smart Village is part of CCAFS project → S1 CORRECT. CCAFS under CGIAR headquartered in France → S2 CORRECT. ICRISAT is a CGIAR research center → S3 CORRECT. All three statements correct.", ans: "D" },
  { q: 60, theme: "Geography - Forest Biomes", whyAsked: "Identifies characteristics of tropical rainforest", language: "Fast leaf litter decomposition; epiphytes; climbers; bare soil surface; high biodiversity", diagnosis: "Description matches TROPICAL RAIN FOREST – fast decomposition, epiphytes, climbers, bare soil. Not coniferous (A), not dry deciduous (B), not mangrove (C).", ans: "D" },
  { q: 61, theme: "Geography - Savannah Ecosystem", whyAsked: "Identifies factors preventing forest development in savannah", language: "Savannah = grassland with scattered trees; limited by fire, grazing, seasonal rainfall, soil properties", diagnosis: "Burrowing animals & termites → affect soil but not main limit → WRONG. Fire → prevents tree growth → CORRECT. Grazing herbivores → prevent tree establishment → CORRECT. Seasonal rainfall → limits tree growth → CORRECT. Soil properties → affect growth → WRONG in this context. Items 2, 3, 4 correct.", ans: "C" },
  { q: 62, theme: "Geography - Global Water Distribution", whyAsked: "Tests knowledge of Earth's water distribution", language: "Glaciers > Groundwater > Lakes/Rivers; order matters for water quantities", diagnosis: "Rivers & lakes have LESS water than groundwater → S1 WRONG. Polar ice caps & glaciers have MORE water than groundwater → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 63, theme: "Geography - Agricultural Trees", whyAsked: "Tests knowledge of economically important trees", language: "Moringa is leguminous evergreen; Tamarind is South Asian; both have uses in biofuel", diagnosis: "Moringa is NOT leguminous → S1 WRONG. Tamarind is endemic to South Asia → S2 CORRECT. Most tamarind collected as minor forest produce → S3 CORRECT. India exports both → S4 CORRECT. Seeds can produce biofuels → S5 CORRECT. Statements 2, 3, 4, 5 correct.", ans: "B" },
  { q: 64, theme: "Geography - Soil Formation", whyAsked: "Identifies parent material for black cotton soil", language: "Black cotton soil = Regur soil; formed from weathering of volcanic (basaltic) rocks", diagnosis: "Black cotton soil formed from FISSURE VOLCANIC ROCK (basalt/deccan trap weathering). Not brown forest soil (A), not granite/schist (C), not shale/limestone (D).", ans: "B" },
  { q: 65, theme: "Science - Vaccine Technology", whyAsked: "Tests understanding of recombinant vector vaccine technology", language: "Recombinant vector vaccines use genetic engineering; use bacteria/viruses as vectors", diagnosis: "Genetic engineering is applied → S1 CORRECT. Bacteria and viruses used as vectors → S2 CORRECT. Both statements correct about recombinant vector vaccines.", ans: "C" },
  { q: 66, theme: "Science - Hereditary Diseases", whyAsked: "Tests knowledge of mitochondrial inheritance and therapy", language: "Mitochondrial replacement therapy can prevent inheritance; mitochondria inherited from mother only", diagnosis: "Mitochondrial replacement therapy can prevent inheritance → S1 CORRECT. Mitochondrial diseases inherited ENTIRELY from mother → S2 CORRECT. Both statements correct.", ans: "C" },
  { q: 67, theme: "Science - Agricultural Biotechnology", whyAsked: "Tests knowledge of GM cotton technology", language: "Bollgard I & II = Bt cotton technologies; provide pest resistance; genetically modified", diagnosis: "Bollgard I and II are for DEVELOPING GENETICALLY MODIFIED CROP PLANTS (specifically Bt cotton for bollworm resistance). Not clonal propagation (A), not growth substances (C), not biofertilizers (D).", ans: "B" },
  { q: 68, theme: "Science - Physics of Cooking", whyAsked: "Applies physics principles to everyday phenomena", language: "Pressure cooker temperature depends on pressure; pressure depends on hole area and weight, not flame temperature", diagnosis: "Area of hole → determines pressure → S1 CORRECT. Flame temperature → affects heating rate, not final temperature → S2 WRONG. Weight of lid → determines pressure → S3 CORRECT. Temperature depends on 1 and 3.", ans: "C" },
  { q: 69, theme: "Science - Microbiology", whyAsked: "Distinguishes culturable from non-culturable microorganisms", language: "Bacteria & fungi can be cultured; viruses require living host cells", diagnosis: "Bacteria – can be cultured in artificial medium → CORRECT. Fungi – can be cultured → CORRECT. VIRUSES – CANNOT be cultured in artificial medium (need living cells) → WRONG. Only 1 and 2 can be cultured.", ans: "A" },
  { q: 70, theme: "Science - Virology", whyAsked: "Tests knowledge of viral genome types and diseases", language: "Adenoviruses have DOUBLE-stranded DNA; retroviruses have SINGLE-stranded RNA; common cold and AIDS", diagnosis: "Adenoviruses have DOUBLE-stranded DNA (not single) → S1 WRONG. Common cold sometimes from adenovirus; AIDS from retrovirus (HIV) → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 71, theme: "Science - Water Chemistry", whyAsked: "Explains water's unique dissolving property", language: "Water is 'universal solvent' due to its dipolar nature; can dissolve many substances", diagnosis: "Water can dissolve more substances because IT IS DIPOLAR IN NATURE (positive and negative ends attract ions). Not because it's a heat conductor (B), not specific heat (C), not being hydrogen oxide (D).", ans: "A" },
  { q: 72, theme: "Science - Lighting Technology", whyAsked: "Compares sodium and LED street lighting", language: "Sodium lamps = 360°, longer life, monochromatic; LED = directional, shorter life, better color", diagnosis: "Sodium produces light in 360 degrees → S1 CORRECT. LED lamps have LONGER life, not sodium → S2 WRONG. Sodium light is monochromatic; LED has color advantages → S3 CORRECT. Statements 1 and 3 correct.", ans: "C" },
  { q: 73, theme: "Science - COVID-19 Research", whyAsked: "Tests knowledge of virus entry mechanism", language: "ACE2 = receptor used by SARS-CoV-2 to enter cells; talked about in viral disease spread context", diagnosis: "ACE2 is talked about in context of SPREAD OF VIRAL DISEASES (specifically COVID-19 receptor). Not GM plants (A), not navigation (B), not wildlife tracking (C).", ans: "D" },
  { q: 74, theme: "Science - Plastic Chemistry", whyAsked: "Identifies BPA-containing plastics", language: "BPA = key component in polycarbonate production; used in water bottles, food containers", diagnosis: "Bisphenol A is a key component in manufacture of POLYCARBONATE. Not low-density polyethylene (A), not PET (C), not PVC (D).", ans: "B" },
  { q: 75, theme: "Science - Consumer Products", whyAsked: "Identifies sources of triclosan exposure", language: "Triclosan = antibacterial agent; used in toiletries (soaps, toothpaste); harmful with long exposure", diagnosis: "Triclosan most likely present in TOILETRIES (antibacterial soaps, toothpastes, deodorants). Not food preservatives (A), not fruit ripening (B), not reused plastic containers (C).", ans: "D" },
  { q: 76, theme: "Science - Astronomy", whyAsked: "Explains the purpose of light-year unit", language: "Light-year = distance light travels in one year; used because it's convenient for vast distances", diagnosis: "Astronomical distances measured in light-years because SPEED OF LIGHT IS ALWAYS SAME (constant). Not because distances don't change (A), not gravity (B), not straight line travel (C).", ans: "D" },
  { q: 77, theme: "Polity - Parliamentary Democracy", whyAsked: "Compares Indian and British parliamentary systems", language: "British Parliament = sovereign; Indian Parliament = limited by Constitution; Constitution Bench refers constitutional matters", diagnosis: "British Parliament is sovereign; India's Parliament has limited powers → S1 CORRECT. Constitutional matters referred to Constitution Bench → S2 CORRECT. Both statements correct.", ans: "C" },
  { q: 78, theme: "Polity - Administrative Reforms", whyAsked: "Tests knowledge of administrative reform mechanisms", language: "N. Gopalaswamy Iyengar Committee = not about administrative reforms; ARC 1966 led to DoPT under PM", diagnosis: "N. Gopalaswamy Iyengar Committee did NOT suggest this → S1 WRONG. Department of Personnel was constituted in 1970 under PM's charge based on ARC 1966 → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 79, theme: "Polity - Fundamental Rights", whyAsked: "Tests knowledge of judicial interpretation of rights", language: "Right to Privacy = part of Right to Life and Personal Liberty under Article 21", diagnosis: "RIGHT TO PRIVACY is protected under ARTICLE 21 (Right to Life and Personal Liberty) – declared by Supreme Court in K.S. Puttaswamy case. Not Article 15 (A), 19 (B), or 29 (D).", ans: "C" },
  // Q.80 is DROPPED - marked with X
  { q: 81, theme: "Polity - Urban Rights", whyAsked: "Tests knowledge of emerging urban rights concepts", language: "Right to the City = UN-Habitat monitors; occupant rights to public spaces; State obligations", diagnosis: "NOT an agreed human right recognized by UN-Habitat → S1 WRONG. Gives right to reclaim public spaces → S2 CORRECT. State cannot deny services to unauthorized colonies → S3 CORRECT. Statements 2 and 3 correct.", ans: "D" },
  { q: 82, theme: "Polity - Criminal Justice", whyAsked: "Distinguishes judicial from police custody", language: "Judicial custody = in jail under magistrate; police custody = in police station; interrogation rules differ", diagnosis: "Judicial custody = in JAIL, not police station → S1 WRONG. During judicial custody, police need court approval to interrogate → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 83, theme: "Polity - Prisoner Rights", whyAsked: "Clarifies parole provisions in Indian prisons", language: "Parole is privilege, not right; states have their own rules; conditions apply", diagnosis: "Parole is NOT a right even with sufficient case → S1 WRONG. State Governments DO have their own Prisoners Release on Parole Rules → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 84, theme: "Polity - Forest Rights Implementation", whyAsked: "Identifies nodal ministry for Forest Rights Act", language: "Forest Rights Act 2006 = implemented by Ministry of Tribal Affairs as nodal agency", diagnosis: "Ministry of TRIBAL AFFAIRS is the nodal agency for Forest Rights Act 2006 implementation. Not Environment Ministry (A), not Panchayati Raj (B), not Rural Development (C).", ans: "D" },
  { q: 85, theme: "Polity - Constitutional Law", whyAsked: "Tests understanding of equality before law", language: "Unguided discretionary power = arbitrary = violates Article 14 (equality before law)", diagnosis: "Unguided and uncontrolled discretionary power violates ARTICLE 14 (Equality before Law and Equal Protection of Laws). Not Article 28 (B), 32 (C), or 44 (D).", ans: "A" },
  { q: 86, theme: "Polity - Federal Features", whyAsked: "Identifies essential federal characteristics", language: "Federal system requires independent judiciary; other options are features but not essential federal indicators", diagnosis: "INDEPENDENCE OF JUDICIARY is an ESSENTIAL feature indicating federal character. Having elected representatives (B), regional parties in cabinet (C), and enforceable rights (D) are not specifically federal indicators.", ans: "A" },
  { q: 87, theme: "Polity - Political Science Concepts", whyAsked: "Defines the concept of State", language: "State = population, territory, government, sovereignty; essential elements must be present", diagnosis: "State = COMMUNITY OF PERSONS PERMANENTLY OCCUPYING A DEFINITE TERRITORY INDEPENDENT OF EXTERNAL CONTROL AND POSSESSING AN ORGANIZED GOVERNMENT. Option A captures all essential elements.", ans: "A" },
  { q: 88, theme: "Polity - Judicial System", whyAsked: "Tests knowledge of court procedures", language: "Retired SC judges can be called back with President's permission; High Courts can review their own judgments", diagnosis: "Retired SC judges CAN be called back with CJI recommendation and President's permission → S1 CORRECT. High Courts CAN review their own judgments → S2 CORRECT. Both statements correct.", ans: "C" },
  { q: 89, theme: "Polity - Citizenship", whyAsked: "Tests knowledge of citizenship provisions", language: "India has single citizenship; only natural-born citizens can be President; citizenship can be revoked", diagnosis: "Only one citizenship and one domicile → S1 CORRECT. Only citizen by birth can become President → S2 CORRECT. Citizenship CAN be deprived under certain circumstances → S3 WRONG. Statements 1 and 2 correct.", ans: "C" },
  { q: 90, theme: "Polity - Democratic Principles", whyAsked: "Identifies best safeguard for liberty", language: "Liberty safeguarded by separation of powers; prevents concentration of power", diagnosis: "SEPARATION OF POWERS is the best safeguard of liberty in a liberal democracy. Committed judiciary (A), centralization (B), and elected government (C) can actually threaten liberty.", ans: "D" },
  { q: 91, theme: "Polity - Directive Principles", whyAsked: "Tests knowledge of economic justice provisions", language: "Concentration of wealth = against DPSP; violates principles of equitable distribution", diagnosis: "Concentration of wealth violates the DIRECTIVE PRINCIPLES OF STATE POLICY (Article 39(b) & (c)). Not Right to Equality (A), not Right to Freedom (C), not Welfare Concept (D).", ans: "B" },
  { q: 92, theme: "Polity - Property Rights", whyAsked: "Clarifies current status of Right to Property", language: "Right to Property removed from fundamental rights by 44th Amendment; now legal right under Article 300A", diagnosis: "Right to Property is a LEGAL RIGHT available to ANY PERSON (Article 300A). Not fundamental right (C), not only for citizens (A). It's a constitutional legal right.", ans: "B" },
  { q: 93, theme: "Polity - Constitutional History", whyAsked: "Tests exact constitutional status on Republic Day", language: "26 January 1950 = Sovereign Democratic Republic; 'Socialist' and 'Secular' added by 42nd Amendment in 1976", diagnosis: "On 26th January 1950, India was a SOVEREIGN DEMOCRATIC REPUBLIC. 'Socialist' and 'Secular' were added by 42nd Amendment in 1976. Options C and D are incorrect for 1950.", ans: "B" },
  { q: 94, theme: "Polity - Constitutionalism", whyAsked: "Defines constitutional government", language: "Constitutional government = limited by constitution; not absolute power", diagnosis: "Constitutional government means A GOVERNMENT LIMITED BY THE TERMS OF THE CONSTITUTION. Not about federal structure (A), not about nominal/real powers (B, C).", ans: "D" },
  { q: 95, theme: "Polity - Tribal Languages", whyAsked: "Tests knowledge of linguistic diversity", language: "Halbi, Ho, Kui = tribal languages; spoken by specific tribal communities", diagnosis: "Halbi, Ho and Kui are TRIBAL LANGUAGES. Not dance forms (A), not musical instruments (B), not cave paintings (C).", ans: "D" },
  { q: 96, theme: "Polity - Civilian Awards", whyAsked: "Tests knowledge of award provisions", language: "Bharat Ratna and Padma Awards are NOT titles; Padma Awards suspended twice; max 3 Bharat Ratna per year", diagnosis: "NOT titles under Article 18(1) → S1 WRONG (they're not titles). Padma Awards suspended TWICE (not once) → S2 WRONG. Maximum FIVE (not three) Bharat Ratna in a year → S3 WRONG. All three statements NOT correct.", ans: "D" },
  { q: 97, theme: "Current Affairs - Urban Forestry", whyAsked: "Tests knowledge of international environmental recognition", language: "Hyderabad = Tree City 2020; recognized by FAO and Arbor Day Foundation; commitment to urban forests", diagnosis: "NOT UNCDF; it's FAO and Arbor Day Foundation → Statement 1 WRONG. Hyderabad selected for commitment to urban forests → Statement 2 CORRECT. Only statement 2 correct.", ans: "D" },
  { q: 98, theme: "Current Affairs - Sports Awards", whyAsked: "Tests knowledge of international sports awards", language: "Laureus Award = first winner Tiger Woods; mostly tennis/football; Federer won most times", diagnosis: "Tiger Woods was first winner → S1 CORRECT. NOT mostly Formula One (mostly tennis, football, golf) → S2 WRONG. Roger Federer received maximum times → S3 CORRECT. Statements 1 and 3 correct.", ans: "C" },
  { q: 99, theme: "Current Affairs - Olympics", whyAsked: "Tests knowledge of Tokyo Olympics specifics", language: "Tokyo 2020 motto = United by Emotion; new sports: climbing, surfing, skateboarding, karate, baseball", diagnosis: "Motto was 'United by Emotion', NOT 'A New World' → S1 WRONG. Sport Climbing, Surfing, Skateboarding, Karate, Baseball were included → S2 CORRECT. Only statement 2 correct.", ans: "B" },
  { q: 100, theme: "Current Affairs - Cricket", whyAsked: "Tests knowledge of ICC World Test Championship", language: "WTC finalists decided by percentage of points; New Zealand topped due to higher percentage", diagnosis: "Finalists decided by percentage of points WON, not matches → S1 WRONG. New Zealand ranked ahead due to HIGHER PERCENTAGE, not more matches won → S2 WRONG. Neither statement correct.", ans: "D" }
];

// Create table rows
function createTableRows() {
  const rows = [];
  
  // Header row
  rows.push(new TableRow({
    tableHeader: true,
    children: [
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[0], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Q.No", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[1], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Theme", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[2], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Why Asked", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[3], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Language Trap", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[4], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Logical Diagnosis", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      }),
      new TableCell({
        borders: cellBorders,
        width: { size: colWidths[5], type: WidthType.DXA },
        shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
        verticalAlign: VerticalAlign.CENTER,
        children: [new Paragraph({ 
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Ans", bold: true, size: 20, font: "Times New Roman", color: colors.primary })]
        })]
      })
    ]
  }));

  // Data rows
  analysisData.forEach((item, index) => {
    const isDropped = item.ans === 'X';
    const bgColor = isDropped ? "FFEBEE" : (index % 2 === 0 ? "FFFFFF" : colors.tableBg);
    
    rows.push(new TableRow({
      children: [
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[0], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ 
              text: isDropped ? `${item.q}*` : `${item.q}`, 
              bold: true, 
              size: 18, 
              font: "Times New Roman",
              color: isDropped ? "D32F2F" : colors.bodyText
            })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[1], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: item.theme, size: 18, font: "Calibri", color: colors.bodyText })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[2], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: item.whyAsked, size: 18, font: "Calibri", color: colors.bodyText })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[3], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: item.language, size: 18, font: "Calibri", color: "B45309" })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[4], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.LEFT,
            children: [new TextRun({ text: item.diagnosis, size: 18, font: "Calibri", color: colors.bodyText })]
          })]
        }),
        new TableCell({
          borders: cellBorders,
          width: { size: colWidths[5], type: WidthType.DXA },
          shading: { fill: bgColor, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({ 
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ 
              text: item.ans, 
              bold: true, 
              size: 20, 
              font: "Times New Roman",
              color: isDropped ? "D32F2F" : (item.ans.length > 1 ? "1D4ED8" : "16A34A")
            })]
          })]
        })
      ]
    }));
  });

  return rows;
}

// Create document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Times New Roman", size: 22 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 48, bold: true, color: colors.primary, font: "Times New Roman" },
        paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: colors.primary, font: "Times New Roman" },
        paragraph: { spacing: { before: 240, after: 120 } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: colors.secondary, font: "Times New Roman" },
        paragraph: { spacing: { before: 180, after: 100 } } }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 720, right: 720, bottom: 720, left: 720 },
        size: { orientation: PageOrientation.LANDSCAPE }
      }
    },
    headers: {
      default: new Header({ children: [new Paragraph({ 
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "UPSC Prelims 2021 PYQ Pattern Analysis", bold: true, size: 22, font: "Times New Roman", color: colors.primary })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ 
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: "Page ", size: 18, font: "Calibri" }), 
          new TextRun({ children: [PageNumber.CURRENT], size: 18 }), 
          new TextRun({ text: " of ", size: 18, font: "Calibri" }), 
          new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18 })
        ]
      })] })
    },
    children: [
      // Title
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "UPSC Prelims 2021 PYQ Pattern Analysis", bold: true, size: 44, font: "Times New Roman", color: colors.primary })]
      }),
      // Subtitle
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [new TextRun({ text: "99 Valid Questions (Q.80 Dropped) | English Questions Only", size: 22, font: "Calibri", color: colors.secondary })]
      }),
      // Subject distribution
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 },
        children: [new TextRun({ 
          text: "Polity: 20 | Economy: 15 | History: 20 | Geography: 14 | Environment: 15 | Science: 12 | Current Affairs: 4", 
          size: 20, font: "Calibri", color: colors.accent 
        })]
      }),
      // Table
      new Table({
        columnWidths: colWidths,
        margins: { top: 80, bottom: 80, left: 100, right: 100 },
        rows: createTableRows()
      }),
      // Note at the end
      new Paragraph({
        spacing: { before: 200 },
        children: [new TextRun({ text: "* Q.80 was dropped by UPSC. Hindi questions excluded from this analysis.", size: 18, font: "Calibri", italics: true, color: colors.secondary })]
      })
    ]
  }]
});

// Save document
const outputPath = '/home/z/my-project/public/analysis/UPSC_2021_PYQ_Analysis.docx';
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outputPath, buffer);
  console.log(`Document saved to: ${outputPath}`);
});
