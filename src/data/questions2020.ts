// UPSC Prelims 2020 PYQ Analysis - 98 Valid Questions (Q.27 & Q.52 Dropped)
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

export const questions2020: Question[] = [
  // POLITY (Questions 1-5, 11-20, 77-81)
  {
    q: 1,
    theme: "Aadhaar - Data Protection",
    whyAsked: "Examines constitutional limits on personal data usage by state",
    language: "'Cannot be stored for more than three months' – look for specific time limits in law; 'State cannot enter into contract' – absolute prohibition or conditional?",
    diagnosis: "Metadata storage limit is 5 YEARS (not 3 months) → S1 WRONG. State CANNOT contract with private corporations for Aadhaar sharing → S2 CORRECT. Aadhaar NOT mandatory for insurance → S3 WRONG. Aadhaar mandatory for schemes funded from Consolidated Fund → S4 CORRECT. Statements 2 and 4 correct.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 2,
    theme: "Parliament - Rajya Sabha Powers",
    whyAsked: "Distinguishes exclusive Lok Sabha powers from shared parliamentary powers",
    language: "Equal powers = both houses have same role; eliminate options where one house dominates",
    diagnosis: "New All India Services = Rajya Sabha passes resolution (special power, not equal). Constitutional amendment = BOTH houses must pass with special majority → EQUAL power. Government removal = ONLY Lok Sabha (no-confidence motion). Cut motions = ONLY Lok Sabha (money matters). Only constitutional amendment shows equal power.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 3,
    theme: "MPLADS - MP Development Funds",
    whyAsked: "Explores parliamentary constituency development mechanisms",
    language: "'Must benefit SC/ST' – check for mandatory provisions; 'sanctioned yearly' vs 'carried forward' – verify fund continuity rules",
    diagnosis: "Durable assets required → S1 CORRECT. SC/ST benefit is RECOMMENDED, not mandatory → S2 WRONG. Funds CAN be carried forward (not lapsed) → S3 WRONG. 10% inspection mandatory → S4 CORRECT. Statements 1 and 4 correct.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 4,
    theme: "Fundamental Rights - Untouchability",
    whyAsked: "Links constitutional provisions to social discrimination remedies",
    language: "Untouchability = discrimination based on caste = violates equality principle; identify which right category addresses discrimination",
    diagnosis: "Untouchability is a form of DISCRIMINATION based on caste. Article 17 (Abolition of Untouchability) falls under RIGHT TO EQUALITY (Articles 14-18). Not Exploitation (A), Freedom (B), or Constitutional Remedies (C).",
    ans: "D",
    subject: "polity"
  },
  {
    q: 5,
    theme: "DPSP - Separation of Powers",
    whyAsked: "Identifies constitutional directive for judicial independence",
    language: "Separation of judiciary from executive = which part of Constitution mandates this? Not Preamble, not Schedule – check Directive Principles",
    diagnosis: "Article 50 (DPSP) directs State to SEPARATE JUDICIARY FROM EXECUTIVE. This is a DIRECTIVE PRINCIPLE OF STATE POLICY, not Preamble (A), Seventh Schedule (C), or convention (D). Key: DPSP Article 50.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 6,
    theme: "Budget Documents - Macro Economic Framework",
    whyAsked: "Clarifies fiscal accountability mechanisms in parliamentary democracy",
    language: "'Macro Economic Framework Statement' = fiscal document; is it constitutional requirement or statutory mandate? Check FRBM Act provisions",
    diagnosis: "The Macro Economic Framework Statement is mandated by FISCAL RESPONSIBILITY AND BUDGET MANAGEMENT ACT, 2003. Not constitutional articles (B, C) or convention (A). FRBM Act requires government to present fiscal policy statements including Medium Term Fiscal Policy Statement and Macro Economic Framework Statement.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 7,
    theme: "Constitutional Government - Core Concept",
    whyAsked: "Probes fundamental constitutional philosophy",
    language: "Constitutional government = government bound by Constitution; what is the ESSENTIAL characteristic? Look for limitation on power",
    diagnosis: "Constitutional government = LIMITED GOVERNMENT where powers are defined and restricted by constitution. Not government by legislature (A), not popular government (B), not multi-party (C). The core principle is that government authority is LIMITED by constitutional provisions – no organ can act beyond defined powers.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 8,
    theme: "Human Rights - Constitutional Provisions",
    whyAsked: "Links Indian Constitution to international human rights framework",
    language: "UDHR (1948) = Universal Declaration of Human Rights; which Indian constitutional parts align with its principles?",
    diagnosis: "Preamble = Justice, Liberty, Equality reflect UDHR principles → CORRECT. DPSP = social, economic rights mirror UDHR economic/social rights → CORRECT. Fundamental Duties = Article 51A parallels UDHR duties → CORRECT. ALL THREE reflect UDHR principles. Indian Constitution drew inspiration from UDHR.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 9,
    theme: "Legal Aid - Eligibility Criteria",
    whyAsked: "Examines legal services accessibility provisions",
    language: "Free legal services = who qualifies? Check income thresholds and category-based eligibility under Legal Services Authorities Act",
    diagnosis: "Income less than ₹1 lakh = eligible if NOT in higher income bracket → varies by state. TRANSGENDER with income less than ₹2 lakh = SPECIFICALLY eligible under 2018 amendment → CORRECT. OBC with ₹3 lakh = NOT a specific category – income ceiling varies, OBC alone not criteria → WRONG. Senior Citizens = eligible but with income ceiling, not ALL → WRONG. Only statement 2 is definitively correct.",
    ans: "A",
    subject: "polity"
  },
  {
    q: 10,
    theme: "International Agreements - Subject Matching",
    whyAsked: "Maps global frameworks and their focus areas",
    language: "Match agreements to subjects – verify each pair by identifying the actual purpose of each international arrangement",
    diagnosis: "Alma-Ata Declaration (1978) = PRIMARY HEALTHCARE for all → Pair 1 CORRECT. Hague Convention = International private law, child abduction, NOT biological weapons → Pair 2 WRONG. Talanoa Dialogue = Climate change facilitative dialogue → Pair 3 CORRECT. Under2 Coalition = Subnational climate action, NOT child rights → Pair 4 WRONG. Pairs 1 and 3 correct.",
    ans: "C",
    subject: "polity"
  },
  {
    q: 11,
    theme: "Parliamentary System",
    whyAsked: "Distinguishes parliamentary from presidential systems",
    language: "'Responsible to Parliament' = can be removed by Parliament; this is the defining feature of parliamentary democracy",
    diagnosis: "All parties in government (A) = coalition concept, not definition. RESPONSIBLE TO PARLIAMENT AND REMOVABLE BY IT = core parliamentary feature → CORRECT. Elected by people (C) = both systems. Fixed term (D) = presidential feature. Key: executive accountability to legislature.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 12,
    theme: "Welfare State - Constitutional Ideal",
    whyAsked: "Links constitutional provisions to state's social obligations",
    language: "Welfare state = state's duty to provide for citizens' welfare; which part embodies this philosophy?",
    diagnosis: "DIRECTIVE PRINCIPLES OF STATE POLICY (Part IV) declare the ideal of Welfare State – state's obligation to secure social order for promotion of welfare. Not Fundamental Rights (limits on state), Preamble (objectives), or Seventh Schedule (division of powers).",
    ans: "A",
    subject: "polity"
  },
  {
    q: 13,
    theme: "Basic Structure Doctrine",
    whyAsked: "Distinguishes judicial interpretation from constitutional text",
    language: "'Constitution defines basic structure' – basic structure is JUDICIAL DOCTRINE, not textual definition; check what's actually in the document vs court rulings",
    diagnosis: "Basic structure is NOT DEFINED in Constitution – it's a JUDICIAL DOCTRINE from Kesavananda Bharati → S1 WRONG. Constitution DOES provide for judicial review (Articles 13, 32, 226) → S2 CORRECT. Only statement 2 correct.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 14,
    theme: "Political Philosophy - Gandhism vs Marxism",
    whyAsked: "Identifies philosophical convergence between different ideologies",
    language: "Gandhism = non-violence, trusteeship; Marxism = class struggle, state ownership; find the common ground despite differences",
    diagnosis: "Stateless society = common goal. Gandhi's Ram Rajya/Moral State and Marx's Communist society both envision STATELESS SOCIETY as final goal → CORRECT. Class struggle (B) = only Marxism. Abolition of private property (C) = Marxism only. Economic determinism (D) = Marxism only.",
    ans: "A",
    subject: "polity"
  },
  {
    q: 15,
    theme: "Bureaucracy - Role in Democracy",
    whyAsked: "Clarifies the administrative function in democratic governance",
    language: "Bureaucracy = permanent executive; what is its PRIMARY role in the democratic setup?",
    diagnosis: "Widening democracy (A) = political function. Strengthening federalism (B) = constitutional function. Political stability (C) = not primary role. IMPLEMENTATION OF PUBLIC POLICY = core bureaucratic function → CORRECT. Bureaucracy executes policies made by political executive.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 16,
    theme: "Preamble - Legal Status",
    whyAsked: "Examines Preamble's position in constitutional hierarchy",
    language: "Part of Constitution vs legal effect – can Preamble be amended? Can it be enforced independently?",
    diagnosis: "Preamble IS part of Constitution (amended once in 1976) → NOT (B). Has legal effect BUT NOT independently – derives from other provisions → NOT (C). Is part but NO independent legal effect → CORRECT. Key: Preamble derives meaning from enacting provisions.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 17,
    theme: "IMF - Reserve Tranche",
    whyAsked: "Decodes international financial mechanisms",
    language: "Gold Tranche/Reserve Tranche = IMF terminology; what does 'tranche' mean in financial context?",
    diagnosis: "Reserve Tranche = CREDIT SYSTEM GRANTED BY IMF TO ITS MEMBERS. Member can draw this amount (25% of quota) without conditionality. Not World Bank loan (A), not central bank operation (B), not WTO credit (C). Key: IMF's automatic drawing right.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 18,
    theme: "DPSP - Enforceability",
    whyAsked: "Distinguishes Fundamental Rights from Directive Principles",
    language: "Part IV = Directive Principles; check whether courts can enforce them vs whether they guide law-making",
    diagnosis: "NOT enforceable by courts → S1 WRONG. NOT enforceable by any court → S2 CORRECT. Principles influence law-making → S3 CORRECT. DPSP are guidelines for governance, not justiciable rights. Statements 2 and 3 correct.",
    ans: "D",
    subject: "polity"
  },
  {
    q: 19,
    theme: "Constitutional Provisions - Ministers",
    whyAsked: "Explores constitutional loopholes and election law",
    language: "'Eligible to vote' vs 'member of legislature' – can non-legislators become ministers? 'Permanently disqualified' – check RPA provisions",
    diagnosis: "Non-legislature member can be minister for 6 MONTHS → S1 CORRECT. Disqualification is NOT permanent – 6 years after release for heinous crimes → S2 WRONG. Only statement 1 correct.",
    ans: "A",
    subject: "polity"
  },
  {
    q: 20,
    theme: "Parliament Sessions",
    whyAsked: "Clarifies constitutional provisions on parliamentary sittings",
    language: "'Three sessions' – is this mandatory or conventional? 'Minimum days' – is there a constitutional requirement?",
    diagnosis: "President can summon at any place → S1 CORRECT. Constitution mentions sessions but doesn't MANDATE three → S2 WRONG (convention, not mandate). NO minimum days prescribed in Constitution → S3 CORRECT. Statements 1 and 3 correct.",
    ans: "C",
    subject: "polity"
  },
  {
    q: 77,
    theme: "Rural Infrastructure - Sustainable Materials",
    whyAsked: "Promotes environmentally sustainable construction practices",
    language: "Sustainable = low carbon footprint; check which materials/practices are eco-friendly vs conventional polluting methods",
    diagnosis: "Copper slag (1) = industrial waste, not eco-friendly. COLD MIX ASPHALT (2) = lower energy, eco-friendly → CORRECT. GEOTEXTILES (3) = sustainable → CORRECT. Hot mix asphalt (4) = high energy. Portland cement (5) = high carbon. Items 2, 3 are sustainable.",
    ans: "B",
    subject: "polity"
  },
  {
    q: 78,
    theme: "Coal - Environmental Impact",
    whyAsked: "Examines pollution from thermal power generation",
    language: "Coal ash composition and emissions – heavy metals, sulfur, nitrogen compounds; verify each against actual coal composition",
    diagnosis: "Coal ash DOES contain arsenic, lead, mercury → S1 CORRECT. Coal plants release SO2 and NOx → S2 CORRECT. Indian coal has HIGH ash content (30-45%) → S3 CORRECT. All three statements correct.",
    ans: "D",
    subject: "polity"
  },
  // HISTORY (Questions 21-36)
  {
    q: 21,
    theme: "Medieval India - Administrative Terms",
    whyAsked: "Decodes Mughal administrative vocabulary",
    language: "Match terms with their functions – Aurang (treasury), Banian (agent), Mirasidar (revenue)",
    diagnosis: "Aurang = treasury in-charge → S1 WRONG (not Aurang). BANIAN = East India Company's Indian agent → CORRECT. MIRASIDAR = designated revenue payer to state → CORRECT. Pairs 2 and 3 correctly matched.",
    ans: "B",
    subject: "history"
  },
  {
    q: 22,
    theme: "Buddhism - Sects and Schools",
    whyAsked: "Distinguishes different Buddhist philosophical traditions",
    language: "Sthaviravadin, Lokottaravadin, Mahasanghika – trace the lineage and relationships between Buddhist schools",
    diagnosis: "Sthaviravadins belong to HINAYANA (Theravada), NOT Mahayana → S1 WRONG. Lokottaravadin was offshoot of MAHASANGHIKA → S2 CORRECT. Mahasanghikas deified Buddha, fostering Mahayana → S3 CORRECT. Statements 2 and 3 correct.",
    ans: "B",
    subject: "history"
  },
  {
    q: 23,
    theme: "Industrial Revolution - Impact on India",
    whyAsked: "Examines colonial economic transformation",
    language: "Industrial Revolution = machine production; what happened to Indian handicrafts when British manufactured goods flooded market?",
    diagnosis: "INDIAN HANDICRAFTS WERE RUINED by cheap British manufactured goods → CORRECT. Machines introduced later, not in first half of 19th century → WRONG. Railways came after 1850 → WRONG. Heavy duties were on INDIAN goods, not British → WRONG.",
    ans: "A",
    subject: "history"
  },
  {
    q: 24,
    theme: "Ancient India - Dynastic Chronology",
    whyAsked: "Chronicles early medieval kingdoms sequence",
    language: "Arrange in time order: Pallavas (6th century), Palas (8th century), Pratiharas (9th century), Cholas (10th century)",
    diagnosis: "Pallavas under Mahendravarman-I (early 7th century) → FIRST. Palas by Gopala (mid-8th century) → SECOND. Pratiharas under Bhoja (9th century) → THIRD. Cholas by Parantaka-I (early 10th century) → FOURTH. Order: 2-4-1-3.",
    ans: "C",
    subject: "history"
  },
  {
    q: 25,
    theme: "Post-Harsha Economy - Financial Instruments",
    whyAsked: "Identifies early credit systems in medieval India",
    language: "Hundi = traditional Indian credit instrument; what financial function did it serve?",
    diagnosis: "Hundi = BILL OF EXCHANGE – written order for payment, used in trade and money transfer. Not advisory (A), not diary (B), not feudal order (D). Key: early form of banking instrument.",
    ans: "C",
    subject: "history"
  },
  {
    q: 26,
    theme: "Freedom Struggle - Regional Literature",
    whyAsked: "Examines Bengali nationalist literature in freedom movement",
    language: "Desher Katha = 'Story of the Country'; identify its themes and influence on Swadeshi movement",
    diagnosis: "Warned against colonial mind conquest → S1 CORRECT. Inspired swadeshi plays and songs → S2 CORRECT. 'Desh' used for Bengal specifically → S3 CORRECT. All three statements correct.",
    ans: "D",
    subject: "history"
  },
  // Q.27 is DROPPED
  {
    q: 28,
    theme: "Social Reform - Dalit Literature",
    whyAsked: "Traces origins of Dalit activism and press",
    language: "First journal for untouchables – identify the pioneer of Dalit journalism before Ambedkar",
    diagnosis: "Vital-Vidhvansak = first monthly journal targeting untouchable audience, published by GOPAL BABA WALANGKAR in 1888. Not Phule (B), not Gandhi (C), not Ambedkar (D) – Walangkar predates them in Dalit journalism.",
    ans: "A",
    subject: "history"
  },
  {
    q: 29,
    theme: "Ancient India - Land Measurement",
    whyAsked: "Clarifies historical agrarian terminology",
    language: "Kulyavapa, Dronavapa = land measurement units; what was being measured?",
    diagnosis: "Kulyavapa and Dronavapa denote MEASUREMENT OF LAND in ancient India. 'Vapa' = sowing; kulya and drona = seed measures. Land measured by amount of seed required. Not coins (B), not urban classification (C), not rituals (D).",
    ans: "A",
    subject: "history"
  },
  {
    q: 30,
    theme: "Ancient India - Ashoka's Dhamma",
    whyAsked: "Identifies ancient ruler's religious tolerance policy",
    language: "The quote criticizes sectarianism; who promoted harmony among religions? Look for famous edict on religious tolerance",
    diagnosis: "The inscription is Ashoka's 12th Rock Edict advising against sectarian conflict → ASHOKA. Not Samudragupta (B), not Harsha (C), not Krishnadeva Raya (D). Key: Ashoka's policy of religious tolerance.",
    ans: "A",
    subject: "history"
  },
  {
    q: 31,
    theme: "Buddhism - Mahayana Concepts",
    whyAsked: "Traces Buddhist doctrinal development",
    language: "Paramita = 'perfection' in Sanskrit; how many and what role in Mahayana path to Buddhahood?",
    diagnosis: "Paramitas = PERFECTIONS WHOSE ATTAINMENT LED TO BODHISATTVA PATH. Six (or ten) paramitas guide the bodhisattva toward enlightenment. Not Dharmashastra texts (A), not non-Vedic schools (B), not merchant guilds (D).",
    ans: "C",
    subject: "history"
  },
  {
    q: 32,
    theme: "Social Reform - Women's Rights",
    whyAsked: "Examines colonial-era legal reforms affecting women",
    language: "Rakhmabai case = landmark in women's rights; what legal issues did it involve?",
    diagnosis: "Women's education was NOT the issue → S1 WRONG. Age of consent was central → S2 CORRECT. Restitution of conjugal rights was contested → S3 CORRECT. The case involved forced marriage, age of consent, and whether wife must live with husband.",
    ans: "B",
    subject: "history"
  },
  {
    q: 33,
    theme: "Colonial Agriculture - Indigo Decline",
    whyAsked: "Examines factors affecting colonial plantation economy",
    language: "Indigo cultivation decline – was it peasant resistance, market factors, or nationalist opposition?",
    diagnosis: "Peasant resistance existed but was not primary cause → WRONG. UNPROFITABILITY IN WORLD MARKET due to synthetic dyes (German invention) → CORRECT. Nationalist opposition was secondary. Government control was not the issue.",
    ans: "B",
    subject: "history"
  },
  {
    q: 34,
    theme: "Colonial Education - Fort William College",
    whyAsked: "Identifies British educational policy objectives",
    language: "Fort William College = 1800, Wellesley; what was its purpose for British officials?",
    diagnosis: "TRAINING BRITISH CIVILIANS FOR ADMINISTRATIVE PURPOSE IN INDIA. Wellesley wanted officials to learn Indian languages and laws. Not due to London Board (A), not reviving oriental learning (B), not employing Carey (C). Key: administrative training.",
    ans: "D",
    subject: "history"
  },
  {
    q: 35,
    theme: "Tribal Movements - Birsa Munda",
    whyAsked: "Identifies significant tribal resistance movement",
    language: "Ulgulan = 'Great Tumult' in Mundari language; which tribal leader led this movement?",
    diagnosis: "ULGULAN = BIRSA MUNDA'S REVOLT OF 1899-1900. Birsa Munda led tribal uprising against British exploitation in Chotanagpur. Not 1857 Revolt (A), not Mappila Rebellion (B), not Indigo Revolt (C).",
    ans: "D",
    subject: "history"
  },
  {
    q: 36,
    theme: "Ancient Literature - Court Scholars",
    whyAsked: "Matches Sanskrit authors with their royal patrons",
    language: "Panini, Amarasimha, Kalidasa – identify their historical periods and royal associations",
    diagnosis: "Panini = ancient grammarian (pre-Mauryan), NOT Shunga period → S1 WRONG. Amarasimha associated with CHANDRAGUPTA II (Gupta period), not Harsha → S2 WRONG. KALIDASA associated with Chandragupta II → S3 CORRECT. Only statement 3 correct.",
    ans: "C",
    subject: "history"
  },
  // SCIENCE/TECHNOLOGY (Questions 37-50)
  {
    q: 37,
    theme: "Reproductive Technology - Mitochondrial Diseases",
    whyAsked: "Examines advanced genetic interventions",
    language: "Pronuclear Transfer = nuclear transfer technique; what genetic problem does it solve?",
    diagnosis: "Pronuclear Transfer is used for PREVENTION OF MITOCHONDRIAL DISEASES IN OFFSPRING. Nuclear DNA transferred to healthy egg, avoiding defective mitochondria. Not IVF (A), not sperm modification (B), not stem cell development (C).",
    ans: "D",
    subject: "science"
  },
  {
    q: 38,
    theme: "Artificial Intelligence - Current Capabilities",
    whyAsked: "Distinguishes AI achievements from speculation",
    language: "AI can do many things but has limits; wireless energy transmission is NOT currently possible with AI",
    diagnosis: "Electricity consumption reduction = possible through optimization → YES. Create stories/songs = AI CAN do → YES. Disease diagnosis = AI effective → YES. Text-to-Speech = established technology → YES. WIRELESS ELECTRICAL ENERGY = NOT related to AI → NO. Items 1, 3, 4 correct.",
    ans: "B",
    subject: "science"
  },
  {
    q: 39,
    theme: "Communication Technology - VLC",
    whyAsked: "Explores emerging wireless technologies",
    language: "VLC = Visible Light Communication; uses light spectrum instead of radio waves; faster than Bluetooth?",
    diagnosis: "Uses 375-780 nm wavelengths → S1 CORRECT. VLC is SHORT-RANGE optical communication, not long-range → S2 WRONG. VLC transmits FASTER than Bluetooth → S3 CORRECT. NO electromagnetic interference → S4 CORRECT. Statements 1, 3, 4 correct.",
    ans: "C",
    subject: "science"
  },
  {
    q: 40,
    theme: "Blockchain - Technology Fundamentals",
    whyAsked: "Clarifies misconceptions about blockchain applications",
    language: "Blockchain = distributed ledger; is it ONLY for cryptocurrency? Is it permissioned?",
    diagnosis: "Public ledger everyone can inspect → S1 CORRECT. NOT only about cryptocurrency – can store any data → S2 WRONG. Applications can be developed without permission → S3 CORRECT. Statements 1 and 3 correct.",
    ans: "D",
    subject: "science"
  },
  {
    q: 41,
    theme: "Nanotechnology - Carbon Nanotubes",
    whyAsked: "Evaluates medical applications of nanomaterials",
    language: "Carbon nanotubes = cylindrical carbon molecules; biodegradability is the key issue",
    diagnosis: "Drug/antigen carriers → S1 CORRECT. Artificial blood capillaries → S2 CORRECT. Biochemical sensors → S3 CORRECT. Carbon nanotubes are NOT biodegradable → S4 WRONG. Statements 1, 2, 3 correct.",
    ans: "D",
    subject: "science"
  },
  {
    q: 42,
    theme: "Drone Technology - Applications",
    whyAsked: "Identifies practical uses of unmanned aerial vehicles",
    language: "Drones = UAVs; which tasks require advanced autonomy vs simple remote control?",
    diagnosis: "Spraying pesticides = drones CAN do → YES. Inspecting volcano craters = drones CAN do → YES. Whale breath collection = drones CAN do → YES. All three activities can be done by drones with current technology.",
    ans: "D",
    subject: "science"
  },
  {
    q: 43,
    theme: "Space Science - Gravitational Waves",
    whyAsked: "Examines space-based gravitational wave detection",
    language: "Million km triangle with lasers = LISA; identify the space mission for gravitational waves",
    diagnosis: "The description matches EVOLVED LISA (eLISA) – space-based gravitational wave detector. LISA Pathfinder was the test mission. Voyager (A) and New Horizons (B) are exploration probes. Key: gravitational wave detection from space.",
    ans: "D",
    subject: "science"
  },
  {
    q: 44,
    theme: "Genetic Engineering - Human Applications",
    whyAsked: "Examines ethical boundaries of genetic modification",
    language: "Genome editing = CRISPR technology; what is currently possible vs theoretical?",
    diagnosis: "Genetic changes in egg/sperm cells = possible → S1 CORRECT. Genome editing before birth = possible → S2 CORRECT. Human stem cells into pig embryo = possible (research done) → S3 CORRECT. All three statements correct.",
    ans: "D",
    subject: "science"
  },
  {
    q: 45,
    theme: "Vaccination - Pneumococcal Disease",
    whyAsked: "Evaluates vaccine benefits and limitations",
    language: "PCV protects against multiple diseases; side effects are a separate consideration",
    diagnosis: "Effective against pneumonia, meningitis, sepsis → S1 CORRECT. Reduces antibiotic dependence → S2 CORRECT. Vaccines DO have side effects → S3 WRONG (claims no side effects is false). Statements 1 and 2 correct.",
    ans: "B",
    subject: "science"
  },
  {
    q: 46,
    theme: "Digital Security - PKI",
    whyAsked: "Identifies security infrastructure for digital transactions",
    language: "PKI = Public Key Infrastructure; what does it secure – digital certificates, encryption, authentication?",
    diagnosis: "PKI is used for DIGITAL SECURITY INFRASTRUCTURE – enables secure electronic transactions through encryption and digital certificates. Not food security (B), not healthcare (C), not telecom (D).",
    ans: "A",
    subject: "science"
  },
  {
    q: 47,
    theme: "Cell Biology - Plant vs Animal Cells",
    whyAsked: "Distinguishes fundamental cellular differences",
    language: "Plant cells have cell walls, large vacuoles; animal cells don't – verify each statement",
    diagnosis: "Plants have cellulose cell walls, animals don't → S1 CORRECT. Both have plasma membrane → S2 WRONG (plants DO have plasma membrane). Mature plant cell = one large vacuole; animal = many small → S3 CORRECT. Statements 1 and 3 correct.",
    ans: "C",
    subject: "science"
  },
  {
    q: 48,
    theme: "Environmental Health - Benzene Pollution",
    whyAsked: "Identifies sources of carcinogenic chemical exposure",
    language: "Benzene = industrial chemical; trace exposure sources in daily life",
    diagnosis: "Automobile exhaust → source of benzene → YES. Tobacco smoke → major source → YES. Wood burning → releases benzene → YES. Varnished furniture → can off-gas benzene → YES. Polyurethane products → can contain benzene → YES. All five are sources.",
    ans: "D",
    subject: "science"
  },
  // ECONOMY (Questions 49-70)
  {
    q: 49,
    theme: "Financial Crisis - India's Resilience",
    whyAsked: "Identifies policies that provide economic immunity",
    language: "Financial crisis = capital flight, currency crash; what policies protect against these?",
    diagnosis: "Not depending on short-term foreign borrowings = REDUCES vulnerability → CORRECT. More foreign banks = INCREASES exposure → WRONG. Full capital account convertibility = INCREASES vulnerability → WRONG. Only statement 1 provides immunity.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 50,
    theme: "Monetary Economics - Money Supply",
    whyAsked: "Decodes money supply components",
    language: "Withdrawal from demand deposit = money moves from bank to hand; what happens to TOTAL money supply?",
    diagnosis: "When cash is withdrawn from demand deposit, money moves from bank account to physical cash. TOTAL MONEY SUPPLY REMAINS UNCHANGED – it's just a change in form (demand deposit → currency). Not reduced (A), not increased (B, C).",
    ans: "D",
    subject: "economy"
  },
  {
    q: 51,
    theme: "FDI - Key Characteristics",
    whyAsked: "Distinguishes FDI from other capital flows",
    language: "FDI vs FII vs portfolio investment; what makes FDI different? Look for non-debt characteristic",
    diagnosis: "FDI is LARGELY NON-DEBT CREATING CAPITAL FLOW → CORRECT. Portfolio investment (A) = stock market. Debt-servicing (C) = loans. FII in government securities (D) = not FDI. Key: FDI brings capital without creating debt obligation.",
    ans: "B",
    subject: "economy"
  },
  // Q.52 is DROPPED
  {
    q: 53,
    theme: "Commodity Markets - Crude Oil Grades",
    whyAsked: "Identifies international commodity benchmarks",
    language: "West Texas Intermediate = oil pricing benchmark; identify the commodity type",
    diagnosis: "West Texas Intermediate (WTI) is a GRADE OF CRUDE OIL – light, sweet crude used as benchmark for oil pricing. Not bullion (B), not rare earth (C), not uranium (D). Key: American crude oil benchmark.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 54,
    theme: "Financial Instruments - Non-financial Debt",
    whyAsked: "Distinguishes financial from non-financial debt categories",
    language: "Debt = liability; who holds it – financial institutions or households/government?",
    diagnosis: "Housing loans by households = NON-FINANCIAL debt → INCLUDE. Credit card outstanding = NON-FINANCIAL debt → INCLUDE. Treasury bills = government debt = NON-FINANCIAL → INCLUDE. All three are non-financial debt.",
    ans: "D",
    subject: "economy"
  },
  {
    q: 55,
    theme: "Nuclear Energy - IAEA Safeguards",
    whyAsked: "Clarifies distinction between domestic and imported nuclear fuel",
    language: "IAEA safeguards = international monitoring; why some reactors under safeguards, others not?",
    diagnosis: "Reactors using IMPORTED URANIUM are under IAEA safeguards. Reactors using DOMESTIC SUPPLIES are not. Not about uranium vs thorium (A), not about foreign enterprises (C), not about ownership (D). Key: fuel source determines safeguard status.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 56,
    theme: "International Trade - TRIMS",
    whyAsked: "Examines WTO trade-related investment rules",
    language: "TRIMS = Trade-Related Investment Measures; what do they prohibit?",
    diagnosis: "Quantitative restrictions on imports by foreign investors ARE PROHIBITED → S1 CORRECT. TRIMS apply to GOODS ONLY, not services → S2 WRONG. TRIMS ARE about regulating foreign investment → S3 WRONG. Only statement 1 correct.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 57,
    theme: "Monetary Policy - Expansionist Stance",
    whyAsked: "Identifies central bank actions during expansion phase",
    language: "Expansion = increase money supply, lower rates; which action would NOT achieve this?",
    diagnosis: "Cut SLR = expansionary → EXPANSIONIST. INCREASE MSF rate = CONTRACTIONARY → NOT expansionist. Cut repo rate = expansionary → EXPANSIONIST. Statement 2 is what RBI would NOT do in expansionist policy.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 58,
    theme: "Economic Liberalization - Employment Trends",
    whyAsked: "Analyzes post-1991 economic transformation",
    language: "Post-liberalization = services growth, manufacturing changes; verify rural vs urban patterns",
    diagnosis: "Worker productivity increased in BOTH urban and rural → S1 WRONG. Rural share in workforce DECREASED → S2 WRONG. Non-farm economy grew in rural areas → S3 CORRECT. Rural employment growth increased → S4 WRONG. Only statement 3 correct.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 59,
    theme: "Agricultural Credit - Cooperative Banks",
    whyAsked: "Compares credit delivery through different banking channels",
    language: "DCCBs = District Central Cooperative Banks; what's their role in rural credit?",
    diagnosis: "DCCBs deliver LESS credit than SCBs and RRBs → S1 WRONG. Providing funds to PACS IS a key DCCB function → S2 CORRECT. Only statement 2 correct.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 60,
    theme: "Insurance - Cyber Insurance Coverage",
    whyAsked: "Identifies scope of emerging insurance products",
    language: "Cyber insurance = protection against digital threats; what costs are typically covered?",
    diagnosis: "System restoration after malware → COVERED. New computer if intentionally damaged → NOT covered (criminal act). Consultant for cyber extortion → COVERED. Legal defence costs → COVERED. Items 1, 3, 4 covered.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 61,
    theme: "Agricultural Investment - Public Spending",
    whyAsked: "Distinguishes public investment from subsidies",
    language: "Public investment = capital expenditure; subsidies = revenue expenditure; which items are investments?",
    diagnosis: "MSP fixing = policy, not investment → NOT investment. Computerization of PACS = INVESTMENT. Social capital development = INVESTMENT. Free electricity = subsidy, not investment. Loan waiver = relief, not investment. Cold storage = INVESTMENT. Items 2, 3, 6 are public investment.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 62,
    theme: "Banking - Interest Coverage Ratio",
    whyAsked: "Evaluates financial risk assessment",
    language: "Interest Coverage Ratio = earnings vs interest payments; higher ratio = better or worse?",
    diagnosis: "Helps assess current risk → S1 CORRECT. Helps evaluate emerging risk → S2 CORRECT. HIGHER ratio = BETTER debt servicing ability → S3 WRONG. Statements 1 and 2 correct.",
    ans: "A",
    subject: "economy"
  },
  {
    q: 63,
    theme: "Agricultural Prices - Policy Factors",
    whyAsked: "Identifies government interventions affecting food prices",
    language: "Rice price = food inflation; which government actions affect it?",
    diagnosis: "MSP influences prices → FACTOR. Government trading affects supply → FACTOR. Government stockpiling affects availability → FACTOR. Consumer subsidies affect demand → FACTOR. All four affect rice prices.",
    ans: "D",
    subject: "economy"
  },
  {
    q: 64,
    theme: "International Trade - Regional Partners",
    whyAsked: "Examines India's bilateral trade relationships",
    language: "Indo-Sri Lanka trade trends; Bangladesh textile trade; Nepal as trading partner in South Asia",
    diagnosis: "Trade value has NOT consistently increased → S1 WRONG. Textiles ARE major trade item with Bangladesh → S2 CORRECT. Nepal is NOT largest – Bangladesh is → S3 WRONG. Only statement 2 correct.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 65,
    theme: "International Groupings - G20 Membership",
    whyAsked: "Identifies major international forum composition",
    language: "G20 = 19 countries + EU; identify which option has ALL G20 members",
    diagnosis: "Argentina, Mexico, South Africa, Turkey – ALL are G20 members → CORRECT. Canada is G20, Malaysia and New Zealand are NOT. Iran and Vietnam are NOT G20. Singapore is NOT G20.",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 66,
    theme: "Agricultural Credit - Kisan Credit Card",
    whyAsked: "Identifies purposes of farmer credit facility",
    language: "KCC = credit card for farmers; short-term credit for what purposes?",
    diagnosis: "Working capital for farm assets → COVERED. Purchase of tractors/harvesters = NOT short-term (medium-term) → NOT covered. Consumption requirements → COVERED. Post-harvest expenses → COVERED. House construction = NOT covered. Items 1, 3, 4 covered.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 67,
    theme: "Price Indices - CPI vs WPI",
    whyAsked: "Distinguishes consumer and wholesale price measures",
    language: "Food weightage differs between CPI and WPI; RBI uses which index for policy?",
    diagnosis: "Food weight is HIGHER in CPI than WPI → S1 CORRECT. WPI does NOT capture services, CPI does → S2 CORRECT. RBI NOW uses CPI, NOT WPI for inflation targeting → S3 WRONG. Statements 1 and 2 correct.",
    ans: "A",
    subject: "economy"
  },
  // GEOGRAPHY (Questions 68, 73-100)
  {
    q: 68,
    theme: "World Geography - Rivers",
    whyAsked: "Maps major world rivers and their destinations",
    language: "Match rivers to seas/oceans; Mekong (South China Sea), Thames (North Sea), Volga (Caspian), Zambezi (Indian Ocean)",
    diagnosis: "Mekong flows into SOUTH CHINA SEA, not Andaman → WRONG. Thames flows into NORTH SEA, not Irish Sea → WRONG. VOLGA flows into CASPIAN SEA → CORRECT. ZAMBEZI flows into INDIAN OCEAN → CORRECT. Pairs 3 and 4 correct.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 69,
    theme: "Agricultural Policy - MSP Procurement",
    whyAsked: "Clarifies limits of government price support",
    language: "MSP = guaranteed price; is procurement unlimited? Is MSP always above market price?",
    diagnosis: "MSP procurement is NOT unlimited – states have targets → S1 WRONG. MSP is set ABOVE market price to support farmers, not below → S2 WRONG. Neither statement correct.",
    ans: "D",
    subject: "economy"
  },
  {
    q: 70,
    theme: "Financial Instruments - Money Market",
    whyAsked: "Distinguishes short-term from long-term instruments",
    language: "Commercial Paper, Certificate of Deposit, Call Money, Zero-Coupon Bonds – identify characteristics",
    diagnosis: "Commercial Paper = short-term unsecured promissory note → S1 CORRECT. Certificate of Deposit = issued by BANKS (not RBI) to corporations → S2 WRONG. Call Money = short-term interbank finance → S3 CORRECT. Zero-coupon bonds = long-term, not short-term → S4 WRONG. Statements 1 and 3 correct.",
    ans: "C",
    subject: "economy"
  },
  {
    q: 71,
    theme: "Cultural History - Buddhist Terminology",
    whyAsked: "Decodes ancient Indian religious vocabulary",
    language: "Parivrajaka, Shramana, Upasaka = Buddhist/Jain terms; identify correct meanings",
    diagnosis: "Parivrajaka = renunciant/wanderer → CORRECT. Shramana = ascetic, NOT high-status priest → WRONG. UPASAKA = lay follower of Buddhism → CORRECT. Pairs 1 and 3 correct.",
    ans: "B",
    subject: "history"
  },
  {
    q: 72,
    theme: "Wildlife - Elephant Biology",
    whyAsked: "Examines Asian elephant characteristics",
    language: "Elephant herd structure, gestation, reproductive age; verify each biological fact",
    diagnosis: "Leader is FEMALE (matriarch) → S1 CORRECT. Maximum gestation is 22 MONTHS → S2 CORRECT. Can calve till age 40 → S3 WRONG (can calve till ~50). Highest population in KARNATAKA, not Kerala → S4 WRONG. Statements 1 and 2 correct.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 73,
    theme: "Geography - River Basins",
    whyAsked: "Maps protected areas to river systems",
    language: "Cauvery basin = Karnataka/Tamil Nadu; which protected areas fall in this basin?",
    diagnosis: "Nagarhole = IN Cauvery basin → CORRECT. Papikonda = Godavari basin → WRONG. Sathyamangalam = IN Cauvery basin → CORRECT. Wayanad = IN Cauvery basin → CORRECT. Areas 1, 3, 4 in Cauvery basin.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 74,
    theme: "Biodiversity - Bird Species",
    whyAsked: "Identifies category of specific bird species",
    language: "Ceylon frogmouth, Coppersmith barbet, etc. – what type of animals are these?",
    diagnosis: "All four species – Ceylon frogmouth, Coppersmith barbet, Gray-chinned minivet, White-throated redstart – are BIRDS. Not primates (B), not reptiles (C), not amphibians (D).",
    ans: "A",
    subject: "environment"
  },
  {
    q: 75,
    theme: "Wildlife Conservation - Swamp Deer",
    whyAsked: "Identifies protected area for specific subspecies",
    language: "Hard-ground Barasingha = adapted to dry habitat; which national park conserves this subspecies?",
    diagnosis: "KANHA NATIONAL PARK is famous for conservation of hard-ground Barasingha (swamp deer). Not Manas (B), not Mudumalai (C), not Tal Chhapar (D). Key: Kanha's conservation success story.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 76,
    theme: "Industrial Materials - Steel Slag",
    whyAsked: "Explores industrial waste utilization",
    language: "Steel slag = byproduct of steel making; can it be used constructively?",
    diagnosis: "Road base construction → CORRECT. Agricultural soil improvement → CORRECT. Cement production → CORRECT. Steel slag can be used for all three purposes.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 79,
    theme: "Agriculture - Biochar Applications",
    whyAsked: "Identifies benefits of carbon-rich soil amendment",
    language: "Biochar = charcoal for soil; benefits include water retention, nutrient availability",
    diagnosis: "Growing medium in vertical farming → S1 CORRECT. Promotes nitrogen-fixing microorganisms → S2 CORRECT. Retains water for longer time → S3 CORRECT. All three statements correct.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 80,
    theme: "Wildlife Law - Plant Protection",
    whyAsked: "Examines protected plant species regulations",
    language: "Schedule VI = specially protected plants; what restrictions apply?",
    diagnosis: "Schedule VI plants REQUIRE LICENSE to cultivate → CORRECT. Cultivation is regulated, not completely prohibited (B). Not necessarily GM crop (C). Not declared invasive (D). Key: restricted cultivation with license.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 81,
    theme: "Ancient India - Port Cities",
    whyAsked: "Identifies historical maritime trade centers",
    language: "Ghantasala, Kadura, Chaul = ancient ports; what was their significance?",
    diagnosis: "These were PORTS HANDLING FOREIGN TRADE during Gupta period. Major trading centers on eastern and western coasts. Not capitals (B), not art centers (C), not pilgrimage sites (D).",
    ans: "A",
    subject: "history"
  },
  {
    q: 82,
    theme: "Agriculture - Zero Tillage",
    whyAsked: "Identifies benefits of conservation agriculture",
    language: "Zero tillage = no ploughing; benefits include residue management, direct seeding, carbon storage",
    diagnosis: "Wheat sowing without burning residue → S1 CORRECT. Direct paddy seeding without nursery → S2 CORRECT. Carbon sequestration in soil → S3 CORRECT. All three benefits of zero tillage.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 83,
    theme: "Biofuel Policy - Raw Materials",
    whyAsked: "Identifies approved feedstocks for biofuel production",
    language: "Biofuels from non-food sources; which materials are approved under national policy?",
    diagnosis: "Cassava, damaged wheat, rotten potatoes, sugar beet = ALL approved for biofuel. Groundnut seeds and horse gram = food crops, NOT approved. Items 1, 2, 5, 6 are approved raw materials.",
    ans: "A",
    subject: "environment"
  },
  {
    q: 84,
    theme: "Climate Economics - Social Cost of Carbon",
    whyAsked: "Defines economic measure of climate impact",
    language: "Social cost = economic damage per ton of emissions; what does it measure?",
    diagnosis: "Social Cost of Carbon = LONG-TERM DAMAGE DONE BY A TONNE OF CO2 EMISSIONS in monetary terms. Measures climate damage for policy decisions. Not fossil fuel requirement (B), not refugee adaptation (C), not individual footprint (D).",
    ans: "A",
    subject: "environment"
  },
  {
    q: 85,
    theme: "Agriculture - Pulse Production",
    whyAsked: "Maps pulse crop patterns",
    language: "Black gram, green gram – seasonality, production shares, trends",
    diagnosis: "Black gram CAN be both kharif and rabi → S1 CORRECT. Green gram accounts for LESS than half (arhar/tur is largest) → S2 WRONG. Kharif production increased; rabi DECREASED → S3 WRONG. Only statement 1 correct.",
    ans: "A",
    subject: "geography"
  },
  {
    q: 86,
    theme: "Agriculture - Crop Requirements",
    whyAsked: "Identifies crop from climatic requirements",
    language: "210 frost-free days, 50-100 cm rainfall, well-drained soil = which crop matches?",
    diagnosis: "COTTON matches all requirements: subtropical, frost-sensitive, needs 210+ frost-free days, moderate rainfall, light well-drained soil. Not jute (B), not sugarcane (C), not tea (D).",
    ans: "A",
    subject: "geography"
  },
  {
    q: 87,
    theme: "Renewable Energy - Solar Pumps",
    whyAsked: "Examines solar technology applications",
    language: "Solar power = photovoltaic; can it run different pump types?",
    diagnosis: "Solar power CAN run both surface and submersible pumps → S1 WRONG. Solar power CAN run centrifugal pumps; piston pumps need mechanical power → S2 WRONG. Neither statement correct – solar can run all types.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 88,
    theme: "Agriculture - Sugarcane Cultivation",
    whyAsked: "Identifies modern sugarcane cultivation practices",
    language: "Bud chip, tissue culture, direct planting – which are current practices?",
    diagnosis: "Bud chip settlings save seed material → S1 CORRECT. Direct planting: many-budded setts have BETTER germination → S2 WRONG. Bad weather: single-budded have BETTER survival → S3 WRONG. Tissue culture settlings possible → S4 CORRECT. Statements 1 and 4 correct.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 89,
    theme: "Sustainable Agriculture - Eco-friendly Practices",
    whyAsked: "Identifies environmentally sustainable farming methods",
    language: "Eco-friendly = reduces environmental impact; which practices qualify?",
    diagnosis: "Crop diversification = eco-friendly → YES. Legume intensification = eco-friendly (nitrogen fixation) → YES. Tensiometer use = eco-friendly (efficient water use) → YES. Vertical farming = eco-friendly → YES. All four are eco-friendly.",
    ans: "D",
    subject: "environment"
  },
  {
    q: 90,
    theme: "Agriculture - Fertigation Benefits",
    whyAsked: "Identifies advantages of combined irrigation-fertilization",
    language: "Fertigation = fertilizer through irrigation; what are its benefits?",
    diagnosis: "Controlling alkalinity = possible → S1 CORRECT. Rock phosphate is NOT efficiently applied through fertigation → S2 WRONG. Increased nutrient availability = benefit → S3 CORRECT. Reduced leaching = benefit → S4 CORRECT. Statements 1, 3, 4 correct.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 91,
    theme: "Mineral Resources - Classification",
    whyAsked: "Distinguishes major from minor minerals",
    language: "Major minerals = nationally important; minor minerals = state-level; verify classification",
    diagnosis: "Bentonite = MINOR mineral → NOT major. Chromite = MAJOR → CORRECT. Kyanite = MAJOR → CORRECT. Sillimanite = MAJOR → CORRECT. Items 2, 3, 4 are major minerals.",
    ans: "D",
    subject: "geography"
  },
  {
    q: 92,
    theme: "Oceanography - Temperature Measurements",
    whyAsked: "Explores climate prediction methods",
    language: "Ocean Mean Temperature = indicator of monsoon; verify depth and application",
    diagnosis: "26°C isotherm depth varies; 129m is approximate → S1 VERIFIED. OMT collected Jan-Mar PREDICTS monsoon rainfall → S2 CORRECT. Both statements correct.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 93,
    theme: "Agricultural Inputs - Fertilizer Policy",
    whyAsked: "Examines fertilizer production and pricing",
    language: "Retail price = administered or market? Raw materials = domestic or imported?",
    diagnosis: "Retail prices ARE administered by government (subsidized) → S1 WRONG. Ammonia IS produced from natural gas → S2 CORRECT. Sulphur IS a byproduct of refineries → S3 CORRECT. Statements 2 and 3 correct.",
    ans: "B",
    subject: "economy"
  },
  {
    q: 94,
    theme: "Protected Areas - Desert National Park",
    whyAsked: "Examines desert ecosystem conservation",
    language: "Desert National Park = Rajasthan; districts, habitation, Great Indian Bustard habitat",
    diagnosis: "Spread over Jaisalmer AND Barmer (two districts) → S1 CORRECT. There IS human habitation inside → S2 WRONG. It IS natural habitat of Great Indian Bustard → S3 CORRECT. Statements 1 and 3 correct.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 95,
    theme: "Geography - Siachen Glacier",
    whyAsked: "Locates strategically important glacier",
    language: "Siachen = world's highest battlefield; locate relative to key landmarks",
    diagnosis: "Siachen Glacier is situated to the NORTH OF NUBRA VALLEY. Not east of Aksai Chin (A), not east of Leh (B), not north of Gilgit (C). Key: in Karakoram range, north of Nubra Valley.",
    ans: "D",
    subject: "geography"
  },
  {
    q: 96,
    theme: "Historical Geography - Ancient Sites",
    whyAsked: "Matches historical sites with current states",
    language: "Bhilsa, Dwarasamudra, Girinagar, Sthanesvara – locate in present states",
    diagnosis: "Bhilsa (Vidisha) = Madhya Pradesh → CORRECT. Dwarasamudra = KARNATAKA, not Maharashtra → WRONG. Girinagar (Girnar) = GUJARAT → CORRECT. Sthanesvara = HARYANA, not UP → WRONG. Pairs 1 and 3 correct.",
    ans: "A",
    subject: "history"
  },
  {
    q: 97,
    theme: "Water Resources - Groundwater Status",
    whyAsked: "Assesses groundwater exploitation in India",
    language: "CGWA = groundwater regulator; under which act? India's global position in groundwater irrigation",
    diagnosis: "17% (not 36%) districts are overexploited/critical → S1 WRONG. CGWA formed under ENVIRONMENT (PROTECTION) ACT → S2 CORRECT. India HAS largest area under groundwater irrigation → S3 CORRECT. Statements 2 and 3 correct.",
    ans: "B",
    subject: "geography"
  },
  {
    q: 98,
    theme: "Climatology - Atmospheric Phenomena",
    whyAsked: "Examines jet streams and cyclones",
    language: "Jet streams = both hemispheres; cyclone eye = not all have it; eye temperature = warmer or cooler?",
    diagnosis: "Jet streams occur in BOTH hemispheres → S1 WRONG. ONLY SOME cyclones develop eye → S2 CORRECT. Temperature inside eye is WARMER (not cooler) than surroundings → S3 WRONG. Only statement 2 correct.",
    ans: "C",
    subject: "geography"
  },
  {
    q: 99,
    theme: "Wildlife Conservation - Tiger Reserves",
    whyAsked: "Identifies largest Critical Tiger Habitat",
    language: "Critical Tiger Habitat = core area; which reserve has largest CTH?",
    diagnosis: "NAGARJUNASAGAR-SRISAILAM has the LARGEST Critical Tiger Habitat among options. Corbett (A) and Ranthambore (B) are smaller. Sunderbans (D) is also smaller in CTH area.",
    ans: "C",
    subject: "environment"
  },
  {
    q: 100,
    theme: "International Groupings - Pairs Matching",
    whyAsked: "Verifies global agreements and organizations",
    language: "Alma-Ata, Hague Convention, Talanoa Dialogue, Under2 Coalition – match with subjects",
    diagnosis: "Alma-Ata = Healthcare → CORRECT. Hague Convention = Biological/chemical weapons → CORRECT. Talanoa Dialogue = CLIMATE CHANGE, not biological diversity → WRONG. Under2 Coalition = SUBNATIONAL CLIMATE, not child rights → WRONG. Pairs 1 and 2 correct.",
    ans: "A",
    subject: "currentAffairs"
  }
];

// Subject-wise counts for 2020
export const subjectCount2020 = {
  polity: 18,
  economy: 18,
  geography: 14,
  history: 16,
  environment: 22,
  science: 10,
  currentAffairs: 2,
  international: 0
};
