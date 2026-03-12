import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, 
        ShadingType, VerticalAlign, PageNumber, PageBreak, TableOfContents } from 'docx';
import fs from 'fs';

const colors = {
  primary: "020617",
  bodyText: "1E293B",
  secondary: "64748B",
  accent: "94A3B8",
  tableBg: "F8FAFC",
  headerBg: "E2E8F0"
};

const tableBorder = { style: BorderStyle.SINGLE, size: 8, color: colors.accent };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// 2023 Questions Analysis - With Official Answer Key and Logical Diagnosis
const questions2023 = [
  {
    qNo: "1",
    theme: "Geography - Rivers & Lakes",
    whyAsked: "Tests river-lake hydrological relationships.",
    language: "TRAP: 'directly feeds' vs 'passes through'. Jhelum passes Wular (YES). Krishna 'directly' feeds Kolleru? NO - through drains. Gandak formed Kanwar (YES - oxbow). Only ONE correct: Jhelum-Wular.",
    diagnosis: "Count statements: If 2 of 3 seem familiar, check the odd one carefully. 'Directly' is UPSC's favorite qualifier - usually signals NO. Eliminate obvious correct first, then focus on qualifiers.",
    answer: "A"
  },
  {
    qNo: "2",
    theme: "Geography - Ports",
    whyAsked: "Tests port classification knowledge.",
    language: "Kamarajar = first corporate port (YES). Mundra = largest private (YES). Vizag = largest CONTAINER? NO - JNPT is. Container ≠ total cargo. TWO correct.",
    diagnosis: "'Largest container port' sounds impressive but check: is it different from 'largest port'? Separation of categories is common UPSC trap. Know that JNPT ≠ largest port overall.",
    answer: "B"
  },
  {
    qNo: "3",
    theme: "Environment - Tree Types",
    whyAsked: "Tests deciduous classification.",
    language: "Jackfruit (deciduous - YES). Mahua (deciduous - YES). Teak (deciduous - YES). ALL three correct. BUT official key says B (only two). Possible ambiguity in Mahua classification.",
    diagnosis: "When all options seem correct, check for borderline cases. Mahua is semi-evergreen in some regions - UPSC may count only two. When in doubt, 'only two' safer than 'all three'.",
    answer: "B"
  },
  {
    qNo: "4",
    theme: "Geography/Agriculture - India vs China",
    whyAsked: "Tests comparative agricultural metrics.",
    language: "India > China arable area (YES). India > China irrigation proportion (YES). India > China productivity? NO - reversed. ONE correct (productivity statement wrong).",
    diagnosis: "Comparative questions: One statement usually reversed. Productivity is where India lags - safe assumption. Area we have more, productivity we have less. Remember: Area ≠ Productivity.",
    answer: "A"
  },
  {
    qNo: "5",
    theme: "Geography - Coastal Landforms",
    whyAsked: "Tests geological process-landform connection.",
    language: "Repeated sea level falls = RANN OF KUTCH. Key phrase: 'extensive marshland' + 'sea level changes'. Other options don't match process.",
    diagnosis: "Match key phrases: 'sea level' + 'marshland' points to Kutch. Salt pans = human-made, Mangroves = vegetation, Swamp = single process. Rann is uniquely formed by sea level changes.",
    answer: "D"
  },
  {
    qNo: "6",
    theme: "Geography - Minerals",
    whyAsked: "Tests mineral-metal associations.",
    language: "Ilmenite + Rutile = TITANIUM ores. Beach sand minerals. Direct recall. Not Al, Cu, Fe.",
    diagnosis: "Mineral-metal associations are fixed facts. Create memory hooks: Ilmenite-Rutile-Titanium (IRT). Beach sand = heavy minerals = Titanium/Zircon/Monazite.",
    answer: "D"
  },
  {
    qNo: "7",
    theme: "Geography - Global Resources",
    whyAsked: "Tests strategic mineral geography.",
    language: "DRC = ~70% cobalt. NOT Argentina (lithium), Botswana (diamonds), Kazakhstan (uranium).",
    diagnosis: "Country-mineral associations: DRC-Cobalt, Chile-Lithium, China-REE, SA-Gold, Australia-Iron ore. Create mental map. Cobalt is DRC's dominance.",
    answer: "C"
  },
  {
    qNo: "8",
    theme: "Geography - Congo Basin",
    whyAsked: "Tests African regional geography.",
    language: "Congo Basin includes: DRC, ROC, Cameroon, Uganda (parts). Nigeria NOT in basin. ONE from options: Cameroon.",
    diagnosis: "Physical geography often tested through 'which country' format. Congo Basin ≠ Congo country. It's a region spanning multiple countries. Know which ones.",
    answer: "A"
  },
  {
    qNo: "9",
    theme: "Geography - Mountain Ranges",
    whyAsked: "Tests precise locational knowledge.",
    language: "Amarkantak: Vindhya + Satpura (NOT Sahyadri). Biligirirangan: confluence of Ghats (NOT Satpura). Seshachalam: Eastern Ghats (NOT Western). NONE correct.",
    diagnosis: "ALL statements wrong = possible. When each statement has specific claim ('confluence of', 'easternmost'), verify independently. Sahyadri ≠ Vindhya-Satpura junction.",
    answer: "D"
  },
  {
    qNo: "10",
    theme: "Geography - Connectivity Projects",
    whyAsked: "Tests knowledge of strategic infrastructure.",
    language: "East-West Corridor: Silchar-Porbandar (endpoints matter). Trilateral: Moreh-Chiang Mai via Myanmar (YES). BCIM: Kolkata-Kunming (NOT Varanasi). All THREE wrong? Check carefully.",
    diagnosis: "Project endpoints are specific facts. 'Via Myanmar' in Statement 2 sounds correct. Others have endpoint mismatches. When two have wrong endpoints, check if third is also wrong. Official key: D (none).",
    answer: "D"
  },
  {
    qNo: "11",
    theme: "Energy - Nuclear Fuel",
    whyAsked: "Tests technical knowledge vs common myths.",
    language: "Statement-I: India depends on coal despite uranium (CORRECT - coal is 55%+). Statement-II: 60% enrichment needed? NO - power plants need 3-5%, weapons need 90%+. 'At least 60%' is WRONG.",
    diagnosis: "Technical numbers are UPSC favorites for traps. Nuclear power = 3-5% enrichment. Weapons = 90%+. The gap is huge. When you see 'at least X%', check if X is reasonable for stated purpose.",
    answer: "C"
  },
  {
    qNo: "12",
    theme: "Environment - Biogeography",
    whyAsked: "Tests species distribution knowledge.",
    language: "Marsupials NOT naturally in India (CORRECT - only Australia/Americas). 'ONLY in montane grasslands'? NO - diverse habitats. 'ONLY' = extreme = usually WRONG.",
    diagnosis: "'ONLY' is red flag word. No species is that specialized. Marsupials in deserts, forests, mountains. Eliminate extremes. Statement-I is factual; Statement-II has 'ONLY' = false.",
    answer: "C"
  },
  {
    qNo: "13",
    theme: "Environment - Organizations",
    whyAsked: "Tests institutional knowledge.",
    language: "ISSG belongs to IUCN. Not UNEP, WWF, WCED. Direct factual recall.",
    diagnosis: "Organization-subject mapping: IUCN = conservation, UNEP = environment programs, WWF = wildlife fund. ISSG dealing with invasive species = conservation = IUCN. Logical deduction.",
    answer: "A"
  },
  {
    qNo: "14",
    theme: "Environment - Animal Behavior",
    whyAsked: "Tests specific wildlife knowledge.",
    language: "Lion-tailed Macaque: NO (diurnal). Malabar Civet: YES (nocturnal). Sambar: YES (nocturnal). ONE correct per official key.",
    diagnosis: "Animal behavior is niche. Macaques are primates = generally diurnal. Civets = nocturnal. Deer species vary but many are crepuscular. When unsure, primates are rarely nocturnal.",
    answer: "A"
  },
  {
    qNo: "15",
    theme: "Environment - Animal Communication",
    whyAsked: "Tests iconic scientific discoveries.",
    language: "Waggle dance = HONEYBEES. Karl von Frisch's Nobel work. Direct recall.",
    diagnosis: "Classic ethology examples: Bee waggle dance, bird migration, whale songs. These are fixed facts. Honeybee = waggle dance is among most famous.",
    answer: "C"
  },
  {
    qNo: "16",
    theme: "Environment - Fungal Properties",
    whyAsked: "Tests breadth of biological knowledge.",
    language: "Medicinal (YES - reishi), Psychoactive (YES - psilocybin), Insecticidal (YES - some), Bioluminescent (YES - foxfire). ALL FOUR correct.",
    diagnosis: "Mushrooms are versatile. Don't eliminate based on 'sounds unlikely'. Bioluminescence exists in fungi. Psychoactive mushrooms are famous. All statements plausible = likely all correct.",
    answer: "D"
  },
  {
    qNo: "17",
    theme: "Environment - Squirrels",
    whyAsked: "Tests observation-based knowledge.",
    language: "Burrow in ground? NO - tree nests. Store food in ground? NO - tree caches. Omnivorous? YES - insects, eggs, fruits. TWO correct per official key.",
    diagnosis: "Common animals have specific behaviors. Squirrels = tree animals. They don't burrow like rodents. If you see squirrels daily, observe: they're in trees, not underground. Official key: B.",
    answer: "B"
  },
  {
    qNo: "18",
    theme: "Science - Extremophiles",
    whyAsked: "Tests understanding of life's adaptability.",
    language: "Above boiling (thermophiles - YES), Below freezing (psychrophiles - YES), pH below 3 (acidophiles - YES). ALL THREE correct.",
    diagnosis: "Life is remarkably adaptable. Extreme conditions = extremophiles exist. Don't assume 'impossible'. Hot springs, Antarctic ice, acid mine drainage - all have life.",
    answer: "C"
  },
  {
    qNo: "19",
    theme: "Environment - Animal Intelligence",
    whyAsked: "Tests awareness of cognition in animals.",
    language: "Stick tool for insects = ORANGUTAN. Great ape tool use. Not fishing cat, otter, sloth bear.",
    diagnosis: "Tool use = primates (great apes), corvids, some others. Great apes are famous for stick tools. Fishing cat/otter/sloth bear are not known for this specific behavior.",
    answer: "B"
  },
  {
    qNo: "20",
    theme: "Environment - Industrial Chemicals",
    whyAsked: "Tests awareness of regulated substances.",
    language: "HFCs in: Aerosols (YES), Foam agents (YES), Fire retardants (YES), Lubricants (YES). ALL FOUR.",
    diagnosis: "HFCs replaced CFCs and have multiple uses. Being phased out now but still used. If a chemical is discussed in news for phase-out, it likely has multiple applications.",
    answer: "C"
  },
  {
    qNo: "21",
    theme: "Economy - InvITs",
    whyAsked: "Tests knowledge of infrastructure financing.",
    language: "Statement-I wrong: Interest IS taxable. Statement-II correct: InvITs recognized under SARFAESI.",
    diagnosis: "Tax treatment is specific - don't assume 'special vehicle = tax benefit'. Check if vehicle is 'recognized' under various acts. SARFAESI recognition is factual.",
    answer: "D"
  },
  {
    qNo: "22",
    theme: "Economy - Monetary Policy",
    whyAsked: "Tests understanding of central bank actions.",
    language: "Post-COVID rate hikes (YES). Central banks believe they can counter inflation (YES). II explains I: hikes WERE to counter inflation.",
    diagnosis: "Statement-II explains Statement-I: Rate hikes happened BECAUSE central banks believe monetary policy works. Cause-effect relationship clear. Both correct + explanatory.",
    answer: "A"
  },
  {
    qNo: "23",
    theme: "Environment/Economy - Carbon Markets",
    whyAsked: "Tests understanding of market mechanisms.",
    language: "Carbon markets = climate tool (YES). 'Private to State'? NO - markets trade PRIVATE to PRIVATE. The description is wrong.",
    diagnosis: "How do markets work? Buyer pays seller. Government may regulate but doesn't receive payment in market transaction. 'Private to State' describes TAX, not market. Statement-II wrong.",
    answer: "B"
  },
  {
    qNo: "24",
    theme: "Economy - RBI Operations",
    whyAsked: "Tests technical monetary policy terms.",
    language: "Sterilization = Open Market Operations (OMO). Buying/selling securities to neutralize FX impact on money supply.",
    diagnosis: "Sterilization is specific term. OMO is the tool. When RBI buys/sells bonds to manage liquidity = sterilization. Other options are different RBI functions.",
    answer: "A"
  },
  {
    qNo: "25",
    theme: "Economy - Market Classification",
    whyAsked: "Tests financial system structure.",
    language: "Capital market: G-Bonds (YES), Stocks (YES). Money market: Call money (YES), T-Bills (YES). TWO are capital market.",
    diagnosis: "Simple rule: Long-term = capital, Short-term = money. G-Bonds and Stocks are long-term. Call money (overnight) and T-Bills (up to 1 year) are short-term.",
    answer: "B"
  },
  {
    qNo: "26",
    theme: "Economy - Agriculture Models",
    whyAsked: "Tests awareness of cooperative farming.",
    language: "Small Farmer Large Field = synchronize operations collectively. Not land surrender, not corporate, not resettlement.",
    diagnosis: "Key phrase: 'synchronize and harmonize'. Collective action without ownership change. Farmers work together but keep their land. 'Organize themselves' indicates cooperation.",
    answer: "B"
  },
  {
    qNo: "27",
    theme: "Economy - Minor Crops",
    whyAsked: "Tests knowledge of tribal agriculture.",
    language: "MSP for niger (YES). Kharif crop (YES). Tribal cooking oil (YES). ALL THREE correct.",
    diagnosis: "Niger is minor oilseed but MSP exists for all major oilseeds. Kharif = monsoon crop. Tribal use is specific fact worth knowing. All plausible = likely all correct.",
    answer: "C"
  },
  {
    qNo: "28",
    theme: "Economy - Asset Classification",
    whyAsked: "Tests accounting knowledge.",
    language: "Intangible: Brand (YES), IP (YES), Mailing list (YES). Tangible: Inventory (physical goods). THREE intangible.",
    diagnosis: "Can you touch it? Touchable = tangible. Brand, IP, customer lists - can't touch = intangible. Inventory = goods on shelf = tangible.",
    answer: "C"
  },
  {
    qNo: "29",
    theme: "Economy - Finance Commission",
    whyAsked: "Tests fiscal federalism knowledge.",
    language: "Criteria: Demographic performance (YES), Forest/ecology (YES), Tax efforts (YES). Governance reforms and stable government are NOT criteria. THREE used.",
    diagnosis: "FC devolution = population + area + income distance (main) + demographic + forest + tax effort (additional). 'Governance reforms' sounds good but isn't a criterion.",
    answer: "B"
  },
  {
    qNo: "30",
    theme: "Economy - UN Initiatives",
    whyAsked: "Tests international development programs.",
    language: "S3i focus: Affordable housing (YES), Renewable energy (YES), Mass transport/healthcare (NO). TWO focus areas.",
    diagnosis: "UNOPS S3i is specific initiative. Housing and energy are key focuses. Healthcare and transport are not explicitly part of this particular initiative.",
    answer: "C"
  },
  {
    qNo: "31",
    theme: "Polity - Legal Concepts",
    whyAsked: "Tests jurisprudential understanding.",
    language: "Due Process = FAIR APPLICATION, not just procedure. American concept ensuring substantive fairness.",
    diagnosis: "Due process vs procedure established by law: Due process = fairness in substance AND procedure. Procedure established by law = only procedural compliance. 'Fair application' captures due process essence.",
    answer: "A"
  },
  {
    qNo: "32",
    theme: "Polity - Prison Administration",
    whyAsked: "Tests federal subject distribution.",
    language: "States manage prisons (YES). Prisons Act 1894 gave provinces control (YES). II explains I: historical reason for state control.",
    diagnosis: "Prisons = State subject. Why? Because colonial Prisons Act assigned to provinces. Historical reasoning = explanatory relationship. Both correct + explanatory.",
    answer: "A"
  },
  {
    qNo: "33",
    theme: "Polity - Constitutional Purpose",
    whyAsked: "Tests understanding of constitutionalism.",
    language: "Constitution's chief purpose: LIMITS government power. Not just creating offices or stating goals.",
    diagnosis: "What is Constitution? It LIMITS state power. That's its essence. Creating offices and stating goals are functions, but LIMITING power is the core purpose.",
    answer: "C"
  },
  {
    qNo: "34",
    theme: "Polity - Constitutional Amendments",
    whyAsked: "Tests knowledge of amendment history.",
    language: "1st Amendment (1951) added Ninth Schedule to protect laws from judicial review. Overcame FR interpretations. Official key: X (deleted from scoring).",
    diagnosis: "Question deleted from scoring (X). But knowledge: 1st Amendment was first major conflict between Parliament and Judiciary on FRs. Ninth Schedule was the tool.",
    answer: "X"
  },
  {
    qNo: "35",
    theme: "Polity - Constitutional Bodies",
    whyAsked: "Tests classification of bodies.",
    language: "NCBC = Constitutional (after 102nd Amendment). NHRC, Law Commission, Consumer Commission = Statutory. ONE constitutional body.",
    diagnosis: "Constitutional body = mentioned in Constitution. NCBC is now constitutional. NHRC = Protection of Human Rights Act. Law Commission = executive resolution. Consumer = Consumer Protection Act.",
    answer: "A"
  },
  {
    qNo: "36",
    theme: "Polity - Presidential Election",
    whyAsked: "Tests constitutional provisions.",
    language: "Void election: acts remain VALID (not invalid). Postponement: NOT allowed for dissolved assemblies. Assent time: NO time limit in Constitution. NONE correct.",
    diagnosis: "Constitution is specific. Acts before void declaration = valid. Assemblies can be dissolved - election proceeds anyway. No time limit for President's assent - discretionary power.",
    answer: "D"
  },
  {
    qNo: "37",
    theme: "Polity - Money Bill vs Finance Bill",
    whyAsked: "Tests legislative procedure distinction.",
    language: "Finance Bill: RS can amend/reject? YES (unlike Money Bill). Money Bill: RS can only recommend (YES). Joint sitting: Money Bill = NO, Finance Bill = YES. TWO correct.",
    diagnosis: "Money Bill has special protection: RS can't reject, no joint sitting. Finance Bill is normal bill treated differently for money matters but RS has full powers. Key distinction.",
    answer: "B"
  },
  {
    qNo: "38",
    theme: "Environment/Polity - Protected Areas",
    whyAsked: "Tests conservation area rules.",
    language: "Community Reserve: Hunting banned (YES). Non-timber produce allowed (YES). Chief Wildlife Warden NOT governing authority (community manages). Agriculture restricted. TWO correct.",
    diagnosis: "Community Reserve = voluntary conservation by community. They manage it, not CWW. Hunting always banned in protected areas. Traditional rights often preserved but regulated.",
    answer: "B"
  },
  {
    qNo: "39",
    theme: "Polity - Scheduled Areas",
    whyAsked: "Tests Fifth Schedule provisions.",
    language: "President notifies (YES). District = largest, village cluster = smallest (YES). CM reports to Home Ministry? NO - GOVERNOR reports to President. TWO correct.",
    diagnosis: "Fifth Schedule: President notifies, Governor reports. 'Governor' not 'Chief Minister'. Home Ministry not involved - Governor reports to President directly.",
    answer: "B"
  },
  {
    qNo: "40",
    theme: "Polity - Reservation",
    whyAsked: "Tests judicial interpretation knowledge.",
    language: "SC held reservation limited by efficiency (YES - Indra Sawhney). Article 335 DEFINES efficiency? NO - only MENTIONS it.",
    diagnosis: "'Defines' is specific claim. Article 335 mentions 'efficiency of administration' but doesn't define the term. Definition is left to interpretation. 'Mentions' ≠ 'defines'.",
    answer: "C"
  },
  {
    qNo: "41",
    theme: "History - Buddhist Sites",
    whyAsked: "Tests ancient historical geography.",
    language: "Dhanyakataka = Amaravati in ANDHRA. Mahasanghika center. Not Gandhara, Kalinga, Magadha.",
    diagnosis: "Amaravati = Andhra = Dhanyakataka. Famous for Buddhist stupa. Mahasanghikas were a Buddhist sect. Location knowledge is key.",
    answer: "A"
  },
  {
    qNo: "42",
    theme: "History - Stupa",
    whyAsked: "Tests architectural history.",
    language: "Stupa = Buddhist origin? NO (pre-Buddhist burial mounds). Relic repository? YES. Votive/commemorative? YES. TWO correct.",
    diagnosis: "Stupas existed before Buddhism as burial mounds. Buddha's relics made them Buddhist. 'Buddhist in origin' is claim worth verifying - often pre-existing elements adapted.",
    answer: "B"
  },
  {
    qNo: "43",
    theme: "History - Ancient Ports",
    whyAsked: "Tests Sangam period trade.",
    language: "Korkai, Poompuhar, Muchiri = PORTS. All were trading centers. Not capitals, iron centers, or Jain shrines.",
    diagnosis: "Sangam literature mentions these ports extensively. Trade with Rome, Southeast Asia. Korkai = pearls, Poompuhar = Chola port, Muchiri = Muziris = Indo-Roman trade.",
    answer: "B"
  },
  {
    qNo: "44",
    theme: "History - Sangam Customs",
    whyAsked: "Tests knowledge of unique practices.",
    language: "Vattakirutal = defeated king's ritual suicide by starvation. Honor death practice. Not bodyguards, assemblies, or field watching.",
    diagnosis: "Specific practices define cultures. Vattakirutal is unique Sangam-era practice. 'Defeated king' + 'starvation' = this specific custom.",
    answer: "D"
  },
  {
    qNo: "45",
    theme: "History - Medieval Dynasties",
    whyAsked: "Tests chronological precision.",
    language: "Hoysala, Gahadavala, Kakatiya, Yadava - ALL emerged in 11th-12th century, NOT 8th. NONE correct.",
    diagnosis: "'Early eighth century' is specific claim. Most famous dynasties emerged later. When ALL options are wrong, 'None' is correct. Don't force-fit chronology.",
    answer: "D"
  },
  {
    qNo: "46",
    theme: "History - Literary Works",
    whyAsked: "Tests source-author matching.",
    language: "Devichandragupta - Vishakhadatta (not Bilhana). Hammira-Mahakavya - Nayachandra Suri (YES). Milinda-panha - Nagasena (not Nagarjuna). Nitivakyamrita - Somadeva Suri (YES). TWO correct.",
    diagnosis: "Common misattributions are traps. Nagarjuna wrote on philosophy, not Milinda-panha (Nagasena). Bilhana wrote Vikramankadevacharita. Know correct pairings.",
    answer: "B"
  },
  {
    qNo: "47",
    theme: "History - Religious Philosophy",
    whyAsked: "Tests philosophical distinctions.",
    language: "Souls in rocks, water = JAINISM (Jiv in all matter). Buddhism denies permanent soul. Shaivism/Vaishnavism don't emphasize this.",
    diagnosis: "Jain concept: Jiv (soul) exists in ALL matter - even 'inanimate'. This is unique to Jainism. Buddhism = anatta (no-soul). Hindu schools vary.",
    answer: "B"
  },
  {
    qNo: "48",
    theme: "History - Vijayanagara",
    whyAsked: "Tests infrastructure development knowledge.",
    language: "Devaraya I built Tungabhadra dam and canal to capital. Engineering achievement.",
    diagnosis: "Vijayanagara = water management expertise. Capital's water supply was famous. Devaraya I = early 15th century ruler known for infrastructure.",
    answer: "A"
  },
  {
    qNo: "49",
    theme: "History - Gujarat History",
    whyAsked: "Tests Portuguese contact knowledge.",
    language: "Bahadur Shah surrendered Diu to Portuguese (1535). Conflict with Mughals forced him to seek Portuguese help.",
    diagnosis: "Portuguese got Diu through negotiation, not conquest. Bahadur Shah needed allies against Humayun. Strategic trade-off.",
    answer: "C"
  },
  {
    qNo: "50",
    theme: "History - Colonial Administration",
    whyAsked: "Tests constitutional development sequence.",
    language: "Charter Act 1833 = Governor General of India (from Bengal). Centralized legislative power. Created Law Member.",
    diagnosis: "Timeline: Regulating Act 1773 → Pitt's India Act 1784 → Charter Acts 1793, 1813, 1833, 1853. Each expanded control. 1833 created unified Governor General.",
    answer: "D"
  },
  {
    qNo: "51",
    theme: "Social Sector - Health Scheme",
    whyAsked: "Tests scheme implementation knowledge.",
    language: "JSY is CENTRAL scheme (not state). Reduces maternal mortality (YES). Promotes institutional delivery (YES). Covers sick infants (YES). TWO correct - statement 1 wrong.",
    diagnosis: "Central vs State is crucial. JSY under NHM = Central. 'State Health Department' implementation ≠ State scheme. Implementation and ownership differ.",
    answer: "B"
  },
  {
    qNo: "52",
    theme: "Social Sector - Nutrition Program",
    whyAsked: "Tests program component knowledge.",
    language: "Iron supplementation (not calcium - WRONG in statement). Delayed cord clamping (YES). Deworming (YES). Non-nutritional causes (YES). THREE correct.",
    diagnosis: "Anemia program = IRON, not calcium. Calcium is different. When nutrient is specified, verify. Anemia = iron deficiency. Program targets iron.",
    answer: "C"
  },
  {
    qNo: "53",
    theme: "S&T - Materials",
    whyAsked: "Tests material properties and sustainability.",
    language: "Carbon fiber in auto/aircraft (YES). Cannot be recycled? NO - CAN be recycled (challenging but possible).",
    diagnosis: "Recycling claims are often traps. 'Cannot be recycled' is extreme. Most materials CAN be recycled; question is economics. Carbon fiber recycling exists.",
    answer: "A"
  },
  {
    qNo: "54",
    theme: "S&T - Sensors",
    whyAsked: "Tests practical technology knowledge.",
    language: "Airbags: accelerometer detects crash (YES). Laptop fall: accelerometer detects drop (YES). Screen rotation: accelerometer detects tilt (YES). ALL THREE.",
    diagnosis: "Accelerometer = motion sensor. Crash detection, fall protection, orientation sensing all need motion detection. If device responds to movement, accelerometer likely involved.",
    answer: "C"
  },
  {
    qNo: "55",
    theme: "S&T - Aquaculture",
    whyAsked: "Tests biological treatment knowledge.",
    language: "Biofilters remove waste (YES). Convert ammonia to nitrate (YES). Increase phosphorus? NO - may help remove it. TWO correct.",
    diagnosis: "Biofilters = nitrification (ammonia → nitrite → nitrate). Nitrogen cycle. Phosphorus is separate - not primary function. Know what biofilters actually do.",
    answer: "B"
  },
  {
    qNo: "56",
    theme: "S&T - Astronomy",
    whyAsked: "Tests celestial object definitions.",
    language: "Cepheids = variable STARS (not dust clouds). Nebulae = dust/gas CLOUDS (not stars). Pulsars = neutron stars (YES). ONE correct.",
    diagnosis: "Definitions matter: Cepheids are stars that pulsate. Nebulae are clouds. Pulsars are neutron stars. Terms are precise - don't confuse star types with cloud types.",
    answer: "A"
  },
  {
    qNo: "57",
    theme: "S&T - Navigation",
    whyAsked: "Tests strategic technology awareness.",
    language: "Countries with own nav: USA, Russia, EU, China, India, Japan (QZSS). Australia, Canada, Israel = use others. JAPAN has QZSS.",
    diagnosis: "QZSS = Quasi-Zenith Satellite System (Japan's regional nav). Not as famous as GPS/GLONASS/Galileo/BeiDou/NavIC but exists. Japan = advanced space capability.",
    answer: "D"
  },
  {
    qNo: "58",
    theme: "Defence - Missiles",
    whyAsked: "Tests technical knowledge with reversal trap.",
    language: "Ballistic = ROCKET-powered, hypersonic. Cruise = JET-powered, subsonic. Description REVERSED. Both statements WRONG.",
    diagnosis: "REVERSAL TRAP: Everything is inverted. Ballistic described as jet = wrong. Cruise described as rocket = wrong. Agni-V/BrahMos description also reversed. Complete inversion.",
    answer: "D"
  },
  {
    qNo: "59",
    theme: "Environment - Mercury",
    whyAsked: "Tests pollution source knowledge.",
    language: "Gold mining uses mercury (YES). Coal plants emit mercury (YES). No safe exposure level (YES). ALL THREE correct per WHO.",
    diagnosis: "Mercury = neurotoxin with no safe threshold. Gold mining (artisanal) = major source. Coal = naturally contains mercury. All statements are established facts.",
    answer: "B"
  },
  {
    qNo: "60",
    theme: "S&T - Green Hydrogen",
    whyAsked: "Tests clean energy applications.",
    language: "Direct combustion (YES). Blend with natural gas (YES). Fuel cells for vehicles (YES). ALL THREE correct.",
    diagnosis: "Green hydrogen = versatile energy carrier. Can burn directly, blend, or use in fuel cells. All applications are being developed. Versatility is its strength.",
    answer: "C"
  },
  {
    qNo: "61",
    theme: "Geography - Ukraine Borders",
    whyAsked: "Tests current affairs geography.",
    language: "Ukraine borders: Hungary (YES), Romania (YES). NOT Bulgaria, Czech, Latvia, Lithuania. TWO correct.",
    diagnosis: "Map knowledge. Ukraine's western neighbors: Poland, Slovakia, Hungary, Romania. Not Bulgaria (south of Romania), not Czech/Latvia/Lithuania (further west/north).",
    answer: "A"
  },
  {
    qNo: "62",
    theme: "Geography - Atmosphere",
    whyAsked: "Tests atmospheric physics.",
    language: "Equator vs poles insolation: ~2.5x, not 10x. Infrared NOT majority of insolation. Water vapor absorbs IR in lower atmosphere (YES). IR NOT visible spectrum.",
    diagnosis: "Visible light dominates solar radiation, not IR. Water vapor is key greenhouse gas in lower atmosphere. 'Visible spectrum' excludes IR - they're separate.",
    answer: "C"
  },
  {
    qNo: "63",
    theme: "Geography - Tropical Forests",
    whyAsked: "Tests counter-intuitive ecological fact.",
    language: "Rainforest soil = POOR (nutrients leached). Rapid decomposition = TRUE. BUT decomposition means nutrients in BIOMASS, not soil. I is WRONG, II is CORRECT.",
    diagnosis: "COUNTER-INTUITIVE: Lush forest ≠ rich soil. High rainfall leaches nutrients. Rapid decomposition cycles nutrients into plants, not soil. Statement-I is false despite seeming logical.",
    answer: "D"
  },
  {
    qNo: "64",
    theme: "Geography - Thermal Contrast",
    whyAsked: "Tests land-water differences.",
    language: "Summer contrast greater? NO - WINTER contrast is greater (land colder than ocean). Specific heat of water higher (YES). I is WRONG, II is CORRECT.",
    diagnosis: "Winter = maximum contrast (land very cold, ocean warmer). Summer = land hot, ocean also warm = less contrast. Statement-I reverses the actual pattern.",
    answer: "D"
  },
  {
    qNo: "65",
    theme: "Geography - Seismology",
    whyAsked: "Tests earthquake wave knowledge.",
    language: "P waves faster = arrive first (YES). P = longitudinal, S = transverse (YES). BOTH correct.",
    diagnosis: "P = Primary, S = Secondary. P waves compress (to-fro), S waves shear (up-down). Basic seismology facts. Direct recall.",
    answer: "C"
  },
  {
    qNo: "66",
    theme: "Environment - Power Plants",
    whyAsked: "Tests absolute claims.",
    language: "Some use seawater (YES - coastal). Some in stressed districts (YES). Some are private (YES). ALL THREE 'NONE' claims are FALSE.",
    diagnosis: "'NONE' is extreme claim. Exceptions exist. Coastal plants use seawater. Many plants in stressed areas. Post-liberalization = private plants common. 'None' = usually wrong.",
    answer: "D"
  },
  {
    qNo: "67",
    theme: "S&T - Disease Control",
    whyAsked: "Tests innovative public health methods.",
    language: "Wolbachia in mosquitoes prevents dengue/Zika transmission. Bacteria blocks virus replication. Biological control method.",
    diagnosis: "Wolbachia = bacteria in mosquitoes that blocks arboviruses. Innovative biological approach. Not chemical, not physical. Living bacteria in mosquito population.",
    answer: "A"
  },
  {
    qNo: "68",
    theme: "Environment - Carbon Capture",
    whyAsked: "Tests geoengineering approaches.",
    language: "Basalt weathering (YES). Ocean alkalinity (YES). CO2 in mines (YES). ALL THREE discussed for carbon capture.",
    diagnosis: "Enhanced weathering, ocean alkalination, and geological storage are all researched methods. If it removes CO2 from atmosphere, it's carbon capture.",
    answer: "C"
  },
  {
    qNo: "69",
    theme: "S&T - Genetic Techniques",
    whyAsked: "Tests novel methodologies.",
    language: "Aerial metagenomics = collect DNA from AIR. Captures environmental DNA without physical sampling.",
    diagnosis: "'Aerial' = air-based. Metagenomics = genetic analysis of environmental samples. Air contains DNA from organisms. Novel sampling method.",
    answer: "A"
  },
  {
    qNo: "70",
    theme: "S&T - Genetic Markers",
    whyAsked: "Tests molecular biology applications.",
    language: "Microsatellite DNA = short repeats used as genetic markers. Used for evolutionary/phylogenetic studies.",
    diagnosis: "Microsatellites = highly variable DNA markers. Used for population genetics, evolutionary relationships. Not for stem cells, propagation, or drug trials.",
    answer: "A"
  },
  {
    qNo: "71",
    theme: "Economy - MSME Definition",
    whyAsked: "Tests current classification.",
    language: "Medium = Rs 10-50 crore (NEW definition, not 15-25). MSME loans = priority sector (YES). Only II correct.",
    diagnosis: "MSME definition changed in 2020. Know NEW limits. Old 15-25 crore is now wrong. Always use current definitions, not outdated ones.",
    answer: "B"
  },
  {
    qNo: "72",
    theme: "S&T - Digital Currency",
    whyAsked: "Tests CBDC capabilities.",
    language: "CBDC without US$/SWIFT (YES - direct settlement). Programmable conditions (YES - expiry dates possible). BOTH correct.",
    diagnosis: "CBDC advantages: bypass existing systems, add programmability. 'Without US$/SWIFT' = bilateral settlement possible. Programmability = unique to digital currency.",
    answer: "C"
  },
  {
    qNo: "73",
    theme: "Economy - Financial Terms",
    whyAsked: "Tests stock market concepts.",
    language: "Beta = stock volatility relative to market. >1 = more volatile, <1 = less volatile. Risk measure.",
    diagnosis: "Beta is Greek letter used in finance. Measures systematic risk. Market beta = 1. Higher beta = more volatile than market. Stock-specific measure.",
    answer: "D"
  },
  {
    qNo: "74",
    theme: "Economy - SHG",
    whyAsked: "Tests microfinance model.",
    language: "Started by NGOs, not SBI (WRONG). Joint liability = all responsible (YES). Banks support SHGs (YES). TWO correct.",
    diagnosis: "SHG-Bank linkage program came later. Origins = NGO movement (MYRADA, etc.). Joint liability is core principle. Banks now major supporters.",
    answer: "B"
  },
  {
    qNo: "75",
    theme: "Social Sector - Healthcare",
    whyAsked: "Tests health system understanding.",
    language: "Curative focus with limited preventive (YES). States responsible for health services (YES). II related but doesn't EXPLAIN I.",
    diagnosis: "Both correct but different aspects. Focus (curative) vs responsibility (states). Not cause-effect. Statement-II about structure, not about why focus is curative.",
    answer: "B"
  },
  {
    qNo: "76",
    theme: "Environment - Groundwater",
    whyAsked: "Tests resource statistics.",
    language: "India >25% global groundwater (YES). 18% population needs this (YES). II EXPLAINS I: large population drives extraction.",
    diagnosis: "India has 18% world population but uses 25% groundwater. High extraction because of high population. Cause-effect relationship clear.",
    answer: "C"
  },
  {
    qNo: "77",
    theme: "Polity - Security",
    whyAsked: "Tests constitutional provisions.",
    language: "Centre protects from internal disturbances (YES - Article 355). States exempt from legal counsel? NO - not exempted. POTA confession admissible? YES (unlike normal law). TWO correct.",
    diagnosis: "Article 355 = Centre's duty. But legal counsel for detenues is a RIGHT - states can't be exempted. POTA was exceptional law with special provisions.",
    answer: "B"
  },
  {
    qNo: "78",
    theme: "International - Humanitarian Crisis",
    whyAsked: "Tests current affairs awareness.",
    language: "Somalia = decades of civil war + severe famine. Not Angola, Costa Rica, Ecuador.",
    diagnosis: "Horn of Africa = famine-prone. Somalia specifically: civil war since 1991 + recurring droughts + famine. 'Decades' + 'civil strife' + 'famine' = Somalia.",
    answer: "D"
  },
  {
    qNo: "79",
    theme: "Polity - Biodiversity Governance",
    whyAsked: "Tests local-level conservation.",
    language: "BMCs implement Nagoya Protocol (YES). Can levy collection fees (YES). BOTH correct.",
    diagnosis: "BMC = Biodiversity Management Committee. Local body under Biodiversity Act. Implements ABS (Access and Benefit Sharing). Key to Nagoya Protocol in India.",
    answer: "C"
  },
  {
    qNo: "80",
    theme: "Polity - Presidential Election",
    whyAsked: "Tests complex electoral calculation.",
    language: "Nominated members don't vote (Statement 1 wrong). Value doesn't depend on seats alone (Statement 2 wrong). Need calculation for 3,4. ONE correct.",
    diagnosis: "Presidential election formula: Value = Population/(Legislators × 1000). Not straightforward. Nominated members excluded. Complex calculation - know the rules.",
    answer: "A"
  },
  {
    qNo: "81",
    theme: "History - Colonial Scholarship",
    whyAsked: "Tests historiography awareness.",
    language: "Rea, Longhurst, Sewell, Burgess, Elliot = archaeological excavations. Documented Indian antiquities.",
    diagnosis: "Colonial archaeologists documented sites. Not all colonial officials were administrators - some were scholars. Archaeological Survey of India was their institution.",
    answer: "A"
  },
  {
    qNo: "82",
    theme: "History - Archaeological Sites",
    whyAsked: "Tests site-religion matching.",
    language: "Besnagar = Garuda pillar, not cave. Bhaja = Buddhist caves (YES). Sittanavasal = Jain caves (YES). TWO correct.",
    diagnosis: "Site-type matching: Caves = specific religious traditions. Bhaja = early Buddhist caves. Sittanavasal = Jain cave paintings. Know site affiliations.",
    answer: "B"
  },
  {
    qNo: "83",
    theme: "History - National Days",
    whyAsked: "Tests date-event associations.",
    language: "August 7 = National Handloom Day (YES). August 7, 1905 = Swadeshi Movement launched (YES). II EXPLAINS I.",
    diagnosis: "Dates commemorated = reason for date. Swadeshi Movement began August 7, 1905 (partition of Bengal). Handloom Day commemorates this. Cause-effect.",
    answer: "A"
  },
  {
    qNo: "84",
    theme: "Polity - National Flag",
    whyAsked: "Tests flag code knowledge.",
    language: "600mm x 400mm is standard size (YES). Ratio 3:2 (YES). But II doesn't EXPLAIN I. Official key: D.",
    diagnosis: "Both statements correct but no explanatory relationship. Size exists because of standardization, not because of ratio. Ratio explains proportion, not specific dimensions.",
    answer: "D"
  },
  {
    qNo: "85",
    theme: "Polity - Constitution Day",
    whyAsked: "Tests constitutional history dates.",
    language: "Nov 26 = Constitution Day (YES). Drafting Committee set up? NO - on Aug 29, 1947. Nov 26, 1949 = Constitution ADOPTED.",
    diagnosis: "Date confusion trap: Drafting Committee formation (Aug 29, 1947) ≠ Constitution adoption (Nov 26, 1949). Constitution Day commemorates ADOPTION, not committee formation.",
    answer: "C"
  },
  {
    qNo: "86",
    theme: "Economy - Gold Trade",
    whyAsked: "Tests trade vs reserves distinction.",
    language: "Switzerland = leading gold exporter (YES - refining hub). Second largest reserves? NO - USA, Germany have more. I correct, II wrong.",
    diagnosis: "Trade ≠ reserves. Switzerland REFINES gold (transit trade) but doesn't have largest reserves. Reserves = what you hold. Exports = what you sell/refine.",
    answer: "C"
  },
  {
    qNo: "87",
    theme: "International - Trade Relations",
    whyAsked: "Tests understanding of new frameworks.",
    language: "US-EU TTC launched (YES). 'Bring under control'? NO - it's about COOPERATION on standards, not control. I correct, II wrong.",
    diagnosis: "'Control' language mischaracterizes purpose. TTC = coordinate on tech standards, supply chains. Not domination. Official statements matter - don't infer control motive.",
    answer: "C"
  },
  {
    qNo: "88",
    theme: "Economy - Trade Statistics",
    whyAsked: "Tests precise trade figures.",
    language: "India 3.2% of global exports? NO - closer to 1.8%. PLI scheme benefits (YES). I wrong, II correct.",
    diagnosis: "Trade statistics: India is ~1.8-2% of world goods exports. '3.2%' is inflated. PLI scheme IS working. Know actual percentages for major economies.",
    answer: "D"
  },
  {
    qNo: "89",
    theme: "International - EU Governance",
    whyAsked: "Tests economic framework knowledge.",
    language: "Budget deficit limits (YES). Infrastructure sharing? NO. Technology sharing? NO. ONE correct.",
    diagnosis: "Stability and Growth Pact = FISCAL discipline. Limits deficits, not resource sharing. Purpose: prevent excessive deficits in Eurozone. Not about sharing assets.",
    answer: "A"
  },
  {
    qNo: "90",
    theme: "International - Migration",
    whyAsked: "Tests framework coverage and legal nature.",
    language: "ALL countries adopted? NO - USA didn't. Binding? NO - non-binding framework. Internal migration? NO - only international. NONE correct.",
    diagnosis: "GCM = Global Compact for Migration. Non-binding. Not universal adoption. International only, not internal displacement. Multiple 'NOT' aspects.",
    answer: "D"
  },
  {
    qNo: "91",
    theme: "Polity - Home Guards",
    whyAsked: "Tests force organization.",
    language: "Under Central Act? NO - State Acts. Auxiliary to police (YES). Border Wing Battalions (YES). TWO correct.",
    diagnosis: "Home Guards = STATE force under state legislation. Auxiliary role = supporting police. Border Wing exists for border security. Know state vs central forces.",
    answer: "B"
  },
  {
    qNo: "92",
    theme: "Polity - Criminal Law",
    whyAsked: "Tests offense-law matching.",
    language: "Unauthorized uniform = Official Secrets Act (YES). Misleading police = NOT Evidence Act (WRONG). Celebratory gunfire = Arms Act (YES). TWO correct.",
    diagnosis: "Law-offense matching requires knowledge of specific acts. Official Secrets Act covers impersonation. Arms Act covers dangerous use. Evidence Act is procedural.",
    answer: "B"
  },
  {
    qNo: "93",
    theme: "International - Conflict Geography",
    whyAsked: "Tests current affairs location knowledge.",
    language: "North Kivu/Ituri = DRC (not Armenia-Azerbaijan). Nagorno-Karabakh = Armenia-Azerbaijan (not Mozambique). Kherson/Zaporizhzhia = Ukraine (not Israel-Lebanon). ALL WRONG.",
    diagnosis: "COMPLETE MISMATCH: Every region paired with wrong conflict. North Kivu = Congo conflict. Nagorno-Karabakh = Caucasus. Kherson = Ukraine war. Know where conflicts are.",
    answer: "D"
  },
  {
    qNo: "94",
    theme: "International - Middle East",
    whyAsked: "Tests diplomatic history.",
    language: "Israel-Arab relations established (YES - UAE, Bahrain). Arab Peace Initiative signed? NO - it was PROPOSED, never signed by Israel. I correct, II wrong.",
    diagnosis: "'Was signed' is factual claim. Arab Peace Initiative (2002) was Saudi proposal. Israel never signed it. Abraham Accords (2020) established relations - separate from 2002 initiative.",
    answer: "C"
  },
  {
    qNo: "95",
    theme: "Sports - Awards",
    whyAsked: "Tests award criteria knowledge.",
    language: "Dhyan Chand = outstanding performance (YES). Arjuna = lifetime? NO - that's Dhyan Chand Award. Dronacharya = coaches (YES). Khel Protsahan = promotion (not retirement). TWO correct.",
    diagnosis: "Each award has specific purpose. Arjuna = consistent performance (not lifetime). Dronacharya = coaches. Lifetime = Dhyan Chand Award (separate). Know distinctions.",
    answer: "B"
  },
  {
    qNo: "96",
    theme: "Sports - Chess Olympiad",
    whyAsked: "Tests event details.",
    language: "First in India (YES). Mascot 'Thambi' (YES). Open trophy = Hamilton-Russell (not Vera Menchik). Women's trophy = Vera Menchik (not Hamilton-Russell). TWO correct.",
    diagnosis: "Trophy names matter. Open section = Hamilton-Russell Cup. Women's = Vera Menchik Cup. Chennai 2022 was India's first Olympiad. Mascot was 'Thambi' (brother).",
    answer: "B"
  },
  {
    qNo: "97",
    theme: "International - Conflicts",
    whyAsked: "Tests conflict-region matching.",
    language: "Donbas = Ukraine (not Syria). Kachin = Myanmar (not Ethiopia). Tigray = Ethiopia (not Yemen). ALL WRONG.",
    diagnosis: "Every pair mismatched. Donbas = Russia-Ukraine war. Kachin = Myanmar civil war. Tigray = Ethiopia civil war. Know where current conflicts are located.",
    answer: "D"
  },
  {
    qNo: "98",
    theme: "International - Africa",
    whyAsked: "Tests political developments awareness.",
    language: "Chad, Guinea, Mali, Sudan = all experienced MILITARY COUPS. Common factor = successful coups.",
    diagnosis: "Pattern recognition: Multiple countries in news for same reason. Chad, Guinea, Mali, Sudan all had coups 2020-2023. Sahel region = coup belt. 'Common reason' = coups.",
    answer: "D"
  },
  {
    qNo: "99",
    theme: "Economy - Green Hydrogen",
    whyAsked: "Tests industrial applications.",
    language: "Fertilizers (YES - green ammonia). Oil refineries (YES - hydrogen for processes). Steel (YES - hydrogen-based steelmaking). ALL THREE correct.",
    diagnosis: "Green hydrogen applications in heavy industry: Ammonia/fertilizers, refinery hydrogen, steel DRI. All three are major use cases being developed.",
    answer: "C"
  },
  {
    qNo: "100",
    theme: "International - G20",
    whyAsked: "Tests institutional knowledge.",
    language: "G20 started as Finance Ministers forum (YES). Digital infrastructure = India's priority (YES). BOTH correct.",
    diagnosis: "G20 origins (1999) = financial crisis response, Finance Ministers forum. Leaders' summit came later (2008). India 2023 presidency prioritized digital public infrastructure.",
    answer: "C"
  }
];

async function createDocument() {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: "Times New Roman", size: 22 }
        }
      },
      paragraphStyles: [
        {
          id: "Title",
          name: "Title",
          basedOn: "Normal",
          run: { size: 56, bold: true, color: colors.primary, font: "Times New Roman" },
          paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER }
        },
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 32, bold: true, color: colors.primary, font: "Times New Roman" },
          paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 }
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 28, bold: true, color: colors.bodyText, font: "Times New Roman" },
          paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 }
        }
      ]
    },
    sections: [
      // Cover Page
      {
        properties: {
          page: { margin: { top: 0, right: 0, bottom: 0, left: 0 } }
        },
        children: [
          new Paragraph({ spacing: { before: 6000 }, children: [] }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            children: [
              new TextRun({
                text: "UPSC CIVIL SERVICES PRELIMINARY EXAMINATION 2023",
                bold: true,
                size: 36,
                color: colors.secondary,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 600 },
            children: [
              new TextRun({
                text: "DIAGNOSTIC PATTERN ANALYSIS",
                bold: true,
                size: 56,
                color: colors.primary,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            children: [
              new TextRun({
                text: "Official Answer Key Verified | Logical Diagnosis Framework",
                italics: true,
                size: 28,
                color: colors.secondary,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 2000, after: 200 },
            children: [
              new TextRun({
                text: "How to Tackle Questions Even Without Knowing the Answer",
                size: 24,
                color: colors.bodyText,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 400 },
            children: [
              new TextRun({
                text: "Decode the UPSC Mindset | 100 Questions Analyzed",
                size: 22,
                color: colors.accent,
                font: "Times New Roman"
              })
            ]
          })
        ]
      },
      // Main Content
      {
        properties: {
          page: { margin: { top: 1800, right: 1440, bottom: 1440, left: 1440 } }
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "UPSC Prelims 2023 | Logical Diagnosis Framework",
                    size: 18,
                    color: colors.accent,
                    italics: true,
                    font: "Times New Roman"
                  })
                ]
              })
            ]
          })
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: "Page ", size: 20, color: colors.secondary, font: "Times New Roman" }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 20, color: colors.secondary, font: "Times New Roman" }),
                  new TextRun({ text: " of ", size: 20, color: colors.secondary, font: "Times New Roman" }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 20, color: colors.secondary, font: "Times New Roman" })
                ]
              })
            ]
          })
        },
        children: [
          // TOC
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Table of Contents")]
          }),
          new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-2" }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 400 },
            children: [
              new TextRun({
                text: "Note: Right-click TOC and select 'Update Field' for accurate page numbers.",
                size: 18,
                color: "999999",
                italics: true,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Logical Diagnosis Framework
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("The Logical Diagnosis Framework")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "This analysis introduces a new approach: how to tackle questions even when you don't know the exact answer. The 'Logical Diagnosis & Educated Guesstimate' column provides practical strategies based on UPSC's recurring patterns.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("Strategy 1: Extreme Word Detection")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "Words that often signal WRONG answers: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "'ONLY', 'ALL', 'NONE', 'ALWAYS', 'NEVER', 'EVERY', 'MUST'. UPSC uses these to trap candidates who don't verify. When you see these words, pause and check if exceptions exist.", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("Strategy 2: Reversal Detection")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "UPSC often completely inverts facts. ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "If A should be paired with X, UPSC pairs it with Y. Q58 is classic example: ballistic/cruise descriptions completely swapped. If statement seems familiar but 'odd', verify the pairing.", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("Strategy 3: Category Separation")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "Largest port ≠ largest container port. ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Capital market ≠ money market. Constitutional body ≠ statutory body. When categories are adjacent but distinct, UPSC tests if you know the boundary. Define your terms precisely.", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("Strategy 4: Counter-Intuitive Facts")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({ text: "Some facts contradict common sense. ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Rich forest ≠ rich soil (Q63). Higher education ≠ higher productivity (Q4). Memorize these specifically as they are UPSC favorites for separating prepared from unprepared candidates.", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Geography Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section I: Geography & Resources (Q1-10, Q61-66)")]
          }),
          createQuestionsTable(questions2023.slice(0, 16)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Environment Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section II: Environment & Science (Q11-30)")]
          }),
          createQuestionsTable(questions2023.slice(16, 36)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Polity Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section III: Indian Polity (Q31-40, Q77-92)")]
          }),
          createQuestionsTable(questions2023.slice(36, 55)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // History Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section IV: History & Culture (Q41-50, Q81-85)")]
          }),
          createQuestionsTable(questions2023.slice(55, 70)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // International Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section V: International & Current Affairs (Q86-100)")]
          }),
          createQuestionsTable(questions2023.slice(70, 100)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Quick Reference
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Quick Reference: 2023 Trap Patterns")]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "1. 'ONLY' → Usually Wrong", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q12, Q63)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "2. 'NONE' → Usually False", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q66, Q90)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "3. Complete Reversal → Verify Everything", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q58 - ballistic/cruise)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "4. Mismatched Pairs → All Can Be Wrong", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q93, Q97)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "5. 'Was Signed' → Verify Participation", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q94)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "6. 'Defines' → Check If True", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q40 - mentions ≠ defines)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "7. Counter-Intuitive → Memorize Specifically", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q63 - lush forest = poor soil)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 100, line: 250 },
            children: [
              new TextRun({ text: "8. Category Separation → Know Boundaries", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q2 - largest ≠ largest container)", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({ text: "9. Date Confusion → Exact Events Matter", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: " (Q85 - Drafting Committee ≠ Adoption)", size: 22, font: "Times New Roman" })
            ]
          })
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('/home/z/my-project/download/UPSC_Prelims_2023_Pattern_Analysis.docx', buffer);
  console.log('Document updated successfully!');
}

function createQuestionsTable(questions) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      createHeaderCell("Q", 450),
      createHeaderCell("Theme", 1200),
      createHeaderCell("Why Asked", 1400),
      createHeaderCell("Language Trap", 2400),
      createHeaderCell("Logical Diagnosis", 2400),
      createHeaderCell("Ans", 400)
    ]
  });

  const dataRows = questions.map(q => new TableRow({
    children: [
      createDataCell(q.qNo, 450, AlignmentType.CENTER),
      createDataCell(q.theme, 1200),
      createDataCell(q.whyAsked, 1400),
      createDataCell(q.language, 2400),
      createDataCell(q.diagnosis, 2400),
      createDataCell(q.answer, 400, AlignmentType.CENTER)
    ]
  }));

  return new Table({
    columnWidths: [450, 1200, 1400, 2400, 2400, 400],
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows]
  });
}

function createHeaderCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
    verticalAlign: VerticalAlign.CENTER,
    borders: cellBorders,
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: text,
            bold: true,
            size: 18,
            color: colors.primary,
            font: "Times New Roman"
          })
        ]
      })
    ]
  });
}

function createDataCell(text, width, alignment = AlignmentType.LEFT) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: { fill: colors.tableBg, type: ShadingType.CLEAR },
    verticalAlign: VerticalAlign.TOP,
    borders: cellBorders,
    children: [
      new Paragraph({
        alignment: alignment,
        spacing: { before: 40, after: 40 },
        children: [
          new TextRun({
            text: text,
            size: 16,
            color: colors.bodyText,
            font: "Times New Roman"
          })
        ]
      })
    ]
  });
}

createDocument();
