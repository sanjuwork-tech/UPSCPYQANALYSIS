// UPSC Prelims 2018 PYQ Analysis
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

export const questions2018: Question[] = [
  {
    q: 1,
    theme: "Polity - Parliament & Opposition",
    whyAsked: "Traces evolution of opposition recognition in Indian Parliament",
    language: "'Single largest party in opposition' - TRAP: Swatantra Party sounds plausible but Congress dominated first Lok Sabha. 'Leader of Opposition' - check when formal recognition began. '75 members' - verify minimum requirement.",
    diagnosis: "STEP 1: First Lok Sabha (1952-57) - Congress had overwhelming majority. Swatantra Party founded in 1959, NOT present in first Lok Sabha → S1 WRONG. STEP 2: LoP first recognized in 1969 (Indira Gandhi era) → S2 CORRECT. STEP 3: Minimum 10% of total strength = 55 members, NOT 75 → S3 WRONG. Only Statement 2 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 2,
    theme: "Environment - Desert Plant Adaptations",
    whyAsked: "Explores xerophytic adaptations for water conservation",
    language: "'Inhibit water loss' = xerophytic adaptations. All three modifications (hard waxy leaves, tiny leaves, thorns) reduce transpiration - check each.",
    diagnosis: "STEP 1: Hard and waxy leaves = cuticle thickening reduces transpiration → YES. STEP 2: Tiny leaves = reduced surface area for transpiration → YES. STEP 3: Thorns instead of leaves = spines reduce water loss, cactus example → YES. All three adaptations → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 3,
    theme: "Economy - Agricultural Households Survey",
    whyAsked: "Decodes NSSO survey findings on agricultural demographics",
    language: "NSSO 70th Round data. Rajasthan highest share? OBC percentage? Kerala's non-agricultural income? Check each against survey findings.",
    diagnosis: "STEP 1: Rajasthan has highest % of agricultural households among rural households → S1 CORRECT. STEP 2: OBCs = about 45%, NOT 'little over 60%' → S2 WRONG. STEP 3: Kerala - over 60% income from non-agricultural activities → S3 CORRECT. Answer: 1 and 3 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 4,
    theme: "Environment - NGT vs CPCB",
    whyAsked: "Distinguishes judicial body from regulatory body",
    language: "'Act vs executive order' - NGT established by NGT Act 2010, CPCB by Water Act 1974 (statutory, not executive order). 'Environmental justice vs pollution control' - check mandates.",
    diagnosis: "STEP 1: NGT established by NGT Act 2010 - statutory → S1 says 'Act' for NGT - CORRECT. But CPCB created by Water Act 1974, NOT executive order → S1 WRONG. STEP 2: NGT provides environmental justice → YES. CPCB promotes cleanliness of streams, air quality → YES. S2 CORRECT. Answer: 2 only → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 5,
    theme: "Polity - Ninth Schedule",
    whyAsked: "Clarifies constitutional provisions regarding Ninth Schedule immunity",
    language: "'Place a law in Ninth Schedule' - Parliament CAN do this under Article 31B. 'Cannot be examined by any court' - was true initially, but after I.R. Coelho case (2007), judicial review applies to post-1993 additions.",
    diagnosis: "STEP 1: Parliament can place laws in Ninth Schedule via Article 31B → S1 CORRECT. STEP 2: After I.R. Coelho judgment, laws placed after April 24, 1993 CAN be examined by courts → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 6,
    theme: "Economy - Merchant Discount Rate",
    whyAsked: "Demystifies digital payment transaction charges",
    language: "'Merchant Discount Rate' sounds like a discount to merchant - TRAP! It's actually a CHARGE to merchant. Check who pays and who receives.",
    diagnosis: "STEP 1: MDR is fee charged to MERCHANT by bank for accepting card payments → NOT incentive to merchant. STEP 2: It's NOT cashback to customers. STEP 3: It's NOT government incentive. STEP 4: MDR = charge paid by merchant to bank for card transactions → Option C matches. Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 7,
    theme: "International - Nuclear Suppliers Group",
    whyAsked: "Clarifies benefits and misconceptions about NSG membership",
    language: "'Access to latest technology' - YES but controlled. 'Automatically becomes NPT member' - TRAP! NSG membership ≠ NPT membership. They are separate.",
    diagnosis: "STEP 1: NSG membership provides access to nuclear technology and fuel → S1 CORRECT. STEP 2: NSG membership does NOT automatically make country NPT member - India is NSG aspirant but NOT NPT signatory → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 8,
    theme: "Economy - Equalization Tax",
    whyAsked: "Analyzes India's approach to taxing digital services",
    language: "'Equalization tax of 6%' - introduced as separate levy, NOT part of Income Tax Act. 'Tax credit under DTAA' - equalization tax is NOT income tax, so DTAA credit may not apply.",
    diagnosis: "STEP 1: Equalization tax introduced as SEPARATE levy, NOT under Income Tax Act → S1 WRONG. STEP 2: Equalization tax is NOT income tax, DTAA tax credit provisions don't directly apply → S2 WRONG. Neither correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 9,
    theme: "Economy - Fiscal Responsibility",
    whyAsked: "Probes FRBM Committee recommendations on debt targets",
    language: "'60% debt-to-GDP by 2023' - check if FRBM Review Committee recommended this. '21% Centre, 49% States' - verify actual figures. 'Central consent for State loans' - constitutional provision.",
    diagnosis: "STEP 1: FRBM Review Committee recommended 60% combined debt (40% Centre, 20% States) by 2023 → S1 CORRECT. STEP 2: Centre's domestic liabilities ~21% but States' are ~21% too, NOT 49% → S2 WRONG. STEP 3: Article 293(3) - States need Centre's consent if they owe outstanding liabilities → S3 CORRECT. Answer: 1 and 3 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 10,
    theme: "Economy - Edible Oil Imports",
    whyAsked: "Evaluates India's edible oil dependency",
    language: "'Imports more than domestic production' - check 5-year trend. 'No customs duty' - verify if complete exemption exists.",
    diagnosis: "STEP 1: India imports about 60-70% of edible oil consumption - imports exceed domestic production → S1 CORRECT. STEP 2: Government DOES impose customs duty on edible oils, not complete exemption → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 11,
    theme: "History - Freedom Movement Leaders",
    whyAsked: "Identifies multifaceted nationalist leaders",
    language: "Biographies of Mazzini, Garibaldi, Shivaji, Shrikrishna + stayed in America + elected to Central Assembly - match with known leaders.",
    diagnosis: "STEP 1: Lala Lajpat Rai wrote biographies of Mazzini, Garibaldi, Shivaji, Krishna. STEP 2: He stayed in America during 1914-1920. STEP 3: He was elected to Central Assembly. STEP 4: Aurobindo left politics early, Bipin Pal and Motilal Nehru don't match all criteria. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 12,
    theme: "Polity - Aadhaar Provisions",
    whyAsked: "Clarifies limitations of Aadhaar as identity document",
    language: "'Proof of citizenship' - TRAP! Aadhaar is NOT proof of citizenship. 'Cannot be deactivated' - can it be cancelled?",
    diagnosis: "STEP 1: Aadhaar is proof of identity and residence, NOT citizenship → S1 WRONG. STEP 2: Aadhaar CAN be deactivated by UIDAI under certain circumstances (death, fraud, duplicate) → S2 WRONG. Neither correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 13,
    theme: "Geography - Shrinking Water Bodies",
    whyAsked: "Maps environmental degradation caused by human activities",
    language: "'Shrunk immensely/dried up' - Aral Sea famously shrunk due to Soviet irrigation. Black Sea and Lake Baikal - check if similarly affected.",
    diagnosis: "STEP 1: Aral Sea - dramatically shrunk due to Soviet irrigation projects → YES. STEP 2: Black Sea - facing pollution but NOT shrunk immensely → NO. STEP 3: Lake Baikal - facing environmental issues but NOT dried up → NO. Only Aral Sea → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 14,
    theme: "Current Affairs - Global Indices",
    whyAsked: "Identifies publishers of important global reports",
    language: "'Rule of Law Index' - think which organization focuses on rule of law globally. World Justice Project publishes this.",
    diagnosis: "STEP 1: Rule of Law Index is published by World Justice Project (WJP), an independent organization. STEP 2: NOT Amnesty International, NOT ICJ, NOT UN Human Rights office. Answer → D",
    ans: "D",
    subject: "currentAffairs"
  },
  {
    q: 15,
    theme: "Economy - Payment Systems",
    whyAsked: "Identifies the backbone of ATM network in India",
    language: "NPCI (National Payments Corporation of India) manages payment systems including ATM network (NFS - National Financial Switch).",
    diagnosis: "STEP 1: NPCI manages National Financial Switch which connects ALL ATMs in India. STEP 2: NOT Indian Banks' Association, NOT NSDL, NOT RBI directly. NPCI is the answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 16,
    theme: "Economy - Banking Regulations",
    whyAsked: "Clarifies Capital Adequacy Ratio framework",
    language: "'CAR' - amount banks maintain as own funds to offset losses. 'Decided by each bank' - TRAP! It's decided by RBI based on Basel norms.",
    diagnosis: "STEP 1: CAR is indeed the amount banks maintain to offset loan defaults → S1 CORRECT. STEP 2: CAR is NOT decided by individual banks - it's mandated by RBI based on Basel norms → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 17,
    theme: "Technology - Aadhaar APIs",
    whyAsked: "Explores technical capabilities of Aadhaar authentication",
    language: "'Open APIs' = can be integrated. 'Iris authentication' - check if online iris authentication is available.",
    diagnosis: "STEP 1: Aadhaar APIs can be integrated into electronic devices for authentication → S1 CORRECT. STEP 2: Online iris authentication IS possible through Aadhaar APIs → S2 CORRECT. Both correct → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 18,
    theme: "Current Affairs - Global Humanitarian Crises",
    whyAsked: "Maps recent famine and conflict zones",
    language: "'Lakhs suffered from famine/starvation due to war/ethnic conflicts' - Yemen civil war and South Sudan conflict caused severe famine.",
    diagnosis: "STEP 1: Yemen - civil war caused world's worst humanitarian crisis, millions facing famine → YES. STEP 2: South Sudan - ethnic conflict and famine → YES. STEP 3: Angola-Zambia, Morocco-Tunisia, Venezuela-Colombia - not the worst famine situations. Answer → D",
    ans: "D",
    subject: "currentAffairs"
  },
  {
    q: 19,
    theme: "History - Colonial Education Policy",
    whyAsked: "Analyzes Wood's Dispatch (1854) recommendations",
    language: "Wood's Dispatch = 'Magna Carta of English Education'. Grants-in-Aid? Universities? English medium at all levels?",
    diagnosis: "STEP 1: Wood's Dispatch introduced Grants-in-Aid system → S1 CORRECT. STEP 2: Recommended establishment of universities → S2 CORRECT. STEP 3: Recommended English as medium for higher education, NOT all levels - vernaculars at primary level → S3 WRONG. Answer: 1 and 2 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 20,
    theme: "Polity - Parliamentary Committees",
    whyAsked: "Identifies committee overseeing delegated legislation",
    language: "'Scrutinizes whether powers to make regulations/rules properly exercised' = Committee on Subordinate Legislation. Checks if executive properly uses delegated law-making power.",
    diagnosis: "STEP 1: Committee on Government Assurances - monitors government assurances → NOT this. STEP 2: Committee on Subordinate Legislation - examines if delegated law-making is properly exercised → CORRECT. STEP 3: Rules Committee and Business Advisory Committee - different functions. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 21,
    theme: "Polity - Right to Education Act",
    whyAsked: "Clarifies teacher qualification requirements under RTE",
    language: "'Minimum qualification by State Council' - actually NCTE lays down qualifications. 'TET for primary classes' - correct. '90% institutions under State Governments' - check accuracy.",
    diagnosis: "STEP 1: NCTE (National Council for Teacher Education), NOT State Council, lays down minimum qualifications → S1 WRONG. STEP 2: TET is required for primary teachers under RTE → S2 CORRECT. STEP 3: More than 90% of teacher education institutions are under PRIVATE sector, NOT State Governments → S3 WRONG. Only Statement 2 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 22,
    theme: "Culture - Northeast Traditions",
    whyAsked: "Maps cultural traditions to Northeast states",
    language: "Chapchar Kut = Mizoram spring festival. Khongjom Parba = Manipur ballad. Thang-Ta = Manipur martial art, NOT Sikkim.",
    diagnosis: "STEP 1: Chapchar Kut - Mizoram → Pair 1 CORRECT. STEP 2: Khongjom Parba ballad - Manipur → Pair 2 CORRECT. STEP 3: Thang-Ta is Manipur's martial art, NOT Sikkim → Pair 3 WRONG. Answer: 1 and 2 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 23,
    theme: "Polity - Food Safety Framework",
    whyAsked: "Traces evolution of food safety legislation in India",
    language: "FSSAI established by FSS Act 2006 which replaced PFA Act 1954. 'Under DGHS' - check if FSSAI is under DGHS or independent authority.",
    diagnosis: "STEP 1: FSS Act 2006 replaced Prevention of Food Adulteration Act 1954 → S1 CORRECT. STEP 2: FSSAI is an independent statutory body under Ministry of Health, NOT under DGHS → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 24,
    theme: "International - Middle East Conflict",
    whyAsked: "Identifies the 'two-state solution' context",
    language: "'Two-state solution' = Israel and Palestine. This is the core of Israeli-Palestinian peace process.",
    diagnosis: "STEP 1: Two-state solution refers to Israel and Palestine living side by side as two independent states. STEP 2: NOT China, NOT Iraq, NOT Yemen. Israel is central to two-state solution discourse. Answer → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 25,
    theme: "Polity - National Food Security Act",
    whyAsked: "Analyzes key provisions of NFSA 2013",
    language: "'Only BPL families eligible' - TRAP! NFSA covers up to 75% rural, 50% urban - not just BPL. 'Eldest woman as head' - correct. 'Take-home ration' - verify calorie count.",
    diagnosis: "STEP 1: NFSA covers Antyodaya and Priority households, not just BPL → S1 WRONG. STEP 2: Eldest woman (18+) is head of household for ration card → S2 CORRECT. STEP 3: Take-home ration is 500 calories, NOT 1600 calories → S3 WRONG. Only Statement 2 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 26,
    theme: "International - WTO Obligations",
    whyAsked: "Links GI Act to international trade obligations",
    language: "India enacted GI Act 1999 to comply with WTO's TRIPS Agreement requirements for protecting geographical indications.",
    diagnosis: "STEP 1: GI Act 1999 was enacted to comply with WTO-TRIPS obligations. STEP 2: NOT ILO, NOT IMF, NOT UNCTAD. TRIPS is under WTO framework. Answer → D",
    ans: "D",
    subject: "international"
  },
  {
    q: 27,
    theme: "Geography - Mineral Resources",
    whyAsked: "Maps mineral distribution across Indian states",
    language: "'State Governments auction non-coal mines' - check Mines and Minerals Act provisions. 'Gold mines in AP and Jharkhand' - verify. 'Iron ore in Rajasthan' - check.",
    diagnosis: "STEP 1: After MMDR Amendment 2015, States CAN auction non-coal mines → S1 WRONG (they DO have power). STEP 2: Andhra Pradesh has gold mines (Ramagiri), Jharkhand also has gold → S2 WRONG (they DO have gold). STEP 3: Rajasthan DOES have iron ore deposits (Bhilwara, Jaipur districts) → S3 CORRECT. Only Statement 3 → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 28,
    theme: "Technology - Digital Payments",
    whyAsked: "Compares authentication mechanisms in payment systems",
    language: "'BHIM allows UPI transfer' - YES. 'Chip-pin has 4 factors, BHIM has 2' - check authentication factor comparison.",
    diagnosis: "STEP 1: BHIM app allows transfer to any UPI-enabled bank account → S1 CORRECT. STEP 2: Chip-pin debit card uses 2 factors (card + PIN), BHIM also uses 2 factors (device + PIN/biometrics) → NOT 4 vs 2 → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 29,
    theme: "Geography - Longitude Coordinates",
    whyAsked: "Tests understanding of Indian geographical coordinates",
    language: "Delhi's longitude ~77°E. Compare with Bengaluru (~77.5°E), Hyderabad (~78.5°E), Nagpur (~79°E), Pune (~73.8°E).",
    diagnosis: "STEP 1: Delhi longitude ≈ 77°E. STEP 2: Bengaluru ≈ 77.5°E - closest to Delhi. STEP 3: Hyderabad ≈ 78.5°E, Nagpur ≈ 79°E, Pune ≈ 73.8°E - further away. Bengaluru is closest → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 30,
    theme: "International - Labour Standards",
    whyAsked: "Identifies ILO conventions on child labour",
    language: "ILO Convention 138 = Minimum Age Convention. Convention 182 = Worst Forms of Child Labour. Both relate to child labour elimination.",
    diagnosis: "STEP 1: ILO Convention 138 sets minimum age for employment. STEP 2: ILO Convention 182 addresses worst forms of child labour. STEP 3: Both relate to child labour, not climate, food prices, or gender parity. Answer → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 31,
    theme: "Polity - Money Bill",
    whyAsked: "Clarifies constitutional definition of Money Bill",
    language: "Article 110 defines Money Bill. 'Only provisions relating to tax' - NOT sufficient definition. Check all criteria.",
    diagnosis: "STEP 1: Money Bill must deal with matters in Article 110, not just tax - (A) says 'only tax provisions' is INCORRECT definition → NOT (A). STEP 2: Money Bill can deal with custody of Consolidated Fund → (B) describes valid content. STEP 3: Money Bill deals with appropriation from Consolidated Fund, NOT Contingency Fund → (C) is WRONG statement. STEP 4: (D) correctly describes borrowing regulation - but question asks for INCORRECT statement. Answer: C is incorrect → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 32,
    theme: "Polity - Presidential Election",
    whyAsked: "Decodes the electoral college calculation for President",
    language: "'Value of MLA vote varies by State' - YES, based on population. 'Lok Sabha MP value > Rajya Sabha MP value' - NO, all MPs have same value.",
    diagnosis: "STEP 1: MLA vote value = (State population / Total MLAs) × 1/1000 - varies by State → S1 CORRECT. STEP 2: All MPs (Lok Sabha and Rajya Sabha) have SAME vote value → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 33,
    theme: "International - Nuclear Safeguards",
    whyAsked: "Clarifies implications of IAEA Additional Protocol",
    language: "'Additional Protocol' = enhanced safeguards. 'Civilian reactors under IAEA' - YES. 'Military installations under IAEA' - NO. 'Uranium from NSG' - separate issue. 'Automatic NSG membership' - TRAP!",
    diagnosis: "STEP 1: Additional Protocol puts CIVILIAN nuclear reactors under IAEA safeguards → Option A CORRECT. STEP 2: Military installations are NOT under IAEA inspection → (B) wrong. STEP 3: NSG membership and uranium purchase are separate processes → (C) not guaranteed. STEP 4: No automatic NSG membership → (D) wrong. Answer → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 34,
    theme: "International - ASEAN Trade Partners",
    whyAsked: "Maps ASEAN's free trade partners globally",
    language: "ASEAN FTA partners include Australia, New Zealand, India, Japan, South Korea, China. Check which countries from the list are FTA partners.",
    diagnosis: "STEP 1: Australia - YES, ASEAN-Australia-New Zealand FTA. STEP 2: Canada - NO FTA with ASEAN. STEP 3: China - YES, ASEAN-China FTA. STEP 4: India - YES, ASEAN-India FTA. STEP 5: Japan - YES, ASEAN-Japan FTA. STEP 6: USA - NO FTA. Countries: Australia, China, India, Japan = 1,3,4,5 → C",
    ans: "C",
    subject: "international"
  },
  {
    q: 35,
    theme: "Environment - Climate-Smart Agriculture",
    whyAsked: "Evaluates global initiatives for sustainable agriculture",
    language: "'GACSA outcome of Paris 2015' - NO, launched at UN Climate Summit 2014. 'No binding obligations' - YES, voluntary alliance. 'India instrumental' - NO, India joined later.",
    diagnosis: "STEP 1: GACSA launched at UN Climate Summit September 2014, NOT Paris 2015 → S1 WRONG. STEP 2: GACSA is voluntary platform with no binding obligations → S2 CORRECT. STEP 3: India was NOT instrumental in creation - joined as member later → S3 WRONG. Only Statement 2 → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 36,
    theme: "Technology - Digital India",
    whyAsked: "Examines objectives of India's digital transformation program",
    language: "'Own internet companies like China' - NOT objective. 'Data centers in India' - NOT explicit objective. 'Connect villages, Wi-Fi in schools' - YES, core objective.",
    diagnosis: "STEP 1: Forming India's own internet companies - NOT stated objective → S1 WRONG. STEP 2: Mandating MNCs to build data centers in India - NOT in Digital India plan → S2 WRONG. STEP 3: Connecting villages to internet and Wi-Fi in public places - CORE objective → S3 CORRECT. Only Statement 3 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 37,
    theme: "Geography - Conflict Zones",
    whyAsked: "Maps conflict-affected cities to countries",
    language: "Aleppo = Syria (civil war). Kirkuk = Iraq (oil-rich, disputed). Mosul = Iraq (ISIS conflict). Mazar-i-Sharif = Afghanistan.",
    diagnosis: "STEP 1: Aleppo - Syria → Pair 1 CORRECT. STEP 2: Kirkuk - Iraq, NOT Yemen → Pair 2 WRONG. STEP 3: Mosul - Iraq, NOT Palestine → Pair 3 WRONG. STEP 4: Mazar-i-Sharif - Afghanistan → Pair 4 CORRECT. Correct pairs: 1 and 4 → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 38,
    theme: "History - Government of India Act 1935",
    whyAsked: "Traces federal structure under colonial constitution",
    language: "'Residuary powers' in federal structure = powers NOT enumerated in any list. Under GOI Act 1935, Governor General had residuary powers.",
    diagnosis: "STEP 1: GOI Act 1935 created federal structure with three lists. STEP 2: Residuary powers (matters not in any list) were given to Governor General, NOT Federal Legislature or Provincial bodies. Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 39,
    theme: "Polity - State Legislature",
    whyAsked: "Clarifies Speaker's tenure and dissolution effects",
    language: "'Ceases to be member = vacate office' - constitutional provision. 'Assembly dissolved = Speaker vacates immediately' - check if Speaker continues.",
    diagnosis: "STEP 1: If Speaker ceases to be Assembly member, must vacate office → S1 CORRECT. STEP 2: When Assembly dissolved, Speaker does NOT vacate immediately - continues until new Assembly elects new Speaker → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 40,
    theme: "Polity - Law and Liberty",
    whyAsked: "Explores philosophical relationship between law and freedom",
    language: "'More laws = less liberty' - oversimplification. 'No laws = no liberty' - law enables freedom. 'Liberty requires people-made laws' - check accuracy. 'Frequent law changes' - instability argument.",
    diagnosis: "STEP 1: Option (A) 'More laws, less liberty' - possible but not best. STEP 2: Option (B) 'No laws, no liberty' - law provides framework for liberty. Without laws, chaos destroys liberty. BEST description. STEP 3: (C) and (D) are weaker statements. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 41,
    theme: "Polity - Governor's Immunities",
    whyAsked: "Examines constitutional protections for Governors",
    language: "Article 361 provides immunity to Governor. 'No criminal proceedings during term' - YES. 'Emoluments not diminished' - YES.",
    diagnosis: "STEP 1: Article 361 - no criminal proceedings against Governor during term → S1 CORRECT. STEP 2: Article 158(3) - emoluments cannot be diminished during term → S2 CORRECT. Both correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 42,
    theme: "Culture - Indian Paintings",
    whyAsked: "Identifies regional schools of miniature painting",
    language: "'Bani Thani' = famous painting of woman with elongated features. Associated with Kishangarh school, depicting Radha.",
    diagnosis: "STEP 1: Bani Thani is iconic painting of Kishangarh school. STEP 2: Painted during reign of Raja Sawant Singh (18th century). STEP 3: NOT Bundi, NOT Jaipur, NOT Kangra. Kishangarh school → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 43,
    theme: "Defence - Missile Defence Systems",
    whyAsked: "Identifies US anti-missile system",
    language: "'THAAD' = Terminal High Altitude Area Defense. American anti-missile system deployed in South Korea and other locations.",
    diagnosis: "STEP 1: THAAD is American anti-missile system for intercepting ballistic missiles. STEP 2: NOT Israeli, NOT Indian, NOT Japan-South Korea joint. American system → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 44,
    theme: "Culture - Carnatic Music",
    whyAsked: "Explores contributions of Carnatic music composers",
    language: "Tyagaraja kritis = mostly in praise of Lord RAMA, not Krishna. Annamacharya = Venkateshwara. Check timelines.",
    diagnosis: "STEP 1: Most Tyagaraja kritis are in praise of Lord Rama, NOT Krishna → S1 WRONG. STEP 2: Tyagaraja did create new ragas → S2 CORRECT. STEP 3: Tyagaraja (1767-1847), Annamacharya (1408-1503) - NOT contemporaries → S3 WRONG. STEP 4: Annamacharya kirtanas praise Lord Venkateshwara → S4 CORRECT. Answer: 2 and 4 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 45,
    theme: "Polity - Rule of Law",
    whyAsked: "Identifies core principles of rule of law doctrine",
    language: "Rule of Law = Dicey's principles. Limitation of powers? Equality before law? Liberty and civil rights? Check each.",
    diagnosis: "STEP 1: Limitation of powers → YES, rule of law feature. STEP 2: Equality before law → YES, core principle. STEP 3: People's responsibility to Government → NO, NOT a feature. STEP 4: Liberty and civil rights → YES, protected by rule of law. Features: 1, 2, 4 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 46,
    theme: "Economy - Legal Tender",
    whyAsked: "Clarifies concept of legal tender money",
    language: "'Legal tender' = money that MUST be accepted for debt settlement. Creditor cannot refuse legal tender.",
    diagnosis: "STEP 1: (A) describes court-related payment - NOT definition. STEP 2: (B) correctly describes legal tender as money creditor MUST accept → CORRECT. STEP 3: (C) describes bank instruments, NOT legal tender. STEP 4: (D) describes metallic money, incomplete. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 47,
    theme: "Economy - Opportunity Cost",
    whyAsked: "Applies opportunity cost concept to public goods",
    language: "'Free to public' = no price but resources used. Opportunity cost is borne by someone - who?",
    diagnosis: "STEP 1: Nothing is truly free - resources have alternative uses. STEP 2: When government provides free goods, taxpayers bear the opportunity cost. STEP 3: The cost is TRANSFERRED from consumers to tax-paying public → Option C. Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 48,
    theme: "Economy - Economic Development Indicators",
    whyAsked: "Distinguishes growth from development",
    language: "GNP increase ≠ development if poverty, unemployment increase. Development requires inclusive growth.",
    diagnosis: "STEP 1: Higher GNP with more poverty = growth without development. STEP 2: If poverty AND unemployment increase, economic development NOT occurring despite GNP growth. STEP 3: Industrial/agricultural mismatch is less direct. Option C captures the essence → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 49,
    theme: "Economy - Human Capital Formation",
    whyAsked: "Clarifies the concept of human capital",
    language: "Human capital = knowledge, skills, health. NOT just physical or financial capital accumulation.",
    diagnosis: "STEP 1: Accumulating physical capital ≠ human capital formation → S1 WRONG. STEP 2: Knowledge and skill increases ARE human capital → S2 CORRECT. STEP 3: Tangible wealth = physical, NOT human capital → S3 WRONG. STEP 4: Intangible wealth like skills, knowledge = human capital → S4 CORRECT. Answer: 2 and 4 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 50,
    theme: "Economy - Capital Formation",
    whyAsked: "Analyzes why savings may not translate to output",
    language: "'High saving' but 'no significant output increase' = capital-output ratio issue. Inefficient investment.",
    diagnosis: "STEP 1: High savings provide funds for investment. STEP 2: But if capital-output ratio is high, more capital produces less output. STEP 3: Weak administration, illiteracy, population density are indirect factors. High capital-output ratio is DIRECT reason → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 51,
    theme: "History - Santhal Uprising",
    whyAsked: "Examines colonial response to tribal rebellion",
    language: "Santhal rebellion (1855-56) against British and moneylenders. After suppression, government created Santhal Parganas and passed protective laws.",
    diagnosis: "STEP 1: 'Santhal Parganas' district was created after uprising → S1 CORRECT. STEP 2: Santhal Parganas Regulation 1855 made land transfer from Santhal to non-Santhal ILLEGAL → S2 CORRECT. Both correct → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 52,
    theme: "History - Colonial Economic Impact",
    whyAsked: "Analyzes economic transformation under British rule",
    language: "19th century British impact on Indian economy: deindustrialization, commercialization of agriculture, export of raw materials.",
    diagnosis: "STEP 1: Indian handicrafts DECLINED, not increased → (A) wrong. STEP 2: Indian-owned factories grew slowly, not major result → (B) wrong. STEP 3: Commercialization of agriculture - farmers grew cash crops for export → (C) CORRECT. STEP 4: Urban population did NOT rapidly increase in 19th century → (D) wrong. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 53,
    theme: "Polity - President's Rule",
    whyAsked: "Clarifies effects of Article 356 proclamation",
    language: "Article 356 = President's Rule. Assembly powers go to Parliament. Assembly may be suspended/dissolved.",
    diagnosis: "STEP 1: Assembly is NOT automatically dissolved - may be suspended or dissolved → (A) wrong. STEP 2: Legislature's powers become exercisable by Parliament → (B) CORRECT. STEP 3: Article 19 is NOT automatically suspended → (C) wrong. STEP 4: President cannot directly make laws - Parliament makes laws → (D) wrong. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 54,
    theme: "Culture - Textile Heritage",
    whyAsked: "Maps traditional textiles to states",
    language: "Puthukkuli shawls = Tamil Nadu (Toda tribe). Sujni embroidery = Bihar, NOT Maharashtra. Uppada Jamdani = Andhra Pradesh, NOT Karnataka.",
    diagnosis: "STEP 1: Puthukkuli shawls - Toda tribe, Tamil Nadu → Pair 1 CORRECT. STEP 2: Sujni embroidery - Bihar, NOT Maharashtra → Pair 2 WRONG. STEP 3: Uppada Jamdani saris - Andhra Pradesh, NOT Karnataka → Pair 3 WRONG. Only Pair 1 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 55,
    theme: "Technology - GPS Applications",
    whyAsked: "Explores diverse applications of GPS technology",
    language: "GPS used in mobile phones, navigation, banking timestamps, power grid synchronization. Check each application.",
    diagnosis: "STEP 1: Mobile phone operations use GPS → Item 1 YES. STEP 2: Banking operations use GPS for location-based services, timestamps → Item 2 YES. STEP 3: Power grids use GPS for synchronization → Item 3 YES. All three → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 56,
    theme: "Economy - Government Securities",
    whyAsked: "Clarifies management of government debt",
    language: "RBI manages both Central and State government securities. Treasury bills = short-term government debt issued at discount.",
    diagnosis: "STEP 1: RBI manages both Central AND State Government securities → S1 WRONG. STEP 2: Only Central Government issues Treasury bills, not States → S2 CORRECT. STEP 3: Treasury bills ARE issued at discount from par value → S3 CORRECT. Answer: 2 and 3 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 57,
    theme: "Geography - Earth's History",
    whyAsked: "Explores Earth's geological and atmospheric evolution",
    language: "Magnetic field reversals = documented every few hundred thousand years. Early Earth atmosphere = no free oxygen. Life modified atmosphere.",
    diagnosis: "STEP 1: Earth's magnetic field has reversed multiple times in history → S1 CORRECT. STEP 2: Early Earth had NO free oxygen, NOT 54% oxygen → S2 WRONG. STEP 3: Living organisms, especially cyanobacteria, produced oxygen and modified atmosphere → S3 CORRECT. Answer: 1 and 3 → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 58,
    theme: "Technology - Cyber Security",
    whyAsked: "Identifies recent cybersecurity threats",
    language: "WannaCry, Petya = ransomware attacks. EternalBlue = exploit used by WannaCry. All cyberattack-related.",
    diagnosis: "STEP 1: WannaCry and Petya are ransomware that attacked computers globally. STEP 2: EternalBlue was exploit used in WannaCry attack. STEP 3: All three terms relate to CYBER ATTACKS, not exoplanets, cryptocurrency, or satellites. Answer → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 59,
    theme: "Environment - Conservation Agriculture",
    whyAsked: "Identifies sustainable farming practices",
    language: "Conservation Agriculture = minimum tillage, crop residues, crop rotation. Avoiding monoculture? Check if included.",
    diagnosis: "STEP 1: Avoiding monoculture → YES, promotes diversity. STEP 2: Minimum tillage → YES, core CA principle. STEP 3: Avoiding plantation crops → NO, NOT required. STEP 4: Crop residues to cover soil → YES, mulching. STEP 5: Crop sequencing/rotation → YES, core principle. Elements: 1, 2, 4, 5 but check official. Items 2, 4, 5 are core → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 60,
    theme: "Environment - Mass Extinction",
    whyAsked: "Clarifies the 'sixth mass extinction' concept",
    language: "'Sixth mass extinction' = current biodiversity crisis. Human activities causing species extinction at alarming rate.",
    diagnosis: "STEP 1: Option (A) describes monoculture impacts - one aspect. STEP 2: (B) describes meteorite scenario - past event. STEP 3: (C) describes GM crops - narrow focus. STEP 4: (D) comprehensively describes human-caused extinction drivers → CORRECT. Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 61,
    theme: "Technology - Navigation Systems",
    whyAsked: "Analyzes India's indigenous navigation system",
    language: "IRNSS/NavIC = 7 satellites (3 geostationary, 4 geosynchronous). Coverage = India + 1500 km beyond. Global coverage = future plan.",
    diagnosis: "STEP 1: IRNSS has 3 geostationary + 4 geosynchronous satellites → S1 CORRECT. STEP 2: Coverage area is India + about 1500 km, NOT 5500 sq km → S2 WRONG (wrong unit). STEP 3: Global coverage by 2019 - NOT achieved, IRNSS is regional → S3 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 62,
    theme: "Science - Einstein's Relativity",
    whyAsked: "Identifies predictions of General Theory of Relativity",
    language: "General Relativity predictions: gravity affects light, spacetime curvature, expanding universe. All three are valid.",
    diagnosis: "STEP 1: Light affected by gravity - gravitational lensing, proven by Eddington → Item 1 YES. STEP 2: Universe expanding - cosmological implication of GR → Item 2 YES. STEP 3: Matter warps spacetime - core GR concept → Item 3 YES. All three are predictions → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 63,
    theme: "Science - GM Mustard",
    whyAsked: "Analyzes India's genetically modified crop development",
    language: "GM mustard (DMH-11) developed by Delhi University. Uses barnase-barase system for hybridization. NOT for pest resistance.",
    diagnosis: "STEP 1: GM mustard uses barnase-barase genes from BACTERIA, not for pest resistance → S1 WRONG. STEP 2: Genes enable cross-pollination and hybridization → S2 CORRECT. STEP 3: Developed by Delhi University, NOT IARI-Punjab Agricultural University → S3 WRONG. Only Statement 2 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 64,
    theme: "Technology - Scientific Terms",
    whyAsked: "Matches scientific terms with their fields",
    language: "Belle II = particle physics experiment. Blockchain = cryptocurrency/digital ledger. CRISPR-Cas9 = gene editing.",
    diagnosis: "STEP 1: Belle II - Particle Physics, NOT AI → Pair 1 WRONG. STEP 2: Blockchain - Digital/Cryptocurrency technology → Pair 2 CORRECT. STEP 3: CRISPR-Cas9 - Gene editing, NOT Particle Physics → Pair 3 WRONG. Only Pair 2 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 65,
    theme: "Environment - Carbon Fertilization",
    whyAsked: "Clarifies CO2 effects on plant growth",
    language: "'Carbon fertilization' = increased CO2 leading to increased plant growth. Higher CO2 = enhanced photosynthesis.",
    diagnosis: "STEP 1: (A) describes increased plant growth due to higher CO2 - direct effect → CORRECT. STEP 2: (B) describes global warming, NOT carbon fertilization. STEP 3: (C) describes ocean acidification. STEP 4: (D) describes adaptation. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 66,
    theme: "Technology - Internet of Things",
    whyAsked: "Identifies IoT applications in daily life",
    language: "Smart devices communicating, automation, sensors = Internet of Things. The scenario describes interconnected smart devices.",
    diagnosis: "STEP 1: Alarm triggering geyser, smart mirror, refrigerator ordering groceries, car navigation - all devices connected and communicating. STEP 2: This is classic Internet of Things (IoT) scenario. STEP 3: NOT Border Gateway Protocol, NOT just Internet Protocol, NOT VPN. Answer → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 67,
    theme: "Economy - Solar Power",
    whyAsked: "Examines India's solar energy manufacturing",
    language: "India's position in silicon wafer manufacturing. Solar tariff determination - who sets it?",
    diagnosis: "STEP 1: India is NOT third largest silicon wafer manufacturer - China dominates → S1 WRONG. STEP 2: Solar tariffs determined by competitive bidding, NOT by Solar Energy Corporation of India → S2 WRONG. Neither correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 68,
    theme: "History - Colonial Trade",
    whyAsked: "Identifies Bengal's export commodities in 18th century",
    language: "Mid-18th century Bengal exports: cotton textiles, silk, saltpetre, opium were major items exported by East India Company.",
    diagnosis: "STEP 1: Raw cotton and opium were exported. STEP 2: Silk textiles were major export. STEP 3: Saltpetre (potassium nitrate) for gunpowder was key export. STEP 4: Option (D) lists cotton, silk, saltpetre, opium → matches historical record. Answer → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 69,
    theme: "History - Champaran Satyagraha",
    whyAsked: "Identifies unique aspects of Gandhi's first Satyagraha",
    language: "Champaran (1917) = Gandhi's first Satyagraha in India. Tinkathia system forced farmers to grow indigo. Peasant unrest connected to national movement.",
    diagnosis: "STEP 1: All-India participation of lawyers, students, women - occurred LATER. STEP 2: Dalit and Tribal involvement - not prominent in Champaran. STEP 3: Champaran connected PEASANT UNREST to national movement - significant aspect → CORRECT. STEP 4: Decrease in plantation crops - not main significance. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 70,
    theme: "History - Labour Movement",
    whyAsked: "Identifies founders of Hind Mazdoor Sabha",
    language: "Hind Mazdoor Sabha founded in 1948. Check which leaders were associated with its formation.",
    diagnosis: "STEP 1: Hind Mazdoor Sabha was founded by socialist leaders. STEP 2: Ashok Mehta, T.S. Ramanujam, G.G. Mehta were key founders → Option D. STEP 3: NOT Krishna Pillai-Namboodiripad (CPI), NOT JP-Deen Dayal (different ideologies), NOT C.P. Ramaswamy (different camp). Answer → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 71,
    theme: "Culture - Religious Sects",
    whyAsked: "Identifies Sthanakvasi sect's religious tradition",
    language: "Sthanakvasi = Jain sect that rejects idol worship. Different from Murtipujak Jains.",
    diagnosis: "STEP 1: Sthanakvasi is a sect within JAINISM. STEP 2: They worship in prayer halls (sthanak) without idols. STEP 3: NOT Buddhism, NOT Vaishnavism, NOT Shaivism. Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 72,
    theme: "Culture - Mughal Architecture",
    whyAsked: "Identifies materials used in iconic monuments",
    language: "Fatehpur Sikri = red sandstone mainly. Buland Darwaza uses red sandstone with white marble trim. Lucknow buildings = brick and stucco, NOT marble.",
    diagnosis: "STEP 1: Buland Darwaza and Khankah at Fatehpur Sikri - white marble used in some parts → S1 CORRECT. STEP 2: Bara Imambara and Rumi Darwaza at Lucknow - brick and lime mortar, NOT red sandstone and marble → S2 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 73,
    theme: "History - Foreign Travellers",
    whyAsked: "Identifies travellers who documented Indian diamonds",
    language: "Jean-Baptiste Tavernier, French traveler, extensively documented Indian diamonds and mines, especially Golconda.",
    diagnosis: "STEP 1: Francois Bernier - medical doctor, wrote about Mughal empire. STEP 2: Jean-Baptiste Tavernier - diamond merchant, detailed accounts of Indian diamonds and mines → CORRECT. STEP 3: Jean de Thevenot - general traveler. STEP 4: Abbe Carre - religious journey. Answer → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 74,
    theme: "Culture - Buddhist Concepts",
    whyAsked: "Identifies the future Buddha in Buddhist tradition",
    language: "Maitreya = the future Buddha who will appear when dharma is forgotten. Currently a bodhisattva in Tusita heaven.",
    diagnosis: "STEP 1: Avalokiteshvara = bodhisattva of compassion. STEP 2: Lokesvara = form of Avalokiteshvara. STEP 3: Maitreya = FUTURE BUDDHA, the next one to come → CORRECT. STEP 4: Padmapani = form of Avalokiteshvara. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 75,
    theme: "History - Subsidiary Alliance",
    whyAsked: "Identifies the purpose of Wellesley's Subsidiary Alliance",
    language: "Subsidiary Alliance = Indian rulers accept British protection, pay for British troops, accept British resident. NOT about Napoleonic danger.",
    diagnosis: "STEP 1: Maintain standing army at other's expense → YES, applied. STEP 2: Keep India safe from Napoleonic danger → NO, NOT a purpose. STEP 3: Fixed income for Company → NOT stated purpose. STEP 4: Establish British paramountcy → YES, strategic goal. 'Napoleonic danger' is NOT applicable → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 76,
    theme: "History - English Education",
    whyAsked: "Traces factors leading to English education in India",
    language: "1813 Charter Act allowed missionary education. 1823 General Committee on Public Instruction. Orientalist-Anglicist controversy (Macaulay's Minute 1835).",
    diagnosis: "STEP 1: Charter Act 1813 - allowed English education → Factor 1. STEP 2: General Committee of Public Instruction 1823 - managed education → Factor 2. STEP 3: Orientalist-Anglicist Controversy - led to English medium policy → Factor 3. All three contributed → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 77,
    theme: "Geography - Lakes of India",
    whyAsked: "Distinguishes natural from artificial lakes",
    language: "Kodaikanal = artificial lake (created by dam). Kolleru = natural lake. Nainital = natural lake. Renuka = natural lake.",
    diagnosis: "STEP 1: Kodaikanal Lake - created in 1863 by dam, ARTIFICIAL → Option A. STEP 2: Kolleru - natural freshwater lake. STEP 3: Nainital - natural lake formed by landslip. STEP 4: Renuka - natural lake. Kodaikanal is artificial → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 78,
    theme: "Polity - Skill Development",
    whyAsked: "Analyzes Pradhan Mantri Kaushal Vikas Yojana",
    language: "PMKVY is under Ministry of Skill Development, NOT Labour. Provides training in multiple skills including soft skills. Aligns with NSQF.",
    diagnosis: "STEP 1: PMKVY is under Ministry of SKILL DEVELOPMENT, NOT Labour and Employment → S1 WRONG. STEP 2: PMKVY includes soft skills, entrepreneurship, financial literacy training → S2 CORRECT. STEP 3: PMKVY aims to align unregulated workforce to NSQF → S3 CORRECT. Answer: 2 and 3 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 79,
    theme: "History - Political Organizations",
    whyAsked: "Traces name changes in political organizations",
    language: "All India Home Rule League (Annie Besant) changed its name to 'Swarajya Sabha' in 1920.",
    diagnosis: "STEP 1: All India Home Rule League was Annie Besant's organization. STEP 2: In 1920, it was renamed 'Swarajya Sabha'. STEP 3: Hindu Mahasabha maintained its name. South Indian Liberal Federation = Justice Party. Servants of India Society = Gokhale's organization. Answer → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 80,
    theme: "History - Chronology",
    whyAsked: "Sequences important events in Indian history",
    language: "Arya Samaj (1875), Neeldarpan (1860), Anandmath (1882), Satyendranath Tagore ICS (1863). Find earliest.",
    diagnosis: "STEP 1: Arya Samaj established = 1875. STEP 2: Neeldarpan written = 1860. STEP 3: Anandmath written = 1882. STEP 4: Satyendranath Tagore ICS success = 1863. EARLIEST = Neeldarpan (1860) → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 81,
    theme: "Environment - River Sand Mining",
    whyAsked: "Analyzes environmental impacts of sand extraction",
    language: "Heavy sand mining causes: riverbed erosion, groundwater depletion, water table lowering. Not salinity decrease.",
    diagnosis: "STEP 1: Decreased salinity - NOT caused by sand mining → Item 1 WRONG. STEP 2: Groundwater pollution - YES, exposed pollutants → Item 2 YES. STEP 3: Lowering of water table - YES, reduced recharge → Item 3 YES. Answer: 2 and 3 → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 82,
    theme: "Environment - Agricultural Soils",
    whyAsked: "Examines soil properties and processes",
    language: "Organic matter increases water holding capacity, not decreases. Soil plays role in sulphur cycle. Irrigation can cause salinization.",
    diagnosis: "STEP 1: High organic matter INCREASES water holding capacity, NOT decreases → S1 WRONG. STEP 2: Soil DOES play role in sulphur cycle → S2 WRONG (soil is involved). STEP 3: Irrigation over time can cause salinization → S3 CORRECT. Only Statement 3 → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 83,
    theme: "Environment - UN Initiatives",
    whyAsked: "Identifies origin of UN green economy initiative",
    language: "PAGE (Partnership for Action on Green Economy) was launched at Rio+20 UN Conference on Sustainable Development in 2012.",
    diagnosis: "STEP 1: Rio 2012 (Rio+20) - PAGE launched here → Option B. STEP 2: Johannesburg 2002 - earlier, before PAGE. STEP 3: Paris 2015 - climate agreement, not PAGE launch. STEP 4: New Delhi 2016 - not the origin. Answer → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 84,
    theme: "Technology - 3D Printing",
    whyAsked: "Identifies applications of additive manufacturing",
    language: "3D printing applications: food items, medical devices, automotive parts, surgical implants. Data processing is NOT a direct application.",
    diagnosis: "STEP 1: Confectionery items - YES, 3D printed food. STEP 2: Bionic ears - YES, biomedical applications. STEP 3: Automotive industry - YES, prototyping and parts. STEP 4: Reconstructive surgeries - YES, medical implants. STEP 5: Data processing - NO, not direct application. Items 1,2,3,4 → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 85,
    theme: "Geography - Volcanism",
    whyAsked: "Identifies India's only active volcano",
    language: "Barren Island in Andaman & Nicobar = India's only active volcano. Last major eruption before 2017 was in 1991, but it has been intermittently active.",
    diagnosis: "STEP 1: Barren Island is in Indian territory (Andaman Sea) → S1 CORRECT. STEP 2: Barren Island is about 135 km NE of Port Blair, NOT 140 km east of Great Nicobar → S2 WRONG. STEP 3: Erupted in 1991 and has had activity since (2017 eruption) → S3 WRONG (not inactive since 1991). Only Statement 1 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 86,
    theme: "Environment - Invasive Species",
    whyAsked: "Examines ecological impact of Prosopis juliflora",
    language: "Prosopis juliflora = 'vilayati keekar' = invasive species that reduces biodiversity. Spreads rapidly, competes with native plants.",
    diagnosis: "STEP 1: (A) Extract used in cosmetics - NO, not main reason for news. STEP 2: (B) Reduces biodiversity in area where it grows - YES, invasive species impact → CORRECT. STEP 3: (C) Used in pesticides - NO, not the reason. Answer → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 87,
    theme: "Environment - Coral Reefs",
    whyAsked: "Analyzes global distribution and significance of coral reefs",
    language: "Coral reefs in tropical waters. Australia, Indonesia, Philippines host major reefs. Coral reefs have high biodiversity, possibly more phyla than rainforests.",
    diagnosis: "STEP 1: Most coral reefs are in tropical waters → S1 CORRECT. STEP 2: More than one-third of coral reefs in Australia, Indonesia, Philippines → S2 CORRECT. STEP 3: Coral reefs host more animal phyla than tropical rainforests → S3 CORRECT. All three → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 88,
    theme: "Environment - Climate Initiatives",
    whyAsked: "Identifies organizers of climate action initiative",
    language: "'Momentum for Change: Climate Neutral Now' is an initiative of UNFCCC Secretariat for climate action.",
    diagnosis: "STEP 1: NOT IPCC (scientific body). STEP 2: NOT UNEP (environmental body). STEP 3: UNFCCC Secretariat organizes 'Momentum for Change' initiatives → CORRECT. STEP 4: NOT World Meteorological Organization. Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 89,
    theme: "History - Colonial Educational Institutions",
    whyAsked: "Matches institutions with their founders",
    language: "Sanskrit College Benaras = Jonathan Duncan. Calcutta Madrasa = Warren Hastings. Fort William College = Lord Wellesley.",
    diagnosis: "STEP 1: Sanskrit College at Benaras - Jonathan Duncan (1791), NOT William Jones → Pair 1 WRONG. STEP 2: Calcutta Madrasa - Warren Hastings (1781) → Pair 2 CORRECT. STEP 3: Fort William College - Lord Wellesley (1800), NOT Arthur Wellesley → Pair 3 WRONG. Only Pair 2 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 90,
    theme: "Geography - Regional Conflicts",
    whyAsked: "Maps regional identities to countries",
    language: "Catalonia = Spain (independence movement). Crimea = Ukraine, NOT Hungary. Mindanao = Philippines (Muslim region). Oromia = Ethiopia, NOT Nigeria.",
    diagnosis: "STEP 1: Catalonia - Spain → Pair 1 CORRECT. STEP 2: Crimea - Ukraine (annexed by Russia), NOT Hungary → Pair 2 WRONG. STEP 3: Mindanao - Philippines → Pair 3 CORRECT. STEP 4: Oromia - Ethiopia, NOT Nigeria → Pair 4 WRONG. Correct pairs: 1 and 3 → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 91,
    theme: "History - Post-Independence Chronology",
    whyAsked: "Sequences major events in independent India",
    language: "First communist government = Kerala 1957. SBI name change = 1955. Air India nationalization = 1953. Goa liberation = 1961.",
    diagnosis: "STEP 1: Air India nationalized = 1953 (earliest). STEP 2: Imperial Bank renamed SBI = 1955. STEP 3: First communist government (Kerala) = 1957. STEP 4: Goa became part of India = 1961 (latest). Order: 3-2-1-4 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 92,
    theme: "Polity - Right to Privacy",
    whyAsked: "Identifies constitutional source of privacy right",
    language: "Right to Privacy recognized as part of Article 21 (Right to Life and Personal Liberty) by Supreme Court in K.S. Puttaswamy case (2017).",
    diagnosis: "STEP 1: Privacy is under Article 21, not Article 14 or 17 or 24. STEP 2: Article 21 + freedoms in Part III = correct constitutional basis. STEP 3: Not about 42nd or 44th Amendment. Answer → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 93,
    theme: "Economy - MSP Crops",
    whyAsked: "Identifies crops covered under Minimum Support Price",
    language: "MSP announced for major crops. Areca nut, coffee, turmeric are NOT covered under MSP. Check each item.",
    diagnosis: "STEP 1: Areca nut - NO MSP. STEP 2: Barley - YES, MSP covered. STEP 3: Coffee - NO MSP. STEP 4: Finger millet - YES, MSP covered. STEP 5: Groundnut - YES, MSP covered. STEP 6: Sesamum - YES, MSP covered. STEP 7: Turmeric - NO MSP. Items with MSP: 2, 4, 5, 6 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 94,
    theme: "Geography - Wildlife Sanctuaries",
    whyAsked: "Locates Pakhui Wildlife Sanctuary",
    language: "Pakhui Wildlife Sanctuary is in Arunachal Pradesh. Also known as Pakke Tiger Reserve.",
    diagnosis: "STEP 1: Pakhui/Pakke is located in Arunachal Pradesh → Option A. STEP 2: NOT in Manipur, NOT in Meghalaya, NOT in Nagaland. Answer → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 95,
    theme: "Science - Satellite Launch Vehicles",
    whyAsked: "Distinguishes PSLV from GSLV capabilities",
    language: "PSLV = polar launches, Earth observation. GSLV = geostationary, communication satellites. PSLV cannot launch geostationary satellites.",
    diagnosis: "STEP 1: PSLV launches Earth resource satellites, GSLV launches communication satellites → S1 CORRECT. STEP 2: Satellites appearing 'fixed in sky' = geostationary, launched by GSLV, NOT PSLV → S2 WRONG. STEP 3: GSLV Mk III is THREE-stage, NOT four-stage → S3 WRONG. Only Statement 1 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 96,
    theme: "Economy - Public Sector Banking",
    whyAsked: "Analyzes trends in public sector bank reforms",
    language: "Capital infusion has varied over time. SBI associate banks merger happened in 2017.",
    diagnosis: "STEP 1: Capital infusion has NOT steadily increased - fluctuates based on need → S1 WRONG. STEP 2: Associate banks merged with SBI in 2017 → S2 CORRECT. Only Statement 2 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 97,
    theme: "Economy - GST Exemptions",
    whyAsked: "Identifies GST-exempted items",
    language: "GST exemptions: cereals, eggs, newspapers. Processed/canned fish may have GST. Check each item.",
    diagnosis: "STEP 1: Cereal grains hulled - EXEMPTED under GST → Item 1 YES. STEP 2: Chicken eggs cooked - EXEMPTED under GST → Item 2 YES. STEP 3: Fish processed and canned - NOT exempted, attracts GST → Item 3 NO. STEP 4: Newspapers - EXEMPTED under GST → Item 4 YES. Exempted: 1, 2, 4 → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 98,
    theme: "Environment - Forest Rights",
    whyAsked: "Analyzes provisions of Forest Rights Act 2006",
    language: "Critical Wildlife Habitat is defined in FRA 2006. Baigas got habitat rights in 2018. Ministry determines rights through process.",
    diagnosis: "STEP 1: Critical Wildlife Habitat defined in Forest Rights Act 2006 → S1 CORRECT. STEP 2: Baigas ( Particularly Vulnerable Tribal Group) got habitat rights - first in India → S2 CORRECT. STEP 3: District Level Committee decides habitat rights, NOT Union Ministry directly → S3 WRONG. Answer: 1 and 2 → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 99,
    theme: "Environment - Plant Disease Spread",
    whyAsked: "Identifies agents of plant disease transmission",
    language: "Plant diseases spread by wind, rain (water), insects (birds can carry pathogens). Dust can also spread diseases.",
    diagnosis: "STEP 1: Birds - can spread plant diseases through droppings and movement → Item 1 YES. STEP 2: Dust blowing - can carry fungal spores → Item 2 YES. STEP 3: Rain - spreads diseases through water splash → Item 3 YES. STEP 4: Wind - major disease spreader → Item 4 YES. All four → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 100,
    theme: "Economy - Organic Farming",
    whyAsked: "Analyzes India's organic farming framework",
    language: "NPOP operated under Ministry of Commerce, NOT Rural Development. APEDA is secretariat. Sikkim became first fully organic state in 2016.",
    diagnosis: "STEP 1: NPOP operated under Ministry of COMMERCE, NOT Rural Development → S1 WRONG. STEP 2: APEDA functions as Secretariat for NPOP → S2 CORRECT. STEP 3: Sikkim became India's first fully organic State in 2016 → S3 CORRECT. Answer: 2 and 3 → B",
    ans: "B",
    subject: "economy"
  }
];
