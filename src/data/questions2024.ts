// UPSC Prelims 2024 PYQ Analysis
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

export const questions2024: Question[] = [
  {
    q: 1,
    theme: "Geography - Atmospheric Heating",
    whyAsked: "Probes Earth's heat budget mechanism",
    language: "'More by incoming solar radiation' = TRAP! Atmosphere heated by TERRESTRIAL radiation, not incoming solar.",
    diagnosis: "STEP 1: Statement-I says atmosphere heated more by incoming solar - FALSE. Heated by outgoing terrestrial radiation. STEP 2: Statement-II says CO2 absorbs long wave - TRUE. STEP 3: Does II explain I? NO - because I is false. Both true but no explanation → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 2,
    theme: "Geography - Troposphere Thickness",
    whyAsked: "Decodes factors affecting atmospheric layers",
    language: "'Equator vs Poles' = check convection strength. Stronger convection = thicker troposphere.",
    diagnosis: "STEP 1: Statement-I says troposphere thicker at equator - TRUE. STEP 2: Statement-II says strong convectional currents at equator - TRUE. STEP 3: Does II explain I? YES - convection lifts air, expands troposphere. Correct explanation → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 3,
    theme: "Geography - Volcanic Products",
    whyAsked: "Demystifies volcanic outputs",
    language: "'Volcanic products' = direct emissions from volcano. Check each item against volcanic activity.",
    diagnosis: "STEP 1: Pyroclastic debris = YES, volcanic product. STEP 2: Ash and dust = YES, volcanic product. STEP 3: Nitrogen compounds = NOT significant volcanic product. STEP 4: Sulphur compounds = YES, SO2, H2S from volcanoes. Three products → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 4,
    theme: "Geography - Isothermal Maps",
    whyAsked: "Links map interpretation skills",
    language: "'Isotherms bend' = but WHICH direction? TRAP: statements reverse the actual patterns!",
    diagnosis: "STEP 1: January - isotherms bend NORTH over oceans (warmer), SOUTH over continents (colder). Statement 1 reverses this - FALSE. STEP 2: Gulf Stream WARMS, not cools. Statement 2 reverses this - FALSE. Both false → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 5,
    theme: "Geography - Agricultural Geography",
    whyAsked: "Clarifies global commodity production",
    language: "'Largest cocoa producers' = West Africa dominance. Côte d'Ivoire and Ghana lead.",
    diagnosis: "STEP 1: Côte d'Ivoire = world's largest cocoa producer. STEP 2: Ghana = second largest. STEP 3: Nigeria also produces but less. Answer: Côte d'Ivoire and Ghana → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 6,
    theme: "Geography - River Systems",
    whyAsked: "Traces locational of Ganga tributaries",
    language: "'West to East' = sequence matters. First joining after Prayagraj is westernmost.",
    diagnosis: "STEP 1: After Prayagraj, Gomati joins FIRST (westmost). STEP 2: Ghaghara joins next. STEP 3: Gandak follows. STEP 4: Kosi is easternmost. Sequence: Gomati → Ghaghara → Gandak → Kosi → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 7,
    theme: "Geography - Weathering Processes",
    whyAsked: "Explores chemical weathering mechanisms",
    language: "'Rainwater causes weathering' = but HOW? Check CO2 and O2 roles.",
    diagnosis: "STEP 1: Statement-I says rainwater causes weathering - TRUE. STEP 2: Statement-II says rainwater contains CO2 - TRUE (forms carbonic acid). STEP 3: Statement-III says rainwater contains oxygen - TRUE. STEP 4: Both II and III explain I - carbonation AND oxidation cause weathering. All true, both explain → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 8,
    theme: "Geography - European Geography",
    whyAsked: "Distinguishes maritime boundaries",
    language: "'North Sea borders' = check each country. Finland and Russia border Baltic, NOT North Sea.",
    diagnosis: "STEP 1: Norway borders North Sea - YES. STEP 2: Germany borders North Sea - YES. STEP 3: Finland borders Baltic Sea - NO. STEP 4: Russia borders Baltic Sea - NO. Two countries → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 9,
    theme: "Geography - Indian Waterfalls",
    whyAsked: "Separates precise locational knowledge",
    language: "'Match waterfall to location' = verify each pair. Dhuandhar is in Bhedaghat, Gersoppa on Sharavati.",
    diagnosis: "STEP 1: Dhuandhar on Narmada in BHEDAGHAT, not Malwa - Row 1 WRONG. STEP 2: Hundru on Subarnarekha in Chota Nagpur - Row 2 CORRECT. STEP 3: Gersoppa (Jog Falls) on SHARAVATI, not Netravati - Row 3 WRONG. Only one correct → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 10,
    theme: "Geography - Mountain Types",
    whyAsked: "Pinpoints classification of mountain types",
    language: "'Fold vs Block' = know the distinction. Andes and Appalachians are fold mountains.",
    diagnosis: "STEP 1: Vosges in EUROPE, not Central Asia - Row 1 WRONG. STEP 2: Alps are FOLD mountains, not Block - Row 2 WRONG. STEP 3: Appalachians ARE Fold - Row 3 CORRECT. STEP 4: Andes ARE Fold - Row 4 CORRECT. Two correct → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 11,
    theme: "Geography/Infrastructure - Greenfield Airports",
    whyAsked: "Analyzes infrastructure terminology",
    language: "'Greenfield' = NEW airport on undeveloped land. Upgrades of existing airports are NOT Greenfield.",
    diagnosis: "STEP 1: Donyi Polo (Itanagar) = Greenfield - YES. STEP 2: Kushinagar = upgrade of EXISTING airport, NOT Greenfield. STEP 3: Vijayawada = Greenfield status changed, currently only Donyi Polo qualifies. Answer: Only one → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 12,
    theme: "Geography - Atmospheric Composition",
    whyAsked: "Evaluates water vapor knowledge",
    language: "'Maximum at poles' = TRAP! Cold air holds LESS moisture. Equator has maximum water vapor.",
    diagnosis: "STEP 1: Statement 1 - water vapor decreases with altitude - TRUE. STEP 2: Statement 2 - 'maximum at poles' - FALSE! Warm air holds more moisture. Equator has maximum, poles minimum. Only Statement 1 correct → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 13,
    theme: "Geography - Climate Types",
    whyAsked: "Maps climate classification from characteristics",
    language: "'Low temp range, year-round rain' = identify climate type. Marine West Coast fits.",
    diagnosis: "STEP 1: Features = low temp range, year-round precipitation, 50-250cm rain. STEP 2: NOT Equatorial (higher rain, higher temp). STEP 3: NOT China type (seasonal variation). STEP 4: Marine West Coast = matches all features. Answer: Marine West Coast → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 14,
    theme: "Geography - Coriolis Force",
    whyAsked: "Identifies fundamental force in meteorology",
    language: "'Increases with wind velocity' = YES. 'Maximum at poles' = YES, zero at equator.",
    diagnosis: "STEP 1: Statement 1 - Coriolis increases with wind velocity - TRUE. STEP 2: Statement 2 - Maximum at poles, zero at equator - TRUE. Both correct → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 15,
    theme: "Geography - Daylight Hours",
    whyAsked: "Categorizes solstice effects",
    language: "'More than 12 hours' on June 21. Check each location's daylight duration.",
    diagnosis: "STEP 1: Equator = always ~12 hours daylight - NO. STEP 2: Tropic of Cancer = MORE than 12 hours - YES (sun overhead). STEP 3: Tropic of Capricorn = LESS than 12 hours - NO (winter). STEP 4: Arctic Circle = 24 hours daylight - YES. Two locations → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 16,
    theme: "Geography/Environment - Tropical Peatlands",
    whyAsked: "Applies critical carbon sinks",
    language: "'World's largest tropical peatland' = Congo Basin. Not Amazon, not others.",
    diagnosis: "STEP 1: Congo Basin = world's largest tropical peatland. STEP 2: Amazon has peatlands but not largest. STEP 3: Kikori is in Papua New Guinea. STEP 4: Rio de la Plata is estuary. Answer: Congo Basin → B",
    ans: "B",
    subject: "geography"
  },
  {
    q: 17,
    theme: "Environment - PFAS Chemicals",
    whyAsked: "Chronicles emerging pollutants",
    language: "'Forever chemicals' = persistent, bioaccumulative. Check each statement.",
    diagnosis: "STEP 1: PFAS widespread in water/food - TRUE. STEP 2: Not easily degraded - TRUE ('forever chemicals'). STEP 3: Bioaccumulate - TRUE. All three correct → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 18,
    theme: "Environment - Parasitoid Species",
    whyAsked: "Verifies ecological relationship knowledge",
    language: "'Parasitoid' = organism that eventually kills host. Found in which groups?",
    diagnosis: "STEP 1: Flies - many parasitoid species - YES. STEP 2: Wasps - most famous parasitoids - YES. STEP 3: Carabid beetles - predators, not parasitoids - NO. STEP 4: Centipedes - predators - NO. STEP 5: Termites - decomposers - NO. Two groups → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 19,
    theme: "Environment - Plant Taxonomy",
    whyAsked: "Examines botanical classification knowledge",
    language: "'Pea family' = Fabaceae/Leguminosae. Groundnut, horse-gram, soybean all belong?",
    diagnosis: "STEP 1: Groundnut = Fabaceae - YES. STEP 2: Horse-gram = Fabaceae - YES. STEP 3: Soybean = Fabaceae - YES. All three belong to pea family → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 20,
    theme: "Environment - Animal Classification",
    whyAsked: "DROPPED QUESTION - Tests awareness of insect groups",
    language: "Cicada, Froghopper, Pond skater = all Hemiptera insects. Question dropped by UPSC.",
    diagnosis: "STEP 1: Cicada = Hemiptera insect. STEP 2: Froghopper = Hemiptera insect. STEP 3: Pond skater = Hemiptera insect. All are insects. DROPPED QUESTION → X",
    ans: "X",
    subject: "environment"
  },
  {
    q: 21,
    theme: "Environment - Plastic Pollution",
    whyAsked: "Highlights hidden plastic sources",
    language: "'Chewing gum contains plastic' = YES. 'Non-biodegradable' = explains pollution concern.",
    diagnosis: "STEP 1: Statement-I - gums contain plastic - TRUE. STEP 2: Statement-II - contains plastic in gum base - TRUE. STEP 3: Does II explain I? YES - plastic content makes them non-biodegradable pollution. Correct explanation → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 22,
    theme: "Environment - Endemic Species",
    whyAsked: "Unpacks species-location",
    language: "TRAP: All pairs are WRONG! Indri in Madagascar, Elk in N America, Bonobo in DRC.",
    diagnosis: "STEP 1: Brazil-Indri = WRONG (Indri endemic to Madagascar). STEP 2: Indonesia-Elk = WRONG (Elk in N America/Eurasia). STEP 3: Madagascar-Bonobo = WRONG (Bonobo in DRC). None correct → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 23,
    theme: "Environment/International - World Toilet Organization",
    whyAsked: "Connects organization type and function knowledge",
    language: "'World Toilet Organization' = sounds like UN! TRAP: It's NGO, NOT UN agency.",
    diagnosis: "STEP 1: WTO = NGO, NOT UN agency. Statement 1 FALSE. STEP 2: WTO runs initiatives - TRUE. Statement 2 TRUE. STEP 3: 'Grants funds' = NO, advocacy focus. Statement 3 FALSE. Only Statement 2 correct → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 24,
    theme: "Environment - Big Cat Behavior",
    whyAsked: "Reveals wildlife biology knowledge",
    language: "'NOT roar' = cheetahs chirp instead. 'NOT proclaim territory' = check leopard behavior.",
    diagnosis: "STEP 1: Lions no specific breeding season - TRUE. STEP 2: Cheetahs do NOT roar - TRUE. STEP 3: Male leopards DO proclaim territory by scent marking - Statement says they don't - FALSE. Two correct → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 25,
    theme: "Environment/Agriculture - Global Initiatives",
    whyAsked: "Uncovers sustainability initiatives",
    language: "'100 Million Farmers' = platform for net-zero, nature-positive food systems.",
    diagnosis: "STEP 1: Initiative aims at transition to sustainable food and water systems. STEP 2: Focus on net-zero, nature-positive approaches. STEP 3: Platform for farmers' transition. Answer: transition towards food and water systems → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 26,
    theme: "Environment/Energy - Distributed Energy Resources",
    whyAsked: "Assesses energy technology classification",
    language: "'DER' = generate/store energy at point of use. All four qualify.",
    diagnosis: "STEP 1: Battery storage = DER - YES. STEP 2: Biomass generators = DER - YES. STEP 3: Fuel cells = DER - YES. STEP 4: Rooftop solar PV = DER - YES. All four are DER → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 27,
    theme: "Environment - Plant-Pollinator Relationships",
    whyAsked: "Investigates specialized ecological relationships",
    language: "'Only one specific pollinator' = classic coevolution. Fig and fig wasp.",
    diagnosis: "STEP 1: Fig has exclusive relationship with fig wasp. STEP 2: Mahua has multiple pollinators. STEP 3: Sandalwood has multiple pollinators. STEP 4: Silk cotton has multiple pollinators. Answer: Fig → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 28,
    theme: "Environment - Poisonous Animals",
    whyAsked: "Probes animal toxicity",
    language: "All three groups have poisonous species - butterflies (Monarch), fish (pufferfish), frogs (poison dart).",
    diagnosis: "STEP 1: Butterflies have poisonous species - TRUE. STEP 2: Fish have poisonous species - TRUE. STEP 3: Frogs have poisonous species - TRUE. All three → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 29,
    theme: "Environment - Native vs Introduced Species",
    whyAsked: "Decodes species origin knowledge",
    language: "TRAP: Cashew and Papaya are NOT native! Portuguese introduced them. Only red sanders is native.",
    diagnosis: "STEP 1: Cashew = native to Brazil, introduced by Portuguese - NOT native. STEP 2: Papaya = native to Central America, introduced - NOT native. STEP 3: Red sanders = endemic to India (Eastern Ghats) - NATIVE. Only one → C",
    ans: "C",
    subject: "environment"
  },
  {
    q: 30,
    theme: "Science/Space - RTGs",
    whyAsked: "Demystifies space technology knowledge",
    language: "'Nuclear fission' = TRAP! RTGs use radioactive DECAY, not fission.",
    diagnosis: "STEP 1: RTGs use radioactive decay, NOT fission. Statement 1 FALSE. STEP 2: RTGs power spacecraft - TRUE. Statement 2 TRUE. STEP 3: Pu-238 is byproduct - TRUE. Statement 3 TRUE. Two correct (2 and 3) → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 31,
    theme: "Science - Stellar Evolution",
    whyAsked: "Links star lifespans",
    language: "'Live longer' = TRAP! Giant stars burn fuel FASTER = SHORTER lifespan.",
    diagnosis: "STEP 1: Statement-I says giant stars live longer - FALSE (burn faster, live shorter). STEP 2: Statement-II says greater nuclear reaction rate - TRUE. STEP 3: Does II explain I? I is false, so no. Only II true → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 32,
    theme: "Science - Human Physiology",
    whyAsked: "Clarifies signaling molecules",
    language: "'Dilates blood vessels' = Nitric Oxide (NO). NOT Nitrous oxide (laughing gas).",
    diagnosis: "STEP 1: Need molecule that dilates blood vessels. STEP 2: NITRIC OXIDE (NO) = signaling molecule for vasodilation. STEP 3: NOT Nitrous oxide (N2O), NOT Nitrogen dioxide (NO2), NOT Nitrogen pentoxide. Answer: Nitric Oxide → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 33,
    theme: "Science/Technology - Radar Applications",
    whyAsked: "Traces technology application knowledge",
    language: "Radar = electromagnetic detection. Narcotics need chemical analysis, not radar.",
    diagnosis: "STEP 1: Narcotics identification = needs chemical sensors, NOT radar - NO. STEP 2: Precipitation monitoring = weather radar - YES. STEP 3: Animal migration tracking = radar tracking - YES. Two activities → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 34,
    theme: "Defence/Technology - Fighter Aircraft",
    whyAsked: "Explores military technology classification",
    language: "'Fifth generation' = stealth + advanced avionics. NONE of these are 5th gen!",
    diagnosis: "STEP 1: Rafale = 4.5 generation. STEP 2: MiG-29 = 4th generation. STEP 3: Tejas MK-1 = 4th generation. STEP 4: AMCA would be 5th gen when developed. None currently 5th gen → B",
    ans: "B",
    subject: "science"
  },
  {
    q: 35,
    theme: "Science/Technology - Hydrogel Applications",
    whyAsked: "Distinguishes biomaterial application knowledge",
    language: "Hydrogel = water-swollen polymer network. Used in drug delivery, cooling, lubricants.",
    diagnosis: "STEP 1: Drug delivery = YES, controlled release. STEP 2: Mobile AC = YES, cooling applications. STEP 3: Industrial lubricants = YES. All three are applications → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 36,
    theme: "Science/Technology - Fuel Cell Vehicles",
    whyAsked: "Separates clean energy technology knowledge",
    language: "Hydrogen fuel cell = H2 + O2 → H2O + energy. Only WATER VAPOUR emission.",
    diagnosis: "STEP 1: Hydrogen fuel cell reaction: 2H2 + O2 → 2H2O. STEP 2: Only product is water. STEP 3: NOT hydrogen peroxide, NOT hydronium, NOT oxygen. Answer: Water vapour → A",
    ans: "A",
    subject: "science"
  },
  {
    q: 37,
    theme: "Science/Energy - Pumped Storage",
    whyAsked: "Pinpoints energy storage technology knowledge",
    language: "Pumped-storage = long duration storage, NOT irrigation. Grid-scale storage.",
    diagnosis: "STEP 1: Pumped-storage = water pumped up when excess power. STEP 2: Released when power needed. STEP 3: Purpose = LONG DURATION ENERGY STORAGE. STEP 4: NOT primarily for irrigation. Answer: Long duration storage → D",
    ans: "D",
    subject: "science"
  },
  {
    q: 38,
    theme: "Science/Technology - Membrane Bioreactors",
    whyAsked: "Analyzes water treatment technology knowledge",
    language: "MBR = combines biological treatment with membrane filtration. Wastewater treatment.",
    diagnosis: "STEP 1: MBR combines biological process + membrane filtration. STEP 2: Used for WASTEWATER TREATMENT. STEP 3: NOT for reproductive tech, NOT drug delivery, NOT vaccine production. Answer: Wastewater treatment → C",
    ans: "C",
    subject: "science"
  },
  {
    q: 39,
    theme: "Economy - Financial Instruments",
    whyAsked: "Evaluates money market instrument knowledge",
    language: "CBLO = Collateral Borrowing and Lending Obligations. Short-term = MONEY MARKET.",
    diagnosis: "STEP 1: CBLO = short-term borrowing instrument. STEP 2: Short-term instruments = MONEY MARKET. STEP 3: NOT bond market, NOT forex, NOT stock market. Answer: Money market → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 40,
    theme: "Economy - Demographic Indicators",
    whyAsked: "Clarifies key demographic term",
    language: "TFR = average births per WOMAN. NOT per 1000 people, NOT per couple.",
    diagnosis: "STEP 1: TFR = Total Fertility Rate. STEP 2: Definition = average number of live births a woman would have. STEP 3: NOT birth rate (per 1000), NOT natural increase. Answer: Average births per woman by end of child-bearing age → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 41,
    theme: "Economy - Financial Market Participants",
    whyAsked: "Maps regulatory access knowledge",
    language: "'LAF window' = RBI's Liquidity Adjustment Facility. NBFCs cannot access - only banks!",
    diagnosis: "STEP 1: NBFCs cannot access LAF - only banks can. Statement 1 FALSE. STEP 2: FIIs CAN hold G-Secs - TRUE. Statement 2 TRUE. STEP 3: Stock exchanges CAN offer debt platforms - TRUE. Statement 3 TRUE. Two correct (2 and 3) → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 42,
    theme: "Economy - Bond Market Participants",
    whyAsked: "Identifies financial market access knowledge",
    language: "All three - insurance companies, pension funds, retail investors - can trade in bond market.",
    diagnosis: "STEP 1: Insurance companies = major bond investors - YES. STEP 2: Pension funds = bond investors - YES. STEP 3: Retail investors = can invest through platforms - YES. All three → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 43,
    theme: "Economy - Financial Instruments Classification",
    whyAsked: "Categorizes asset categorization ability",
    language: "'Financial instrument' = tradable asset. Motor vehicles = physical asset, NOT financial.",
    diagnosis: "STEP 1: ETF = financial instrument - YES. STEP 2: Motor vehicles = physical asset - NOT financial instrument. STEP 3: Currency swap = financial derivative - YES. Two are financial instruments → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 44,
    theme: "Economy - Economic Sectors",
    whyAsked: "Applies sector classification",
    language: "Primary = extraction, Secondary = manufacturing, Tertiary = services. Storage = TERTIARY.",
    diagnosis: "STEP 1: Storage = TERTIARY, not Secondary - Row 1 WRONG. STEP 2: Dairy farm = Primary - Row 2 CORRECT. STEP 3: Mineral exploration = TERTIARY - Row 3 WRONG. STEP 4: Weaving = Secondary - Row 4 CORRECT. Two correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 45,
    theme: "Economy/Environment - Sustainable Aviation Fuel",
    whyAsked: "Chronicles renewable fuel feedstock knowledge",
    language: "SAF = from biomass sources. All four can be feedstock.",
    diagnosis: "STEP 1: Agricultural residues = YES. STEP 2: Corn grain = YES. STEP 3: Wastewater sludge = YES. STEP 4: Wood mill waste = YES. All four can be SAF feedstock → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 46,
    theme: "Economy - Capital Classification",
    whyAsked: "Clarifies fixed vs working capital distinction",
    language: "Fixed = durable tools. Working = consumable inputs. Plough = fixed, yarn = working.",
    diagnosis: "STEP 1: Plough = FIXED, not working - Row 1 WRONG. STEP 2: Computer = Fixed - Row 2 CORRECT. STEP 3: Yarn = WORKING, not fixed - Row 3 WRONG. STEP 4: Petrol = Working - Row 4 CORRECT. Two correct → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 47,
    theme: "Economy/Technology - Digital Concepts",
    whyAsked: "Verifies emerging technology terminology",
    language: "Metaverse = interoperable 3D virtual worlds. Property rights over virtual items.",
    diagnosis: "STEP 1: Definition = interoperable network of 3D virtual worlds. STEP 2: Key feature = property rights over virtual items. STEP 3: NOT big data, NOT cryptography, NOT virtual matrix. Answer: Metaverse → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 48,
    theme: "Economy/Banking - Foreign Bank Regulations",
    whyAsked: "Examines banking sector regulation knowledge",
    language: "'No minimum capital' = TRAP! There IS minimum capital requirement for wholly owned subsidiaries.",
    diagnosis: "STEP 1: Minimum capital requirement EXISTS. Statement 1 FALSE. STEP 2: At least 50% directors must be Indian nationals. Statement 2 TRUE. STEP 3: Only one correct → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 49,
    theme: "Economy - CSR Regulations",
    whyAsked: "Highlights corporate governance knowledge",
    language: "'No minimum spending specified' = TRAP! 2% of average net profit IS specified.",
    diagnosis: "STEP 1: Expenditures benefiting company directly = NOT CSR. Statement 1 TRUE. STEP 2: CSR rules DO specify minimum (2%). Statement 2 FALSE. Only Statement 1 correct → D",
    ans: "D",
    subject: "economy"
  },
  {
    q: 50,
    theme: "Economy/International - US Treasury Bonds",
    whyAsked: "Unpacks sovereign debt knowledge",
    language: "'Full faith and credit' = backed by US government's promise, NOT hard assets.",
    diagnosis: "STEP 1: Statement-I = bondholders cannot exercise claims on default - TRUE. STEP 2: Statement-II = debt backed by 'full faith and credit', not hard assets - TRUE. STEP 3: Does II explain I? YES - no collateral means no claims. Correct explanation → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 51,
    theme: "Economy - Digital Currency (CBDC)",
    whyAsked: "Connects CBDC features knowledge",
    language: "'Insured against inflation' = TRAP! CBDC is NOT automatically inflation-indexed.",
    diagnosis: "STEP 1: Sovereign currency by RBI - TRUE. Statement 1 TRUE. STEP 2: Appears as RBI liability - TRUE. Statement 2 TRUE. STEP 3: NOT insured against inflation - FALSE. Statement 3 FALSE. STEP 4: Freely convertible - TRUE. Statement 4 TRUE. Three correct (1, 2, 4) → A",
    ans: "A",
    subject: "economy"
  },
  {
    q: 52,
    theme: "History - Buddhist Terminology",
    whyAsked: "DROPPED QUESTION - Tests religious epithets knowledge",
    language: "Nayaputta = Jain term for Mahavira, NOT Buddha. Shakyamuni and Tathagata are Buddha's epithets.",
    diagnosis: "STEP 1: Nayaputta = Jain term, NOT Buddha epithet. STEP 2: Shakyamuni = Buddha epithet. STEP 3: Tathagata = Buddha epithet. Two epithets for Buddha. DROPPED QUESTION → X",
    ans: "X",
    subject: "history"
  },
  {
    q: 53,
    theme: "History - Archaeological Sites",
    whyAsked: "Reveals site-location matching",
    language: "Chandraketugarh in West Bengal, NOT Odisha. Inamgaon is Chalcolithic. Mangadu is Megalithic.",
    diagnosis: "STEP 1: Chandraketugarh = West Bengal, NOT Odisha - WRONG. STEP 2: Inamgaon = Maharashtra, Chalcolithic - CORRECT. STEP 3: Mangadu = Megalithic site - CORRECT. STEP 4: Salihundam = Buddhist site - CORRECT. Three correct → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 54,
    theme: "History - Medieval India (Portuguese)",
    whyAsked: "Uncovers Indo-European contact history",
    language: "Krishnadevaraya of Vijayanagara gave Portuguese permission for fort at Bhatkal.",
    diagnosis: "STEP 1: Permission for Portuguese fort at Bhatkal. STEP 2: Given by Krishnadevaraya of Vijayanagara. STEP 3: Part of trade relations strategy. Answer: Krishnadevaraya → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 55,
    theme: "History - Ancient Texts",
    whyAsked: "Assesses chronological understanding of texts",
    language: "'No parables in Upanishads' = TRAP! Upanishads DO contain dialogue parables.",
    diagnosis: "STEP 1: Statement 1 = Upanishads have NO parables - FALSE (they do have parables). STEP 2: Statement 2 = Upanishads before Puranas - TRUE. Only Statement 2 correct → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 56,
    theme: "History/International - International Grains Council",
    whyAsked: "Investigates international organization knowledge",
    language: "'Must be member for trade' = TRAP! Countries can trade WITHOUT being IGC members.",
    diagnosis: "STEP 1: India IS member of IGC - TRUE. Statement 1 TRUE. STEP 2: Membership NOT required for rice/wheat trade - Statement 2 FALSE. Only Statement 1 correct → A",
    ans: "A",
    subject: "international"
  },
  {
    q: 57,
    theme: "History/Culture - UNESCO Heritage",
    whyAsked: "DROPPED QUESTION - Tests cultural recognition awareness",
    language: "Garba dance was latest UNESCO inscription (December 2023).",
    diagnosis: "STEP 1: Chhau inscribed 2010. STEP 2: Durga Puja inscribed 2021. STEP 3: Kumbh Mela inscribed 2017. STEP 4: Garba inscribed December 2023 - LATEST. DROPPED QUESTION → X",
    ans: "X",
    subject: "history"
  },
  {
    q: 58,
    theme: "History - Constituent Assembly",
    whyAsked: "Probes constitutional history knowledge",
    language: "Provisional President before Rajendra Prasad = Dr. Sachchidananda Sinha.",
    diagnosis: "STEP 1: First meeting of Constituent Assembly = December 9, 1946. STEP 2: Dr. Sachchidananda Sinha = Provisional President. STEP 3: Later Rajendra Prasad elected permanent chairman. Answer: Dr. Sachchidananda Sinha → B",
    ans: "B",
    subject: "history"
  },
  {
    q: 59,
    theme: "History - Government of India Act 1935",
    whyAsked: "Decodes constitutional development knowledge",
    language: "'Defence and Foreign Affairs in federal legislature' = TRAP! These remained with Governor-General.",
    diagnosis: "STEP 1: All India Federation proposed - TRUE. Statement 1 TRUE. STEP 2: Defence and Foreign Affairs NOT in federal legislature - Statement 2 FALSE. Only Statement 1 correct → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 60,
    theme: "History - Sanskrit Literature",
    whyAsked: "Demystifies classical literature knowledge",
    language: "Madhyama-Vyayoga = attributed to BHASA. Not Bhamaha, Bharata, or Patanjali.",
    diagnosis: "STEP 1: Kavyalankara = Bhamaha. STEP 2: Natyashastra = Bharata. STEP 3: Mahabhashya = Patanjali. STEP 4: Madhyama-Vyayoga = BHASA. Answer: Bhasa → C",
    ans: "C",
    subject: "history"
  },
  {
    q: 61,
    theme: "History - Buddhist Texts",
    whyAsked: "Links Buddhist literature knowledge",
    language: "Sanghabhuti wrote commentary on Sarvastivada Vinaya. Traveled to China in late 4th century.",
    diagnosis: "STEP 1: Sanghabhuti = Buddhist monk-scholar. STEP 2: Wrote commentary on SARVASTIVADA VINAYA. STEP 3: Traveled to China late 4th century CE. Answer: Commentary on Sarvastivada Vinaya → D",
    ans: "D",
    subject: "history"
  },
  {
    q: 62,
    theme: "History - UNESCO World Heritage Sites",
    whyAsked: "Clarifies current cultural heritage awareness",
    language: "2023 additions = Shantiniketan AND Sacred Ensembles of Hoysalas.",
    diagnosis: "STEP 1: Shantiniketan inscribed 2023 - YES. STEP 2: Sacred Ensembles of Hoysalas inscribed 2023 - YES. STEP 3: Rani-ki-Vav = 2014. STEP 4: Mahabodhi Temple = 2002. Two in 2023 → A",
    ans: "A",
    subject: "history"
  },
  {
    q: 63,
    theme: "Polity - Constitutional Amendment",
    whyAsked: "Traces Article 368 provisions",
    language: "Amendment includes = addition, variation, AND repeal. All three mentioned.",
    diagnosis: "STEP 1: Addition IS a form of amendment - YES. STEP 2: Variation IS a form of amendment - YES. STEP 3: Repeal IS a form of amendment - YES. All three → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 64,
    theme: "Polity/International - Demographic Challenges",
    whyAsked: "Explores demographic trend awareness",
    language: "'Depopulation' = check each country. Nigeria and South Africa have GROWING populations.",
    diagnosis: "STEP 1: Italy = ageing, declining population - YES. STEP 2: Japan = ageing, declining - YES. STEP 3: Nigeria = young, growing - NO. STEP 4: South Korea = lowest birth rate - YES. STEP 5: South Africa = not facing this - NO. Three countries: Italy, Japan, South Korea → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 65,
    theme: "Polity - Money Bill",
    whyAsked: "Distinguishes parliamentary process knowledge",
    language: "'LS not bound to accept RS amendments' = TRAP! Statement says LS IS bound - FALSE.",
    diagnosis: "STEP 1: Special procedure exists - TRUE. Statement 1 TRUE. STEP 2: Cannot be introduced in RS - TRUE. Statement 2 TRUE. STEP 3: RS can suggest but cannot reject - TRUE. Statement 3 TRUE. STEP 4: LS NOT bound to accept amendments - Statement 4 FALSE. Three correct → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 66,
    theme: "Polity/Defence - Military Ranks",
    whyAsked: "Separates rank equivalence knowledge",
    language: "Commander = Naval Lt. Colonel equivalent, NOT Brigadier equivalent. Check each row.",
    diagnosis: "STEP 1: Brigadier-Air Commodore-Commander = WRONG (Commander is Lt. Col. equivalent). STEP 2: Major General-Air Vice Marshal-Vice Admiral = CORRECT. STEP 3: Major-Squadron Leader-Lieutenant Commander = CORRECT. STEP 4: Lt Colonel-Group Captain-Captain = CORRECT. Three correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 67,
    theme: "Polity - North Eastern Council",
    whyAsked: "Pinpoints statutory body knowledge",
    language: "NEC members = Governors, CMs, three nominated members. Home Minister NOT a member.",
    diagnosis: "STEP 1: Governors are members - YES. STEP 2: CMs are members - YES. STEP 3: Three nominated members - YES. All three categories → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 68,
    theme: "Polity - Delimitation Commissions",
    whyAsked: "Analyzes electoral boundary knowledge",
    language: "Four Delimitation Commissions: 1952, 1962, 1972, 2002.",
    diagnosis: "STEP 1: 1952 Commission. STEP 2: 1962 Commission. STEP 3: 1972 Commission. STEP 4: 2002 Commission. Total = FOUR → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 69,
    theme: "Polity - Constitutional Amendments (Languages)",
    whyAsked: "Evaluates constitutional change knowledge",
    language: "71st Amendment (1992) added Konkani, Manipuri, Nepali. Maithili added LATER by 92nd.",
    diagnosis: "STEP 1: 71st Amendment added Konkani - YES. STEP 2: 71st Amendment added Manipuri - YES. STEP 3: 71st Amendment added Nepali - YES. STEP 4: Maithili added by 92nd Amendment (2003) - NOT by 71st. Three languages by 71st → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 70,
    theme: "History/Polity - Political Parties",
    whyAsked: "Maps political history knowledge",
    language: "C. Rajagopalachari founded SWATANTRA Party, NOT Socialist Party. Check each pairing.",
    diagnosis: "STEP 1: BJS - Dr. Shyama Prasad Mukherjee - CORRECT. STEP 2: Socialist Party - C. Rajagopalachari - WRONG (he founded Swatantra). STEP 3: Congress for Democracy - Jagjivan Ram - CORRECT. STEP 4: Swatantra - Acharya Narendra Dev - WRONG (he was in Socialist). Two correct → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 71,
    theme: "Polity - Constitutional Parts",
    whyAsked: "Identifies constitutional structure knowledge",
    language: "All three provisions correctly placed: Municipalities (IXA), Emergency (XVIII), Amendment (XX).",
    diagnosis: "STEP 1: Municipalities = Part IX A - CORRECT. STEP 2: Emergency provisions = Part XVIII - CORRECT. STEP 3: Amendment provisions = Part XX - CORRECT. All three correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 72,
    theme: "Polity - Legislative Lists",
    whyAsked: "Categorizes federal division of powers",
    language: "Inter-State trade = UNION List. Inter-State quarantine = UNION List. Corporation tax = UNION List.",
    diagnosis: "STEP 1: Inter-State trade = Union List (Statement A says State - WRONG). STEP 2: Inter-State migration = Union List (Statement B says State - WRONG). STEP 3: Inter-State quarantine = Union List (Statement C CORRECT). STEP 4: Corporation tax = Union List (Statement D says State - WRONG). Only C correct → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 73,
    theme: "Polity - Fundamental Rights",
    whyAsked: "Applies judicial interpretation knowledge",
    language: "Right to Privacy = under Article 21 (Right to Life). K.S. Puttaswamy case (2017).",
    diagnosis: "STEP 1: Right to Privacy recognized as fundamental right. STEP 2: Placed under ARTICLE 21 (Right to Life and Personal Liberty). STEP 3: K.S. Puttaswamy case established this. Answer: Article 21 → B",
    ans: "B",
    subject: "polity"
  },
  {
    q: 74,
    theme: "Polity/Defence - Chief of Defence Staff",
    whyAsked: "Chronicles defence reform knowledge",
    language: "CDS does NOT exercise command over Service Chiefs. Only coordinates and advises.",
    diagnosis: "STEP 1: Permanent Chairman of Chiefs of Staff Committee - TRUE. Statement 1 TRUE. STEP 2: CDS does NOT command Service Chiefs - Statement 2 says he DOES - FALSE. STEP 3: Principal Military Advisor on tri-service matters - TRUE. Statement 3 TRUE. Two correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 75,
    theme: "Polity/Defence - Military Operations",
    whyAsked: "Verifies civic action knowledge",
    language: "Operation Sadbhavana = Army's civic action for local upliftment in J&K/Ladakh.",
    diagnosis: "STEP 1: Sankalp = maritime security. STEP 2: Maitri = Nepal earthquake relief. STEP 3: Madad = flood relief. STEP 4: Sadbhavana = upliftment of local population in remote areas. Answer: Sadbhavana → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 76,
    theme: "Geography/International - International Borders",
    whyAsked: "Examines geographical knowledge",
    language: "LONGEST international border = Canada-USA (8,891 km).",
    diagnosis: "STEP 1: Canada-USA = 8,891 km - LONGEST. STEP 2: Chile-Argentina = 5,300 km. STEP 3: China-India = 3,488 km. STEP 4: Kazakhstan-Russia = 7,644 km. Answer: Canada-USA → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 77,
    theme: "Polity - Parliamentary Committees",
    whyAsked: "Highlights committee procedure knowledge",
    language: "'Only MPs can complain' = TRAP! ANY person can complain to Ethics Committee.",
    diagnosis: "STEP 1: Ethics Committee was initially ad-hoc, became permanent in 2015 - TRUE. Statement 1 TRUE. STEP 2: Only MPs can complain - FALSE (any person can). Statement 2 FALSE. STEP 3: Cannot take up sub-judice matters - TRUE. Statement 3 TRUE. Two correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 78,
    theme: "Polity - Women's Reservation",
    whyAsked: "Unpacks recent amendment knowledge",
    language: "'From 18th Lok Sabha' = TRAP! Provisions come into effect AFTER 18th Lok Sabha.",
    diagnosis: "STEP 1: Comes into effect AFTER 18th Lok Sabha - Statement 1 says 'from' - FALSE. STEP 2: In force for 15 years - TRUE. Statement 2 TRUE. STEP 3: SC women quota within SC quota - TRUE. Statement 3 TRUE. Two correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 79,
    theme: "Polity/Defence - Joint Exercises",
    whyAsked: "Connects defence diplomacy knowledge",
    language: "Mitra Shakti = with SRI LANKA, NOT Bangladesh! Statement 1 is WRONG.",
    diagnosis: "STEP 1: Mitra Shakti is with SRI LANKA - Statement 1 says Bangladesh - FALSE. STEP 2: Commenced in Aundh (Pune) - TRUE. Statement 2 TRUE. STEP 3: Counter-terrorism goal - TRUE. Statement 3 TRUE. STEP 4: IAF participated - TRUE. Statement 4 TRUE. Three correct (2, 3, 4) → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 80,
    theme: "Polity - Writ Jurisdiction",
    whyAsked: "Reveals writ scope knowledge",
    language: "Prohibition = issued to LOWER COURT, not government officers or legislature.",
    diagnosis: "STEP 1: Prohibition = to LOWER COURT prohibiting proceedings without jurisdiction. STEP 2: NOT to government officers. STEP 3: NOT to legislature. STEP 4: NOT to government policy. Answer: Lower court → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 81,
    theme: "Polity - Scheduled Tribes",
    whyAsked: "Uncovers ST notification process knowledge",
    language: "'Governor notifies STs' = TRAP! PRESIDENT notifies, after consulting Governor.",
    diagnosis: "STEP 1: PRESIDENT notifies STs, not Governor - Statement 1 FALSE. STEP 2: Community can be ST in one state and not another - TRUE. Statement 2 TRUE. Only Statement 2 correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 82,
    theme: "Polity - Union Budget",
    whyAsked: "Assesses budgetary process knowledge",
    language: "'PM lays budget' = TRAP! FM lays budget on behalf of PRESIDENT.",
    diagnosis: "STEP 1: FM lays budget on behalf of PRESIDENT - Statement 1 says PM - FALSE. STEP 2: No demand for grant without President's recommendation - TRUE. Statement 2 TRUE. Only Statement 2 correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 83,
    theme: "Current Affairs - Books and Authors",
    whyAsked: "Investigates policy publication awareness",
    language: "'The India Way' and 'Why Bharat Matters' = by S. Jaishankar (External Affairs Minister).",
    diagnosis: "STEP 1: 'The India Way' = Jaishankar. STEP 2: 'Why Bharat Matters' = Jaishankar. STEP 3: These are foreign policy books. Answer: S. Jaishankar → C",
    ans: "C",
    subject: "currentAffairs"
  },
  {
    q: 84,
    theme: "Current Affairs - Countries in News",
    whyAsked: "Probes global developments awareness",
    language: "Turkey rescinded NATO membership = TRAP! Turkey is STILL a NATO member.",
    diagnosis: "STEP 1: Argentina - economic crisis - TRUE. Statement 1 TRUE. STEP 2: Sudan - civil war - TRUE. Statement 2 TRUE. STEP 3: Turkey rescinded NATO membership - FALSE (still member). Statement 3 FALSE. Two correct → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 85,
    theme: "Geography/International - Strategic Pipelines",
    whyAsked: "Decodes energy infrastructure knowledge",
    language: "'Oil and natural gas' = TRAP! Sumed carries ONLY oil, not natural gas.",
    diagnosis: "STEP 1: Statement-I says carries oil AND natural gas - FALSE (only oil). STEP 2: Statement-II says connects Red Sea to Mediterranean - TRUE. STEP 3: Does II explain I? I is false, so no. Only II true → C",
    ans: "C",
    subject: "geography"
  },
  {
    q: 86,
    theme: "Geography - Red Sea",
    whyAsked: "Demystifies regional geography knowledge",
    language: "Red Sea receives very little rain. NO rivers flow into it.",
    diagnosis: "STEP 1: Little precipitation - TRUE. Statement 1 TRUE. STEP 2: No rivers flow into Red Sea - TRUE. Statement 2 TRUE. Both correct → D",
    ans: "D",
    subject: "geography"
  },
  {
    q: 87,
    theme: "Environment - Emission Sources",
    whyAsked: "Identifies pollution source knowledge",
    language: "LARGEST SO2 source = POWER PLANTS (fossil fuel), not locomotives or ships.",
    diagnosis: "STEP 1: Power plants = LARGEST SO2 source. STEP 2: Not locomotives. STEP 3: Not ships. STEP 4: Not metal extraction. Answer: Power plants → B",
    ans: "B",
    subject: "environment"
  },
  {
    q: 88,
    theme: "Current Affairs - Sahel Region",
    whyAsked: "Links geopolitical developments awareness",
    language: "Military coups = Mali, Burkina Faso, Niger. Coups CAUSED instability.",
    diagnosis: "STEP 1: Military coups occurred - TRUE. Statement-I TRUE. STEP 2: Coups caused instability and worsening security - TRUE. Statement-II TRUE. STEP 3: Does II explain I? YES - coups explain the situation. Correct explanation → A",
    ans: "A",
    subject: "geography"
  },
  {
    q: 89,
    theme: "Current Affairs/Economy - Trade Policy",
    whyAsked: "Clarifies trade flow knowledge",
    language: "'India does not import apples from USA' = TRAP! India DOES import Washington apples.",
    diagnosis: "STEP 1: Statement-I says India does not import US apples - FALSE. STEP 2: Statement-II says GM food import needs approval - TRUE. STEP 3: Does II explain I? I is false. Only II true → C",
    ans: "C",
    subject: "economy"
  },
  {
    q: 90,
    theme: "Polity - Speaker's Position",
    whyAsked: "Traces constitutional procedure knowledge",
    language: "Speaker CAN speak during removal consideration (but cannot preside). Can vote if tie.",
    diagnosis: "STEP 1: Shall not preside during removal consideration - TRUE. Statement 1 TRUE. STEP 2: Can speak - Statement 2 says cannot - FALSE. STEP 3: Cannot vote in first instance - TRUE. Statement 3 TRUE. Two correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 91,
    theme: "Polity - Bill Lapse",
    whyAsked: "Explores legislative process knowledge",
    language: "Bill for joint sitting does NOT lapse. Pending bills in LS lapse.",
    diagnosis: "STEP 1: Pending bill in LS lapses - TRUE. Statement 1 TRUE. STEP 2: Bill passed by LS, pending in RS lapses - TRUE. Statement 2 TRUE. STEP 3: Bill for joint sitting does NOT lapse - Statement 3 says it does - FALSE. Two correct → A",
    ans: "A",
    subject: "polity"
  },
  {
    q: 92,
    theme: "Polity - Parliamentary Sessions",
    whyAsked: "Distinguishes session procedure knowledge",
    language: "President DOES require advice for prorogation. Cannot prorogue at will.",
    diagnosis: "STEP 1: President requires advice for prorogation - Statement 1 says does not - FALSE. STEP 2: Prorogation after adjournment sine die is typical - TRUE. Statement 2 TRUE. STEP 3: Dissolution on advice - TRUE. Statement 3 TRUE. Two correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 93,
    theme: "Current Affairs - EU Climate Policy",
    whyAsked: "Separates international climate legislation awareness",
    language: "'Carbon neutrality by 2040' = TRAP! EU target is 2050, not 2040.",
    diagnosis: "STEP 1: EU Parliament approved Net-Zero Industry Act - TRUE. Statement-I TRUE. STEP 2: EU aims for carbon neutrality by 2040 - FALSE (target is 2050). Statement-II FALSE. Only I true → A",
    ans: "A",
    subject: "environment"
  },
  {
    q: 94,
    theme: "Current Affairs - Venezuela",
    whyAsked: "Pinpoints global economic situation awareness",
    language: "'Rapid recovery' = TRAP! Venezuela has NOT recovered. People still fleeing.",
    diagnosis: "STEP 1: Statement-I says rapid recovery, people not fleeing - FALSE (crisis continues). STEP 2: Statement-II says largest oil reserves - TRUE. Only II true → B",
    ans: "B",
    subject: "international"
  },
  {
    q: 95,
    theme: "Polity/Governance - Land Records Modernization",
    whyAsked: "Analyzes governance reform awareness",
    language: "SVAMITVA scheme = 100% Central funding, cadastral maps, transliteration.",
    diagnosis: "STEP 1: 100% Central funding - TRUE. Statement 1 TRUE. STEP 2: Cadastral maps digitized - TRUE. Statement 2 TRUE. STEP 3: Transliteration initiative - TRUE. Statement 3 TRUE. All three correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 96,
    theme: "Polity/Health - Maternal Health Scheme",
    whyAsked: "Evaluates health scheme knowledge",
    language: "Scheme provides care during pregnancy, NOT six months post-delivery.",
    diagnosis: "STEP 1: Care during pregnancy - TRUE. Statement 1 says six months post-delivery - FALSE. STEP 2: Private sector can volunteer - TRUE. Statement 2 TRUE. Only Statement 2 correct → C",
    ans: "C",
    subject: "polity"
  },
  {
    q: 97,
    theme: "Polity/Social Security - Pension Scheme",
    whyAsked: "Maps social security scheme knowledge",
    language: "Entry age 18-40, NOT 21-40. Family pension only to spouse, NOT unmarried daughters.",
    diagnosis: "STEP 1: Entry age is 18-40 - Statement 1 says 21-40 - FALSE. STEP 2: Age-specific contribution - TRUE. Statement 2 TRUE. STEP 3: Rs 3,000 minimum pension - TRUE. Statement 3 TRUE. STEP 4: Family pension to unmarried daughters - FALSE (only spouse). Statement 4 FALSE. Two correct → D",
    ans: "D",
    subject: "polity"
  },
  {
    q: 98,
    theme: "Environment - Wildlife Protection",
    whyAsked: "Identifies species categorization knowledge",
    language: "Indian Flying Fox = NOT 'vermin'. Frugivorous (fruit-eating), NOT blood-feeder.",
    diagnosis: "STEP 1: Statement-I says it is vermin - FALSE. STEP 2: Statement-II says blood-feeder - FALSE (frugivorous). Neither correct → D",
    ans: "D",
    subject: "environment"
  },
  {
    q: 99,
    theme: "Economy - Syndicated Loans",
    whyAsked: "Categorizes financial instrument knowledge",
    language: "'Cannot be a credit line' = TRAP! Syndicated loans CAN be credit lines.",
    diagnosis: "STEP 1: Spreads risk across lenders - TRUE. Statement-I TRUE. STEP 2: Cannot be a credit line - FALSE (can be). Statement-II FALSE. Only I true → B",
    ans: "B",
    subject: "economy"
  },
  {
    q: 100,
    theme: "History - Revenue Settlements",
    whyAsked: "Applies colonial revenue system knowledge",
    language: "Ryotwari = peasants NOT exempted during calamities. Permanent Settlement = default meant losing zamindari.",
    diagnosis: "STEP 1: Ryotwari peasants exempted during calamities - Statement 1 FALSE. STEP 2: Permanent Settlement default meant losing zamindari - TRUE. Statement 2 TRUE. Only Statement 2 correct → B",
    ans: "B",
    subject: "history"
  }
];

// Subject-wise counts
export const subjectCount2024 = {
  polity: 25,
  economy: 17,
  geography: 21,
  history: 11,
  environment: 16,
  science: 8,
  currentAffairs: 1,
  international: 1
};
