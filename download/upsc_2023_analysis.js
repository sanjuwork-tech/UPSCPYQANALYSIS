import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, AlignmentType, PageNumber, BorderStyle, WidthType, ShadingType, VerticalAlign, HeadingLevel } from 'docx';
import fs from 'fs';

// Color scheme - Midnight Code (High-Contrast Slate & Silver)
const colors = {
  primary: "020617",      // Midnight Black
  body: "1E293B",         // Deep Slate Blue
  secondary: "64748B",    // Cool Blue-Gray
  accent: "94A3B8",       // Steady Silver
  tableBg: "F8FAFC",      // Glacial Blue-White
  headerBg: "E2E8F0"      // Slate 200
};

const tableBorder = { style: BorderStyle.SINGLE, size: 8, color: colors.accent };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Analysis data with corrected answers from official key
const analysisData = [
  { q: "1", theme: "International Finance - IMF Lending", whyAsked: "Decodes global crisis response mechanisms", languageTrap: "No trap - direct factual question", diagnosis: "Rapid Financing = IMF. World Bank = development loans. ADB = Asia focus. UN Environment = irrelevant. Pattern: 'Rapid' suggests emergency → IMF.", answer: "B" },
  { q: "2", theme: "Exchange Rate Economics", whyAsked: "Probes understanding of REER/NEER linkages", languageTrap: "TRAP: Statement 2 - 'improvement' reverses actual relationship", diagnosis: "NEER↑ = Rupee appreciates. REER↑ = Competitiveness FALLS (inverse). Eliminate options with 2. Pattern: 'Effective' = trade-weighted.", answer: "C" },
  { q: "3", theme: "RBI Monetary Policy Tools", whyAsked: "Tests practical application of policy instruments", languageTrap: "TRAP: Statement 1 reverses OMO logic - RBI SELLS securities to tighten", diagnosis: "RBI sells securities to absorb money (inflation control). Sells $ to support rupee. Eliminate options with 1. Pattern: 'Too high inflation' → contraction.", answer: "B" },
  { q: "4", theme: "G20 Debt Framework", whyAsked: "Links global governance with development economics", languageTrap: "No trap - both statements factually correct", diagnosis: "Common Framework = G20 + Paris Club for LIC debt. Pattern: G20 initiatives target developing nations. Both correct → option C.", answer: "C" },
  { q: "5", theme: "Inflation-Indexed Bonds", whyAsked: "Examines innovative debt instruments", languageTrap: "TRAP: Statement 3 - 'not taxable' is false; only capital gains indexed", diagnosis: "IIBs: lower coupon (govt benefit), inflation protection (investor benefit). Tax benefits are limited. Eliminate options with 3.", answer: "A" },
  { q: "6", theme: "E-Commerce FDI Regulations", whyAsked: "Tests regulatory framework awareness", languageTrap: "TRAP: Statement 1 - 'can sell own goods' is prohibited for foreign platforms", diagnosis: "FDI e-commerce: marketplace model only, no inventory. Ownership of sellers restricted. Both statements wrong → Neither 1 nor 2.", answer: "D" },
  { q: "7", theme: "Real vs Financial Sector", whyAsked: "Distinguishes productive from financial activities", languageTrap: "No trap - conceptual clarity question", diagnosis: "Real sector = actual production (farming, manufacturing). Banking/bonds = financial sector. Only 1 & 2 are real activities.", answer: "A" },
  { q: "8", theme: "Indirect Transfer Taxation", whyAsked: "Probes tax avoidance mechanisms", languageTrap: "No trap - definitional question", diagnosis: "Indirect transfer = foreign company shares derive value from Indian assets. Vodafone case precedent. Option D captures essence.", answer: "D" },
  { q: "9", theme: "Capital vs Revenue Expenditure", whyAsked: "Tests accounting fundamentals", languageTrap: "TRAP: Statement 2 - equity financing is NOT revenue expenditure", diagnosis: "New tech = capital. Both debt & equity financing = capital raising, not expenditure. Only Statement 1 correct.", answer: "A" },
  { q: "10", theme: "Government Borrowing Sources", whyAsked: "Links household savings to fiscal deficit", languageTrap: "No trap - both statements factually accurate", diagnosis: "Small savings = household → govt borrowing. Dated securities = major internal debt component. Both correct.", answer: "C" },
  { q: "11", theme: "Contempt of Courts Act", whyAsked: "Examines constitutional provisions on judiciary", languageTrap: "TRAP: Statement 3 - Constitution does NOT define civil/criminal contempt", diagnosis: "Sanyal Committee → 1971 Act. Constitution empowers contempt power. Definition in Act, not Constitution. Eliminate options with 3.", answer: "B" },
  { q: "12", theme: "Legal Profession Regulation", whyAsked: "Tests Bar Council functions awareness", languageTrap: "TRAP: Statement 1 - corporate lawyers ARE recognized as advocates if enrolled", diagnosis: "Bar Councils regulate legal education. Corporate lawyers can be advocates if enrolled. Only Statement 2 correct.", answer: "B" },
  { q: "13", theme: "Constitution Amendment Process", whyAsked: "Probes parliamentary procedures deeply", languageTrap: "TRAP: Statement 1 - President's prior recommendation NOT required for all amendments", diagnosis: "President MUST give assent (obligatory). No joint sitting for amendments. Special majority required. Statements 2 & 3 correct.", answer: "B" },
  { q: "14", theme: "Council of Ministers Structure", whyAsked: "Distinguishes constitutional from conventional provisions", languageTrap: "TRAP: Statement 1 - Constitution does NOT classify ministers into ranks", diagnosis: "Minister classification = parliamentary practice, not constitutional. 15% limit = 91st Amendment. Only Statement 2 correct.", answer: "B" },
  { q: "15", theme: "Lok Sabha Exclusive Powers", whyAsked: "Tests separation of powers understanding", languageTrap: "TRAP: Multiple items - only No-Confidence is exclusive to Lok Sabha", diagnosis: "Emergency ratification = both Houses. Impeachment = both Houses. Only No-Confidence Motion = Lok Sabha exclusive.", answer: "B" },
  { q: "16", theme: "Anti-Defection Law Provisions", whyAsked: "Examines 10th Schedule nuances", languageTrap: "TRAP: Statement 1 - nominated members CAN join party AFTER 6 months, not prohibited", diagnosis: "Nominated: join after 6 months allowed. No timeframe for presiding officer's decision. Only Statement 2 correct.", answer: "B" },
  { q: "17", theme: "Attorney General - Constitutional Position", whyAsked: "Tests constitutional office understanding", languageTrap: "TRAP: Statement 1 - 'only officers' is wrong; others can also participate", diagnosis: "AG NOT mentioned in Constitution as resigning when govt falls. AG not the only one participating in Parliament. Neither correct.", answer: "D" },
  { q: "18", theme: "Writ Jurisdiction", whyAsked: "Examines judicial review scope", languageTrap: "TRAP: Statement 2 - Mandamus CAN lie against government companies", diagnosis: "Mandamus: works against private body with public duty. Quo Warranto: any public-minded person can file. Statements 1 & 3 correct.", answer: "D" },
  { q: "19", theme: "Ayushman Bharat Digital Mission", whyAsked: "Tests flagship health scheme awareness", languageTrap: "TRAP: Statement 1 - 'must adopt' is too rigid; voluntary participation", diagnosis: "ABDM: aims for universal coverage, has portability. Participation not mandatory for hospitals. Only Statement 3 correct.", answer: "B" },
  { q: "20", theme: "Deputy Speaker - Parliamentary Practice", whyAsked: "Probes conventions vs rules distinction", languageTrap: "TRAP: Statement 2 - 'mandatory' opposition/ruling is convention, not requirement", diagnosis: "Speaker fixes date (correct). Same powers when presiding (correct). PM seconds motion (convention, not rule). 1 & 3 correct.", answer: "A" },
  { q: "21", theme: "Greenhouse Gas Emissions - Agriculture", whyAsked: "Links agriculture to climate science", languageTrap: "No trap - factual recall question", diagnosis: "Rice cultivation = flooded fields = anaerobic conditions = methane + nitrous oxide. Wheat/cotton/sugarcane = lower emissions.", answer: "B" },
  { q: "22", theme: "SRI Cultivation Method", whyAsked: "Tests sustainable agriculture practices", languageTrap: "No trap - all benefits are valid", diagnosis: "SRI: alternate wetting-drying = less seed, less methane, less electricity (pumps). All three benefits accrue.", answer: "D" },
  { q: "23", theme: "African Geography - Lake Drying", whyAsked: "Probes environmental change awareness", languageTrap: "No trap - geographical fact question", diagnosis: "Lake Faguibine (Mali) = dried up, turned desert. Lake Victoria = still exists. Lake Volta = man-made reservoir.", answer: "B" },
  { q: "24", theme: "Indian Geography - Canyon Formation", whyAsked: "Tests geomorphological knowledge", languageTrap: "No trap - factual recall question", diagnosis: "Gandikota = 'Grand Canyon of India'. Created by Pennar River eroding through Erramala hills.", answer: "C" },
  { q: "25", theme: "Himalayan Geography - Peaks", whyAsked: "Distinguishes Himalayan ranges", languageTrap: "TRAP: Pairs 1 & 3 have wrong locations", diagnosis: "Nanda Devi = Kumaon (correct). Namcha Barwa = NOT Garhwal (Arunachal). Nokrek = NOT Sikkim (Meghalaya). Only pair 2 correct.", answer: "B" },
  { q: "26", theme: "Regional Geography - Levant", whyAsked: "Tests geopolitical region awareness", languageTrap: "No trap - definitional question", diagnosis: "Levant = Eastern Mediterranean shores (Lebanon, Syria, Jordan, Israel, Palestine). Historical term for 'rising' (sunrise/land).", answer: "A" },
  { q: "27", theme: "Afghanistan's Borders", whyAsked: "Tests central Asian geopolitics", languageTrap: "TRAP: Statement 1 & 2 - Azerbaijan & Kyrgyzstan do NOT border Afghanistan", diagnosis: "Afghanistan borders: Turkmenistan, Uzbekistan, Tajikistan, Iran, Pakistan. No Azerbaijan or Kyrgyzstan. 3, 4, 5 correct.", answer: "C" },
  { q: "28", theme: "Monazite - Strategic Minerals", whyAsked: "Links geology to energy security", languageTrap: "TRAP: Statement 3 - 'entire coastal sands' is too sweeping", diagnosis: "Monazite: rare earth source + thorium. Not in entire coast (specific deposits). Only govt bodies can process. 1, 2, 4 correct.", answer: "B" },
  { q: "29", theme: "Astronomy - Summer Solstice", whyAsked: "Tests astronomical phenomena", languageTrap: "TRAP: Options split June into halves - precise date is June 21", diagnosis: "Longest day = Summer Solstice = June 20-22. June 21 is typical date. Falls in second half of June.", answer: "B" },
  { q: "30", theme: "Wetlands - Ramsar Sites", whyAsked: "Tests ecological site locations", languageTrap: "TRAP: Multiple incorrect pairings in options", diagnosis: "Hokera = J&K (not Punjab). Renuka = HP (correct). Rudrasagar = Tripura (correct). Sasthamkotta = Kerala (not TN). Two correct.", answer: "B" },
  { q: "31", theme: "Digital India Platforms", whyAsked: "Tests e-governance applications", languageTrap: "No trap - all are open-source based", diagnosis: "Aarogya Setu, CoWIN, DigiLocker, DIKSHA - all built on open-source. Govt pushing digital infrastructure.", answer: "D" },
  { q: "32", theme: "Web 3.0 Technology", whyAsked: "Probes emerging technology understanding", languageTrap: "No trap - all statements capture Web3 features", diagnosis: "Web3: user data control, blockchain-based, decentralized governance. All three statements correct.", answer: "D" },
  { q: "33", theme: "SaaS - Cloud Computing", whyAsked: "Tests IT service models", languageTrap: "No trap - all SaaS characteristics valid", diagnosis: "SaaS: customizable UI, mobile access, examples like Outlook/Hotmail. All statements correct.", answer: "D" },
  { q: "34", theme: "Military Technology - FOBS", whyAsked: "Examines strategic weapons concepts", languageTrap: "No trap - definitional question", diagnosis: "FOBS: missile placed in orbit, deorbits over target. Bypasses traditional detection. Cold War era concept revived.", answer: "C" },
  { q: "35", theme: "Quantum Computing - Qubit", whyAsked: "Tests emerging technology terminology", languageTrap: "No trap - direct association question", diagnosis: "Qubit = quantum bit = fundamental unit of quantum computing. Superposition of 0 and 1 states.", answer: "B" },
  { q: "36", theme: "Short-Range Communication Tech", whyAsked: "Distinguishes range-based technologies", languageTrap: "No trap - all three are short-range", diagnosis: "CCTV, RFID, WLAN - all short-range technologies. Bluetooth, NFC also in this category.", answer: "D" },
  { q: "37", theme: "Biofilms - Microbiology", whyAsked: "Tests applied microbiology concepts", languageTrap: "No trap - all statements about biofilms are correct", diagnosis: "Biofilms: form on implants, food surfaces, show antibiotic resistance. All three correct. Medical importance.", answer: "D" },
  { q: "38", theme: "Probiotics - Gut Health", whyAsked: "Links nutrition to microbiome science", languageTrap: "TRAP: Statement 2 - probiotics DO occur naturally in gut", diagnosis: "Probiotics: bacteria + yeast, help digest milk sugars (lactose). Naturally occur in gut. 1 & 3 correct.", answer: "C" },
  { q: "39", theme: "COVID-19 Vaccine Technologies", whyAsked: "Tests biotechnology application awareness", languageTrap: "TRAP: Statement 1 - Covishield uses viral vector, NOT mRNA", diagnosis: "Covishield = AstraZeneca = viral vector. Sputnik V = vector. Covaxin = inactivated virus. 2 & 3 correct.", answer: "B" },
  { q: "40", theme: "Solar Storm Effects", whyAsked: "Tests space weather impacts", languageTrap: "TRAP: Statement 2 & 5 - tsunamis and forest fires NOT caused by solar storms", diagnosis: "Solar storm effects: GPS failure, power grid damage, auroras, satellite orbit disturbance, radio disruption. 1, 3, 4, 6, 7 correct.", answer: "C" },
  { q: "41", theme: "Climate Monitoring Mechanisms", whyAsked: "Tests global climate governance awareness", languageTrap: "TRAP: Options mix different institutional structures", diagnosis: "Climate Action Tracker = research organization coalition. Not UN body. Independent assessment of pledges.", answer: "A" },
  { q: "42", theme: "Energy Efficiency Initiatives", whyAsked: "Links corporate sustainability to climate action", languageTrap: "TRAP: Statement 2 & 5 - IEA partnerships incorrect", diagnosis: "Climate Group = runs networks. EP100 = by Climate Group (not IEA). Indian companies members. 1, 3, 4 correct.", answer: "B" },
  { q: "43", theme: "Wetland Ecology Functions", whyAsked: "Tests ecosystem services understanding", languageTrap: "No trap - analogy requires kidney function match", diagnosis: "Kidney = filtration. Wetlands filter heavy metals & excess nutrients. 'Kidney of Earth' = water purification function.", answer: "D" },
  { q: "44", theme: "WHO Air Quality Standards", whyAsked: "Tests environmental health parameters", languageTrap: "TRAP: Statement 2 - highest ozone in CALM weather, not inclement", diagnosis: "PM2.5 limits: 15 (24-hr), 5 (annual). Ozone triggers asthma. PM10 enters blood. 1 & 4 correct.", answer: "B" },
  { q: "45", theme: "Gucchi Morel Mushroom", whyAsked: "Tests biodiversity and economy linkage", languageTrap: "TRAP: Statement 3 - NOT commercially cultivated", diagnosis: "Gucchi = morel mushroom = fungus. Grows wild in Himalayas. NOT cultivated commercially (wild harvest). 1 & 2 correct.", answer: "C" },
  { q: "46", theme: "PET Plastic Properties", whyAsked: "Tests material science applications", languageTrap: "TRAP: Statement 2 - NOT for ALL alcoholic beverages; 4 - incineration DOES emit GHGs", diagnosis: "PET: blends with wool/cotton, recyclable. Not for all alcohol. Incineration produces emissions. 1 & 3 correct.", answer: "A" },
  { q: "47", theme: "Species Identification - Birds", whyAsked: "Tests biodiversity awareness", languageTrap: "No trap - identify non-bird species", diagnosis: "Golden Mahseer = FISH (not bird). Indian Nightjar, Spoonbill, White Ibis = birds. 'Mahseer' suggests fish.", answer: "A" },
  { q: "48", theme: "Nitrogen-Fixing Plants", whyAsked: "Tests agricultural science fundamentals", languageTrap: "TRAP: Amaranth, Purslane, Spinach are NOT nitrogen-fixers", diagnosis: "Nitrogen-fixers: legumes (alfalfa, chickpea, clover). Non-legumes like amaranth, spinach don't fix N. 1, 3, 4 correct.", answer: "A" },
  { q: "49", theme: "Biorock Technology Application", whyAsked: "Tests marine restoration techniques", languageTrap: "No trap - specific application question", diagnosis: "Biorock = mineral accretion for coral reef restoration. Low-voltage electricity accelerates coral growth.", answer: "A" },
  { q: "50", theme: "Miyawaki Afforestation Method", whyAsked: "Tests urban ecology solutions", languageTrap: "No trap - definitional question", diagnosis: "Miyawaki = dense native forests in small urban spaces. Fast-growing, biodiversity-rich. Urban solution.", answer: "C" },
  { q: "51", theme: "Government of India Act 1919", whyAsked: "Tests colonial administration evolution", languageTrap: "TRAP: Must identify RESERVED subjects correctly", diagnosis: "Reserved = Justice, Land Revenue, Police (admin control). Transferred = Local self-govt, education, health. 1, 3, 4 correct.", answer: "C" },
  { q: "52", theme: "Medieval Indian Currency", whyAsked: "Tests economic history terminology", languageTrap: "No trap - historical term question", diagnosis: "Fanam = small gold/silver COIN in medieval South India. Used in Vijayanagara empire and successor states.", answer: "B" },
  { q: "53", theme: "Ghadar Party Freedom Fighters", whyAsked: "Tests revolutionary movement connections", languageTrap: "TRAP: Only Rash Behari Bose associated with Ghadar Party among options", diagnosis: "Ghadar Party = US-based. Rash Behari Bose = connected. Barindra & Jogesh = other movements. Only option D correct.", answer: "D" },
  { q: "54", theme: "Cripps Mission Proposals", whyAsked: "Tests understanding of constitutional history", languageTrap: "TRAP: Statement 1 - members ELECTED not nominated", diagnosis: "Cripps: elected members, provinces could opt out (separate agreement). Non-accession provision = Statement 2 correct only.", answer: "B" },
  { q: "55", theme: "Jaina Literature Texts", whyAsked: "Tests religious literature classification", languageTrap: "TRAP: Multiple texts mixed - must identify Jaina ones", diagnosis: "Parishishtaparvan & Trishashtilakshana Mahapurana = Jaina texts. Nettipakarana = Buddhist. Avadanashataka = Buddhist. 2 & 4 correct.", answer: "B" },
  { q: "56", theme: "Historical Scholars Identification", whyAsked: "Tests religious-philosophical traditions", languageTrap: "TRAP: Pairs 1 & 3 have wrong associations", diagnosis: "Aryadeva = BUDDHIST (not Jaina). Dignaga = Buddhist (correct). Nathamuni = Vaishnava (correct). Two correct pairs.", answer: "C" },
  { q: "57", theme: "Mongol Invasions of India", whyAsked: "Tests medieval military history", languageTrap: "TRAP: Statement 1 - first invasion during Iltutmish, not Jalal-ud-din Khalji", diagnosis: "First invasion = Iltutmish period. Alauddin Khalji faced siege (correct). Tughlaq lost territory (correct). 2 & 3 correct.", answer: "B" },
  { q: "58", theme: "Kulah-Daran Social Group", whyAsked: "Tests medieval social history terminology", languageTrap: "No trap - historical term question", diagnosis: "Kulah-Daran = 'cap-wearers' = SAYYIDS (descendants of Prophet). High social status in Delhi Sultanate.", answer: "D" },
  { q: "59", theme: "European Trading Companies", whyAsked: "Tests colonial trade history", languageTrap: "TRAP: Statement 1 - Dutch established on EAST coast granted by local rulers, not Gajapati specifically", diagnosis: "Dutch = Coromandel coast. Albuquerque captured Goa from Bijapur (correct). Madras from Vijayanagara (correct). 2 & 3 correct.", answer: "B" },
  { q: "60", theme: "Kautilya's Arthashastra - Slavery", whyAsked: "Tests ancient legal systems", languageTrap: "TRAP: All three statements appear in Arthashastra", diagnosis: "Slavery: judicial punishment (correct). Slave mother + master's child = freedom (correct). Child = master's status (correct). All correct.", answer: "B" },
  { q: "61", theme: "Capital Flight and Monetary Policy", whyAsked: "Tests international finance linkages", languageTrap: "TRAP: Statement 3 - devaluation INCREASES currency risk on ECBs", diagnosis: "Note: This question was DELETED by UPSC (marked X in official key). All statements have analytical complexity.", answer: "X" },
  { q: "62", theme: "Tea-Producing States", whyAsked: "Tests agricultural geography", languageTrap: "No trap - multiple states produce tea", diagnosis: "Tea states: Assam, West Bengal, Tamil Nadu, Kerala, HP, Tripura, Karnataka, Sikkim. All four listed produce tea.", answer: "D" },
  { q: "63", theme: "Credit Rating Agencies", whyAsked: "Tests financial sector regulation", languageTrap: "TRAP: Statement 1 - CRAs regulated by SEBI, not RBI", diagnosis: "RBI doesn't regulate CRAs - SEBI does. ICRA = public limited (correct). Brickwork = Indian (correct). 2 & 3 correct.", answer: "B" },
  { q: "64", theme: "Banks Board Bureau", whyAsked: "Tests banking sector reforms", languageTrap: "TRAP: Statement 1 - RBI Governor is NOT BBB Chairman", diagnosis: "BBB Chairman = NOT RBI Governor. Recommends PSB heads (correct). Helps with strategies (correct). 2 & 3 correct.", answer: "B" },
  { q: "65", theme: "Convertible Bonds Features", whyAsked: "Tests financial instrument structures", languageTrap: "No trap - both statements are correct features", diagnosis: "Convertible bonds: lower interest (equity option value). Indexation benefit from conversion option. Both correct.", answer: "C" },
  { q: "66", theme: "International Organizations Membership", whyAsked: "Tests India's global engagements", languageTrap: "No trap - all three memberships valid", diagnosis: "India member of: AIIB, MTCR, SCO. All three correct. Active multilateralism under 'Vishwaguru' policy.", answer: "D" },
  { q: "67", theme: "Vietnam Economy Analysis", whyAsked: "Tests comparative economic development", languageTrap: "TRAP: Statement 2 - Vietnam has ONE-PARTY system, not multi-party", diagnosis: "Vietnam: fast growth (correct), one-party rule (not multi-party), supply chain integration (correct), low costs (correct). 1, 3, 4 correct.", answer: "C" },
  { q: "68", theme: "Inflation Control Authority", whyAsked: "Tests monetary policy framework", languageTrap: "No trap - direct institutional question", diagnosis: "Price stability = RBI mandate under inflation targeting framework. 4% target with ±2% band. MPC mechanism.", answer: "D" },
  { q: "69", theme: "NFTs - Digital Assets", whyAsked: "Tests emerging digital economy concepts", languageTrap: "TRAP: Statement 3 - NFTs are NOT fungible, can't be traded at equivalency", diagnosis: "NFTs: digital representation (correct), unique blockchain tokens (correct). NOT fungible/tradable at equivalency. 1 & 2 correct.", answer: "A" },
  { q: "70", theme: "Reservoirs Location Mapping", whyAsked: "Tests geographical infrastructure awareness", languageTrap: "TRAP: Multiple wrong pairings - only Gandhi Sagar is correct", diagnosis: "Ghataprabha = Karnataka (not Telangana). Gandhi Sagar = MP (correct). Indira Sagar = MP (not AP). Maithon = Jharkhand (not Chhattisgarh). Three wrong.", answer: "C" },
  { q: "71", theme: "Industrial Statistics Authority", whyAsked: "Tests data compilation agencies", languageTrap: "No trap - institutional question", diagnosis: "Labour Bureau compiles industrial disputes data. CSO does broader economic stats. Labour Bureau = specific mandate.", answer: "C" },
  { q: "72", theme: "Coal Controller Functions", whyAsked: "Tests mineral administration", languageTrap: "TRAP: Statement 4 - CCO doesn't ensure delivery timeliness", diagnosis: "CCO: coal statistics source (correct), monitors captive blocks (correct), hears objections (correct). Delivery not in mandate. 1, 2, 3 correct.", answer: "A" },
  { q: "73", theme: "Fifth Schedule Implications", whyAsked: "Tests tribal area constitutional provisions", languageTrap: "No trap - impact assessment question", diagnosis: "Fifth Schedule = protects tribal land from transfer to non-tribals. Governor's special powers. Option A captures this.", answer: "A" },
  { q: "74", theme: "Urban Development Bodies", whyAsked: "Tests knowledge of urban institutions", languageTrap: "TRAP: Statement 1 - WHO is NOT a funder of India Sanitation Coalition", diagnosis: "India Sanitation Coalition: not WHO funded. NIUA = apex body under MoHUA (correct). Neither statement correct.", answer: "D" },
  { q: "75", theme: "Environmental Authorities", whyAsked: "Tests environmental governance structure", languageTrap: "No trap - statutory authority question", diagnosis: "Central Ground Water Authority = created under Environment Protection Act 1986. Others are different statutes.", answer: "C" },
  { q: "76", theme: "UN Credentials Committee", whyAsked: "Tests UN institutional mechanisms", languageTrap: "TRAP: Statements 1 & 2 - wrong parent body and meeting schedule", diagnosis: "Credentials Committee = General Assembly body (not Security Council). Meets annually (not March/June/Sept). Only Statement 3 correct.", answer: "A" },
  { q: "77", theme: "Polar Code - Maritime Safety", whyAsked: "Tests international maritime regulations", languageTrap: "No trap - definitional question", diagnosis: "Polar Code = IMO safety code for ships in polar waters. Environmental protection and crew safety standards.", answer: "A" },
  { q: "78", theme: "UN General Assembly Observers", whyAsked: "Tests UN participation mechanisms", languageTrap: "No trap - all three statements about observer status are correct", diagnosis: "UNGA can grant observer status to non-member states and IGOs. Observers can maintain missions at UN HQ. All correct.", answer: "D" },
  { q: "79", theme: "Tea Board Structure", whyAsked: "Tests commodity board knowledge", languageTrap: "TRAP: Statements 2 & 3 - wrong ministry and headquarters location", diagnosis: "Tea Board = statutory body (correct). Under Commerce Ministry (not Agriculture). HQ in Kolkata (not Bengaluru). Dubai/Moscow offices (correct). 1 & 4 correct.", answer: "D" },
  { q: "80", theme: "Greenwashing Definition", whyAsked: "Tests environmental economics terminology", languageTrap: "No trap - definitional question", diagnosis: "Greenwashing = false/misleading claims about environmental credentials. Marketing deception about eco-friendliness.", answer: "A" },
  { q: "81", theme: "Cloud Types and Climate Effects", whyAsked: "Tests atmospheric science fundamentals", languageTrap: "TRAP: Both statements reverse actual effects", diagnosis: "High clouds = WARMING (trap heat, not reflect). Low clouds = COOLING (reflect solar). Both statements wrong. Neither 1 nor 2.", answer: "D" },
  { q: "82", theme: "African Refugee Settlements", whyAsked: "Tests humanitarian geography", languageTrap: "TRAP: Statement 1 - Bidibidi is in UGANDA, not Kenya", diagnosis: "Bidibidi = Uganda (not Kenya). South Sudan refugees in Bidibidi (correct). Somalia refugees in Dadaab, Kenya (correct). 2 & 3 correct.", answer: "C" },
  { q: "83", theme: "Organization of Turkic States", whyAsked: "Tests regional grouping membership", languageTrap: "TRAP: Must identify actual Turkic state members", diagnosis: "Turkic States members: Azerbaijan, Uzbekistan, Kazakhstan, Kyrgyzstan, Turkey. NOT Armenia, Croatia, Romania. 2 & 5 correct.", answer: "C" },
  { q: "84", theme: "Solar Energy Projects", whyAsked: "Tests renewable energy infrastructure", languageTrap: "TRAP: Statement 1 - largest solar park debate; Statement 3 - largest floating project not in Goa", diagnosis: "Kerala airport = fully solar powered (correct). Gujarat/Rajasthan debate on largest park. Floating solar in other states. Only Statement 2 correct.", answer: "B" },
  { q: "85", theme: "UNCLOS Maritime Zones", whyAsked: "Tests international law of the sea", languageTrap: "No trap - all three provisions are correct under UNCLOS", diagnosis: "UNCLOS: 12 nautical miles territorial sea, innocent passage, 200 nm EEZ. All three statements reflect convention provisions.", answer: "D" },
  { q: "86", theme: "Senkaku Islands Dispute", whyAsked: "Tests geopolitical hotspots awareness", languageTrap: "No trap - dispute identification question", diagnosis: "Senkaku = China vs Japan dispute in East China Sea. Not artificial islands. Sovereignty contested.", answer: "B" },
  { q: "87", theme: "Countries in News 2022", whyAsked: "Tests current affairs linkage", languageTrap: "TRAP: Statement 1 - China base in Chad is incorrect", diagnosis: "Chad: not Chinese base. Guinea: military suspension (correct). Lebanon: economic crisis (correct). Tunisia: President suspended Parliament (correct). 2, 3, 4 correct.", answer: "C" },
  { q: "88", theme: "Geographical Regions", whyAsked: "Tests regional geography mapping", languageTrap: "TRAP: Pairs 3 & 4 have wrong country associations", diagnosis: "Anatolia = Turkey (correct). Amhara = Ethiopia (correct). Cabo Delgado = Mozambique (not Spain). Catalonia = Spain (not Italy). Two correct.", answer: "B" },
  { q: "89", theme: "Wildlife Protection Laws", whyAsked: "Tests environmental jurisprudence", languageTrap: "TRAP: Statement 1 - wild animals are NOT sole government property in all cases", diagnosis: "Wild animals = government property (complex). Equal protection (correct). Killing for danger = grounds exist but process required. Statement 2 correct.", answer: "B" },
  { q: "90", theme: "Fungus-Cultivating Organisms", whyAsked: "Tests ecological relationships", languageTrap: "No trap - biological fact question", diagnosis: "Ants (leaf-cutter ants) cultivate fungi for food. Unique agricultural behavior in insects. Attine ants specifically.", answer: "A" },
  { q: "91", theme: "Ashokan Edicts Locations", whyAsked: "Tests Mauryan historical geography", languageTrap: "TRAP: Pairs 3 & 4 have wrong state locations", diagnosis: "Dhauli = Odisha (correct). Erragudi = Andhra Pradesh (correct). Jaugada = Odisha (not MP). Kalsi = Uttarakhand (not Karnataka). Two correct.", answer: "B" },
  { q: "92", theme: "Medieval Dynasty-Ruler Matching", whyAsked: "Tests historical chronology", languageTrap: "TRAP: Pairs 2 & 4 have wrong dynastic associations", diagnosis: "Nannuka = Chandela (correct). Jayashakti = Chandela (not Paramara). Nagabhata II = Gurjara-Pratihara (correct). Bhoja = Paramara (not Rashtrakuta). Two correct.", answer: "B" },
  { q: "93", theme: "Sangam Literature Features", whyAsked: "Tests ancient Tamil literature understanding", languageTrap: "TRAP: Options 1, 3, 4 are factually wrong about Sangam literature", diagnosis: "Sangam poems DO have material culture references. Varna known to poets (correct). Warrior ethic present. Magical forces accepted.", answer: "B" },
  { q: "94", theme: "Yogavasistha Translation", whyAsked: "Tests medieval translation movements", languageTrap: "No trap - historical fact question", diagnosis: "Yogavasistha translated to Persian during AKBAR's reign. Part of translation bureau (Maktab Khana). Nizamuddin Panipati was translator.", answer: "A" },
  { q: "95", theme: "Ramanuja's Philosophy", whyAsked: "Tests Bhakti movement teachings", languageTrap: "TRAP: Options mix different philosophical schools' teachings", diagnosis: "Ramanuja = Vishishtadvaita. Best means = DEVOTION (Prapatti). Not Vedas alone, not logic, not meditation alone. Option A correct.", answer: "A" },
  { q: "96", theme: "Somnath Temple History", whyAsked: "Tests medieval temple history", languageTrap: "TRAP: Statement 2 - Al-Biruni described Somnath", diagnosis: "Somnath = Jyotirlinga (correct). Al-Biruni described it (correct). Pran Pratishtha by President Radhakrishnan (correct). All three correct.", answer: "A" },
  { q: "97", theme: "B cells and T cells Functions", whyAsked: "Tests immunology basics", languageTrap: "No trap - fundamental biology question", diagnosis: "B cells & T cells = protect against PATHOGEN-caused diseases. Core immune function. Not allergens, not pain relief, not immunosuppression.", answer: "D" },
  { q: "98", theme: "Nanoparticles - Properties and Uses", whyAsked: "Tests nanotechnology applications", languageTrap: "TRAP: Statement 1 - nanoparticles DO exist naturally in nature", diagnosis: "Nanoparticles exist naturally (volcanoes, sea spray). Used in cosmetics (correct). Some unsafe in environment (correct). 2 & 3 correct.", answer: "D" },
  { q: "99", theme: "DNA Barcoding Applications", whyAsked: "Tests biotechnology tools", languageTrap: "TRAP: Statement 1 - DNA barcoding does NOT assess age", diagnosis: "DNA barcoding: distinguishes similar species (correct), identifies processed food contents (correct). Cannot assess age. 2 & 3 correct.", answer: "D" },
  { q: "100", theme: "Acid Rain Causes", whyAsked: "Tests environmental chemistry", languageTrap: "TRAP: Multiple gases listed - must identify acid-forming ones", diagnosis: "Acid rain: Nitrogen oxides (NOx) and Sulfur dioxide (SO2). CO, Ozone don't cause acid rain. 2 & 4 only.", answer: "B" }
];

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
        paragraph: { spacing: { before: 360, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: colors.body, font: "Times New Roman" },
        paragraph: { spacing: { before: 240, after: 180 }, outlineLevel: 1 } }
    ]
  },
  sections: [{
    properties: {
      page: { margin: { top: 1440, right: 1080, bottom: 1440, left: 1080 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({ 
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "UPSC Prelims 2023 Pattern Analysis", italics: true, color: colors.secondary, size: 18 })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ 
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Page ", size: 18 }), new TextRun({ children: [PageNumber.CURRENT], size: 18 }), new TextRun({ text: " of ", size: 18 }), new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18 })]
      })] })
    },
    children: [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("UPSC Prelims 2023")] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 },
        children: [new TextRun({ text: "Strategic Pattern Analysis & Diagnostic Framework", size: 28, color: colors.body })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 360 },
        children: [new TextRun({ text: "Official Answer Key Verified Edition", size: 22, color: colors.secondary, italics: true })] }),
      
      // Introduction
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Analysis Methodology")] }),
      new Paragraph({ spacing: { after: 200 }, indent: { firstLine: 480 },
        children: [new TextRun("This document provides a comprehensive analysis of UPSC Prelims 2023 questions with answers verified against the official UPSC answer key. The analysis focuses on decoding question patterns, identifying language traps, and providing logical diagnosis techniques for educated guesses when subject knowledge is limited.")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Column Descriptions")] }),
      new Paragraph({ spacing: { after: 100 }, indent: { left: 360 },
        children: [new TextRun({ text: "Theme/Topic: ", bold: true }), new TextRun("Subject area and specific concept tested")] }),
      new Paragraph({ spacing: { after: 100 }, indent: { left: 360 },
        children: [new TextRun({ text: "Why UPSC Asked: ", bold: true }), new TextRun("Strategic intent behind the question")] }),
      new Paragraph({ spacing: { after: 100 }, indent: { left: 360 },
        children: [new TextRun({ text: "Language Trap: ", bold: true }), new TextRun("Specific wording designed to mislead")] }),
      new Paragraph({ spacing: { after: 100 }, indent: { left: 360 },
        children: [new TextRun({ text: "Logical Diagnosis: ", bold: true }), new TextRun("How to tackle with minimal knowledge using patterns")] }),
      new Paragraph({ spacing: { after: 360 }, indent: { left: 360 },
        children: [new TextRun({ text: "Answer: ", bold: true }), new TextRun("Verified against official UPSC key (X = deleted question)")] }),

      // Create tables - split into batches for readability
      ...createAnalysisTables()
    ]
  }]
});

function createAnalysisTables() {
  const tables = [];
  const batchSize = 25;
  
  for (let i = 0; i < analysisData.length; i += batchSize) {
    const batch = analysisData.slice(i, i + batchSize);
    const batchNum = Math.floor(i / batchSize) + 1;
    const endQ = Math.min(i + batchSize, analysisData.length);
    
    // Section header
    tables.push(new Paragraph({ 
      heading: HeadingLevel.HEADING_2, 
      spacing: { before: 480 },
      children: [new TextRun(`Questions ${i + 1} - ${endQ}`)] 
    }));
    
    // Table
    const tableRows = [
      // Header row
      new TableRow({
        tableHeader: true,
        children: [
          createHeaderCell("Q.No", 600),
          createHeaderCell("Theme/Topic", 1800),
          createHeaderCell("Why UPSC Asked", 1600),
          createHeaderCell("Language Trap", 2000),
          createHeaderCell("Logical Diagnosis & Educated Guesstimate", 2600),
          createHeaderCell("Ans", 500)
        ]
      })
    ];
    
    // Data rows
    batch.forEach((item, idx) => {
      tableRows.push(new TableRow({
        children: [
          createDataCell(item.q, 600, idx % 2 === 0),
          createDataCell(item.theme, 1800, idx % 2 === 0),
          createDataCell(item.whyAsked, 1600, idx % 2 === 0),
          createDataCell(item.languageTrap, 2000, idx % 2 === 0),
          createDataCell(item.diagnosis, 2600, idx % 2 === 0),
          createDataCell(item.answer, 500, idx % 2 === 0, true)
        ]
      }));
    });
    
    tables.push(new Table({
      columnWidths: [600, 1800, 1600, 2000, 2600, 500],
      rows: tableRows,
      margins: { top: 80, bottom: 80, left: 100, right: 100 }
    }));
    
    // Caption
    tables.push(new Paragraph({ 
      alignment: AlignmentType.CENTER, 
      spacing: { before: 120, after: 240 },
      children: [new TextRun({ text: `Table ${batchNum}: Analysis of Questions ${i + 1}-${endQ}`, size: 18, italics: true, color: colors.secondary })] 
    }));
  }
  
  return tables;
}

function createHeaderCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: cellBorders,
    shading: { fill: colors.headerBg, type: ShadingType.CLEAR },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ 
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text, bold: true, size: 20, color: colors.primary })]
    })]
  });
}

function createDataCell(text, width, isShaded, isAnswer = false) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: cellBorders,
    shading: isShaded ? { fill: colors.tableBg, type: ShadingType.CLEAR } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({ 
      alignment: isAnswer ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: [new TextRun({ 
        text, 
        size: 18, 
        bold: isAnswer,
        color: text === "X" ? "DC2626" : (isAnswer ? colors.primary : colors.body)
      })]
    })]
  });
}

// Generate and save
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/z/my-project/download/UPSC_Prelims_2023_Pattern_Analysis.docx", buffer);
  console.log("Document saved successfully!");
});
