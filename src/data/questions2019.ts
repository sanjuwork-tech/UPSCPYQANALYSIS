// UPSC Prelims 2019 PYQ Analysis - 100 Valid Questions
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

export const questions2019: Question[] = [
  // HISTORY (Questions 1, 4-17)
  {
    q: 1,
    theme: "Mughal Administration - Jagirdar vs Zamindar",
    whyAsked: "Probes pre-colonial land systems and their differences from British Permanent Settlement",
    language: "'In lieu of' = ask: exchange for WHAT? 'Hereditary' trap - Mughal ≠ British system. UPSC tests confusion between Mughal and colonial land tenure.",
    diagnosis: "STEP 1: Jagirdar = military/admin service, NOT judicial. S1 says 'judicial duties' - trap! STEP 2: Zamindar had FIXED revenue obligation to state. 'Without obligation' would mean free land - impossible! STEP 3: Hereditary? Mughals transferred jagirs to prevent local power. Both false → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 2,
    theme: "Land Reforms - Ceiling Laws",
    whyAsked: "Evaluates post-independence agrarian reform achievements and limitations",
    language: "'Family as unit' trap - UPSC tests whether you know actual vs claimed policy. 'Landless' = test of reform scope.",
    diagnosis: "STEP 1: Ceiling = per INDIVIDUAL, not family. (A) eliminated. STEP 2: Did all landless get land? NO - reforms were partial. (B) says 'providing' - too absolute? But AIM was redistribution. STEP 3: Cash crops result? No direct link. STEP 4: Exemptions existed for plantations. Best answer captures AIM → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 3,
    theme: "International Reports - Global Competitiveness",
    whyAsked: "Identifies major global indices and their publishers",
    language: "UPSC tests memorization of report-publisher pairs. 'Competitiveness' = think Davos/WEF, not UN bodies.",
    diagnosis: "STEP 1: Global Competitiveness → World Economic Forum (WEF). Known for Davos meeting. STEP 2: IMF = monetary issues, not competitiveness. STEP 3: UNCTAD = trade. World Bank = development. WEF = competitiveness → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 4,
    theme: "Colonial Legislation - Charter Act 1813",
    whyAsked: "Traces gradual erosion of Company's monopoly and Crown's assertion",
    language: "'Ended monopoly' = but was it complete? UPSC loves partial vs absolute traps. 'Sovereignty' vs 'Revenue' - separate these.",
    diagnosis: "STEP 1: 1813 ended trade monopoly EXCEPT tea/China. S1 CORRECT. STEP 2: Crown sovereignty asserted? Yes, after 1813. S2 CORRECT. STEP 3: Revenues to Parliament? No - Company kept revenues. S3 WRONG. Answer = 1 and 2 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 5,
    theme: "Swadeshi Movement - Achievements",
    whyAsked: "Explores nationalist movement's economic and educational institutions",
    language: "'Revival' = test if you know what existed before. 'National Council of Education' = test of timeline knowledge.",
    diagnosis: "STEP 1: Swadeshi = indigenous industries revival. S1 CORRECT. STEP 2: National Council of Education = 1906, during Swadeshi. S2 CORRECT. Both true → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 6,
    theme: "Social Movements - Leader Matching",
    whyAsked: "Maps 20th century reform movements and their founders",
    language: "UPSC tests whether you can match founder to movement. Periyar = Self-Respect is key association.",
    diagnosis: "STEP 1: Anti-Untouchability League → Gandhi founded it. Pair 1 ✓. STEP 2: All India Kisan Sabha → Swami Sahajanand Saraswati. Pair 2 ✓. STEP 3: Self-Respect Movement → EVR Naicker (Periyar). Pair 3 ✓. All matched → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 7,
    theme: "Harappan Civilization - Site Identification",
    whyAsked: "Distinguishes Harappan sites from other archaeological periods",
    language: "'NOT a Harappan site' = elimination game. Sohgaura sounds like typical Harappan name - but isn't! UPSC tests name recognition trap.",
    diagnosis: "STEP 1: Chanhudaro = Harappan. Eliminate. STEP 2: Kot Diji = pre-Harappan/Harappan. Eliminate. STEP 3: Sohgaura = MAURYAN copper plate. NOT Harappan! STEP 4: Desalpur = Harappan. Eliminate. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 8,
    theme: "Ashoka - Royal Inscriptions",
    whyAsked: "Examines Mauryan epigraphy with royal portraiture",
    language: "'Ranyo Ashoka' = Prakrit for 'King Ashoka'. UPSC tests inscription-site pairing with portrait element.",
    diagnosis: "STEP 1: Need site with BOTH inscription AND portrait of Ashoka. STEP 2: Kanganahali has 'Ranyo Ashoka' inscription WITH carved portrait. STEP 3: Sanchi = stupa, no Ashoka portrait. STEP 4: Shahbazgarhi = rock edict, no portrait. Answer → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 9,
    theme: "Buddhism - Mahayana Features",
    whyAsked: "Separates Mahayana from Theravada Buddhism distinctions",
    language: "Mahayana = 'Greater Vehicle'. UPSC tests if you know progression from simple to elaborate in Buddhism.",
    diagnosis: "STEP 1: Deification of Buddha = Mahayana (Buddha as god). Theravada = human teacher. Item 1 ✓. STEP 2: Bodhisattva path = Mahayana ideal. Item 2 ✓. STEP 3: Image worship = Mahayana development. Item 3 ✓. All three → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 10,
    theme: "Gupta Period - Forced Labour",
    whyAsked: "Clarifies labor as taxation in classical India",
    language: "'Vishti' = forced labour, but HOW was it categorized? Tax vs punishment trap.",
    diagnosis: "STEP 1: Vishti was NOT absent - it existed. (B) eliminated. STEP 2: Forced labour doesn't get wages! (C) eliminated. STEP 3: Not limited to eldest son. (D) eliminated. STEP 4: Vishti = labour as TAX, source of state income. (A) correct.",
    ans: "A",
    subject: "history"
  },
  {
    q: 11,
    theme: "Temple Architecture - Kalyana Mandapas",
    whyAsked: "Pinpoints distinctive temple features by dynasty",
    language: "'Kalyana Mandapa' = marriage hall. UPSC tests dynasty-feature association.",
    diagnosis: "STEP 1: Kalyana Mandapas = marriage halls for divine weddings. STEP 2: Prominent in Vijayanagara temples (Virupaksha, Vitthala). STEP 3: Not Chalukya, Chandela, or Rashtrakuta specialty. Answer → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 12,
    theme: "Delhi Sultanate - Revenue Administration",
    whyAsked: "Decodes medieval administrative terminology",
    language: "'Indigenous' = home-grown vs imported. UPSC tests origin of institutions. Mir Bakshi = Mughal, not Khalji!",
    diagnosis: "STEP 1: Amil = revenue collector. S1 CORRECT. STEP 2: Iqta = PERSIAN system, not indigenous Indian. S2 WRONG. STEP 3: Mir Bakshi = MUGHAL position, not Khalji era. S3 WRONG. Only S1 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 13,
    theme: "Medieval Saints - Chronology and Influence",
    whyAsked: "Chronicles Bhakti movement timeline and cross-religious influences",
    language: "'Contemporary' = same time period trap. Nimbarka (13th c) vs Akbar (16th c) - not same era!",
    diagnosis: "STEP 1: Nimbarka = 13th century, Akbar = 16th century. NOT contemporary. S1 WRONG. STEP 2: Kabir influenced by Sufism? Yes. Sirhindi influenced Kabir? NO - Sirhindi was LATER. S2 WRONG. Both false → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 14,
    theme: "Gandhi - Colonial Period Actions",
    whyAsked: "Highlights Gandhi's specific contributions during freedom struggle",
    language: "'Did NOT support' = negative framing trap. Gandhi DID support war recruitment - statement flips this!",
    diagnosis: "STEP 1: Indentured labour - Gandhi campaigned, ended 1917. S1 CORRECT. STEP 2: S2 says 'did NOT support' war recruitment. But Gandhi DID support at 1918 War Conference! S2 is saying he didn't - FALSE. STEP 3: Congress declared illegal after Salt March? Yes. S3 CORRECT. Answer: 1 and 3 → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 15,
    theme: "Freedom Movement - Key Figures",
    whyAsked: "Matches important personalities with positions held",
    language: "Match person to correct organization/position. Standard pairing test.",
    diagnosis: "STEP 1: Tej Bahadur Sapru → Liberal Federation President. Pair 1 ✓. STEP 2: KC Neogy → Constituent Assembly member. Pair 2 ✓. STEP 3: PC Joshi → CPI General Secretary. Pair 3 ✓. All correct → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 16,
    theme: "Medieval Music - Tansen",
    whyAsked: "Unpacks Mughal court culture and musician legends",
    language: "'Original name' trap - 'Mian' sounds more formal, but it was a TITLE given by Akbar, not birth name!",
    diagnosis: "STEP 1: Find the WRONG statement. STEP 2: (A) says Tansen was NOT original name. But Tansen WAS his name, 'Mian' was title from Akbar. (A) is WRONG - this is the answer! STEP 3: Dhrupads on Hindu gods, songs on patrons, invented ragas - all correct. Answer → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 17,
    theme: "Mughal Art - Painting Evolution",
    whyAsked: "Traces artistic developments under different Mughal rulers",
    language: "'Albums and individual portraits' = shift from manuscript illustration. Jahangir's artistic taste.",
    diagnosis: "STEP 1: Humayun = brief, brought Persian artists. STEP 2: Akbar = manuscript emphasis (Hamzanama). STEP 3: Jahangir = ALBUM paintings, INDIVIDUAL portraits, natural history. STEP 4: Shah Jahan = continued Jahangir's style. Answer → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 18,
    theme: "National Parks - Alpine Zone",
    whyAsked: "Examines protected areas and ecological zones",
    language: "'COMPLETELY' = trap word. Most parks have multiple zones. UPSC tests 'completely alpine' specifically.",
    diagnosis: "STEP 1: Manas = tropical/subtropical. Not alpine. STEP 2: Namdapha = tropical to alpine MIX. Not completely. STEP 3: Neora Valley = subtropical to alpine MIX. Not completely. STEP 4: Valley of Flowers = HIGH ALTITUDE, completely alpine zone. Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 19,
    theme: "Government Institutions - Atal Innovation Mission",
    whyAsked: "Identifies current government initiatives and administrative location",
    language: "AIM = innovation. NITI Aayog = policy think tank. Innovation fits under policy think tank, not line ministry.",
    diagnosis: "STEP 1: Atal Innovation Mission promotes startups, incubators, innovation ecosystem. STEP 2: Located under NITI Aayog, not a departmental ministry. STEP 3: Not under Science/Tech ministry or Labour. Answer → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 20,
    theme: "Geography - Summer Solstice",
    whyAsked: "Clarifies Earth-Sun relationships",
    language: "June 21 = Arctic = midnight Sun. 'Does not set' = continuous daylight at poles trap.",
    diagnosis: "STEP 1: June 21 = Summer Solstice, Arctic Circle = 24 hours daylight. Sun does NOT set. (A) CORRECT. STEP 2: Antarctic = 24 hours darkness, Sun does NOT rise. (B) is inverted. STEP 3: Equator Sun not vertical on June 21. Tropic of Cancer gets vertical rays. (C) and (D) wrong. Answer → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 21,
    theme: "Agricultural History - Columbian Exchange",
    whyAsked: "Links crop origins to Columbian Exchange",
    language: "New World = Americas. Tobacco, cocoa, rubber = Americas. Cotton/coffee/wheat = Old World. Trap is mixing these!",
    diagnosis: "STEP 1: New World crops = tobacco, cocoa, rubber, potato, tomato, maize. STEP 2: Old World crops = cotton, wheat, rice, sugarcane, coffee. STEP 3: Option A = tobacco, cocoa, rubber. All New World. Answer → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 22,
    theme: "Wildlife - Endemic Species",
    whyAsked: "Distinguishes endemic species found only in India",
    language: "'Naturally found in India only' = endemic. But double-humped camel and one-horned rhino exist outside India too!",
    diagnosis: "STEP 1: Asiatic Lion = ONLY in Gir, India. Endemic. S1 CORRECT. STEP 2: Double-humped camel = Ladakh AND Central Asia. NOT India-only. S2 WRONG. STEP 3: One-horned rhino = India AND Nepal. NOT India-only. S3 WRONG. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 23,
    theme: "Geography - River-Site Matching",
    whyAsked: "Maps pilgrimage sites to associated rivers",
    language: "Hampi is famous for Tungabhadra - UPSC tests if you know Malaprabha is DIFFERENT river nearby.",
    diagnosis: "STEP 1: Pandharpur = Bhima (called Chandrabhaga locally). Pair 1 ✓. STEP 2: Tiruchirappalli = Cauvery. Pair 2 ✓. STEP 3: Hampi = Tungabhadra, NOT Malaprabha. Pair 3 ✗. Answer: 1 and 2 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 24,
    theme: "Poverty - State-wise Variations",
    whyAsked: "Analyzes poverty measurement methodology",
    language: "Why different poverty lines? Same basket costs different in different states. PRICE LEVEL variation!",
    diagnosis: "STEP 1: Poverty lines differ across states. WHY? STEP 2: Same goods cost different amounts in different states. PRICE LEVELS vary. STEP 3: Not poverty rate differences (that's outcome). Not GSDP. Not PDS quality. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 25,
    theme: "Climate Engineering - Geoengineering",
    whyAsked: "Explores proposed climate intervention technologies",
    language: "Both techniques = reflect/reduce solar radiation = address global warming. Not rain, not cyclones!",
    diagnosis: "STEP 1: Cirrus cloud thinning = allows heat to escape, reduces warming. STEP 2: Sulphate aerosol injection = reflects sunlight, reduces warming. STEP 3: Both = GEOENGINEERING to REDUCE GLOBAL WARMING. Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 26,
    theme: "Waste Management - Technologies",
    whyAsked: "Categorizes waste-to-energy conversion methods",
    language: "Pyrolysis and plasma gasification = thermal treatment of WASTE. Not mining, not hydrogen production directly.",
    diagnosis: "STEP 1: Pyrolysis = thermal decomposition without oxygen. STEP 2: Plasma gasification = high-temperature waste conversion. STEP 3: Both = WASTE-TO-ENERGY technologies. STEP 4: Not for rare earth extraction, not natural gas production, not automobile fuel directly. Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 27,
    theme: "Protected Areas - Biosphere Reserves",
    whyAsked: "Verifies India's biosphere reserves and their components",
    language: "Match protected areas to correct biosphere reserve. Agasthyamala = Western Ghats, Neyyar/Peppara/Shendurney are in it.",
    diagnosis: "STEP 1: Agasthyamala Biosphere Reserve in Western Ghats. STEP 2: Contains Neyyar, Peppara, Shendurney sanctuaries + Kalakad Mundanthurai Tiger Reserve. STEP 3: Option A matches correctly. Others mix different reserves. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 28,
    theme: "Wildlife - Feeding Habits",
    whyAsked: "Examines animal dietary patterns across groups",
    language: "Herbivore turtles? Yes, green sea turtles. Herbivore fish? Yes, parrotfish. Viviparous snakes? Yes, boas/vipers!",
    diagnosis: "STEP 1: Some turtles herbivores = green sea turtles eat seagrass. S1 CORRECT. STEP 2: Some fish herbivores = parrotfish eat coral/algae. S2 CORRECT. STEP 3: Marine mammals herbivores = dugongs/manatees. S3 CORRECT. STEP 4: Some snakes viviparous = boa, viper give live birth. S4 CORRECT. All four → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 29,
    theme: "Wildlife - Species-Location Matching",
    whyAsked: "Connects specific species to their habitats",
    language: "Irrawaddy Dolphin in Chambal? NO - it's in Chilka and Ganga. UPSC tests wrong pairing trap.",
    diagnosis: "STEP 1: Blue-finned Mahseer = Cauvery River. Pair 1 ✓. STEP 2: Irrawaddy Dolphin = Chilka Lake/Ganga, NOT Chambal. Pair 2 ✗. STEP 3: Rusty-spotted Cat = Eastern Ghats among other places. Pair 3 ✓. Answer: 1 and 3 → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 30,
    theme: "Environmental Pollution - Microbeads",
    whyAsked: "Identifies emerging pollutants and their concerns",
    language: "Microbeads = tiny plastic in cosmetics. Why concern? Marine life eats them, toxins enter food chain!",
    diagnosis: "STEP 1: Microbeads = microplastics used in cosmetics, toothpaste. STEP 2: Problem: TOO SMALL to filter, enter water bodies. STEP 3: Marine organisms ingest them, toxins bioaccumulate. STEP 4: NOT about skin cancer, crop absorption, or food adulteration. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 31,
    theme: "Natural Resources - Himalayan Nettle",
    whyAsked: "Explores sustainable natural resources",
    language: "Himalayan nettle = Girardinia diversifolia. Used for FIBRE, not drug/fuel/paper. 'Allo' in Nepal.",
    diagnosis: "STEP 1: Himalayan nettle = tall plant with stinging hairs. STEP 2: Traditional use = TEXTILE FIBRE for fabric, ropes, nets. STEP 3: Not anti-malarial, not biodiesel, not paper pulp specifically. Answer → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 32,
    theme: "Remote Sensing - Applications",
    whyAsked: "Evaluates satellite monitoring capabilities",
    language: "Can satellites measure chlorophyll? YES - ocean colour. Greenhouse gases from rice paddies? YES. Land temperature? YES.",
    diagnosis: "STEP 1: Chlorophyll content = satellite measures ocean colour, vegetation greenness. Item 1 ✓. STEP 2: Greenhouse gas from rice paddies = satellites estimate methane emissions. Item 2 ✓. STEP 3: Land surface temperatures = thermal sensors measure. Item 3 ✓. All three → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 33,
    theme: "Forest Cover - State Comparison",
    whyAsked: "Maps forest distribution across states",
    language: "'Ascending order' = lowest to highest forest cover %. Maharashtra has lowest among these, MP moderate, Odisha/Chhattisgarh high.",
    diagnosis: "STEP 1: Forest cover %: Maharashtra ~17%, MP ~25%, Odisha ~37%, Chhattisgarh ~41%. STEP 2: Ascending order = lowest to highest. STEP 3: MH < MP < Odisha < CG = 2-3-4-1 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 34,
    theme: "Climate Change - Methane Hydrates",
    whyAsked: "Probes potential climate feedback mechanisms",
    language: "Methane hydrate = frozen methane. Warming releases it → more warming = positive feedback. All three statements correct.",
    diagnosis: "STEP 1: Warming melts hydrates, releases methane. S1 CORRECT. STEP 2: Large deposits exist in Arctic and ocean floors. S2 CORRECT. STEP 3: Methane oxidizes to CO2 in ~10-20 years. S3 CORRECT. All three → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 35,
    theme: "Air Pollution - Crop Residue Burning",
    whyAsked: "Decodes biomass burning emissions",
    language: "Biomass burning releases CO, CH4, Ozone precursors, SO2. ALL FOUR are emitted, not just CO.",
    diagnosis: "STEP 1: Biomass burning = incomplete combustion. STEP 2: Releases CO (carbon monoxide) - Item 1 ✓. STEP 3: Releases methane - Item 2 ✓. STEP 4: Creates ozone precursors (NOx, VOCs) - Item 3 ✓. STEP 5: Releases SO2 (sulphur dioxide) - Item 4 ✓. All four → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 36,
    theme: "World Geography - Seas and Countries",
    whyAsked: "Maps maritime boundaries across regions",
    language: "Red Sea borders Syria? NO - Syria is landlocked or Mediterranean! This is the wrong pairing.",
    diagnosis: "STEP 1: Adriatic Sea → Albania. Pair 1 ✓. STEP 2: Black Sea → Croatia (yes, small coast). Pair 2 ✓. STEP 3: Caspian Sea → Kazakhstan. Pair 3 ✓. STEP 4: Mediterranean Sea → Morocco. Pair 4 ✓. STEP 5: Red Sea → Syria? NO! Syria on Mediterranean. Pair 5 ✗. Answer: 1,2,3,4 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 37,
    theme: "International Trade - Rice Exports",
    whyAsked: "Traces global agricultural trade patterns",
    language: "Largest rice exporter = India recently. Not China (imports), not Myanmar or Vietnam (export but less).",
    diagnosis: "STEP 1: India = world's LARGEST rice exporter (basmati + non-basmati). STEP 2: China = imports rice, not top exporter. STEP 3: Myanmar, Vietnam = exporters but smaller than India. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 38,
    theme: "Indian Geography - Glaciers and Rivers",
    whyAsked: "Links Himalayan glaciers to associated rivers",
    language: "Milam feeds Mandakini? NO - it feeds Gori Ganga. Zemu feeds Manas? NO - it feeds Teesta. Two wrong pairings!",
    diagnosis: "STEP 1: Bandarpunch → Yamuna. Pair 1 ✓. STEP 2: Bara Shigri → Chenab. Pair 2 ✓. STEP 3: Milam → Gori Ganga (Kali tributary), NOT Mandakini. Pair 3 ✗. STEP 4: Siachen → Nubra. Pair 4 ✓. STEP 5: Zemu → Teesta, NOT Manas. Pair 5 ✗. Answer: 1,2,4 → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 39,
    theme: "Agricultural Chemicals - Pesticides",
    whyAsked: "Identifies controversial agricultural chemicals",
    language: "Carbofuran, methyl parathion, phorate, triazophos = all PESTICIDES with toxicity concerns.",
    diagnosis: "STEP 1: All four chemicals = organophosphate/carbamate PESTICIDES. STEP 2: Not preservatives, not ripening agents, not cosmetics. STEP 3: Their use is restricted due to toxicity to humans and environment. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 40,
    theme: "Environmental Law - Wetland Protection",
    whyAsked: "Examines wetland conservation framework",
    language: "Ramsar does NOT mandate protecting ALL wetlands. Only those LISTED need protection. S1 is wrong!",
    diagnosis: "STEP 1: Ramsar = international treaty, lists specific wetlands. Does NOT mandate ALL wetlands. S1 WRONG. STEP 2: 2010 Rules framed BASED ON Ramsar principles. S2 CORRECT. STEP 3: Rules DO include drainage areas/river stretches. S3 CORRECT. Answer: 2 and 3 → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 41,
    theme: "Environmental Chemistry - Nitrogen Emissions",
    whyAsked: "Pinpoints nitrogen pollution sources",
    language: "Agricultural soils emit NOx, cattle emit ammonia, poultry emits reactive nitrogen. All three are sources!",
    diagnosis: "STEP 1: Agricultural soils = nitrogen fertilizers → NOx emissions. S1 CORRECT. STEP 2: Cattle = ammonia from waste. S2 CORRECT. STEP 3: Poultry industry = reactive nitrogen compounds. S3 CORRECT. All three → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 42,
    theme: "Geography - Dam Locations",
    whyAsked: "Identifies water infrastructure projects",
    language: "What's common to Aliyar, Isapur, Kangsabati? All are DAMS/RESERVOIRS. Not uranium, not forests, not caves.",
    diagnosis: "STEP 1: Aliyar Dam = Tamil Nadu. STEP 2: Isapur Dam = Maharashtra. STEP 3: Kangsabati Dam = West Bengal. STEP 4: Common feature = ALL ARE WATER RESERVOIRS. Answer → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 43,
    theme: "Clean Energy - H-CNG",
    whyAsked: "Explores alternative fuels and their applications",
    language: "H-CNG = hydrogen blended CNG. Reduces emissions. But is it cheaper? NO - hydrogen is expensive!",
    diagnosis: "STEP 1: H-CNG = CNG + hydrogen (up to 18-20%). STEP 2: Reduces CO emissions. S1 CORRECT. STEP 3: Reduces CO2 and hydrocarbons. S2 CORRECT. STEP 4: Up to 18-20% hydrogen blend possible. S3 CORRECT. STEP 5: H-CNG is MORE expensive (hydrogen costly). S4 WRONG. Answer: 1,2,3 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 44,
    theme: "Meteorology - Dew Formation",
    whyAsked: "Clarifies atmospheric processes",
    language: "Cloudy night = no dew. Why? Clouds REFLECT back Earth's radiation, keeping surface warm. No condensation!",
    diagnosis: "STEP 1: Dew forms when surface cools below dew point. STEP 2: On CLEAR nights, Earth radiates heat to space, surface cools, dew forms. STEP 3: On CLOUDY nights, clouds REFLECT radiation back, surface stays warm, no dew. Answer → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 45,
    theme: "Constitutional Amendments - Judicial Review",
    whyAsked: "Links key amendments to court judgments",
    language: "44th Amendment = post-Emergency, did NOT put PM election beyond judicial review. NJAC (99th) WAS struck down!",
    diagnosis: "STEP 1: 44th Amendment reversed Emergency excesses. Did NOT remove PM election from judicial review. S1 WRONG. STEP 2: 99th Amendment (NJAC) = struck down by SC as violating judicial independence. S2 CORRECT. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 46,
    theme: "Judiciary - Impeachment Process",
    whyAsked: "Demystifies constitutional process for removing judges",
    language: "Speaker CAN reject motion - Judges Inquiry Act gives discretion. 'Incapacity' and 'misbehaviour' NOT defined in Constitution!",
    diagnosis: "STEP 1: Speaker CAN reject motion under Judges Inquiry Act. S1 says cannot reject - WRONG. STEP 2: 'Incapacity' and 'misbehaviour' NOT defined in Constitution, only in Judges Act. S2 WRONG. STEP 3: Process details in Judges Inquiry Act 1968. S3 CORRECT. STEP 4: Voting = majority of total membership + 2/3 present and voting. S4 CORRECT. Answer: 3 and 4 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 47,
    theme: "Constitution - Ninth Schedule",
    whyAsked: "Traces constitutional evolution",
    language: "Ninth Schedule = laws beyond judicial review. Added by FIRST Amendment (1951) under NEHRU for land reforms.",
    diagnosis: "STEP 1: Ninth Schedule added to protect land reform laws from judicial challenge. STEP 2: First Constitutional Amendment = 1951. STEP 3: Prime Minister at that time = JAWAHARLAL NEHRU. Answer → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 48,
    theme: "Economic Policy - Coal Sector",
    whyAsked: "Chronicles nationalization and reforms",
    language: "Coal auction = COMPETITIVE bidding, not lottery! India still IMPORTS coal, not self-sufficient!",
    diagnosis: "STEP 1: Coal nationalized in 1973-74 under Indira Gandhi. S1 CORRECT. STEP 2: Coal blocks now allocated by AUCTION, not lottery. S2 WRONG. STEP 3: India still imports coal for quality reasons. Not self-sufficient. S3 WRONG. Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 49,
    theme: "Constitution - Office of Profit",
    whyAsked: "Clarifies disqualification criteria",
    language: "'Office of Profit' NOT defined in Constitution! Only mentioned. Parliament decides through law.",
    diagnosis: "STEP 1: Parliament (Prevention of Disqualification) Act 1959 exempts certain posts. S1 CORRECT. STEP 2: Act amended FIVE times. S2 CORRECT. STEP 3: 'Office of Profit' NOT defined in Constitution, only criteria given. S3 WRONG. Answer: 1 and 2 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 50,
    theme: "Constitution - Tribal Land Protection",
    whyAsked: "Verifies safeguards for tribal areas",
    language: "FIFTH Schedule = tribal land protection in Scheduled Areas. Transfer to non-tribals can be void.",
    diagnosis: "STEP 1: Fifth Schedule provides for Scheduled Areas administration. STEP 2: Protects tribal land from transfer to non-tribals. STEP 3: Governor can declare such transfers null and void. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 51,
    theme: "Social Policy - PVTGs",
    whyAsked: "Categorizes vulnerable tribal groups classification",
    language: "75 PVTGs, NOT 95! Declining population IS a criterion. Irular and Konda Reddi ARE PVTGs.",
    diagnosis: "STEP 1: PVTGs in 18 states and 1 UT. S1 CORRECT. STEP 2: Declining/stagnant population = PVTG criterion. S2 CORRECT. STEP 3: Total PVTGs = 75, not 95. S3 WRONG. STEP 4: Irular and Konda Reddi ARE PVTGs. S4 CORRECT. Answer: 1,2,4 → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 52,
    theme: "Constitution - Article 142 Powers",
    whyAsked: "Analyzes Supreme Court's extraordinary powers",
    language: "Article 142 = 'Complete Justice' power. SC NOT bound by ordinary laws when exercising this. Can override statutes!",
    diagnosis: "STEP 1: Article 142 allows SC to pass any decree for 'complete justice'. STEP 2: This power is NOT constrained by ordinary laws passed by Parliament. STEP 3: Options (A), (C), (D) are specific incorrect applications. STEP 4: (B) correctly states SC is not constrained by laws. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 53,
    theme: "State Legislature - Procedures",
    whyAsked: "Examines state legislative procedures",
    language: "Governor addresses FIRST session of YEAR. State legislature follows LOK SABHA rules if it has none.",
    diagnosis: "STEP 1: Governor addresses first session of each YEAR (budget session). S1 CORRECT. STEP 2: If state has no rules, it follows Lok Sabha rules (Article 208). S2 CORRECT. Both true → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 54,
    theme: "International Conventions - UNCAC and UNTOC",
    whyAsked: "Distinguishes UN anti-corruption and crime conventions",
    language: "Smuggling protocol = UNTOC, not UNCAC! UNCAC = anti-corruption. UNODC assists both.",
    diagnosis: "STEP 1: Smuggling of migrants protocol = part of UNTOC, NOT UNCAC. S1 WRONG. STEP 2: UNCAC = first global binding anti-corruption instrument. S2 CORRECT. STEP 3: UNTOC has chapter on asset recovery. S3 CORRECT. STEP 4: UNODC assists both conventions. S4 CORRECT. Answer: 2,3,4 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 55,
    theme: "Forest Rights - Bamboo Classification",
    whyAsked: "Applies forest produce rights knowledge",
    language: "2017 amendment = bamboo reclassified as 'minor forest produce'. Forest dwellers CAN fell it now!",
    diagnosis: "STEP 1: After 2017 amendment, forest dwellers have right to fell bamboo. S1 CORRECT. STEP 2: Bamboo IS now classified as minor forest produce. S2 CORRECT. STEP 3: Forest Rights Act provides ownership of MFP. S3 CORRECT. All three → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 56,
    theme: "Fundamental Rights - Right to Marry",
    whyAsked: "Links judicial interpretation to rights",
    language: "Right to marry = part of Article 21 (Personal Liberty). Not Article 19, not 25, not 29.",
    diagnosis: "STEP 1: Right to marry recognized as part of personal liberty. STEP 2: Personal liberty = Article 21 (Right to Life). STEP 3: SC has affirmed right to marry person of choice under Article 21. Answer → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 57,
    theme: "Intellectual Property - Patents in India",
    whyAsked: "Examines Indian patent law provisions",
    language: "Plant varieties CANNOT be patented in India! But biological processes for seeds? India doesn't allow patents on essentially biological processes.",
    diagnosis: "STEP 1: Biological processes for seeds = NOT patentable in India. S1 says they are patentable - WRONG. STEP 2: IP Appellate Board exists (though powers transferred to courts now). S2 context. STEP 3: Plant varieties = NOT patentable in India (separate Protection Act). S3 CORRECT. Answer → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 58,
    theme: "Environmental Law - EPA 1986",
    whyAsked: "Clarifies Environment Protection Act provisions",
    language: "EPA 1986 does NOT mandate public participation! Only sets standards. EIA notifications require participation, not EPA itself.",
    diagnosis: "STEP 1: EPA 1986 = umbrella legislation. Does NOT mandate public participation. S1 WRONG. STEP 2: EPA DOES empower Central Government to set emission/effluent standards. S2 CORRECT. Answer → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 59,
    theme: "Waste Management - Solid Waste Rules 2016",
    whyAsked: "Examines waste management regulations",
    language: "Rules provide EXACT criteria for landfills. Waste segregated into THREE categories. Rules apply to ALL urban bodies.",
    diagnosis: "STEP 1: Segregation = THREE categories (wet, dry, hazardous). Option (A) says five - WRONG. STEP 2: Rules apply to ALL urban local bodies, not just notified ones. Option (B) says only notified - WRONG. STEP 3: Rules DO provide exact criteria for landfill sites. Option (C) CORRECT. STEP 4: Waste CAN be moved across districts for processing. Option (D) says cannot - WRONG. Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 60,
    theme: "Labour Law - Fixed-term Employment",
    whyAsked: "Distinguishes employment regulation changes",
    language: "Fixed-term = easier to adjust workforce. But notice requirement STILL exists for termination!",
    diagnosis: "STEP 1: Fixed-term rules allow easier workforce adjustment. S1 CORRECT. STEP 2: Temporary workmen STILL need notice for termination - protection exists. S2 says no notice required - WRONG. Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 61,
    theme: "Banking - Lead Bank Scheme",
    whyAsked: "Chronicles banking sector reforms",
    language: "Service Area Approach = each bank assigned specific area for credit planning. Under Lead Bank Scheme.",
    diagnosis: "STEP 1: Service Area Approach = geographic allocation for credit. STEP 2: Implemented under LEAD BANK SCHEME (1969). STEP 3: Not IRDP, not MGNREGA, not Skill Development. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 62,
    theme: "Mining Policy - Minor Minerals",
    whyAsked: "Clarifies division of powers",
    language: "Minor minerals = STATE subject for leases. But Centre makes rules? NO - STATES make rules for minor minerals!",
    diagnosis: "STEP 1: Sand IS a minor mineral. S1 CORRECT. STEP 2: States grant leases AND make rules for minor minerals. S2 says Centre makes rules - WRONG. STEP 3: States CAN frame rules to prevent illegal mining. S3 CORRECT. Answer: 1 and 3 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 63,
    theme: "External Debt - India's Position",
    whyAsked: "Analyzes debt composition",
    language: "Most external debt = PRIVATE sector, not government. Multiple currencies, not just dollars!",
    diagnosis: "STEP 1: External debt mostly owed by PRIVATE sector (companies), not government. S1 says government entities - WRONG. STEP 2: Debt denominated in MULTIPLE currencies (USD, EUR, JPY, etc.). S2 says only USD - WRONG. Both false → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 64,
    theme: "Banking - Balance Sheet Components",
    whyAsked: "Decodes bank financial statements",
    language: "DEPOSITS = LIABILITY (bank owes to depositors), not asset! Loans given = assets. Investments = assets.",
    diagnosis: "STEP 1: Bank's assets = loans (advances), investments, money at call. STEP 2: Bank's liabilities = deposits (bank OWES this money to depositors). STEP 3: Find what is NOT asset. DEPOSITS are liability. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 65,
    theme: "Financial Crisis - Risk Reduction",
    whyAsked: "Probes currency crisis prevention strategies",
    language: "IT earnings = foreign currency inflow (good). Government spending = fiscal deficit (bad for currency). Remittances = foreign inflow (good).",
    diagnosis: "STEP 1: IT sector earnings bring foreign exchange. REDUCES crisis risk. Item 1 ✓. STEP 2: High government spending = fiscal deficit = BAD for currency. INCREASES risk. Item 2 ✗. STEP 3: Remittances bring foreign currency. REDUCES risk. Item 3 ✓. Answer: 1 and 3 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 66,
    theme: "Constitutional Reforms - Governor's Appointment",
    whyAsked: "Chronicles recommendations on Governor's role",
    language: "'Eminent person from outside state' = SARKARIA Commission recommendation. Not Rajamannar, not ARC.",
    diagnosis: "STEP 1: Governor reform recommendations - who said what? STEP 2: Sarkaria Commission (1983) recommended Governor should be outsider, eminent person. STEP 3: First ARC earlier, Rajamannar was state committee, NCRWC was 2000. Answer → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 67,
    theme: "Financial Markets - Participatory Notes",
    whyAsked: "Decodes foreign investment instruments",
    language: "P-Notes = issued by REGISTERED FIIs to overseas investors. Allows investment WITHOUT direct registration with SEBI.",
    diagnosis: "STEP 1: Participatory Notes = offshore derivative instruments. STEP 2: Issued by REGISTERED FIIs to overseas investors. STEP 3: Allows foreign investment without direct SEBI registration. STEP 4: Not CD, not Commercial Paper, not Promissory Note. Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 68,
    theme: "Environment Policy - Compensatory Afforestation",
    whyAsked: "Examines forest conservation mechanisms",
    language: "CAMPA = both national AND state level. But public participation NOT mandatory - it's executive action!",
    diagnosis: "STEP 1: CAMPA exists at National AND State levels. S1 CORRECT. STEP 2: Public participation is NOT mandatory in compensatory afforestation. S2 says mandatory - WRONG. Answer → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 69,
    theme: "Parliamentary Oversight - Regulators",
    whyAsked: "Evaluates parliamentary committee functions",
    language: "Standing Committees = review regulators like TRAI, IRDA. Finance Commission does NOT review regulators!",
    diagnosis: "STEP 1: Parliamentary Standing Committees (Department-related) review independent regulators. Items 1 and 2 ✓. STEP 2: Finance Commission (Item 3) = fiscal transfers, not regulator oversight. ✗. STEP 3: FSLRC was one-time commission. NITI Aayog is advisory. Items 4 and 5 - not primary oversight. Answer: 1 and 2 → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 70,
    theme: "Economic Planning - Five Year Plans",
    whyAsked: "Traces planning history",
    language: "Second Plan = heavy industries (Mahalanobis model). Fourth Plan = Growth with Social Justice. Financial sector reforms = 1990s, NOT Fifth Plan!",
    diagnosis: "STEP 1: Second Plan emphasized capital goods/heavy industries. S1 CORRECT. STEP 2: Fourth Plan aimed at correcting wealth concentration. S2 CORRECT. STEP 3: Financial sector reforms = post-1991, NOT part of Fifth Plan. S3 WRONG. Answer: 1 and 2 → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 71,
    theme: "International Organizations - AIIB",
    whyAsked: "Examines China-led development bank",
    language: "AIIB has 80+ members. China is LARGEST shareholder, not India! Members include non-Asian countries (UK, Germany).",
    diagnosis: "STEP 1: AIIB has 80+ member countries. S1 CORRECT. STEP 2: China is largest shareholder, India is second. S2 says India is largest - WRONG. STEP 3: Members ARE from outside Asia (UK, Germany, Australia). S3 says no non-Asian members - WRONG. Answer → A",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 72,
    theme: "Banking - Inter-Creditor Agreement",
    whyAsked: "Decodes banking resolution mechanisms",
    language: "Inter-Creditor Agreement = banks agree among themselves for FASTER resolution of stressed assets.",
    diagnosis: "STEP 1: Inter-Creditor Agreement = pact among banks in consortium. STEP 2: Purpose = faster resolution of stressed assets. STEP 3: Not for fiscal deficit, not infrastructure projects, not independent regulation. Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 73,
    theme: "Banking - Public Sector Appointments",
    whyAsked: "Examines appointment process",
    language: "Banks Board Bureau (BBB) recommends PSU bank chiefs. Not RBI, not Finance Ministry direct.",
    diagnosis: "STEP 1: Who recommends PSU bank chief appointments? STEP 2: Banks Board Bureau (BBB) = recommends appointments for PSB chiefs. STEP 3: Not RBI, not Finance Ministry directly, not the bank itself. Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 74,
    theme: "Energy Sector - PNGRB",
    whyAsked: "Identifies regulatory bodies",
    language: "PNGRB = NOT first regulator (SEBI, TRAI earlier). Fosters competition in gas. Appeals go to Appellate Tribunal for ELECTRICITY!",
    diagnosis: "STEP 1: PNGRB = Petroleum and Natural Gas Regulatory Board. STEP 2: NOT India's first regulator (SEBI came earlier). S1 WRONG. STEP 3: PNGRB DOES foster competitive markets. S2 CORRECT. STEP 4: Appeals go to Appellate Tribunal for Electricity. S3 CORRECT. Answer: 2 and 3 → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 75,
    theme: "Telecommunications - LTE vs VoLTE",
    whyAsked: "Decodes mobile technologies",
    language: "LTE = 4G DATA only. VoLTE = Voice OVER LTE data. Both statements given are WRONG!",
    diagnosis: "STEP 1: Statement 1 says LTE marketed as 3G. WRONG - LTE is marketed as 4G. STEP 2: Statement 2 says VoLTE is voice-only. WRONG - VoLTE uses data network for voice, not separate voice network. STEP 3: Both statements are incorrect. Answer → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 76,
    theme: "Labour Law - Maternity Benefit Amendment",
    whyAsked: "Highlights recent labour welfare legislation",
    language: "26 weeks maternity, not 3+3 months! Four creche visits allowed, not six. Work from home option exists.",
    diagnosis: "STEP 1: Maternity benefit = 26 weeks (not 3+3 months). S1 WRONG. STEP 2: Creche visits = FOUR times daily permitted. S2 says six - WRONG. STEP 3: Work from home option after 26 weeks exists. S3 CORRECT. Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 77,
    theme: "International Rankings - Ease of Doing Business",
    whyAsked: "Identifies World Bank index",
    language: "Law and Order = STATE subject, NOT in Ease of Doing Business! EoDB measures construction permits, taxes, property registration.",
    diagnosis: "STEP 1: Ease of Doing Business sub-indices = starting business, construction permits, electricity, property, credit, taxes, trade, contracts, insolvency. STEP 2: MAINTENANCE OF LAW AND ORDER is NOT a sub-index. STEP 3: Paying taxes, registering property, construction permits ARE sub-indices. Answer → A",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 78,
    theme: "Environmental Regulation - Extended Producer Responsibility",
    whyAsked: "Clarifies environmental liability principles",
    language: "EPR = producer manages product lifecycle. Introduced in e-Waste Rules 2011, not plastic rules.",
    diagnosis: "STEP 1: Extended Producer Responsibility = producer responsible for end-of-life disposal. STEP 2: First introduced in e-WASTE RULES 2011. STEP 3: Not bio-medical waste, not plastic rules (though extended later), not food safety. Answer → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 79,
    theme: "Food Security - FCI Economics",
    whyAsked: "Analyzes food procurement costs",
    language: "Economic cost = MSP + bonus + PROCUREMENT INCIDENTALS + DISTRIBUTION COST. Not just one component!",
    diagnosis: "STEP 1: Economic cost to FCI = all costs from procurement to distribution. STEP 2: Components = MSP + bonus + procurement incidentals + distribution cost. STEP 3: Not just transportation, not just interest, not incidentals+godown only. Answer → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 80,
    theme: "Social Sciences - Social Capital",
    whyAsked: "Explores development concepts",
    language: "Social capital = TRUST and HARMONY in society. Not literacy (human capital), not buildings (physical capital), not working age (demographic).",
    diagnosis: "STEP 1: Social capital = networks, trust, norms that facilitate cooperation. STEP 2: MUTUAL TRUST AND HARMONY in society = definition. STEP 3: Not literacy (human capital), not buildings (physical capital), not working age population (demographic dividend). Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 81,
    theme: "Judiciary - Constitutional Validity of Laws",
    whyAsked: "Evaluates judicial review powers",
    language: "HC CAN declare central laws invalid (Article 226). SC CAN review constitutional amendments (Kesavananda). Both statements WRONG as framed!",
    diagnosis: "STEP 1: High Courts CAN declare central laws unconstitutional under Article 226. S1 says cannot - WRONG. STEP 2: Supreme Court CAN review constitutional amendments (basic structure doctrine). S2 says cannot - WRONG. Both false → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 82,
    theme: "Economic Measurement - PPP and GDP",
    whyAsked: "Analyzes economic comparisons",
    language: "PPP = compares SAME basket across countries. India = THIRD largest in PPP, not sixth! Sixth is nominal GDP.",
    diagnosis: "STEP 1: PPP = Purchasing Power Parity compares prices of same basket. S1 CORRECT. STEP 2: India's PPP ranking = THIRD largest (after China, US). S2 says sixth - WRONG (sixth is nominal GDP ranking). Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 83,
    theme: "Agriculture - Kharif Crop Patterns",
    whyAsked: "Examines crop area statistics",
    language: "Rice = highest kharif area. Jowar area < oilseeds. Cotton area < sugarcane? Actually cotton area > sugarcane. Check facts!",
    diagnosis: "STEP 1: Rice has HIGHEST area among kharif crops. S1 CORRECT. STEP 2: Jowar area is LESS than oilseeds area. S2 says more - WRONG. STEP 3: Cotton area is MORE than sugarcane (cotton = ~12 million ha, sugarcane = ~5 million ha). S3 says less - WRONG. STEP 4: Sugarcane area has fluctuated, not steadily decreased. S4 WRONG. Answer → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 84,
    theme: "International Trade - Agricultural Imports",
    whyAsked: "Traces India's import patterns",
    language: "Highest agricultural import by VALUE = vegetable oils (palm, soybean). Not spices, not fruits, not pulses!",
    diagnosis: "STEP 1: India imports large quantities of edible oils. STEP 2: Vegetable oils = HIGHEST value among agricultural imports. STEP 3: India imports palm oil (Indonesia, Malaysia), soybean oil. STEP 4: Not spices, not fresh fruits, not pulses in comparison. Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 85,
    theme: "Political Philosophy - Liberty",
    whyAsked: "Clarifies fundamental concepts",
    language: "Liberty ≠ absence of restraint. Liberty = OPPORTUNITY to develop oneself. Positive liberty concept.",
    diagnosis: "STEP 1: Liberty = not just freedom from interference (negative liberty). STEP 2: Liberty includes OPPORTUNITY TO DEVELOP ONESELF FULLY (positive liberty). STEP 3: Not just protection from tyranny, not absence of restraint, not doing whatever one likes. Answer → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 86,
    theme: "Monetary Policy - Currency Stabilization",
    whyAsked: "Analyzes rupee defense measures",
    language: "EXPANSIONARY policy = more money supply = weaker currency. WRONG for preventing depreciation! Contractionary needed.",
    diagnosis: "STEP 1: To prevent rupee slide = strengthen rupee. STEP 2: Curbing imports reduces demand for dollars. (A) helps. STEP 3: Masala bonds bring foreign investment. (B) helps. STEP 4: Easing ECB norms brings foreign currency. (C) helps. STEP 5: EXPANSIONARY monetary policy = lower rates = more rupees = depreciation. (D) HARMS. Answer → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 87,
    theme: "Data Governance - Payment System Data",
    whyAsked: "Examines data localization rules",
    language: "Payment data must be stored in INDIA ONLY. Systems need NOT be public sector. Report to RBI, not CAG.",
    diagnosis: "STEP 1: RBI directive requires payment data stored ONLY in India. S1 CORRECT. STEP 2: Systems can be private sector owned. S2 says public sector - WRONG. STEP 3: Audit report to RBI, not CAG. S3 WRONG. Answer → A",
    ans: "A",
    subject: "currentAffairs"
  },
  {
    q: 88,
    theme: "International Law - Data Protection",
    whyAsked: "Maps global data privacy frameworks",
    language: "GDPR = EUROPEAN UNION regulation. Most stringent data protection law. Not US, not Australia, not Canada.",
    diagnosis: "STEP 1: GDPR = General Data Protection Regulation. STEP 2: Adopted by EUROPEAN UNION (effective May 2018). STEP 3: Not Australia, not Canada, not USA (USA has sectoral laws, not comprehensive GDPR). Answer → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 89,
    theme: "International Relations - Nuclear Cooperation",
    whyAsked: "Examines India's nuclear agreements",
    language: "'Action Plan for Nuclear Field' = signed with RUSSIA. Long-standing partner (Kudankulam reactors).",
    diagnosis: "STEP 1: India's nuclear cooperation partners = Russia, USA, France, Japan, etc. STEP 2: Action Plan for Nuclear Field signed with RUSSIA during Putin visit. STEP 3: Russia = long-standing partner since Soviet era. Kudankulam reactors. Answer → B",
    ans: "B",
    subject: "currentAffairs"
  },
  {
    q: 90,
    theme: "Monetary Economics - Money Multiplier",
    whyAsked: "Decodes credit creation mechanism",
    language: "Money multiplier INCREASES when people keep LESS cash (more in banks). Higher CRR/SLR = DECREASES multiplier.",
    diagnosis: "STEP 1: Money multiplier = credit created from base money. STEP 2: Higher CRR = less lending = LOWER multiplier. (A) wrong. STEP 3: More banking habit = more deposits = HIGHER multiplier. (B) CORRECT. STEP 4: Higher SLR = less lending = LOWER multiplier. (C) wrong. Population doesn't directly affect. Answer → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 91,
    theme: "Technology - AR vs VR",
    whyAsked: "Explores immersive technologies",
    language: "AR = AUGMENTS reality, doesn't shut out world. VR = creates SIMULATED environment, shuts out real world.",
    diagnosis: "STEP 1: AR allows real-world view + digital overlay. Does NOT shut out real world. S1 says shuts out - WRONG. S3 says augment - CORRECT. STEP 2: VR creates simulated environment. S2 says AR creates simulated - WRONG. S4 says VR creates simulated - CORRECT. Answer: 3 and 4 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 92,
    theme: "Anthropology - Denisovans",
    whyAsked: "Chronicles paleoanthropological discoveries",
    language: "Denisovan = EARLY HUMAN SPECIES (hominin). Discovered from DNA analysis in Siberia. Not dinosaur, not cave!",
    diagnosis: "STEP 1: Denisovans = archaic humans, related to Neanderthals. STEP 2: Identified from DNA in Denisova Cave, Siberia. STEP 3: EARLY HUMAN SPECIES (hominin), NOT dinosaur. STEP 4: Not cave system, not geological period. Answer → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 93,
    theme: "Biotechnology - Genetic Engineering",
    whyAsked: "Examines genetic engineering capabilities",
    language: "Can functional chromosomes be created from DIFFERENT species? NO - too complex. Artificial DNA = yes. Cell division in petri dish = yes.",
    diagnosis: "STEP 1: Artificial DNA can be created in lab. (B) possible. STEP 2: DNA can replicate outside cell (PCR). (C) possible. STEP 3: Cells divide in petri dishes (cell culture). (D) possible. STEP 4: Functional chromosomes from DIFFERENT species CANNOT be created - too complex, incompatible. (A) is IMPOSSIBLE. Answer → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 94,
    theme: "Digital Technology - Digital Signatures",
    whyAsked: "Decodes authentication technology",
    language: "Digital signature = identifies sender, proves identity, ensures document unchanged. All three functions!",
    diagnosis: "STEP 1: Digital signature = cryptographic method. STEP 2: Identifies certifying authority. S1 CORRECT. STEP 3: Serves as proof of identity. S2 CORRECT. STEP 4: Ensures document unchanged (integrity). S3 CORRECT. All three → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 95,
    theme: "Technology - Wearable Devices",
    whyAsked: "Examines wearable tech capabilities",
    language: "Wearables can identify location (GPS), monitor sleep (sensors), assist hearing (smart hearing aids). All three!",
    diagnosis: "STEP 1: Location identification = GPS in smartwatches. Possible. Item 1 ✓. STEP 2: Sleep monitoring = accelerometers and heart rate sensors. Possible. Item 2 ✓. STEP 3: Hearing assistance = smart hearing aids, cochlear implants. Possible. Item 3 ✓. All three → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 96,
    theme: "Biotechnology - RNA Interference",
    whyAsked: "Unpacks gene silencing technology",
    language: "RNAi = silences genes. Can treat diseases, create viral-resistant crops. NOT for hormone replacement!",
    diagnosis: "STEP 1: Gene silencing therapies = RNAi can silence disease genes. Item 1 ✓. STEP 2: Cancer treatment = RNAi can target cancer genes. Item 2 ✓. STEP 3: Hormone replacement = adding hormones, not silencing genes. NOT RNAi application. Item 3 ✗. STEP 4: Viral resistance in crops = RNAi can block viruses. Item 4 ✓. Answer: 1, 2, 4 → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 97,
    theme: "Astrophysics - Gravitational Waves",
    whyAsked: "Highlights major scientific discoveries",
    language: "Black hole merger detection = confirmed GRAVITATIONAL WAVES. Not Higgs boson, not wormholes. LIGO detection 2015.",
    diagnosis: "STEP 1: What did black hole merger detection confirm? STEP 2: LIGO detected GRAVITATIONAL WAVES from black hole merger (2015). STEP 3: Confirmed Einstein's prediction from General Relativity. STEP 4: Not Higgs boson (CERN 2012), not wormholes, not singularity. Answer → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 98,
    theme: "Public Health - Antibiotic Resistance",
    whyAsked: "Explores drug resistance causes",
    language: "Resistance caused by: incorrect doses, antibiotics in livestock. NOT genetic predisposition or chronic diseases!",
    diagnosis: "STEP 1: Genetic predisposition = NOT a cause of antibiotic resistance. Item 1 ✗. STEP 2: Incorrect antibiotic doses = selects resistant bacteria. Item 2 ✓. STEP 3: Antibiotics in livestock = spreads resistance genes. Item 3 ✓. STEP 4: Multiple chronic diseases = NOT cause of resistance. Item 4 ✗. Answer: 2 and 3 → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 99,
    theme: "Biotechnology - CRISPR-Cas9",
    whyAsked: "Examines gene editing technology",
    language: "Cas9 = MOLECULAR SCISSORS. Cuts DNA at specific locations for targeted gene editing. Not a biosensor, not a gene!",
    diagnosis: "STEP 1: Cas9 = protein in CRISPR system. STEP 2: Functions as MOLECULAR SCISSORS - cuts DNA at precise locations. STEP 3: Used for TARGETED GENE EDITING. STEP 4: Not a biosensor, not a gene, not herbicidal substance. Answer → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 100,
    theme: "Public Health - Hepatitis",
    whyAsked: "Clarifies viral hepatitis types",
    language: "Hepatitis B has VACCINE. Hepatitis C has NO vaccine! This is the WRONG statement UPSC wants you to identify.",
    diagnosis: "STEP 1: Hepatitis B and C transmit similarly to HIV. (A) CORRECT. STEP 2: 'Hepatitis B does NOT have vaccine' - WRONG! Hep B HAS vaccine. Hep C has no vaccine. This is the INCORRECT statement. STEP 3: More people have Hep B/C than HIV. (C) CORRECT. STEP 4: Many show no symptoms for years. (D) CORRECT. Find INCORRECT: (B) is the wrong statement. Answer → B",
    ans: "B",
    subject: "science"
  }
];

// Subject-wise counts
export const subjectCount2019 = {
  polity: 17,
  economy: 22,
  geography: 7,
  history: 16,
  environment: 18,
  science: 12,
  currentAffairs: 8,
  international: 0
};
