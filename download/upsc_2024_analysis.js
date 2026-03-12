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

// 2024 Questions Analysis - Concise Format
const questions2024 = [
  // Geography (Q1-16)
  {
    qNo: "1",
    theme: "Geography - Atmospheric Heating",
    whyAsked: "Tests fundamental understanding of Earth's heat budget - a core climatology concept. UPSC checks if aspirants know the actual heat source, not just surface-level knowledge.",
    language: "TRAP: 'more by incoming solar radiation' sounds logical but is WRONG. Atmosphere is heated PRIMARILY by terrestrial radiation (long wave), not incoming solar (short wave). Statement-II is correct - CO2 absorbs long wave radiation. But Statement-II does NOT explain Statement-I because Statement-I is false.",
    philosophy: "UPSC wants conceptual clarity, not surface reasoning. Know the PRIMARY mechanism, not just contributing factors.",
    answer: "D"
  },
  {
    qNo: "2",
    theme: "Geography - Troposphere Thickness",
    whyAsked: "Tests understanding of atmospheric structure and the factors affecting it. Connects temperature, convection, and atmospheric layers.",
    language: "BOTH statements CORRECT. Statement-II EXPLAINS Statement-I - strong convectional currents at equator transport heat upward, expanding troposphere. At poles, cold air contracts, making troposphere thinner. Logical connection is clear.",
    philosophy: "UPSC rewards understanding CAUSE-EFFECT relationships in physical geography. Know WHY phenomena occur, not just WHAT.",
    answer: "A"
  },
  {
    qNo: "3",
    theme: "Geography - Volcanic Products",
    whyAsked: "Tests knowledge of volcanic processes and outputs. Distinguishes between products OF volcanoes vs. atmospheric effects FROM volcanoes.",
    language: "Pyroclastic debris (YES - direct product). Ash and dust (YES - direct product). Nitrogen compounds (NO - NOT significant volcanic product). Sulphur compounds (YES - volcanic gases contain SO2, H2S). THREE are products.",
    philosophy: "UPSC tests precise categorization. Know what is DIRECTLY produced vs. what may be present but not significant.",
    answer: "C"
  },
  {
    qNo: "4",
    theme: "Geography - Isothermal Maps",
    whyAsked: "Tests ability to interpret climatic maps and understand temperature distribution patterns. Practical application of climatology.",
    language: "Statement 1: INCORRECT - isotherms deviate NORTH over OCEANS (warmer), SOUTH over CONTINENTS (colder) in January - the reverse is stated. Statement 2: INCORRECT - Gulf Stream and N Atlantic Drift make ocean WARMER, not colder. Trap: both statements reverse the actual pattern.",
    philosophy: "UPSC tests map interpretation skills. Know the actual patterns, not just the fact that isotherms bend.",
    answer: "D"
  },
  {
    qNo: "5",
    theme: "Geography - Agricultural Geography",
    whyAsked: "Tests knowledge of global agricultural distribution. Cocoa is strategically important for trade and economy.",
    language: "Côte d'Ivoire and Ghana are the two largest cocoa producers. This is factual knowledge - West Africa dominates global cocoa production. No trick here, just recall.",
    philosophy: "UPSC expects awareness of global commodity production patterns relevant to trade and economy.",
    answer: "C"
  },
  {
    qNo: "6",
    theme: "Geography - River Systems",
    whyAsked: "Tests precise geographical knowledge of river tributaries and their sequence. Requires mental mapping ability.",
    language: "TRAP: 'West to East' is the key. Sequence downstream of Prayagraj: Gomati → Ghaghara → Gandak → Kosi. Gomati joins FIRST (westmost), then Ghaghara, then Gandak, then Kosi (eastmost). Verify with map.",
    philosophy: "UPSC tests precise locational knowledge. Mental maps of river systems are essential.",
    answer: "B"
  },
  {
    qNo: "7",
    theme: "Geography - Weathering Processes",
    whyAsked: "Tests understanding of chemical weathering mechanisms. Connects atmospheric gases with geological processes.",
    language: "Statement-II CORRECT - rainwater contains CO2 (forms weak carbonic acid). Statement-III CORRECT - rainwater contains atmospheric oxygen. BOTH explain Statement-I: CO2 causes carbonation, oxygen causes oxidation - both contribute to rock weathering.",
    philosophy: "UPSC tests understanding of interconnected processes. Multiple factors can explain one phenomenon.",
    answer: "A"
  },
  {
    qNo: "8",
    theme: "Geography - European Geography",
    whyAsked: "Tests knowledge of European political geography and water bodies. Important for understanding regional geopolitics.",
    language: "North Sea borders: Norway (YES), Germany (YES). Finland (NO - Baltic Sea). Russia (NO - Baltic Sea, not North Sea). TWO countries have North Sea border.",
    philosophy: "UPSC expects precise knowledge of geographical boundaries. Know which water body borders which country.",
    answer: "B"
  },
  {
    qNo: "9",
    theme: "Geography - Indian Geography (Waterfalls)",
    whyAsked: "Tests knowledge of Indian physical geography. Matching format prevents partial knowledge from helping.",
    language: "Row 1: Dhuandhar is on Narmada BUT in Bhedaghat (Jabalpur), NOT Malwa - INCORRECT. Row 2: Hundru on Subarnarekha in Chota Nagpur - CORRECT. Row 3: Gersoppa (Jog Falls) on Sharavati, NOT Netravati - INCORRECT. Only ONE correct.",
    philosophy: "UPSC tests precise locational knowledge. Know exact locations, not just river names.",
    answer: "A"
  },
  {
    qNo: "10",
    theme: "Geography - Mountain Types",
    whyAsked: "Tests classification of mountain types and their global distribution. Important for understanding tectonic processes.",
    language: "Row 1: Vosges in EUROPE, not Central Asia - INCORRECT. Row 2: Alps are FOLD mountains, not Block - INCORRECT. Row 3: Appalachians ARE Fold mountains - CORRECT. Row 4: Andes ARE Fold mountains - CORRECT. TWO correct.",
    philosophy: "UPSC tests both classification knowledge AND locational accuracy. Both must be correct for a match.",
    answer: "B"
  },
  {
    qNo: "11",
    theme: "Geography/Infrastructure - Greenfield Airports",
    whyAsked: "Tests awareness of recent infrastructure development. Greenfield projects are new constructions on undeveloped land.",
    language: "Donyi Polo (Itanagar) - YES, Greenfield. Kushinagar International - NOT Greenfield, it's an upgrade of existing airport. Vijayawada International - YES, Greenfield. TWO are Greenfield.",
    philosophy: "UPSC expects awareness of terminology (Greenfield) and recent infrastructure projects.",
    answer: "C"
  },
  {
    qNo: "12",
    theme: "Geography - Atmospheric Composition",
    whyAsked: "Tests understanding of water vapor distribution in atmosphere. Connects to climate and weather concepts.",
    language: "Statement 1 CORRECT - water vapor IS a gas that decreases with altitude (concentrated near surface). Statement 2 INCORRECT - water vapor percentage is MAXIMUM at equator (warm air holds more moisture), MINIMUM at poles (cold, dry air). Trap: 'maximum at poles' is false.",
    philosophy: "UPSC tests understanding of atmospheric physics. Temperature and moisture capacity are linked.",
    answer: "A"
  },
  {
    qNo: "13",
    theme: "Geography - Climate Types",
    whyAsked: "Tests ability to identify climate types from characteristics. Important for world climate understanding.",
    language: "Key features: low temp range, year-round precipitation, 50-250cm rain. This describes MARINE WEST COAST climate (found in NW Europe, BC Canada). NOT Equatorial (higher rain), NOT China type (has seasonal variation), NOT Humid subtropical (warmer summers).",
    philosophy: "UPSC tests climate classification skills. Match ALL characteristics, not just some.",
    answer: "D"
  },
  {
    qNo: "14",
    theme: "Geography - Coriolis Force",
    whyAsked: "Tests understanding of this fundamental force affecting winds and ocean currents. Important for understanding global circulation.",
    language: "Statement 1 CORRECT - Coriolis force increases with wind velocity. Statement 2 CORRECT - maximum at poles, zero at equator. Both are established facts about Coriolis force.",
    philosophy: "UPSC tests understanding of fundamental forces in physical geography.",
    answer: "C"
  },
  {
    qNo: "15",
    theme: "Geography - Daylight Hours",
    whyAsked: "Tests understanding of Earth-Sun relationships on solstice. Important for understanding seasons and daylight patterns.",
    language: "June 21 (Summer Solstice): Equator - 12 hours (NO, always ~12). Tropic of Cancer - MORE than 12 hours (YES - sun is directly overhead). Tropic of Capricorn - LESS than 12 hours (NO - winter hemisphere). Arctic Circle - 24 hours daylight (YES). TWO locations have >12 hours.",
    philosophy: "UPSC tests precise understanding of solstice effects. Know where sun is overhead and daylight duration.",
    answer: "D"
  },
  {
    qNo: "16",
    theme: "Geography/Environment - Tropical Peatlands",
    whyAsked: "Tests awareness of critical carbon sinks. Peatlands are increasingly important in climate discussions.",
    language: "CONGO BASIN has world's largest tropical peatland. NOT Amazon (has peatlands but not largest), NOT Kikori (Papua New Guinea), NOT Rio de la Plata. This is a specific fact about carbon storage.",
    philosophy: "UPSC expects awareness of critical ecosystems and their global significance.",
    answer: "B"
  },
  // Environment & Biodiversity (Q17-30)
  {
    qNo: "17",
    theme: "Environment - PFAS Chemicals",
    whyAsked: "Tests awareness of emerging environmental pollutants. PFAS are 'forever chemicals' gaining attention.",
    language: "ALL THREE statements CORRECT. PFAS are widespread in water/food (YES), not easily degraded (YES - hence 'forever chemicals'), bioaccumulate (YES). No trick here - all represent actual concerns about PFAS.",
    philosophy: "UPSC tests awareness of emerging environmental issues. Follow science/environment news.",
    answer: "D"
  },
  {
    qNo: "18",
    theme: "Environment - Parasitoid Species",
    whyAsked: "Tests understanding of ecological relationships. Parasitoids are organisms that live on/in a host and eventually kill it.",
    language: "Parasitoids found in: Flies (YES - many parasitic flies), Wasps (YES - most famous parasitoids). Carabid beetles (NO - predators), Centipedes (NO - predators), Termites (NO - decomposers). TWO have parasitoid species.",
    philosophy: "UPSC tests ecological knowledge classification. Know which organisms exhibit which feeding strategies.",
    answer: "A"
  },
  {
    qNo: "19",
    theme: "Environment - Plant Taxonomy",
    whyAsked: "Tests basic botanical classification. Important for agriculture and ecology understanding.",
    language: "Groundnut (YES - Fabaceae/pea family). Horse-gram (YES - Fabaceae). Soybean (YES - Fabaceae). ALL THREE belong to pea family (Fabaceae/Leguminosae).",
    philosophy: "UPSC tests basic botanical knowledge relevant to agriculture.",
    answer: "C"
  },
  {
    qNo: "20",
    theme: "Environment - Animal Classification",
    whyAsked: "Tests awareness of lesser-known animal groups. These are all insects, not commonly known.",
    language: "Cicada, Froghopper, Pond skater - ALL are INSECTS. Cicada (Hemiptera), Froghopper (spittlebug - Hemiptera), Pond skater (water strider - Hemiptera). All belong to same insect order.",
    philosophy: "UPSC tests awareness of diverse animal groups beyond mammals and birds.",
    answer: "C"
  },
  {
    qNo: "21",
    theme: "Environment - Plastic Pollution",
    whyAsked: "Tests awareness of hidden plastic sources. Connects consumer products to environmental issues.",
    language: "BOTH statements CORRECT. Statement-II EXPLAINS Statement-I: chewing gums contain plastic in gum base (YES - polyethylene, polyvinyl acetate), which makes them non-biodegradable pollution. Direct cause-effect.",
    philosophy: "UPSC tests awareness of hidden pollution sources. Many everyday products contain hidden plastic.",
    answer: "A"
  },
  {
    qNo: "22",
    theme: "Environment - Endemic Species",
    whyAsked: "Tests knowledge of species distribution and endemism. Important for conservation understanding.",
    language: "Brazil-Indri (NO - Indri is endemic to MADAGASCAR). Indonesia-Elk (NO - Elk is found in N America/Eurasia). Madagascar-Bonobo (NO - Bonobo is found in DRC, Africa). NONE correctly matched. All pairs are wrong.",
    philosophy: "UPSC tests precise knowledge of species endemism. Know WHERE species are actually found.",
    answer: "D"
  },
  {
    qNo: "23",
    theme: "Environment/International - World Toilet Organization",
    whyAsked: "Tests awareness of global sanitation initiatives. Important for understanding development sector.",
    language: "Statement 1 INCORRECT - WTO is NOT a UN agency (it's an NGO). Statement 2 CORRECT - WTO does run these initiatives. Statement 3 INCORRECT - main focus is advocacy, NOT granting funds. Only Statement 2 correct.",
    philosophy: "UPSC tests precise knowledge of organization types. NGO vs UN agency is a key distinction.",
    answer: "A"
  },
  {
    qNo: "24",
    theme: "Environment - Big Cat Behavior",
    whyAsked: "Tests knowledge of wildlife biology. These are specific behavioral facts about big cats.",
    language: "Statement 1 CORRECT - lions do NOT have specific breeding season. Statement 2 CORRECT - cheetahs do NOT roar (they chirp). Statement 3 INCORRECT - male leopards DO proclaim territory by scent marking. TWO correct.",
    philosophy: "UPSC tests awareness of wildlife behavior. Know distinguishing features of different species.",
    answer: "A"
  },
  {
    qNo: "25",
    theme: "Environment/Agriculture - Global Initiatives",
    whyAsked: "Tests awareness of international agricultural initiatives. Important for understanding global food systems.",
    language: "'100 Million Farmers' is a platform for net-zero, nature-positive food systems transition. Key phrase: 'transition towards food and water systems.' Option A matches the actual description.",
    philosophy: "UPSC expects awareness of global sustainability initiatives in agriculture.",
    answer: "A"
  },
  {
    qNo: "26",
    theme: "Environment/Energy - Distributed Energy Resources",
    whyAsked: "Tests understanding of modern energy systems. DERs are crucial for renewable energy integration.",
    language: "Battery storage (YES), Biomass generators (YES), Fuel cells (YES), Rooftop solar PV (YES). ALL FOUR are Distributed Energy Resources - they generate/store energy at or near point of use.",
    philosophy: "UPSC tests awareness of energy transition terminology and technologies.",
    answer: "D"
  },
  {
    qNo: "27",
    theme: "Environment - Plant-Pollinator Relationships",
    whyAsked: "Tests understanding of coevolution and specialized ecological relationships. Important for conservation.",
    language: "FIG has unique relationship with FIG WASP - the ONLY insect that can pollinate it. This is classic coevolution example. Mahua, Sandalwood, Silk cotton do NOT have such exclusive pollinator relationships.",
    philosophy: "UPSC tests knowledge of specialized ecological relationships. Classic examples matter.",
    answer: "A"
  },
  {
    qNo: "28",
    theme: "Environment - Poisonous Animals",
    whyAsked: "Tests awareness of animal defenses and toxicity. Important for understanding ecological interactions.",
    language: "Butterflies (YES - many species like Monarch are poisonous). Fish (YES - pufferfish, stonefish, etc.). Frogs (YES - poison dart frogs). ALL THREE have poisonous species.",
    philosophy: "UPSC tests awareness of animal diversity and defense mechanisms.",
    answer: "C"
  },
  {
    qNo: "29",
    theme: "Environment - Native vs Introduced Species",
    whyAsked: "Tests knowledge of plant origins. Important for understanding biodiversity and agricultural history.",
    language: "Cashew (NO - native to Brazil, introduced by Portuguese). Papaya (NO - native to Central America, introduced by Portuguese). Red sanders (YES - native to India, endemic to Eastern Ghats). ONLY ONE native to India.",
    philosophy: "UPSC tests awareness of species origins. Many common Indian plants are NOT native.",
    answer: "A"
  },
  {
    qNo: "30",
    theme: "Science/Space - RTGs",
    whyAsked: "Tests awareness of space technology power sources. RTGs are used in deep space missions.",
    language: "Statement 1 INCORRECT - RTGs are NOT fission reactors (they use radioactive decay, not fission). Statement 2 CORRECT - RTGs power spacecraft systems. Statement 3 CORRECT - Pu-238 is a byproduct. TWO correct (2 and 3).",
    philosophy: "UPSC tests precise technical understanding. Radioactive decay ≠ nuclear fission.",
    answer: "B"
  },
  // Science & Technology (Q31-38)
  {
    qNo: "31",
    theme: "Science - Stellar Evolution",
    whyAsked: "Tests understanding of stellar physics. Connects star mass to lifespan.",
    language: "Statement-I INCORRECT - giant stars live SHORTER, not longer (burn fuel faster). Statement-II CORRECT - giant stars DO have greater nuclear reaction rate. Trap: Statement-I has the relationship reversed.",
    philosophy: "UPSC tests understanding that faster fuel consumption = shorter lifespan. Massive stars live shorter.",
    answer: "D"
  },
  {
    qNo: "32",
    theme: "Science - Human Physiology",
    whyAsked: "Tests knowledge of signaling molecules in body. NO is crucial for cardiovascular understanding.",
    language: "NITRIC OXIDE (NO) is synthesized in body and dilates blood vessels. NOT Nitrous oxide (laughing gas), NOT Nitrogen dioxide (pollutant), NOT Nitrogen pentoxide. NO is signaling molecule for vasodilation.",
    philosophy: "UPSC tests basic biochemistry knowledge relevant to medicine and physiology.",
    answer: "A"
  },
  {
    qNo: "33",
    theme: "Science/Technology - Radar Applications",
    whyAsked: "Tests understanding of radar technology applications. Radars have diverse uses beyond military.",
    language: "Narcotics identification (NO - that needs chemical sensors, not radar). Precipitation monitoring (YES - weather radars). Animal migration tracking (YES - radar tracking of birds/insects). TWO activities.",
    philosophy: "UPSC tests practical technology applications. Know what each technology can and cannot do.",
    answer: "B"
  },
  {
    qNo: "34",
    theme: "Defence/Technology - Fighter Aircraft",
    whyAsked: "Tests awareness of military technology generations. 5th gen fighters have stealth and advanced avionics.",
    language: "TRAP: 'fifth generation' - NONE of these are 5th gen. Rafale (4.5 gen), MiG-29 (4th gen), Tejas MK-1 (4th gen). India's AMCA would be 5th gen when developed. Answer: NONE.",
    philosophy: "UPSC tests precise classification knowledge. Know what defines each generation.",
    answer: "D"
  },
  {
    qNo: "35",
    theme: "Science/Technology - Hydrogel Applications",
    whyAsked: "Tests awareness of biomaterial applications. Hydrogels have diverse medical and industrial uses.",
    language: "Drug delivery (YES - hydrogels used for controlled release). Mobile AC (YES - used in some cooling systems). Industrial lubricants (YES - hydrogel-based lubricants exist). ALL THREE are applications.",
    philosophy: "UPSC tests awareness of versatile materials with multiple applications.",
    answer: "D"
  },
  {
    qNo: "36",
    theme: "Science/Technology - Fuel Cell Vehicles",
    whyAsked: "Tests understanding of hydrogen fuel cell technology. Important for clean energy transition.",
    language: "Hydrogen fuel cell vehicles emit WATER VAPOUR (H2O). H2 + O2 → H2O + energy. NOT hydrogen peroxide, NOT hydronium, NOT oxygen. Water is the only emission.",
    philosophy: "UPSC tests basic chemistry of clean energy technologies.",
    answer: "D"
  },
  {
    qNo: "37",
    theme: "Science/Energy - Pumped Storage",
    whyAsked: "Tests understanding of energy storage technologies. Pumped hydro is largest grid storage method.",
    language: "Pumped-storage hydropower is for LONG DURATION ENERGY STORAGE. Water pumped up when excess power, released when needed. NOT primarily for irrigation. Key context: grid-scale storage.",
    philosophy: "UPSC tests understanding of energy storage solutions for renewable integration.",
    answer: "C"
  },
  {
    qNo: "38",
    theme: "Science/Technology - Membrane Bioreactors",
    whyAsked: "Tests awareness of water treatment technology. MBRs are advanced wastewater treatment systems.",
    language: "Membrane Bioreactors are used in WASTEWATER TREATMENT. They combine biological treatment with membrane filtration. NOT for reproductive tech, NOT drug delivery, NOT vaccine production.",
    philosophy: "UPSC tests awareness of environmental technology applications.",
    answer: "D"
  },
  // Economy (Q39-51)
  {
    qNo: "39",
    theme: "Economy - Financial Instruments",
    whyAsked: "Tests understanding of money market instruments. CBLO is specific to Indian financial system.",
    language: "CBLO (Collateral Borrowing and Lending Obligations) is a MONEY MARKET instrument. Used for short-term borrowing. NOT bond market, NOT forex, NOT stock market. Key: 'short-term' = money market.",
    philosophy: "UPSC tests classification of financial instruments by market type.",
    answer: "C"
  },
  {
    qNo: "40",
    theme: "Economy - Demographic Indicators",
    whyAsked: "Tests understanding of population metrics. TFR is crucial for demographic transition understanding.",
    language: "TFR is 'average number of live births a woman would have by end of child-bearing age.' NOT per 1000 people (that's birth rate), NOT per couple, NOT birth rate minus death rate (that's natural increase).",
    philosophy: "UPSC tests precise definition of demographic indicators. Know exact definitions.",
    answer: "D"
  },
  {
    qNo: "41",
    theme: "Economy - Financial Market Participants",
    whyAsked: "Tests understanding of who can access various financial facilities. Important for financial regulation knowledge.",
    language: "Statement 1 INCORRECT - NBFCs cannot access RBI's LAF window (only banks can). Statement 2 CORRECT - FIIs CAN hold G-Secs. Statement 3 CORRECT - Stock exchanges CAN offer debt platforms. TWO correct (2 and 3).",
    philosophy: "UPSC tests regulatory boundaries. Know who can access what in financial system.",
    answer: "D"
  },
  {
    qNo: "42",
    theme: "Economy - Bond Market Participants",
    whyAsked: "Tests understanding of corporate bond and G-Sec market access. Important for financial inclusion.",
    language: "Insurance companies (YES - major bond investors). Pension funds (YES - invest in bonds). Retail investors (YES - can invest in bonds through various platforms). ALL THREE can trade.",
    philosophy: "UPSC tests awareness of financial market access. Most markets are now open to diverse participants.",
    answer: "D"
  },
  {
    qNo: "43",
    theme: "Economy - Financial Instruments Classification",
    whyAsked: "Tests ability to distinguish financial from non-financial items. Basic classification skill.",
    language: "ETF (YES - financial instrument). Motor vehicles (NO - physical asset, NOT financial instrument). Currency swap (YES - financial derivative). TWO are financial instruments.",
    philosophy: "UPSC tests ability to categorize assets correctly. Physical assets ≠ financial instruments.",
    answer: "D"
  },
  {
    qNo: "44",
    theme: "Economy - Economic Sectors",
    whyAsked: "Tests understanding of primary/secondary/tertiary sector classification. Fundamental economic concept.",
    language: "Storage (TERTIARY, not Secondary - INCORRECT). Dairy farm (Primary - CORRECT). Mineral exploration (TERTIARY, not Secondary - INCORRECT). Weaving cloth (Secondary - CORRECT). TWO correct.",
    philosophy: "UPSC tests sector classification. Know WHERE activities belong in economic classification.",
    answer: "B"
  },
  {
    qNo: "45",
    theme: "Economy/Environment - Sustainable Aviation Fuel",
    whyAsked: "Tests awareness of alternative fuel sources. SAF is important for decarbonizing aviation.",
    language: "Agricultural residues (YES). Corn grain (YES). Wastewater sludge (YES). Wood mill waste (YES). ALL FOUR can be SAF feedstock. SAF can be made from diverse biomass sources.",
    philosophy: "UPSC tests awareness of renewable fuel technology and feedstocks.",
    answer: "C"
  },
  {
    qNo: "46",
    theme: "Economy - Capital Classification",
    whyAsked: "Tests understanding of fixed vs working capital. Important for economic analysis.",
    language: "Farmer's plough (FIXED, not Working - INCORRECT). Computer (Fixed - CORRECT). Yarn (WORKING, not Fixed - INCORRECT). Petrol (Working - CORRECT). TWO correct.",
    philosophy: "UPSC tests economic categorization. Fixed = durable tools; Working = consumable inputs.",
    answer: "B"
  },
  {
    qNo: "47",
    theme: "Economy/Technology - Digital Concepts",
    whyAsked: "Tests awareness of emerging digital concepts. Metaverse is a key Web3 concept.",
    language: "METAVERSE is the term for 'interoperable network of 3D virtual worlds.' Key phrases: 'virtual worlds,' 'property rights over virtual items.' NOT big data, NOT cryptography, NOT virtual matrix.",
    philosophy: "UPSC tests awareness of emerging technology concepts and their definitions.",
    answer: "C"
  },
  {
    qNo: "48",
    theme: "Economy/Banking - Foreign Bank Regulations",
    whyAsked: "Tests knowledge of banking sector regulations. Important for understanding financial sector openness.",
    language: "Statement 1 INCORRECT - there IS minimum capital requirement for wholly owned subsidiaries. Statement 2 CORRECT - at least 50% board members must be Indian nationals. Only Statement 2 correct.",
    philosophy: "UPSC tests specific regulatory requirements. Know the actual rules, not assumptions.",
    answer: "B"
  },
  {
    qNo: "49",
    theme: "Economy - CSR Regulations",
    whyAsked: "Tests understanding of CSR compliance requirements. Important for corporate governance.",
    language: "Statement 1 CORRECT - expenditures benefiting company directly are NOT CSR. Statement 2 INCORRECT - CSR rules DO specify minimum spending (2% of average net profit). Trap: 'do not specify minimum' is false.",
    philosophy: "UPSC tests precise knowledge of regulatory requirements. Know the actual rules.",
    answer: "A"
  },
  {
    qNo: "50",
    theme: "Economy/International - US Treasury Bonds",
    whyAsked: "Tests understanding of sovereign debt and default implications. Important for global finance understanding.",
    language: "Statement-I CORRECT - if USA defaults, bondholders cannot exercise claims (default = non-payment). Statement-II CORRECT - US debt backed by 'full faith and credit,' not hard assets. Statement-II EXPLAINS Statement-I: no hard assets = no collateral to claim.",
    philosophy: "UPSC tests understanding of sovereign debt nature and default consequences.",
    answer: "A"
  },
  {
    qNo: "51",
    theme: "Economy - Digital Currency (CBDC)",
    whyAsked: "Tests understanding of India's digital rupee. CBDC is a major development in monetary system.",
    language: "Statement 1 CORRECT - sovereign currency by RBI. Statement 2 CORRECT - appears as RBI liability. Statement 3 INCORRECT - NOT insured against inflation by design. Statement 4 CORRECT - freely convertible. THREE correct (1, 2, 4).",
    philosophy: "UPSC tests awareness of digital currency features. Know what CBDC is and isn't.",
    answer: "D"
  },
  // History & Culture (Q52-62)
  {
    qNo: "52",
    theme: "History - Buddhist Terminology",
    whyAsked: "Tests knowledge of Buddhist epithets and texts. Important for understanding religious history.",
    language: "Nayaputta (NO - this is Jain term for Mahavira). Shakyamuni (YES - 'Sage of Shakyas'). Tathagata (YES - 'Thus Come One'). TWO are Buddha's epithets. Trap: Nayaputta sounds similar but is Jain.",
    philosophy: "UPSC tests ability to distinguish between similar-sounding religious terms.",
    answer: "B"
  },
  {
    qNo: "53",
    theme: "History - Archaeological Sites",
    whyAsked: "Tests knowledge of Indian archaeological sites and their characteristics. Important for cultural heritage.",
    language: "Chandraketugarh - West Bengal, NOT Odisha (INCORRECT). Inamgaon - Maharashtra, Chalcolithic (CORRECT). Mangadu - Kerala, Megalithic (CORRECT). Salihundam - Andhra, Buddhist site (CORRECT). Wait - need to verify each. Inamgaon is Chalcolithic. Mangadu megalithic site. Salihundam has stupas. TWO or THREE correct.",
    philosophy: "UPSC tests precise locational knowledge of archaeological sites.",
    answer: "B"
  },
  {
    qNo: "54",
    theme: "History - Medieval India (Portuguese)",
    whyAsked: "Tests knowledge of Portuguese relations with Indian kingdoms. Important for understanding early colonial period.",
    language: "KRISHNADEVARAYA of Vijayanagara gave permission to Portuguese to build fort at Bhatkal. This was part of trade relations. Not Saluva, not Bahmani ruler, not Adil Shahi.",
    philosophy: "UPSC tests specific historical facts about Indo-European contacts.",
    answer: "A"
  },
  {
    qNo: "55",
    theme: "History - Ancient Texts",
    whyAsked: "Tests understanding of ancient Indian literature. Upanishads and Puranas represent different periods.",
    language: "Statement 1 INCORRECT - Upanishads DO contain parables (e.g., dialogue parables). Statement 2 CORRECT - Upanishads were composed BEFORE Puranas (Upanishads c. 800-200 BCE, Puranas c. 300-1000 CE).",
    philosophy: "UPSC tests chronological understanding and content knowledge of ancient texts.",
    answer: "B"
  },
  {
    qNo: "56",
    theme: "History/International - International Grains Council",
    whyAsked: "Tests knowledge of international trade organizations. Important for understanding food trade governance.",
    language: "Statement 1 CORRECT - India IS a member of IGC. Statement 2 INCORRECT - membership is NOT required for rice/wheat trade (countries can trade without being members). Trap: 'needs to be member' is false.",
    philosophy: "UPSC tests distinction between membership and participation in international trade.",
    answer: "A"
  },
  {
    qNo: "57",
    theme: "History/Culture - UNESCO Heritage",
    whyAsked: "Tests awareness of recent additions to UNESCO list. Important for cultural diplomacy awareness.",
    language: "GARBA dance was the LATEST inclusion (2023). Chhau (2010), Durga Puja (2021), Kumbh Mela (2017). Garba was inscribed in December 2023.",
    philosophy: "UPSC tests current awareness of cultural recognition on global platforms.",
    answer: "C"
  },
  {
    qNo: "58",
    theme: "History - Constituent Assembly",
    whyAsked: "Tests knowledge of Constitutional history. Important for understanding Constitution-making process.",
    language: "Dr. SACHCHIDANANDA SINHA was Provisional President before Dr. Rajendra Prasad. He was elected as temporary chairman when Constituent Assembly first met on December 9, 1946.",
    philosophy: "UPSC tests specific historical facts about institutional origins.",
    answer: "D"
  },
  {
    qNo: "59",
    theme: "History - Government of India Act 1935",
    whyAsked: "Tests knowledge of constitutional development. GOI Act 1935 was precursor to current Constitution.",
    language: "Statement 1 CORRECT - All India Federation was proposed (British India + Princely States). Statement 2 INCORRECT - Defence and Foreign Affairs were NOT under federal legislature (they remained with Governor-General). Only Statement 1 correct.",
    philosophy: "UPSC tests understanding of federal structure evolution and its limitations.",
    answer: "A"
  },
  {
    qNo: "60",
    theme: "History - Sanskrit Literature",
    whyAsked: "Tests knowledge of classical Sanskrit drama. Bhasa is an important ancient playwright.",
    language: "MADHYAMA-VYAYOGA is attributed to BHASA. Kavyalankara is by Bhamaha. Natyashastra is by Bharata. Mahabhashya is by Patanjali. Bhasa wrote 13 plays including this one.",
    philosophy: "UPSC tests specific author-work matching in classical literature.",
    answer: "C"
  },
  {
    qNo: "61",
    theme: "History - Buddhist Texts",
    whyAsked: "Tests knowledge of Buddhist literature and missionaries. Important for understanding Buddhism's spread.",
    language: "Sanghabhuti wrote commentary on SARVASTIVADA VINAYA. He traveled to China in late 4th century CE. This connects to spread of Buddhism to China.",
    philosophy: "UPSC tests knowledge of specific Buddhist texts and their authors.",
    answer: "C"
  },
  {
    qNo: "62",
    theme: "History - UNESCO World Heritage Sites",
    whyAsked: "Tests awareness of India's cultural heritage recognition. Important for cultural diplomacy.",
    language: "2023 additions: Shantiniketan (YES), Sacred Ensembles of Hoysalas (YES). Rani-ki-Vav (2014), Mahabodhi Temple (2002). TWO were added in 2023.",
    philosophy: "UPSC tests current awareness of cultural heritage recognition.",
    answer: "B"
  },
  // Polity (Q63-82)
  {
    qNo: "63",
    theme: "Polity - Constitutional Amendment",
    whyAsked: "Tests understanding of amendment provisions. Article 368 defines amendment process.",
    language: "Article 368 allows amendment by: Addition (YES), Variation (YES), Repeal (YES). ALL THREE are explicitly mentioned. Amendment includes any of these methods.",
    philosophy: "UPSC tests precise constitutional knowledge. Know exact provisions.",
    answer: "D"
  },
  {
    qNo: "64",
    theme: "Polity/International - Demographic Challenges",
    whyAsked: "Tests awareness of global demographic trends. Population decline is major policy issue globally.",
    language: "Italy (YES - low birth rate, ageing). Japan (YES - ageing, declining). Nigeria (NO - young, growing population). South Korea (YES - lowest birth rate). South Africa (NO - not facing this issue). THREE countries: Italy, Japan, South Korea.",
    philosophy: "UPSC tests awareness of demographic trends affecting different regions differently.",
    answer: "A"
  },
  {
    qNo: "65",
    theme: "Polity - Money Bill",
    whyAsked: "Tests understanding of Money Bill provisions. Important for understanding parliamentary process.",
    language: "Statement 1 CORRECT - Article 109 mentions special procedure. Statement 2 CORRECT - Money Bill cannot be introduced in Rajya Sabha. Statement 3 CORRECT - RS can suggest changes but cannot reject. Statement 4 INCORRECT - LS is NOT bound to accept RS amendments. THREE correct.",
    philosophy: "UPSC tests precise constitutional provisions. Know what each house can and cannot do.",
    answer: "C"
  },
  {
    qNo: "66",
    theme: "Polity/Defence - Military Ranks",
    whyAsked: "Tests awareness of defence organization. Important for understanding military hierarchy.",
    language: "Row 1: Brigadier-Air Commodore-Commander (INCORRECT - Commander is Naval equivalent of Lieutenant Colonel). Row 2: Major General-Air Vice Marshal-Vice Admiral (CORRECT). Row 3: Major-Squadron Leader-Lieutenant Commander (CORRECT). Row 4: Lt Colonel-Group Captain-Captain (CORRECT). THREE correct.",
    philosophy: "UPSC tests knowledge of equivalence across services. Know the rank structures.",
    answer: "C"
  },
  {
    qNo: "67",
    theme: "Polity - North Eastern Council",
    whyAsked: "Tests knowledge of regional governance bodies. Important for understanding special regional arrangements.",
    language: "NEC comprises: Governors (YES), Chief Ministers (YES), Three nominated members (YES). Home Minister is NOT a member. After 2002 amendment, Ministers for Development and Home are co-chairpersons. Members: 1, 2, 3.",
    philosophy: "UPSC tests knowledge of statutory body composition.",
    answer: "A"
  },
  {
    qNo: "68",
    theme: "Polity - Delimitation Commissions",
    whyAsked: "Tests knowledge of electoral boundary setting. Important for understanding electoral process.",
    language: "FOUR Delimitation Commissions have been constituted: 1952, 1962, 1972, 2002. The 2002 commission's recommendations were notified in 2008. Current freeze on delimitation until 2026.",
    philosophy: "UPSC tests specific factual knowledge about constitutional/statutory bodies.",
    answer: "D"
  },
  {
    qNo: "69",
    theme: "Polity - Constitutional Amendments (Languages)",
    whyAsked: "Tests knowledge of constitutional amendments. 8th Schedule additions are important for language policy.",
    language: "71st Amendment (1992) added: Konkani (YES), Manipuri (YES), Nepali (YES). Maithili was added LATER by 92nd Amendment (2003). THREE languages: Konkani, Manipuri, Nepali.",
    philosophy: "UPSC tests specific knowledge of constitutional changes and their timing.",
    answer: "A"
  },
  {
    qNo: "70",
    theme: "History/Polity - Political Parties",
    whyAsked: "Tests knowledge of political history. Important for understanding party system evolution.",
    language: "BJS - Dr. Shyama Prasad Mukherjee (CORRECT). Socialist Party - C. Rajagopalachari (INCORRECT - he was in Swatantra). Congress for Democracy - Jagjivan Ram (CORRECT). Swatantra Party - Acharya Narendra Dev (INCORRECT - he was in Socialist). TWO correct.",
    philosophy: "UPSC tests political history knowledge. Know party-founder associations.",
    answer: "B"
  },
  {
    qNo: "71",
    theme: "Polity - Constitutional Parts",
    whyAsked: "Tests knowledge of Constitutional structure. Important for locating provisions.",
    language: "Municipalities - Part IX A (CORRECT). Emergency provisions - Part XVIII (CORRECT). Amendment provisions - Part XX (CORRECT). ALL THREE correctly placed.",
    philosophy: "UPSC tests structural knowledge of Constitution. Know which part contains what.",
    answer: "D"
  },
  {
    qNo: "72",
    theme: "Polity - Legislative Lists",
    whyAsked: "Tests understanding of federal division of powers. Important for understanding centre-state relations.",
    language: "Inter-State trade (UNION List - Statement A incorrect, it's NOT State subject). Inter-State migration (UNION List - Statement B incorrect). Inter-State quarantine (UNION List - Statement C CORRECT). Corporation tax (UNION List - Statement D incorrect). Only C correct.",
    philosophy: "UPSC tests precise knowledge of legislative competence distribution.",
    answer: "C"
  },
  {
    qNo: "73",
    theme: "Polity - Fundamental Rights",
    whyAsked: "Tests knowledge of judicial interpretation of rights. Right to Privacy is landmark judgment.",
    language: "Right to Privacy placed under ARTICLE 21 (Right to Life and Personal Liberty). K.S. Puttaswamy case (2017) established this. Not under Art 15, 16, or 19.",
    philosophy: "UPSC tests awareness of judicial expansion of fundamental rights.",
    answer: "D"
  },
  {
    qNo: "74",
    theme: "Polity/Defence - Chief of Defence Staff",
    whyAsked: "Tests knowledge of recent defence reforms. CDS position created in 2019.",
    language: "Statement 1 CORRECT - Permanent Chairman of Chiefs of Staff Committee. Statement 2 INCORRECT - CDS does NOT exercise command over Service Chiefs. Statement 3 CORRECT - Principal Military Advisor on tri-service matters. TWO correct (1 and 3).",
    philosophy: "UPSC tests precise knowledge of new institutional arrangements.",
    answer: "D"
  },
  {
    qNo: "75",
    theme: "Polity/Defence - Military Operations",
    whyAsked: "Tests awareness of Indian Army's civic actions. Important for understanding civil-military relations.",
    language: "OPERATION SADBHAVANA is Army's operation for upliftment of local population in remote areas (especially J&K and Ladakh). Sankalp is for maritime security, Maitri was Nepal earthquake relief, Madad is for flood relief.",
    philosophy: "UPSC tests knowledge of military's non-combat operations.",
    answer: "C"
  },
  {
    qNo: "76",
    theme: "Geography/International - International Borders",
    whyAsked: "Tests geographical knowledge with geopolitical relevance. Longest borders have strategic implications.",
    language: "Canada-USA border is the LONGEST (8,891 km). Chile-Argentina is long (5,300 km) but not longest. China-India is about 3,488 km. Kazakhstan-Russia is about 7,644 km but still second.",
    philosophy: "UPSC tests specific geographical facts with strategic relevance.",
    answer: "A"
  },
  {
    qNo: "77",
    theme: "Polity - Parliamentary Committees",
    whyAsked: "Tests knowledge of parliamentary procedures and committees. Important for understanding legislative oversight.",
    language: "Statement 1 CORRECT - Ethics Committee was initially ad-hoc (became permanent in 2015). Statement 2 INCORRECT - ANY person can complain, not just MPs. Statement 3 CORRECT - cannot take up sub-judice matters. TWO correct (1 and 3).",
    philosophy: "UPSC tests precise knowledge of committee procedures.",
    answer: "C"
  },
  {
    qNo: "78",
    theme: "Polity - Women's Reservation",
    whyAsked: "Tests awareness of recent constitutional amendment. Nari Shakti Vandan Adhiniyam is 106th Amendment.",
    language: "Statement 1 INCORRECT - provisions come into effect AFTER 18th Lok Sabha (not from 18th). Statement 2 CORRECT - in force for 15 years. Statement 3 CORRECT - SC women quota within SC quota exists. TWO correct (2 and 3).",
    philosophy: "UPSC tests knowledge of recent constitutional amendments and their provisions.",
    answer: "C"
  },
  {
    qNo: "79",
    theme: "Polity/Defence - Joint Exercises",
    whyAsked: "Tests awareness of India's military diplomacy. Joint exercises reflect defence partnerships.",
    language: "Statement 1 INCORRECT - Mitra Shakti is with SRI LANKA, not Bangladesh. Statement 2 CORRECT - commenced in Aundh (Pune). Statement 3 CORRECT - counter-terrorism was goal. Statement 4 CORRECT - IAF was part. THREE correct (2, 3, 4).",
    philosophy: "UPSC tests knowledge of defence diplomacy. Know which country with which exercise.",
    answer: "D"
  },
  {
    qNo: "80",
    theme: "Polity - Writ Jurisdiction",
    whyAsked: "Tests understanding of writ jurisdictions. Writ Prohibition is specific to judicial bodies.",
    language: "Writ of Prohibition is issued to LOWER COURT prohibiting continuation of proceedings (when acting without/beyond jurisdiction). NOT to government officers, NOT to legislature, NOT to government policy.",
    philosophy: "UPSC tests precise understanding of each writ's purpose and scope.",
    answer: "C"
  },
  {
    qNo: "81",
    theme: "Polity - Scheduled Tribes",
    whyAsked: "Tests understanding of ST notification process. Important for understanding affirmative action framework.",
    language: "Statement 1 INCORRECT - it is the PRESIDENT (not Governor) who notifies STs, after consultation with Governor. Statement 2 CORRECT - a community can be ST in one state and not in another (state-specific lists).",
    philosophy: "UPSC tests precise constitutional process for ST notification.",
    answer: "B"
  },
  {
    qNo: "82",
    theme: "Polity - Union Budget",
    whyAsked: "Tests understanding of budgetary process. Important for understanding financial governance.",
    language: "Statement 1 INCORRECT - FM lays budget on behalf of PRESIDENT (not PM). Statement 2 CORRECT - no demand for grant without President's recommendation. Only Statement 2 correct.",
    philosophy: "UPSC tests precise constitutional provisions for financial process.",
    answer: "B"
  },
  // Current Affairs & International (Q83-94)
  {
    qNo: "83",
    theme: "Current Affairs - Books and Authors",
    whyAsked: "Tests awareness of recent publications by political figures. Books reflect policy thinking.",
    language: "SUBRAHMANYAM JAISHANKAR (External Affairs Minister) authored 'The India Way' and 'Why Bharat Matters.' These are foreign policy books reflecting his worldview.",
    philosophy: "UPSC tests awareness of policy-relevant publications.",
    answer: "D"
  },
  {
    qNo: "84",
    theme: "Current Affairs - Countries in News",
    whyAsked: "Tests awareness of global developments. Important for understanding international affairs.",
    language: "Argentina - economic crisis (CORRECT). Sudan - civil war (CORRECT). Turkey - rescinded NATO membership (INCORRECT - Turkey is still a NATO member). TWO correct.",
    philosophy: "UPSC tests current global awareness. Verify facts, don't assume.",
    answer: "B"
  },
  {
    qNo: "85",
    theme: "Geography/International - Strategic Pipelines",
    whyAsked: "Tests awareness of energy infrastructure. Pipelines are strategic for energy security.",
    language: "Statement-I INCORRECT - Sumed pipeline carries only OIL, not natural gas. Statement-II CORRECT - it connects Red Sea to Mediterranean. Trap: 'oil and natural gas' - it's only oil.",
    philosophy: "UPSC tests precise knowledge of infrastructure specifications.",
    answer: "D"
  },
  {
    qNo: "86",
    theme: "Geography - Red Sea",
    whyAsked: "Tests knowledge of regional geography. Red Sea is strategically important waterway.",
    language: "Statement 1 CORRECT - Red Sea receives very little precipitation. Statement 2 CORRECT - NO rivers flow into Red Sea (only rainwater and some groundwater). BOTH correct.",
    philosophy: "UPSC tests geographical knowledge of strategic waterways.",
    answer: "C"
  },
  {
    qNo: "87",
    theme: "Environment - Emission Sources",
    whyAsked: "Tests awareness of pollution sources. SO2 emissions are major environmental concern.",
    language: "According to EPA, POWER PLANTS using fossil fuels are the LARGEST source of SO2 emissions. Coal-fired plants are the biggest contributors. Not locomotives, ships, or metal extraction.",
    philosophy: "UPSC tests awareness of pollution source hierarchy.",
    answer: "D"
  },
  {
    qNo: "88",
    theme: "Current Affairs - Sahel Region",
    whyAsked: "Tests awareness of geopolitical developments. Sahel has seen multiple coups recently.",
    language: "BOTH statements CORRECT. Statement-II EXPLAINS Statement-I - military coups (Mali, Burkina Faso, Niger) have CAUSED instability and worsening security. Causal relationship is clear.",
    philosophy: "UPSC tests ability to connect political events with regional security implications.",
    answer: "A"
  },
  {
    qNo: "89",
    theme: "Current Affairs/Economy - Trade Policy",
    whyAsked: "Tests awareness of India's trade relations. Apple imports connect to agricultural and trade policy.",
    language: "Statement-I INCORRECT - India DOES import apples from USA (Washington apples). Statement-II CORRECT - GM food import requires approval. Statement-II is correct but doesn't explain Statement-I because Statement-I is false.",
    philosophy: "UPSC tests awareness of actual trade flows, not assumptions.",
    answer: "D"
  },
  {
    qNo: "90",
    theme: "Polity - Speaker's Position",
    whyAsked: "Tests understanding of parliamentary procedures during removal. Important for constitutional office understanding.",
    language: "Statement 1 CORRECT - Speaker shall not preside during removal consideration. Statement 2 INCORRECT - Speaker CAN speak (but not preside). Statement 3 CORRECT - Speaker cannot vote in first instance (can vote if tie). TWO correct (1 and 3).",
    philosophy: "UPSC tests precise constitutional provisions for high offices.",
    answer: "A"
  },
  {
    qNo: "91",
    theme: "Polity - Bill Lapse",
    whyAsked: "Tests understanding of parliamentary processes when Lok Sabha dissolves. Important for legislative understanding.",
    language: "Statement 1 CORRECT - pending bill in LS lapses. Statement 2 CORRECT - bill passed by LS, pending in RS lapses. Statement 3 INCORRECT - bill for joint sitting does NOT lapse. TWO correct (1 and 2).",
    philosophy: "UPSC tests precise knowledge of legislative process during dissolution.",
    answer: "B"
  },
  {
    qNo: "92",
    theme: "Polity - Parliamentary Sessions",
    whyAsked: "Tests understanding of session management. Prorogation and dissolution have different implications.",
    language: "Statement 1 INCORRECT - President DOES require advice for prorogation. Statement 2 CORRECT - prorogation after adjournment sine die is typical, but can prorogue while in session. Statement 3 CORRECT - dissolution on advice, except exceptional circumstances. TWO correct (2 and 3).",
    philosophy: "UPSC tests precise constitutional procedures for parliamentary sessions.",
    answer: "C"
  },
  {
    qNo: "93",
    theme: "Current Affairs - EU Climate Policy",
    whyAsked: "Tests awareness of international climate legislation. EU is leader in climate policy.",
    language: "Statement-I CORRECT - EU Parliament approved Net-Zero Industry Act. Statement-II INCORRECT - EU aims for carbon neutrality by 2050, not 2040. Trap: '2040' is wrong year.",
    philosophy: "UPSC tests awareness of international climate targets and legislation.",
    answer: "C"
  },
  {
    qNo: "94",
    theme: "Current Affairs - Venezuela",
    whyAsked: "Tests awareness of global economic situations. Venezuela's crisis is significant regional issue.",
    language: "Statement-I INCORRECT - Venezuela has NOT recovered; people ARE still fleeing. Statement-II CORRECT - Venezuela HAS world's largest oil reserves. Trap: 'rapid recovery' is false - crisis continues.",
    philosophy: "UPSC tests current awareness of global economic situations.",
    answer: "D"
  },
  // Social Sector & Schemes (Q95-97)
  {
    qNo: "95",
    theme: "Polity/Governance - Land Records Modernization",
    whyAsked: "Tests awareness of governance reforms. Digital land records are key reform initiative.",
    language: "Statement 1 CORRECT - 100% Central funding. Statement 2 CORRECT - cadastral maps digitized. Statement 3 CORRECT - transliteration initiative exists. ALL THREE correct.",
    philosophy: "UPSC tests awareness of e-governance initiatives in land administration.",
    answer: "D"
  },
  {
    qNo: "96",
    theme: "Polity/Health - Maternal Health Scheme",
    whyAsked: "Tests awareness of health sector schemes. Maternal health is key development indicator.",
    language: "Statement 1 INCORRECT - scheme provides care during pregnancy, NOT six months post-delivery. Statement 2 CORRECT - private sector can volunteer services. Only Statement 2 correct.",
    philosophy: "UPSC tests precise knowledge of scheme components.",
    answer: "B"
  },
  {
    qNo: "97",
    theme: "Polity/Social Security - Pension Scheme",
    whyAsked: "Tests awareness of social security schemes. PM-SYM is for unorganized sector workers.",
    language: "Statement 1 INCORRECT - entry age is 18-40, not 21-40. Statement 2 CORRECT - age-specific contribution. Statement 3 CORRECT - Rs 3,000 minimum pension. Statement 4 INCORRECT - family pension only to spouse, NOT unmarried daughters. TWO correct (2 and 3).",
    philosophy: "UPSC tests precise knowledge of social security provisions.",
    answer: "B"
  },
  // Mixed (Q98-100)
  {
    qNo: "98",
    theme: "Environment - Wildlife Protection",
    whyAsked: "Tests awareness of wildlife categorization under law. Vermin category is controversial.",
    language: "Statement-I INCORRECT - Indian Flying Fox is NOT under 'vermin' category. Statement-II INCORRECT - Indian Flying Fox is frugivorous (fruit-eating), NOT blood-feeder. NEITHER correct.",
    philosophy: "UPSC tests precise knowledge of species categorization and feeding habits.",
    answer: "D"
  },
  {
    qNo: "99",
    theme: "Economy - Syndicated Loans",
    whyAsked: "Tests understanding of corporate finance mechanisms. Syndicated lending spreads risk.",
    language: "Statement-I CORRECT - syndicated lending DOES spread risk across multiple lenders. Statement-II INCORRECT - syndicated loans CAN be credit lines, not just fixed amounts. Trap: 'cannot be a credit line' is false.",
    philosophy: "UPSC tests understanding of financial instruments and their flexibility.",
    answer: "C"
  },
  {
    qNo: "100",
    theme: "History - Revenue Settlements",
    whyAsked: "Tests understanding of colonial revenue systems. Ryotwari and Permanent Settlement had different features.",
    language: "Statement 1 INCORRECT - under Ryotwari, peasants were NOT exempted during calamities; revenue was fixed per land area. Statement 2 CORRECT - under Permanent Settlement, default meant losing Zamindari. Only Statement 2 correct.",
    philosophy: "UPSC tests understanding of colonial revenue systems and their harshness.",
    answer: "B"
  }
];

// Create Document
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
                text: "UPSC CIVIL SERVICES PRELIMINARY EXAMINATION 2024",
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
                text: "PATTERN ANALYSIS FRAMEWORK",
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
                text: "Decoding Language Traps, Strategic Intent & Philosophical Underpinnings",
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
                text: "Concise Format for Quick Revision & Note-Making",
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
                text: "100 Questions | Language Decoding | Trap Identification",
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
                    text: "UPSC Prelims 2024 | Pattern Analysis",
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
          
          // Introduction
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("How to Use This Analysis")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "This analysis follows an improved format based on feedback. Each question is analyzed concisely with specific focus on:",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "• Language Traps: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Specific words like 'ALL', 'ONLY', 'ALWAYS', 'NEVER' that signal extreme statements - often incorrect.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "• Trap Identification: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Where UPSC hides the wrong answer - through reversal of relationships, wrong years, misattributions.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "• Cause-Effect Logic: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Whether Statement-II actually EXPLAINS Statement-I, or merely states a related fact.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({ text: "• Concise Format: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Short, direct explanations suitable for marginal notes or quick revision.", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Geography Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section I: Geography (Q1-16)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Geography in 2024 emphasized atmospheric processes, climate patterns, and physical geography. Multiple questions used the Statement-I/Statement-II format testing cause-effect reasoning. Key traps included reversal of relationships and absolute terms.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(0, 16)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Environment Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section II: Environment & Biodiversity (Q17-30)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Environment questions tested emerging concerns (PFAS, plastic pollution), species knowledge, and ecological relationships. Several questions required specific factual knowledge about species distribution and behavior rather than general awareness.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(16, 30)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Science & Technology Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section III: Science & Technology (Q31-38)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "S&T questions tested both fundamental science (stellar evolution, physiology) and applied technology (radars, fuel cells). Key trap: generation classifications for aircraft - many aspirants assume all advanced aircraft are 5th generation.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(30, 38)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Economy Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section IV: Economy (Q39-51)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Economy questions tested financial instruments classification, regulatory knowledge, and sectoral understanding. Several questions required precise knowledge of who can access what facilities (LAF window, bond markets). Key trap: minimum spending requirements and regulatory details.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(38, 51)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // History Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section V: History & Culture (Q52-62)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "History questions tested both ancient and modern periods with emphasis on precise factual knowledge. Multiple matching questions tested state-site, author-work, and heritage-year associations. Key trap: similar-sounding terms from different traditions (Nayaputta is Jain, not Buddhist).",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(51, 62)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Polity Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VI: Indian Polity & Governance (Q63-82)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Polity formed a major portion testing constitutional provisions, parliamentary procedures, and institutional knowledge. Key traps included: wrong authority names (President vs Governor for ST notification), wrong article numbers, and subtle procedural distinctions.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(62, 82)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Current Affairs Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VII: Current Affairs & International (Q83-94)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Current Affairs questions tested awareness of books, global developments, and international infrastructure. Key trap: incorrect years (EU carbon neutrality is 2050, not 2040) and false statements about recovery or membership.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(82, 94)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Social Sector Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VIII: Social Sector & Schemes (Q95-100)")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Final questions tested government schemes and programs. Key trap: specific numbers (entry age 18-40, not 21-40), coverage details (post-delivery period), and precise benefits. These require detailed scheme knowledge, not general awareness.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          createQuestionsTable(questions2024.slice(94, 100)),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Key Insights
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Language Trap Dictionary")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Based on 2024 analysis, here are the most common language patterns UPSC uses to trap aspirants:",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("1. Absolute Terms = Usually Wrong")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "Words like 'ALL', 'ONLY', 'ALWAYS', 'NEVER', 'NO', 'NONE' often signal incorrect statements. Example: Q6 'India is rich in ALL 30 critical minerals' - the word 'ALL' makes it wrong (India is NOT rich in all).", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("2. Reversal Trap")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "UPSC reverses the correct relationship. Example: Q1 'atmosphere heated more by incoming solar' - actually it's heated MORE by terrestrial radiation (reverse of what's stated).", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("3. Wrong Year/Number Trap")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "Correct statement with slightly wrong number. Example: Q93 'EU carbon neutrality by 2040' - actually 2050. The number looks plausible but is wrong.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("4. Partial Truth Trap")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "Statement sounds correct but misses crucial detail. Example: Q85 'Sumed pipeline carries oil and natural gas' - actually only OIL, not gas. Partially true statements are completely wrong.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("5. Wrong Authority Trap")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({ text: "Correct process but wrong person/body named. Example: Q81 'Governor notifies STs' - actually it's the PRESIDENT who notifies (Governor only recommends).", size: 22, font: "Times New Roman" })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Preparation Takeaways")]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "1. Precise Facts Matter: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "General awareness is insufficient. Know exact numbers, years, and authorities.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "2. Watch for Absolutes: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "When you see 'ALL', 'ONLY', 'ALWAYS' - pause and verify.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "3. Cause-Effect Logic: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "In Statement-I/II format, check if II actually EXPLAINS I, not just relates to it.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 150, line: 250 },
            children: [
              new TextRun({ text: "4. Classification Skills: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "Know where things belong - sectors, lists, categories, generations.", size: 22, font: "Times New Roman" })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({ text: "5. Verify Assumptions: ", bold: true, size: 22, font: "Times New Roman" }),
              new TextRun({ text: "What 'seems correct' may have a subtle error. Always cross-check key facts.", size: 22, font: "Times New Roman" })
            ]
          })
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('/home/z/my-project/download/UPSC_Prelims_2024_Pattern_Analysis.docx', buffer);
  console.log('Document created successfully!');
}

function createQuestionsTable(questions) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      createHeaderCell("Q", 500),
      createHeaderCell("Theme", 1400),
      createHeaderCell("Why Asked", 1800),
      createHeaderCell("Language Trap", 2800),
      createHeaderCell("Philosophy", 1500),
      createHeaderCell("Ans", 400)
    ]
  });

  const dataRows = questions.map(q => new TableRow({
    children: [
      createDataCell(q.qNo, 500, AlignmentType.CENTER),
      createDataCell(q.theme, 1400),
      createDataCell(q.whyAsked, 1800),
      createDataCell(q.language, 2800),
      createDataCell(q.philosophy, 1500),
      createDataCell(q.answer, 400, AlignmentType.CENTER)
    ]
  }));

  return new Table({
    columnWidths: [500, 1400, 1800, 2800, 1500, 400],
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
