import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, PageOrientation, 
        HeadingLevel, BorderStyle, WidthType, PageNumber,
        ShadingType, VerticalAlign, PageBreak } from 'docx';
import fs from 'fs';

// Questions data for 2017
const questions2017 = [
  { q: 1, theme: "Polity - Private Member's Bill", whyAsked: "Decodes parliamentary procedures accessible to ordinary MPs beyond party structures", language: "TRAP: 'Nominated by President' - mixing appointment with election types. 'First time in history' - absolute claims in UPSC are almost always FALSE. Parliament 70+ years old makes 'first ever' highly improbable.", diagnosis: "Statement 2 contains extreme phrase 'for the first time in history.' With Parliament functioning 70+ years, standard procedures rarely have 'first ever' occurrences - eliminates B and C. Private member = any MP NOT minister, NOT just nominated members. Statement 1 incorrectly equates 'private member' with 'nominated member' - eliminates A and C. Both wrong → D", ans: "D", subject: "polity" },
  { q: 2, theme: "History - Vedic vs Harappan Culture", whyAsked: "Distinguishes material cultures through archaeological and textual evidence comparison", language: "TRAP: 'Iron' in Statement 2 - Iron Age in India started around 1000 BCE, while IVC declined by 1900 BCE. This temporal impossibility is the key elimination point.", diagnosis: "Iron Age India ~1000 BCE, IVC declined ~1900 BCE - IVC people could NOT have known iron → S2 definitively WRONG. Eliminates options containing S2 (B, D). Between A and C: Horse central to Aryan culture (evidenced by 'ashvamedha'), while no horse remains at Harappan sites → S3 CORRECT. Horse evidence supports C → C", ans: "C", subject: "history" },
  { q: 3, theme: "Economy - Skill Development", whyAsked: "Tests awareness of government schemes targeting informal workforce certification", language: "'Recognition of Prior Learning' = validating existing skills, not new training. Focus on 'traditional channels' - construction workers acquire skills on job but lack formal certificates.", diagnosis: "RPL certifies skills ALREADY acquired through informal/traditional routes - construction workers learn on-site without certificates. Option A directly describes this. NOT about university enrollment (B), job reservation (C), or new trainees (D). A is correct", ans: "A", subject: "economy" },
  { q: 4, theme: "Environment - Ecological Corridors", whyAsked: "Maps critical wildlife corridors connecting fragmented habitats", language: "'Link between Eastern and Western Ghats' - needs a location in the GAP between these ranges. Sathyamangalam sits in the crucial connecting strip.", diagnosis: "Sathyamangalam Tiger Reserve (Tamil Nadu) located in the critical gap connecting Eastern and Western Ghats - elephant corridor. Nallamala (Andhra), Nagarhole (Karnataka-Kerala), Seshachalam (Andhra) don't bridge the two ghats. A is correct", ans: "A", subject: "environment" },
  { q: 5, theme: "Polity - Equality Principles", whyAsked: "Explores philosophical foundations of equality in democratic framework", language: "'Absence of' - looking for what equality ELIMINATES. Equality means no special treatment for anyone - privileges contradict equality.", diagnosis: "Equality requires equal treatment for all - privileges (special rights for some) directly contradict this. Privileges = inequality by definition. Restraints (B), Competition (C), Ideology (D) can coexist with equality. A is correct", ans: "A", subject: "polity" },
  { q: 6, theme: "Environment - Wildlife Trade Monitoring", whyAsked: "Identifies organizations combating illegal wildlife trafficking globally", language: "TRAP: 'Bureau under UNEP' - sounds official but TRAFFIC is actually a JOINT program of WWF and IUCN, not a UN body.", diagnosis: "TRAFFIC = joint program of WWF and IUCN, NOT UNEP bureau → S1 WRONG. Eliminates A and C. TRAFFIC's mission is indeed ensuring wildlife trade doesn't threaten conservation → S2 CORRECT. B is correct", ans: "B", subject: "environment" },
  { q: 7, theme: "Polity - Constitutional Amendments", whyAsked: "Traces progressive additions to Directive Principles through amendments", language: "42nd Amendment (1976) = 'Mini Constitution' - added several provisions. Worker participation in management fits the socialist leanings of that era.", diagnosis: "42nd Amendment added: (a) Equal pay - already existed in Article 39(d). (b) Worker participation in management - ADDED by 42nd Amendment as Article 43A. (c) Right to work - already in Article 41. (d) Living wage - already in Article 43. B (Participation of workers) was NEW addition → B", ans: "B", subject: "polity" },
  { q: 8, theme: "Polity - Rights Theory", whyAsked: "Distinguishes the direction of rights claims in constitutional framework", language: "TRAP: 'Privileges' vs 'Claims' - Rights are entitlements citizens can DEMAND, not mere privileges granted benevolently. Direction: Citizens claim AGAINST State.", diagnosis: "Rights are claims citizens make AGAINST the State for protection and enforcement - State has DUTY to fulfill. NOT State's claims against citizens (A). NOT mere privileges that can be withdrawn (B, D). Citizens claim against State → C", ans: "C", subject: "polity" },
  { q: 9, theme: "Current Affairs - Global Indices", whyAsked: "Tests knowledge of publishers behind major international rankings", language: "'Global Gender Gap Index' - think economic forum context. Gender gaps discussed at Davos meetings.", diagnosis: "Global Gender Gap Index published by World Economic Forum (WEF) annually since 2006. NOT UN Human Rights Council (B), NOT UN Women (C), NOT WHO (D). WEF = Davos = economic development with gender focus → A", ans: "A", subject: "currentAffairs" },
  { q: 10, theme: "Science - Government Initiatives", whyAsked: "Distinguishes actual government schemes from plausible-sounding alternatives", language: "TRAP: 'Smart Cities' connection - name suggests urban development but SIH is about INNOVATION and PROBLEM-SOLVING, not infrastructure.", diagnosis: "S1 claims 'centrally sponsored scheme for Smart Cities' - WRONG, SIH is a hackathon COMPETITION, not urban scheme. Eliminates A. S2 'initiative to identify digital innovations for solving problems' - CORRECT, that's exactly what a hackathon does. S3 'all financial transactions digital' - WRONG, not about payments. Only S2 → B", ans: "B", subject: "science" },
  { q: 11, theme: "Economy - Monetary Policy Framework", whyAsked: "Clarifies India's inflation targeting mechanism and institutional structure", language: "TRAP: '12-member body' and 'reconstituted every year' - sounds bureaucratic but actual MPC is 6 members with 4-year terms. Numbers in UPSC often trap.", diagnosis: "MPC decides RBI benchmark rates → S1 CORRECT. MPC = 6 members (3 RBI + 3 Government), NOT 12; 4-year term, NOT annual reconstitution → S2 WRONG. MPC chaired by RBI Governor, NOT Finance Minister → S3 WRONG. Only S1 → A", ans: "A", subject: "economy" },
  { q: 12, theme: "Culture - Performing Arts", whyAsked: "Tests knowledge of classical dance-drama traditions from Northeast", language: "'Cymbals only' - absolute statements like 'only' are traps. Most classical performances use multiple instruments.", diagnosis: "Manipuri Sankirtana = song and dance performance → S1 CORRECT. 'Cymbals only' is ABSOLUTE claim - actually uses drums (pung), cymbals (kartal) etc. → S2 WRONG. Performed to narrate Krishna's life → S3 CORRECT. 1 and 3 only → B", ans: "B", subject: "history" },
  { q: 13, theme: "History - Land Revenue Systems", whyAsked: "Identifies architects of ryotwari settlement distinguishing it from zamindari", language: "'Ryotwari' = direct settlement with cultivator (ryot). Cornwallis associated with Permanent Settlement (zamindari), not ryotwari.", diagnosis: "Cornwallis = Permanent Settlement (1793) = Zamindari system → NOT ryotwari, so S1 WRONG. Eliminates A, B, D. Alexander Read and Thomas Munro introduced ryotwari in Madras Presidency → S2 and S3 CORRECT. 2 and 3 only → C", ans: "C", subject: "history" },
  { q: 14, theme: "Environment - Bioremediation", whyAsked: "Evaluates natural techniques for environmental cleanup applications", language: "TRAP: 'Readily and completely treated' - heavy metals like cadmium and lead are NOTORIOUSLY difficult to bioremediate. 'Completely' is the trap word.", diagnosis: "Bioremediation enhances natural biodegradation → S1 CORRECT. Heavy metals (Cd, Pb) are NOT readily bioremediated - they're persistent pollutants that accumulate → S2 WRONG. Genetic engineering CAN create specialized microbes → S3 CORRECT. 1 and 3 only → C", ans: "C", subject: "environment" },
  { q: 15, theme: "History - Labour Legislation", whyAsked: "Traces colonial-era industrial relations framework", language: "1929 = pre-independence labour law. 'Trade Disputes Act' - looking for dispute resolution mechanism, not worker empowerment.", diagnosis: "Trade Disputes Act 1929 provided for: System of tribunals for settling disputes + BAN on strikes in public utility services. NOT worker participation (A), NOT arbitrary management powers (B), NOT British Court intervention (C). D is correct - tribunals and strike ban", ans: "D", subject: "history" },
  { q: 16, theme: "Polity - Decentralization", whyAsked: "Identifies the essence of local self-governance philosophy", language: "'Best explained as' - looking for the THEORETICAL concept. Local self-government = power going DOWN to local level = democratic decentralization.", diagnosis: "Local self-government = power distributed downward to local bodies = democratic DECENTRALIZATION. Federalism (A) = Centre-State division. Administrative delegation (C) = bureaucratic transfer. Direct democracy (D) = people deciding directly. Democratic decentralization = B", ans: "B", subject: "polity" },
  { q: 17, theme: "Polity - DPSP Nature", whyAsked: "Clarifies the non-justiciable character of Directive Principles", language: "'Limitations upon' - TRAP! DPSPs are GUIDELINES, not limitations. They DIRECT but don't CONSTRAIN. 'Neither 1 nor 2' likely if understanding DPSP nature.", diagnosis: "DPSPs are GUIDELINES for governance, NOT limitations on legislative or executive function. They're non-justiciable - cannot be enforced by courts. They DIRECT but don't LIMIT. Neither legislature nor executive is CONSTRAINED by DPSPs. D is correct - Neither 1 nor 2", ans: "D", subject: "polity" },
  { q: 18, theme: "International - Economic Integration", whyAsked: "Maps regional economic integration initiatives globally", language: "'Digital Single Market Strategy' - single market = economic integration. Digital = technology focus. EU famous for 'single market' concept.", diagnosis: "'Single Market' is EU's signature economic integration project. 'Digital Single Market Strategy' is EU initiative for seamless digital access across member states. NOT ASEAN (A), NOT BRICS (B), NOT G20 (D). EU = C", ans: "C", subject: "international" },
  { q: 19, theme: "Geography - Coastal Phenomena", whyAsked: "Identifies unique tidal phenomena along Indian coastline", language: "'Sea water recedes... can walk on sea floor' - extreme tidal variation. Chandipur in Odisha famous for 'vanishing sea' - water recedes up to 5 km during ebb tide.", diagnosis: "Chandipur Beach (Odisha) - unique phenomenon where sea recedes up to 5 km during ebb tide, allowing people to walk on seabed. Bhavnagar (A), Bheemunipatnam (B), Nagapattinam (D) don't have this extreme tidal range. C is correct", ans: "C", subject: "geography" },
  { q: 20, theme: "Polity - Anti-Corruption Laws", whyAsked: "Examines provisions of benami property legislation", language: "TRAP: 'Does not provide for any appellate mechanism' - absolute negative claims are often WRONG. Most laws have appeals provision.", diagnosis: "Owner unaware of transaction = NOT benami? WRONG - benami determined by who PAID, not owner's knowledge → S1 WRONG. Benami properties ARE liable for confiscation → S2 CORRECT. Act DOES provide for Appellate Tribunal → S3 WRONG. Only S2 → B", ans: "B", subject: "polity" },
  { q: 21, theme: "Environment - Ecological Consequences", whyAsked: "Analyzes cascade effects of species population decline in ecosystems", language: "'Fungal infections' - butterflies don't control fungal infections directly. This tests understanding of what butterflies actually DO in ecosystems.", diagnosis: "Butterflies = pollinators → decline affects pollination → S1 CORRECT. Butterflies don't control fungal infections → S2 WRONG. Butterflies = food for birds, wasps, spiders → their decline affects predators → S3 CORRECT. 1 and 3 only → C", ans: "C", subject: "environment" },
  { q: 22, theme: "Environment - Biofuel Technology", whyAsked: "Evaluates feasibility of algae-based biofuels for developing nations", language: "TRAP: 'Seas only and not on continents' - algae can grow in freshwater, wastewater, anywhere with light and nutrients. 'Only' is the trap.", diagnosis: "Algae biofuel CAN be produced on land (ponds, photobioreactors), NOT seas only → S1 WRONG. Requires high expertise/technology for setup → S2 CORRECT. Large-scale facilities raise ecological/social concerns → S3 CORRECT. 2 and 3 only → B", ans: "B", subject: "environment" },
  { q: 23, theme: "Polity - Nutrition Programs", whyAsked: "Tests knowledge of POSHAN Abhiyaan objectives", language: "POSHAN = POShan through nutrition. Focus on anaemia, malnutrition awareness. Millets/promotion may be under other schemes.", diagnosis: "S1 - Creating awareness on malnutrition among pregnant/lactating women → CORRECT. S2 - Reducing anaemia among children, adolescent girls, women → CORRECT. S3 - Millets consumption promotion → NOT explicit NNM objective. S4 - Poultry eggs → NOT in NNM. 1 and 2 only → A", ans: "A", subject: "polity" },
  { q: 24, theme: "History - Labour Movement", whyAsked: "Distinguishes between actual provisions and popular misconceptions about early labour laws", language: "'Factories Act 1881... fix wages... trade unions' - sounds progressive but colonial laws were LIMITED. First factories act focused on child labour, not wages or unions.", diagnosis: "Factories Act 1881 dealt with child labour and working hours, NOT wages or trade unions → S1 WRONG. N.M. Lokhande WAS pioneer of labour movement in Bombay → S2 CORRECT. Only 2 → B", ans: "B", subject: "history" },
  { q: 25, theme: "Environment - Climate Mitigation", whyAsked: "Identifies geological carbon storage options for climate change mitigation", language: "Carbon sequestration = storing CO2 underground. All three options (coal seams, depleted reservoirs, saline formations) are studied storage sites.", diagnosis: "Abandoned coal seams → CAN store CO2 → S1 CORRECT. Depleted oil/gas reservoirs → CAN store CO2 → S2 CORRECT. Deep saline formations → CAN store CO2 → S3 CORRECT. All three are potential carbon sequestration sites. D is correct", ans: "D", subject: "environment" },
  { q: 26, theme: "History - Constitutional Reforms", whyAsked: "Clarifies purpose of British committees examining Indian administration", language: "'Butler Committee 1927' - pre-independence committee. 'Indian States' = Princely States. Butler Committee examined relations between British India and Princely States.", diagnosis: "Butler Committee (1927) = examine relations between Government of India and Indian Princely States. NOT about jurisdiction (A), Secretary of State powers (B), press censorship (C). D is correct - improve relationship with Indian States", ans: "D", subject: "history" },
  { q: 27, theme: "Economy - Trade Policy", whyAsked: "Examines WTO-compatibility of domestic content requirements", language: "'Domestic Content Requirement' = mandating local sourcing. Famous dispute = India's solar program required local content, challenged by USA at WTO.", diagnosis: "Domestic Content Requirement = requirement that certain percentage of goods/services be sourced domestically. In news regarding India's National Solar Mission - USA challenged India's DCR at WTO. A is correct - solar power production", ans: "A", subject: "economy" },
  { q: 28, theme: "International - Nuclear Security", whyAsked: "Distinguishes UN-affiliated bodies from independent initiatives", language: "TRAP: 'Under aegis of United Nations' - Nuclear Security Summits were Obama-initiated, NOT UN initiatives. 'Organ of IAEA' - IPFM is independent NGO.", diagnosis: "Nuclear Security Summits initiated by USA (Obama), NOT under UN → S1 WRONG. International Panel on Fissile Materials = INDEPENDENT NGO, NOT IAEA organ → S2 WRONG. Neither correct → D", ans: "D", subject: "international" },
  { q: 29, theme: "Polity - Pension Schemes", whyAsked: "Clarifies eligibility for National Pension System", language: "NPS = National Pension System. Who can join? Government employees from certain date, and ANY citizen voluntarily. Check who's EXCLUDED.", diagnosis: "NPS open to: All citizens (voluntary), Central Govt employees joining on/after 1 April 2004, State Govt employees (if state adopted). Option C = State Govt employees joining after notification → CORRECT eligibility. C is correct", ans: "C", subject: "polity" },
  { q: 30, theme: "Geography - River Systems", whyAsked: "Maps Himalayan river systems and their tributaries", language: "TRAP: 'Same source as Brahmaputra' - Teesta originates from Pauhunri Lake (Sikkim), Brahmaputra from Angsi Glacier (Tibet). Different sources!", diagnosis: "Teesta and Brahmaputra have DIFFERENT sources → S1 WRONG. Eliminates A, D. Rangeet originates in Sikkim and IS a tributary of Teesta → S2 CORRECT. Teesta joins Brahmaputra in Bangladesh, NOT directly Bay of Bengal → S3 WRONG. Only 2 → B", ans: "B", subject: "geography" },
  { q: 31, theme: "Science - Disease Transmission", whyAsked: "Tests awareness of emerging viral diseases and their transmission modes", language: "Zika virus = mosquito-borne. Same mosquito as Dengue = Aedes aegypti. Sexual transmission also documented.", diagnosis: "Zika transmitted by Aedes mosquito (same as dengue) in tropical regions → S1 CORRECT. Sexual transmission of Zika is documented → S2 CORRECT. Both correct → C", ans: "C", subject: "science" },
  { q: 32, theme: "Economy - Quality Standards", whyAsked: "Distinguishes Indian certification marks from international ones", language: "TRAP: 'AGMARK... issued by FAO' - AGMARK is Indian certification under Directorate of Marketing and Inspection, NOT FAO (UN body).", diagnosis: "BIS standard mark IS mandatory for automotive tyres/tubes → S1 CORRECT. AGMARK is issued by Government of INDIA, NOT FAO → S2 WRONG. Only 1 → A", ans: "A", subject: "economy" },
  { q: 33, theme: "Economy - Agricultural Marketing", whyAsked: "Examines e-platform for agricultural trade integration", language: "e-NAM = electronic National Agriculture Market. Pan-India trading platform + farmers get nationwide market access.", diagnosis: "e-NAM IS a pan-India electronic trading portal → S1 CORRECT. Farmers DO get access to nationwide market with quality-based pricing → S2 CORRECT. Both correct → C", ans: "C", subject: "economy" },
  { q: 34, theme: "Polity - Intellectual Property", whyAsked: "Clarifies India's IPR policy framework and international commitments", language: "'Doha Development Agenda' and 'TRIPS' - India's policy reflects commitments. DIPP is nodal agency for IPR in India.", diagnosis: "India's IPR Policy reiterates commitment to Doha Agenda and TRIPS → S1 CORRECT. Department of Industrial Policy and Promotion (DIPP) is nodal agency for IPR regulation → S2 CORRECT. Both correct → C", ans: "C", subject: "polity" },
  { q: 35, theme: "Environment - Wildlife Protection", whyAsked: "Distinguishes protection levels under Wildlife Protection Act schedules", language: "Schedule I = HIGHEST protection. Animals listed cannot be hunted except under specific legal provisions. All three (Gharial, Wild Ass, Wild Buffalo) are in Schedule I.", diagnosis: "Gharial → Schedule I. Indian Wild Ass → Schedule I. Wild Buffalo → Schedule I. ALL THREE cannot be hunted except under legal provisions. D is correct", ans: "D", subject: "environment" },
  { q: 36, theme: "Polity - Fundamental Duties", whyAsked: "Clarifies the nature and enforceability of Fundamental Duties", language: "'Legislative process provided to enforce' - Fundamental Duties are non-justiciable. No legislative process exists for enforcement.", diagnosis: "No legislative process exists to enforce Fundamental Duties → S1 WRONG. Fundamental Duties are NOT correlative to legal duties - they're moral obligations → S2 WRONG. Neither correct → D", ans: "D", subject: "polity" },
  { q: 37, theme: "History - Political Associations", whyAsked: "Matches nationalist leaders with their organizational contributions", language: "British Indian Association = 1851, Bengal. Madras Mahajana Sabha = 1884. Indian Association = 1876 by Surendranath Banerjea.", diagnosis: "Radhakanta Deb → First President of British Indian Association → Pair 1 CORRECT. Gazulu Lakshminarasu Chetty founded Madras Native Association, NOT Mahajana Sabha → Pair 2 WRONG. Surendranath Banerjea founded Indian Association → Pair 3 CORRECT. 1 and 3 only → B", ans: "B", subject: "history" },
  { q: 38, theme: "Polity - Constitutional Philosophy", whyAsked: "Identifies values enshrined in the Preamble", language: "Preamble lists: Justice, Liberty, Equality, Fraternity. 'Economic liberty' is NOT explicitly mentioned - liberty types are: thought, expression, belief, faith and worship.", diagnosis: "Preamble mentions: Liberty of thought, expression, belief, faith, worship. 'Economic liberty' is NOT explicitly mentioned. B is what is NOT embodied → B", ans: "B", subject: "polity" },
  { q: 39, theme: "Economy - Quality Infrastructure", whyAsked: "Clarifies institutional framework for quality standards in India", language: "QCI = Quality Council of India. Set up by Government and industry together. Chairman appointed by Prime Minister.", diagnosis: "QCI set up jointly by Government and Industry → S1 CORRECT. Chairman appointed by Prime Minister on industry recommendations → S2 CORRECT. Both correct → C", ans: "C", subject: "economy" },
  { q: 40, theme: "Economy - Banking Sector", whyAsked: "Examines purpose of differentiated banking licenses", language: "Small Finance Banks = financial inclusion. Target: small businesses, marginal farmers. NOT specifically youth entrepreneurs.", diagnosis: "Credit to small business units → S1 CORRECT. Credit to small and marginal farmers → S2 CORRECT. Encouraging young entrepreneurs specifically → NOT the stated purpose. 1 and 2 only → A", ans: "A", subject: "economy" },
  { q: 41, theme: "International - Housing Conferences", whyAsked: "Tests knowledge of Asia-Pacific regional cooperation on urban issues", language: "TRAP: 'India hosts ALL Annual Ministerial Conferences' - absolute claims like 'all' are usually WRONG. First APMCHUD was in India, but not all.", diagnosis: "First APMCHUD held in India 2006 → S1 CORRECT. India does NOT host ALL conferences - rotates among member countries → S2 WRONG. Only 1 → A", ans: "A", subject: "international" },
  { q: 42, theme: "Polity - Democratic Theory", whyAsked: "Identifies the fundamental virtue of democratic governance", language: "Democracy's strength = involves ORDINARY people, not just elites. 'Intelligence and character of ordinary men and women' captures participatory essence.", diagnosis: "Democracy's virtue = calls into activity the intelligence and character of ORDINARY citizens, not just elites. NOT executive strengthening (B), NOT superior individuals (C), NOT party workers (D). A is correct", ans: "A", subject: "polity" },
  { q: 43, theme: "Science - Digital Payments", whyAsked: "Analyzes implications of unified payment infrastructure", language: "UPI = Unified Payments Interface. Direct bank-to-bank transfers. Key benefit = subsidies reach intended beneficiaries directly.", diagnosis: "Mobile wallets still useful for various purposes → A not primary consequence. Digital currency replacing physical → B not realistic timeframe. FDI inflows increasing → C not direct consequence. Direct transfer of subsidies becoming very effective → D is primary benefit of UPI-linked accounts. D is correct", ans: "D", subject: "science" },
  { q: 44, theme: "Science - Physics Concepts", whyAsked: "Matches scientific terms with their domain of study", language: "'Event Horizon', 'Singularity', 'String Theory', 'Standard Model' - all relate to understanding the UNIVERSE and its fundamental nature.", diagnosis: "Event Horizon = black hole boundary. Singularity = black hole center. String Theory = fundamental particles. Standard Model = particle physics. ALL relate to Observation and understanding of the Universe. A is correct", ans: "A", subject: "science" },
  { q: 45, theme: "Science - Agricultural Biotechnology", whyAsked: "Explores applications of genome sequencing in crop improvement", language: "Genome sequencing = reading DNA. Applications: identify genes, develop varieties faster, understand plant-pathogen relationships.", diagnosis: "Identify genetic markers for disease/drought resistance → S1 CORRECT. Reduce time to develop new varieties → S2 CORRECT. Decipher host-pathogen relationships → S3 CORRECT. All three are valid applications. D is correct", ans: "D", subject: "science" },
  { q: 46, theme: "Polity - Forms of Government", whyAsked: "Identifies the key advantage of parliamentary democracy", language: "Parliamentary system = Executive responsible to Legislature. Key advantage = ACCOUNTABILITY through this responsibility.", diagnosis: "Executive and legislature working independently → NOT parliamentary feature (that's presidential). Continuity and efficiency → NOT main advantage. Executive RESPONSIBLE to legislature → main advantage of parliamentary form. C is correct", ans: "C", subject: "polity" },
  { q: 47, theme: "Polity - Rights and Duties", whyAsked: "Clarifies philosophical relationship between rights and duties", language: "Rights and Duties are CORRELATIVE - my right implies your duty, and vice versa. They exist together.", diagnosis: "Rights and duties are correlative - every right implies corresponding duty → A CORRECT. Rights are NOT independent of society (B). Rights AND duties both important (C, D oversimplify). A is correct", ans: "A", subject: "polity" },
  { q: 48, theme: "Polity - Constitutional Philosophy", whyAsked: "Identifies where constitution-makers' vision is captured", language: "Preamble = 'identity card' of Constitution. It reflects the MIND of makers - their ideals, values, and vision.", diagnosis: "Preamble embodies the mind and philosophy of constitution-makers. Fundamental Rights (B), DPSPs (C), Duties (D) are specific provisions. PREAMBLE reflects the underlying philosophy. A is correct", ans: "A", subject: "polity" },
  { q: 49, theme: "Geography - Indian States", whyAsked: "Tests knowledge of Indian geography and state connectivity", language: "Kohima (Nagaland) to Kottayam (Kerala). Must pass through: Nagaland → Assam → West Bengal → Odisha/Jharkhand → Andhra Pradesh → Tamil Nadu → Kerala. Count minimum states.", diagnosis: "Route: Nagaland → Assam → West Bengal → Odisha → Andhra Pradesh → Tamil Nadu → Kerala = 7 states. Include origin and destination = 7. B is correct", ans: "B", subject: "geography" },
  { q: 50, theme: "Polity - Parliamentary Control", whyAsked: "Identifies mechanisms for legislative oversight of executive", language: "Parliament controls Council of Ministers through various tools. Adjournment motion, Question Hour, Supplementary questions all serve this purpose.", diagnosis: "Adjournment motion = control tool → S1 CORRECT. Question Hour = control tool → S2 CORRECT. Supplementary questions = control tool → S3 CORRECT. All three are mechanisms of parliamentary control. D is correct", ans: "D", subject: "polity" },
  { q: 51, theme: "History - Medieval Kingdoms", whyAsked: "Maps maritime trade networks of medieval Indian kingdoms", language: "Kakatiya kingdom = Warangal region (Telangana). Motupalli was their important port on east coast.", diagnosis: "Kakatiya kingdom's important seaport was Motupalli, a major trading center. Kakinada (A), Machilipatnam (C), Nelluru (D) not primary Kakatiya ports. B is correct", ans: "B", subject: "history" },
  { q: 52, theme: "Environment - Climate Initiatives", whyAsked: "Distinguishes EU initiatives from other international bodies", language: "TRAP: 'Coordinated by WRI and WBCSD' - GCCA is EU initiative, coordinated by EU/UN, not WRI/WBCSD. Looking for the CORRECT statements.", diagnosis: "GCCA IS an initiative of European Union → S1 CORRECT. Provides technical/financial support to developing countries → S2 CORRECT. Coordinated by EU, NOT WRI/WBCSD → S3 WRONG. 1 and 2 only → A", ans: "A", subject: "environment" },
  { q: 53, theme: "History - Buddhist Sects", whyAsked: "Distinguishes Buddhist philosophical schools from Jain ones", language: "TRAP: 'Sautrantika and Sammitiya were sects of Jainism' - these are BUDDHIST sects, not Jain! Knowing this immediately eliminates all options with Statement 1.", diagnosis: "Sautrantika and Sammitiya are BUDDHIST sects, NOT Jain → S1 WRONG. Eliminates A, C, D. Sarvastivadins held that phenomena exist in latent form → S2 CORRECT. Only 2 → B", ans: "B", subject: "history" },
  { q: 54, theme: "Geography - Mediterranean Region", whyAsked: "Maps countries bordering the Mediterranean Sea", language: "Mediterranean Sea borders: Lebanon, Syria, Turkey, etc. Jordan and Iraq are INLAND - they do NOT have Mediterranean coastline.", diagnosis: "Jordan → NO Mediterranean coast. Iraq → NO Mediterranean coast. Lebanon → YES Mediterranean coast. Syria → YES Mediterranean coast. Pairs 3 and 4 only → C", ans: "C", subject: "geography" },
  { q: 55, theme: "Economy - Infrastructure Finance", whyAsked: "Clarifies structure and corpus of national investment funds", language: "TRAP: 'Organ of NITI Aayog' - NIIF is separate entity, not NITI Aayog organ. '4,00,000 crore corpus' - actual corpus is much smaller.", diagnosis: "NIIF is NOT an organ of NITI Aayog - it's a separate entity → S1 WRONG. Corpus is NOT ₹4,00,000 crore - it's around ₹40,000 crore → S2 WRONG. Neither correct → D", ans: "D", subject: "economy" },
  { q: 56, theme: "International - Infrastructure Development", whyAsked: "Identifies World Bank's role in facilitating infrastructure PPPs", language: "Global Infrastructure Facility = World Bank collaboration for PPP infrastructure projects. Mobilizes private capital.", diagnosis: "GIF is World Bank collaboration facilitating PPPs for infrastructure → B CORRECT. NOT ASEAN initiative (A). NOT OECD collaboration (C). NOT UNCTAD funded (D). B is correct", ans: "B", subject: "international" },
  { q: 57, theme: "Polity - Electoral Process", whyAsked: "Clarifies nomination requirements for Lok Sabha elections", language: "Nomination for Lok Sabha = name must be in electoral roll of ANY constituency (not necessarily the one contesting). Indian citizen whose name appears in electoral roll.", diagnosis: "Anyone residing in India → A too broad, must be citizen. Resident of same constituency → B too restrictive. Citizen with name in electoral roll of ANY constituency → C CORRECT. Any citizen → D too broad. C is correct", ans: "C", subject: "polity" },
  { q: 58, theme: "Geography - Indian Geographic Features", whyAsked: "Tests factual knowledge about distribution of geographic features", language: "TRAP: 'Himalayas spread over five States only' - Himalayas span J&K, Himachal, Uttarakhand, Sikkim, Arunachal, West Bengal, Assam - MORE than five!", diagnosis: "Himalayas span MORE than five states → S1 WRONG. Western Ghats span MORE than five states → S2 WRONG. Pulicat Lake IS spread over two states (Andhra Pradesh and Tamil Nadu) → S3 CORRECT. Only 3 → B", ans: "B", subject: "geography" },
  { q: 59, theme: "Environment - Water Quality", whyAsked: "Identifies the purpose of Biological Oxygen Demand measurement", language: "BOD = Biological Oxygen Demand. Measures oxygen consumed by microorganisms decomposing organic matter. HIGH BOD = HIGH pollution.", diagnosis: "BOD measures oxygen needed by microbes to decompose organic matter = indicator of organic pollution in aquatic ecosystems. NOT blood oxygen (A), NOT forest ecosystems (B), NOT high altitude regions (D). C is correct - pollution assay in aquatic ecosystems", ans: "C", subject: "environment" },
  { q: 60, theme: "International - Urban Development", whyAsked: "Clarifies UN-Habitat's role in sustainable urbanization", language: "TRAP: 'Partners are governments or local urban authorities ONLY' - 'Only' is trap word. UN-Habitat partners with NGOs, private sector, communities too.", diagnosis: "UN-Habitat mandated to promote sustainable towns/cities → S1 CORRECT. Partners are NOT ONLY governments/local authorities → S2 WRONG. UN-Habitat contributes to poverty reduction and sanitation access → S3 CORRECT. 1 and 3 only → B", ans: "B", subject: "international" },
  { q: 61, theme: "Polity - Skill Development Framework", whyAsked: "Examines competency-based certification and educational mobility", language: "NSQF = National Skills Qualifications Framework. Allows mobility between vocational and general education. Certification through formal AND informal learning.", diagnosis: "NSQF allows competency certification through BOTH formal AND informal learning → S1 WRONG (says 'only through formal'). Mobility between vocational and general education IS an expected outcome → S2 CORRECT. Only 2 → B", ans: "B", subject: "polity" },
  { q: 62, theme: "History - Constitutional Reforms", whyAsked: "Identifies the dyarchy system under Government of India Act 1919", language: "Dyarchy (diarchy) = 'two rules'. Under Montagu-Chelmsford Reforms 1919, provincial subjects DIVIDED into reserved and transferred.", diagnosis: "Dyarchy = division of provincial subjects into two categories (reserved and transferred). NOT division of legislature (A), NOT double government (B), NOT two sets of rulers (C). D is correct - division of subjects delegated to provinces", ans: "D", subject: "history" },
  { q: 63, theme: "Polity - Employment Services", whyAsked: "Clarifies institutional location and target group of national employment initiatives", language: "TRAP: 'Department of Personnel and Training' - NCS is under Ministry of Labour and Employment. 'Uneducated youth' - targets ALL job seekers.", diagnosis: "NCS is under Ministry of Labour and Employment, NOT Personnel and Training → S1 WRONG. NCS targets ALL job seekers, NOT just uneducated youth → S2 WRONG. Neither correct → D", ans: "D", subject: "polity" },
  { q: 64, theme: "Economy - Banking Reforms", whyAsked: "Identifies RBI schemes for resolving stressed banking assets", language: "S4A = Scheme for Sustainable Structuring of Stressed Assets. RBI scheme for restructuring corporate debt facing genuine difficulties.", diagnosis: "S4A is RBI scheme for restructuring corporate debt → B CORRECT. NOT ecological costs (A). NOT disinvestment (C). NOT Insolvency Code provision (D). B is correct", ans: "B", subject: "economy" },
  { q: 65, theme: "Environment - Climate Coalition", whyAsked: "Distinguishes unique initiatives from common misconceptions", language: "TRAP: 'Unique initiative of G20' - CCAC is NOT a G20 initiative. It was launched by UNEP and six countries including USA.", diagnosis: "CCAC is NOT G20 initiative → S1 WRONG. CCAC DOES focus on methane, black carbon, hydrofluorocarbons → S2 CORRECT. Only 2 → B", ans: "B", subject: "environment" },
  { q: 66, theme: "Geography - Ocean Phenomena", whyAsked: "Clarifies Indian Ocean Dipole and its relationship with monsoon", language: "TRAP: 'Western Indian Ocean and Eastern Pacific Ocean' - IOD is difference between Western and EASTERN Indian Ocean, NOT Pacific!", diagnosis: "IOD is difference between Western and EASTERN INDIAN Ocean, NOT Eastern Pacific → S1 WRONG. IOD CAN influence El Nino's impact on monsoon → S2 CORRECT. Only 2 → B", ans: "B", subject: "geography" },
  { q: 67, theme: "Environment - Wildlife Conservation", whyAsked: "Maps habitats of endangered species for conservation awareness", language: "Gharial = fish-eating crocodilian. National Chambal Sanctuary is prime gharial habitat. Chambal River famous for gharial conservation.", diagnosis: "Gharials found in Chambal River - National Chambal Sanctuary is prime habitat. NOT Bhitarkanika (A) - that's for saltwater crocodiles. NOT Pulicat (C) - lake. NOT Deepor Beel (D) - wetland. B is correct", ans: "B", subject: "environment" },
  { q: 68, theme: "International - Maritime Cooperation", whyAsked: "Examines regional maritime security cooperation frameworks", language: "TRAP: 'Inaugural IONS held in India in 2015' - Inaugural IONS was in 2008, NOT 2015. IONS is voluntary initiative for maritime cooperation.", diagnosis: "Inaugural IONS was in 2008, NOT 2015 → S1 WRONG. IONS IS a voluntary initiative for maritime cooperation → S2 CORRECT. Only 2 → B", ans: "B", subject: "international" },
  { q: 69, theme: "History - Art and Architecture", whyAsked: "Identifies locations of famous Indian paintings", language: "Bodhisattva Padmapani = famous painting of Buddhist art. Found at Ajanta caves (Maharashtra). Classic example of Gupta-period art.", diagnosis: "Bodhisattva Padmapani painting is at Ajanta Caves → A CORRECT. NOT Badami (B), NOT Bagh (C), NOT Ellora (D). A is correct", ans: "A", subject: "history" },
  { q: 70, theme: "Culture - Religious Traditions", whyAsked: "Matches cultural festivals with their communities", language: "Chaliha Sahib = Sindhi festival. Nanda Raj Jaat Yatra = Uttarakhand (Kumaon). Wari-Warkari = Maharashtra (Varkari movement).", diagnosis: "Chaliha Sahib Festival - Sindhis → Pair 1 CORRECT. Nanda Raj Jaat Yatra - Kumaon region, NOT Gonds → Pair 2 WRONG. Wari-Warkari - Maharashtra, NOT Santhals → Pair 3 WRONG. Only 1 → A", ans: "A", subject: "history" },
  { q: 71, theme: "Environment - Agricultural Practices", whyAsked: "Identifies water conservation techniques in farming", language: "Water conservation: reduced tillage, crop residue, gypsum in sodic soils. All three help conserve water.", diagnosis: "Reduced/zero tillage = conserves soil moisture → S1 CORRECT. Gypsum before irrigation = improves water infiltration in sodic soils → S2 CORRECT. Crop residue remains = mulching, reduces evaporation → S3 CORRECT. All three help water conservation. D is correct", ans: "D", subject: "environment" },
  { q: 72, theme: "Polity - Agricultural Schemes", whyAsked: "Clarifies objectives of soil health assessment program", language: "TRAP: 'Expanding cultivable area under irrigation' and 'loans based on soil quality' - Soil Health Card is about FERTILIZER recommendations, not irrigation or loans.", diagnosis: "Expanding irrigation area → NOT objective → S1 WRONG. Loans based on soil quality → NOT objective → S2 WRONG. Checking overuse of fertilizers → CORRECT objective → S3 CORRECT. Only 3 → B", ans: "B", subject: "polity" },
  { q: 73, theme: "Science - Food Safety", whyAsked: "Matches products with potential contaminants", language: "Lipstick may contain lead. Soft drinks may contain brominated vegetable oils. Chinese fast food often contains MSG (monosodium glutamate).", diagnosis: "Lipstick - Lead → Pair 1 CORRECT. Soft drinks - Brominated vegetable oils → Pair 2 CORRECT. Chinese fast food - Monosodium glutamate → Pair 3 CORRECT. All three correctly matched. D is correct", ans: "D", subject: "science" },
  { q: 74, theme: "Science - Display Technology", whyAsked: "Compares OLED technology advantages over LCD", language: "OLED = Organic Light Emitting Diode. Advantages: flexible substrates, transparent displays, roll-up displays. All three are possible.", diagnosis: "OLED on flexible plastic substrates → S1 CORRECT. Roll-up displays embedded in clothing → S2 CORRECT. Transparent displays → S3 CORRECT. All three are advantages of OLED. C is correct", ans: "C", subject: "science" },
  { q: 75, theme: "History - Temple Architecture", whyAsked: "Identifies locations of famous Sun temples", language: "Sun temples: Arasavalli (Andhra Pradesh), Konark (Odisha), Modhera (Gujarat). Amarakantak and Omkareshwar are NOT Sun temples.", diagnosis: "Arasavalli = Sun temple → S1 CORRECT. Amarakantak = NOT Sun temple → S2 WRONG. Omkareshwar = Shiva temple, NOT Sun temple → S3 WRONG. Only 1 → A", ans: "A", subject: "history" },
  { q: 76, theme: "Polity - Electoral System", whyAsked: "Clarifies winning requirements and constitutional conventions", language: "TRAP: '50 percent of votes polled' - India follows FIRST-PAST-THE-POST, winner just needs MORE votes than others, NOT 50%. 'Speaker to majority, Deputy to Opposition' - convention but NOT constitutional requirement.", diagnosis: "Winner does NOT need 50% votes - needs only plurality → S1 WRONG. Speaker/Deputy Speaker allocation is CONVENTION, NOT constitutional provision → S2 WRONG. Neither correct → D", ans: "D", subject: "polity" },
  { q: 77, theme: "Economy - Economic Reforms", whyAsked: "Analyzes consequences of 1991 liberalization", language: "Post-1991: Services share increased, agriculture share DECREASED in GDP. Exports share increased. FDI increased. Forex reserves increased enormously.", diagnosis: "Agriculture share in GDP DECREASED, not increased → S1 WRONG. India's exports share in world trade increased → S2 CORRECT. FDI inflows increased → S3 CORRECT. Forex reserves increased enormously → S4 CORRECT. 2, 3, 4 only → B", ans: "B", subject: "economy" },
  { q: 78, theme: "Science - Biotechnology", whyAsked: "Identifies applications of nuclear transfer technology", language: "Somatic Cell Nuclear Transfer = SCNT. Used for REPRODUCTIVE CLONING. Famous example: Dolly the sheep.", diagnosis: "SCNT is used for reproductive cloning of animals → C CORRECT. NOT biolarvicides (A). NOT biodegradable plastics (B). NOT disease-free organisms (D). C is correct", ans: "C", subject: "science" },
  { q: 79, theme: "Economy - Payment Infrastructure", whyAsked: "Clarifies NPCI's role in financial inclusion and payment systems", language: "NPCI = National Payments Corporation of India. Promotes financial inclusion. Launched RuPay card payment scheme.", diagnosis: "NPCI promotes financial inclusion → S1 CORRECT. NPCI launched RuPay card scheme → S2 CORRECT. Both correct → C", ans: "C", subject: "economy" },
  { q: 80, theme: "Environment - Tiger Conservation", whyAsked: "Identifies technology applications in wildlife monitoring", language: "M-STrIPES = Monitoring System for Tigers - Intensive Protection and Ecological Status. Technology for tiger reserve management.", diagnosis: "M-STrIPES is software for tiger reserve monitoring and management. NOT captive breeding (A). Maintenance of Tiger Reserves → B CORRECT. NOT navigation (C). NOT highways (D). B is correct", ans: "B", subject: "environment" },
  { q: 81, theme: "Economy - Tax Reforms", whyAsked: "Identifies actual benefits of GST implementation", language: "TRAP: 'Reduce Current Account Deficit' and 'overtake China' - GST is about domestic tax unification, NOT forex or international comparison.", diagnosis: "GST creates single market by replacing multiple taxes → S1 CORRECT. GST does NOT directly reduce CAD or increase forex → S2 WRONG. GST does NOT guarantee overtaking China → S3 WRONG. Only 1 → A", ans: "A", subject: "economy" },
  { q: 82, theme: "International - Trade Negotiations", whyAsked: "Identifies India's major trade negotiation partners", language: "BTIA = Broad-based Trade and Investment Agreement. India-EU BTIA has been under negotiation for years.", diagnosis: "India-EU BTIA has been under long negotiation. European Union → A CORRECT. NOT GCC (B), NOT OECD (C), NOT SCO (D). A is correct", ans: "A", subject: "international" },
  { q: 83, theme: "International - Trade Agreements", whyAsked: "Clarifies WTO Trade Facilitation Agreement timeline and status", language: "TFA = Trade Facilitation Agreement. Part of Bali Package 2013. India ratified it. Came into force in February 2017, NOT January 2016.", diagnosis: "India ratified TFA → S1 CORRECT. TFA is part of Bali Ministerial Package 2013 → S2 CORRECT. TFA came into force in February 2017, NOT January 2016 → S3 WRONG. 1 and 2 only → A", ans: "A", subject: "international" },
  { q: 84, theme: "International - Strategic Ports", whyAsked: "Analyzes strategic significance of Chabahar Port for India", language: "Chabahar = Iran port developed by India. Provides access to Afghanistan and Central Asia BYPASSING Pakistan.", diagnosis: "Chabahar gives India access to Afghanistan and Central Asia WITHOUT depending on Pakistan → C CORRECT. NOT African trade (A). NOT Arab relations (B). NOT Iraq-Pakistan pipeline (D). C is correct", ans: "C", subject: "international" },
  { q: 85, theme: "Polity - Cyber Security", whyAsked: "Identifies entities legally required to report cyber incidents", language: "IT Act requires: Service providers, Data centres, Body corporates - ALL THREE to report cyber security incidents.", diagnosis: "All three - service providers, data centres, body corporates - are legally mandated to report cyber incidents under IT Act rules. D is correct", ans: "D", subject: "polity" },
  { q: 86, theme: "Polity - Electoral Rights", whyAsked: "Clarifies legal status of voting rights in India", language: "TRAP: 'Fundamental Right' - Right to vote is NOT a fundamental right. It's a constitutional right under Article 326, but can be regulated by law.", diagnosis: "Right to vote is NOT a Fundamental Right - it's a Constitutional Right under Article 326. NOT Natural Right (B). Constitutional Right → C CORRECT. NOT just Legal Right (D). C is correct", ans: "C", subject: "polity" },
  { q: 87, theme: "Science - Space Research", whyAsked: "Identifies purpose of gravitational wave detection projects", language: "eLISA = evolved Laser Interferometer Space Antenna. Purpose: detect GRAVITATIONAL WAVES predicted by Einstein's General Relativity.", diagnosis: "eLISA is for detecting gravitational waves → B CORRECT. NOT neutrinos (A). NOT missile defence (C). NOT solar flares (D). B is correct", ans: "B", subject: "science" },
  { q: 88, theme: "Polity - Education Initiatives", whyAsked: "Clarifies objectives of volunteer engagement in schools", language: "TRAP: 'Famous foreign educational institutions' - Vidyanjali is about volunteers in GOVERNMENT schools, NOT foreign institutions.", diagnosis: "Foreign institutions opening campuses → NOT Vidyanjali → S1 WRONG. Increase quality of government schools with private/community help → S2 CORRECT. Encourage voluntary contributions for infrastructure → S3 CORRECT. 2 and 3 only → D", ans: "D", subject: "polity" },
  { q: 89, theme: "Polity - Rural Development", whyAsked: "Identifies objectives of higher education institution engagement", language: "Unnat Bharat Abhiyan = connecting higher education institutions with rural areas for development through appropriate technology.", diagnosis: "Unnat Bharat Abhiyan connects higher education institutions with local communities for development challenges → B CORRECT. NOT literacy (A). NOT research power (C). NOT human capital funds (D). B is correct", ans: "B", subject: "polity" },
  { q: 90, theme: "Polity - Electoral Commission", whyAsked: "Clarifies composition and functions of Election Commission", language: "TRAP: 'Five-member body' - ECI has Chief Election Commissioner + 2 Election Commissioners = 3 members, NOT 5. 'Ministry decides schedule' - ECI decides, NOT Ministry.", diagnosis: "ECI is 3-member body (1 CEC + 2 ECs), NOT 5 → S1 WRONG. ECI decides election schedule, NOT Home Ministry → S2 WRONG. ECI does resolve party split/merger disputes → S3 CORRECT. Only 3 → D", ans: "D", subject: "polity" },
  { q: 91, theme: "Environment - Wildlife Protection", whyAsked: "Clarifies implications of Schedule I protection under Wildlife Act", language: "Schedule I = HIGHEST protection level. Tiger is in Schedule I. Animals in Schedule I get same protection as tiger.", diagnosis: "Schedule I animals enjoy same level of protection as tiger → A CORRECT. NOT about extinction imminent (B). NOT about endemic (C). A is correct", ans: "A", subject: "environment" },
  { q: 92, theme: "Polity - Judicial Review", whyAsked: "Identifies the scope of judicial review in Indian constitutional framework", language: "Judicial Review = judiciary's power to examine constitutionality of laws and executive actions. Core constitutional principle.", diagnosis: "Judicial Review = power to pronounce upon constitutionality of laws and executive orders → A CORRECT. NOT questioning wisdom (B). NOT reviewing before assent (C). NOT reviewing own judgments (D). A is correct", ans: "A", subject: "polity" },
  { q: 93, theme: "History - Freedom Movement Timeline", whyAsked: "Tests chronological sequencing of major independence movement events", language: "Second Round Table Conference = 1931. Quit India Movement = 1942. RIN Mutiny = 1946. Sequence: 3-2-1.", diagnosis: "Second Round Table Conference → 1931. Quit India Movement → 1942. RIN Mutiny → 1946. Correct sequence: 3-2-1 → C", ans: "C", subject: "history" },
  { q: 94, theme: "Economy - Fiscal Indicators", whyAsked: "Analyzes trends in India's fiscal metrics over the decade", language: "Tax revenue and fiscal deficit trends: Both have fluctuated, NOT steadily increased. Tax-GDP ratio improved but not steadily. Fiscal deficit varied.", diagnosis: "Tax revenue as % of GDP - fluctuated, NOT steadily increased → S1 WRONG. Fiscal deficit as % of GDP - fluctuated, NOT steadily increased → S2 WRONG. Neither correct → D", ans: "D", subject: "economy" },
  { q: 95, theme: "Environment - Wildlife Translocation", whyAsked: "Maps proposed lion translocation sites for conservation", language: "Gir lions (Gujarat) proposed to be translocated to Kuno Palpur Wildlife Sanctuary (Madhya Pradesh) for species conservation.", diagnosis: "Lions from Gir proposed for translocation to Kuno Palpur Wildlife Sanctuary → B CORRECT. NOT Corbett (A), NOT Mudumalai (C), NOT Sariska (D). B is correct", ans: "B", subject: "environment" },
  { q: 96, theme: "Polity - President's Rule", whyAsked: "Clarifies consequences of Article 356 proclamation", language: "President's Rule: Council of Ministers removed (MUST happen), Assembly may be dissolved OR suspended (not must), Local bodies NOT necessarily affected.", diagnosis: "Assembly dissolution is NOT NECESSARY consequence - may be suspended → S1 NOT necessarily. Council of Ministers removal IS necessary → S2 IS consequence. Local bodies dissolution is NOT consequence → S3 NOT necessarily. 1 and 3 only are NOT necessarily consequences → B", ans: "B", subject: "polity" },
  { q: 97, theme: "Polity - Fundamental Rights", whyAsked: "Identifies provisions under Right against Exploitation", language: "Article 23: Traffic in human beings, forced labour prohibited. Article 24: Child labour in factories/mines prohibited. Untouchability (Article 17) and minorities (Article 29) are different rights.", diagnosis: "Prohibition of traffic in human beings and forced labour → Article 23 → CORRECT. Abolition of untouchability → Article 17, NOT Right against Exploitation → NOT included. Protection of minorities → Article 29, NOT Right against Exploitation → NOT included. Prohibition of child labour → Article 24 → CORRECT. 1 and 4 only → C", ans: "C", subject: "polity" },
  { q: 98, theme: "Geography - Island Geography", whyAsked: "Maps proximity of Indian territories to neighboring countries", language: "Great Nicobar = southernmost Andaman & Nicobar. Closest to Sumatra (Indonesia) - just across the Six Degree Channel.", diagnosis: "Great Nicobar closest to Sumatra (Indonesia) - about 150 km across Six Degree Channel. Borneo (B), Java (C), Sri Lanka (D) are further away. A is correct", ans: "A", subject: "geography" },
  { q: 99, theme: "Polity - Cabinet Government", whyAsked: "Identifies the principle underlying Cabinet system", language: "Cabinet Government = collective responsibility to the people through Parliament. Core principle of parliamentary democracy.", diagnosis: "Cabinet system ensures collective responsibility of Government to people through Parliament → C CORRECT. NOT minimizing criticism (A). NOT speeding activities (B). NOT strengthening head's hands (D). C is correct", ans: "C", subject: "polity" },
  { q: 100, theme: "Polity - Federalism", whyAsked: "Distinguishes features of Indian federalism from other federations", language: "TRAP: 'Result of an agreement among federating units' - Indian federalism is NOT based on agreement of states. States cannot secede. Constitution is supreme, not a treaty.", diagnosis: "Independent judiciary → FEATURE of Indian federalism. Powers divided between Centre and States → FEATURE. Unequal representation in Rajya Sabha → FEATURE. Result of agreement among federating units → NOT a feature (India is a UNION, not a treaty-based federation). D is NOT a feature → D", ans: "D", subject: "polity" }
];

// Subject counts
const subjectCount2017 = {
  polity: 21,
  economy: 14,
  geography: 7,
  history: 16,
  environment: 15,
  science: 12,
  currentAffairs: 1,
  international: 14
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };
const headerBorders = { top: { style: BorderStyle.SINGLE, size: 1, color: "1E3A5F" }, bottom: { style: BorderStyle.SINGLE, size: 1, color: "1E3A5F" }, left: tableBorder, right: tableBorder };

// Create document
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
        run: { size: 48, bold: true, color: "1E3A5F", font: "Times New Roman" },
        paragraph: { spacing: { before: 400, after: 200 }, alignment: AlignmentType.CENTER }
      },
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 32, bold: true, color: "1E3A5F", font: "Times New Roman" },
        paragraph: { spacing: { before: 300, after: 150 } }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 26, bold: true, color: "2B5F8A", font: "Times New Roman" },
        paragraph: { spacing: { before: 200, after: 100 } }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1080, bottom: 1440, left: 1080 },
        size: { orientation: PageOrientation.LANDSCAPE }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "UPSC Prelims 2017 PYQ Analysis", size: 18, color: "666666" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", size: 18 }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18 }),
            new TextRun({ text: " of ", size: 18 }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18 })
          ]
        })]
      })
    },
    children: [
      // Title
      new Paragraph({
        heading: HeadingLevel.TITLE,
        children: [new TextRun("UPSC Prelims 2017 PYQ Pattern Analysis")]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Comprehensive Question-by-Question Analysis | 100 Questions | English Section Only", size: 20, color: "666666" })]
      }),
      
      // Subject Distribution
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("Subject Distribution")]
      }),
      new Paragraph({
        spacing: { after: 150, line: 250 },
        children: [new TextRun({ text: `Polity & Governance: ${subjectCount2017.polity} | Economy: ${subjectCount2017.economy} | History & Culture: ${subjectCount2017.history} | Environment: ${subjectCount2017.environment} | Science & Technology: ${subjectCount2017.science} | Geography: ${subjectCount2017.geography} | International Relations: ${subjectCount2017.international} | Current Affairs: ${subjectCount2017.currentAffairs}`, size: 20 })]
      }),
      
      // Analysis Methodology
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("Analysis Methodology")]
      }),
      new Paragraph({
        spacing: { after: 100, line: 250 },
        children: [
          new TextRun({ text: "Theme: ", bold: true }),
          new TextRun("Core subject/topic being tested. "),
          new TextRun({ text: "Why Asked: ", bold: true }),
          new TextRun("UPSC's intent behind the question. "),
          new TextRun({ text: "Language Trap: ", bold: true }),
          new TextRun("Tricky wording and common misconceptions. "),
          new TextRun({ text: "Logical Diagnosis: ", bold: true }),
          new TextRun("Reasoning-based approach to arrive at the correct answer.")
        ]
      }),
      
      // Questions Table Header
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 300 },
        children: [new TextRun("Question Analysis Table")]
      }),
      
      // Table
      new Table({
        columnWidths: [600, 1600, 2200, 2200, 2800, 600],
        margins: { top: 60, bottom: 60, left: 80, right: 80 },
        rows: [
          // Header Row
          new TableRow({
            tableHeader: true,
            children: [
              new TableCell({
                borders: headerBorders,
                width: { size: 600, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Q.No", bold: true, color: "FFFFFF", size: 18 })] })]
              }),
              new TableCell({
                borders: headerBorders,
                width: { size: 1600, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Theme", bold: true, color: "FFFFFF", size: 18 })] })]
              }),
              new TableCell({
                borders: headerBorders,
                width: { size: 2200, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Why Asked", bold: true, color: "FFFFFF", size: 18 })] })]
              }),
              new TableCell({
                borders: headerBorders,
                width: { size: 2200, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Language Trap", bold: true, color: "FFFFFF", size: 18 })] })]
              }),
              new TableCell({
                borders: headerBorders,
                width: { size: 2800, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Logical Diagnosis", bold: true, color: "FFFFFF", size: 18 })] })]
              }),
              new TableCell({
                borders: headerBorders,
                width: { size: 600, type: WidthType.DXA },
                shading: { fill: "1E3A5F", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Ans", bold: true, color: "FFFFFF", size: 18 })] })]
              })
            ]
          }),
          // Data Rows
          ...questions2017.map((q, index) => new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                width: { size: 600, type: WidthType.DXA },
                shading: { fill: index % 2 === 0 ? "FFFFFF" : "F8FAFC", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(q.q), bold: true, size: 18 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 1600, type: WidthType.DXA },
                shading: { fill: index % 2 === 0 ? "FFFFFF" : "F8FAFC", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ children: [new TextRun({ text: q.theme, size: 17 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2200, type: WidthType.DXA },
                shading: { fill: index % 2 === 0 ? "FFFFFF" : "F8FAFC", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ children: [new TextRun({ text: q.whyAsked, size: 17 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2200, type: WidthType.DXA },
                shading: { fill: index % 2 === 0 ? "FFFBEB" : "FEF3C7", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ children: [new TextRun({ text: q.language, size: 17, color: "92400E" })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 2800, type: WidthType.DXA },
                shading: { fill: index % 2 === 0 ? "FFFFFF" : "F8FAFC", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ children: [new TextRun({ text: q.diagnosis, size: 17 })] })]
              }),
              new TableCell({
                borders: cellBorders,
                width: { size: 600, type: WidthType.DXA },
                shading: { fill: "DCFCE7", type: ShadingType.CLEAR },
                verticalAlign: VerticalAlign.CENTER,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: q.ans, bold: true, size: 18, color: "166534" })] })]
              })
            ]
          }))
        ]
      }),
      
      // Note
      new Paragraph({
        spacing: { before: 300 },
        children: [new TextRun({ text: "Note: All 100 questions are valid for scoring. Hindi questions have been excluded from this analysis.", size: 18, italics: true, color: "666666" })]
      })
    ]
  }]
});

// Save document
const outputPath = '/home/z/my-project/download/UPSC_2017_PYQ_Analysis.docx';
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outputPath, buffer);
  console.log('Document created: ' + outputPath);
}).catch(err => {
  console.error('Error creating document:', err);
});
