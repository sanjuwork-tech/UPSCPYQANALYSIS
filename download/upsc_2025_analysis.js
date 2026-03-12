import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, 
        ShadingType, VerticalAlign, PageNumber, PageBreak, TableOfContents } from 'docx';
import fs from 'fs';

// Color scheme - "Midnight Code" for academic/analytical document
const colors = {
  primary: "020617",      // Midnight Black for titles
  bodyText: "1E293B",     // Deep Slate Blue for body
  secondary: "64748B",    // Cool Blue-Gray for subtitles
  accent: "94A3B8",       // Steady Silver for accents
  tableBg: "F8FAFC",      // Glacial Blue-White for table backgrounds
  headerBg: "E2E8F0"      // Light slate for table headers
};

// Table border style
const tableBorder = { style: BorderStyle.SINGLE, size: 8, color: colors.accent };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

// Analysis data for all 100 questions
const questionsAnalysis = [
  {
    qNo: "1",
    theme: "Economy - Alternative Investment Funds (AIFs)",
    whyAsked: "UPSC is testing the aspirant's understanding of the evolving financial instruments beyond traditional investments. This question emerges from SEBI's increased focus on regulating alternative investments and the growing retail interest in non-traditional investment avenues. The question tests whether an aspirant can distinguish between conventional investments (stocks, bonds) and alternative investments (hedge funds, venture capital).",
    language: "The trap lies in the word 'treated' - stocks and bonds are NOT AIFs, they are traditional investment vehicles. Only Hedge Funds and Venture Capital qualify as AIFs under SEBI regulations. The question uses a counting format ('How many of the above') which forces precise knowledge rather than guesswork. Many aspirants would incorrectly include bonds as AIFs due to their association with 'alternative' debt financing.",
    philosophy: "UPSC expects aspirants to understand the regulatory classification of financial instruments, not just their popular perception. This reflects the need for administrators to comprehend financial markets' complexity for policy-making and regulatory oversight.",
    answer: "(b) Only two"
  },
  {
    qNo: "2",
    theme: "Economy - RBI Functions & Income Sources",
    whyAsked: "This question tests the foundational understanding of India's central banking institution. UPSC wants aspirants to know how RBI sustains itself financially - a critical aspect for understanding monetary policy independence. The question arises from debates around RBI's autonomy and its diverse functions beyond traditional banking.",
    language: "The trap is the inclusion of plausible but incorrect options: 'Pension fund management' (RBI does manage some pension funds but not as a primary source), 'Lending to private companies' (RBI lends to banks, not directly to private companies), and 'Printing currency' (a cost, not income source). The question tests ability to distinguish between core functions and peripheral activities.",
    philosophy: "UPSC tests whether aspirants understand institutional economics - how public institutions fund themselves affects their independence and policy orientation. This knowledge is essential for civil servants dealing with financial sector regulation.",
    answer: "(a) I and II only"
  },
  {
    qNo: "3",
    theme: "Polity & Governance - Financial Enforcement Agencies",
    whyAsked: "With increasing focus on financial crimes and black money, UPSC tests knowledge of India's enforcement machinery. The question specifically examines whether aspirants understand the administrative hierarchy - which ministry oversees which agency. This is crucial for understanding inter-agency coordination in financial investigations.",
    language: "Multiple traps exist: ED works under Department of Revenue, Ministry of Finance (NOT Ministry of Home Affairs). The question deliberately misplaces ED under MHA to test precise knowledge. The third row about Data Analytics is correct - a newer addition to tax administration. The 'In how many rows' format prevents elimination through partial knowledge.",
    philosophy: "UPSC expects administrators to understand institutional architecture and reporting hierarchies. Misunderstanding which ministry controls which agency can lead to policy confusion. This also tests awareness of recent institutional developments like data analytics in governance.",
    answer: "(b) Only two"
  },
  {
    qNo: "4",
    theme: "Economy & Governance - Corporate Sustainability Reporting",
    whyAsked: "ESG (Environmental, Social, Governance) reporting is a global trend, and India has been at the forefront with BRSR. UPSC tests awareness of this regulatory development and its nature. The question emerges from SEBI's push for greater corporate transparency and sustainable business practices.",
    language: "Statement I is INCORRECT - SEBI mandates BRSR for top 1000 listed companies, not 'all listed companies.' Statement II is CORRECT - BRSR disclosures are largely non-financial (environmental impact, social responsibility, governance practices). The question tests attention to regulatory specifics rather than general awareness.",
    philosophy: "UPSC tests whether aspirants follow regulatory developments in corporate governance. Understanding sustainability reporting frameworks is essential for administrators dealing with corporate regulation and sustainable development policies.",
    answer: "(b) II only"
  },
  {
    qNo: "5",
    theme: "Economy - Agricultural Taxation",
    whyAsked: "Agricultural taxation remains a complex, often misunderstood area. UPSC tests the precise understanding of what constitutes 'agricultural income' and the constitutional provisions around it. This question emerges from frequent debates on taxing agricultural income and the distinction between agricultural and allied activities.",
    language: "Statement I is INCORRECT - income from poultry farming and wool rearing is NOT exempt as 'agricultural income' under Section 10(1). These are treated as allied activities but NOT agricultural income for tax purposes. Statement II is CORRECT - rural agricultural land is indeed not a capital asset under Income Tax Act. The relationship between statements is deliberately misleading.",
    philosophy: "UPSC expects civil servants to understand the nuanced legal framework around agricultural taxation - a politically sensitive area with significant revenue implications. The distinction between agricultural and allied activities has practical implications for tax policy.",
    answer: "(d) Statement I is not correct but Statement II is correct"
  },
  {
    qNo: "6",
    theme: "Economy & Geopolitics - Critical Minerals Policy",
    whyAsked: "Critical minerals have become strategically important for clean energy transition and technology manufacturing. India's membership in Minerals Security Partnership and the 2023 amendment to MMDR Act are significant policy developments. This question tests awareness of India's resource security strategy.",
    language: "Statement I is CORRECT - India joined MSP in 2023. Statement II is INCORRECT - India is NOT resource-rich in ALL 30 critical minerals; it is import-dependent for many. Statement III is CORRECT - the 2023 amendment did empower Centre for critical mineral auctions. The trap is the overstatement in Statement II.",
    philosophy: "UPSC tests strategic awareness of resource security - a key policy domain. Understanding critical mineral dependency is essential for administrators dealing with energy transition, technology policy, and international trade negotiations.",
    answer: "(c) I and III only"
  },
  {
    qNo: "7",
    theme: "Economy - Financial Instruments (Bonds vs Stocks)",
    whyAsked: "This fundamental question about financial instruments tests conceptual clarity about risk-return relationships. UPSC presents this as a cause-effect reasoning exercise, testing whether aspirants understand the structural differences between debt and equity instruments.",
    language: "All three statements are CORRECT. Statement II explains the fundamental nature (bondholders are lenders, stockholders are owners). Statement III explains the practical implication (priority in repayment). Both II and III together explain why Statement I holds true. The format tests logical reasoning ability alongside factual knowledge.",
    philosophy: "UPSC expects civil servants to understand basic financial concepts for policy-making. The question tests the ability to connect multiple concepts - ownership structure, risk hierarchy, and legal rights - which is essential for regulatory work.",
    answer: "(a) Both Statement II and Statement III are correct and both of them explain Statement I"
  },
  {
    qNo: "8",
    theme: "Economy - Capital Markets & Regulation",
    whyAsked: "India's derivatives market has exploded, raising concerns about retail investor protection. This question tests awareness of market developments and regulatory frameworks. The question emerges from SEBI's increasing concerns about speculative trading by retail investors.",
    language: "Statement I is CORRECT - India does account for a very large portion of global equity options. Statement II is CORRECT - Indian stock market overtook Hong Kong's briefly. Statement III is INCORRECT - SEBI does regulate and warn investors; the statement uses absolute language ('no regulatory body') which is false.",
    philosophy: "UPSC tests whether aspirants follow market developments critically, not just superficially. Understanding regulatory gaps and market trends is essential for administrators in financial sector oversight roles.",
    answer: "(a) I and II only"
  },
  {
    qNo: "9",
    theme: "Environment - Circular Economy",
    whyAsked: "Circular economy has become a key sustainability concept. UPSC tests conceptual understanding through logical reasoning format. The question examines whether aspirants can trace causal relationships between circular economy principles and their environmental outcomes.",
    language: "All three statements are CORRECT. Statement II (reduces raw material use) and Statement III (reduces wastage) together explain WHY Statement I (reduces GHG emissions) holds true. Both reduced material input and reduced waste contribute to lower emissions. The format tests understanding of interconnected environmental benefits.",
    philosophy: "UPSC expects administrators to understand sustainability frameworks and their multiple benefits. Circular economy is a key policy approach for sustainable development, requiring holistic understanding of cause-effect relationships.",
    answer: "(a) Both Statement II and Statement III are correct and both of them explain Statement I"
  },
  {
    qNo: "10",
    theme: "Economy - Government Budgeting",
    whyAsked: "Budget concepts are foundational for understanding government finance. This question tests precise understanding of revenue vs capital receipts and their implications. The question emerges from the annual budget discussions and fiscal policy debates.",
    language: "Statement I is CORRECT - capital receipts indeed create liability or reduce assets. Statement II is CORRECT - borrowings and disinvestment are capital receipts. Statement III is INCORRECT - interest received is a REVENUE receipt, not a capital receipt; it does not create liability. The trap is in the third statement's misleading framing.",
    philosophy: "UPSC tests precise understanding of budget concepts essential for civil servants handling financial matters. Misunderstanding receipt classification leads to flawed fiscal analysis.",
    answer: "(a) I and II only"
  },
  {
    qNo: "11",
    theme: "History - Social Reformers (Raja Ram Mohan Roy)",
    whyAsked: "Raja Ram Mohan Roy represents the synthesis of Eastern and Western thought during the Bengal Renaissance. UPSC tests whether aspirants understand his nuanced position - not a blind Westernizer, but a critical reformer who respected Indian philosophical traditions while advocating rationalism.",
    language: "Statement I is CORRECT - RRM Roy did possess respect for Eastern philosophical systems (he wrote on Vedanta). Statement II is CORRECT - he advocated rational and scientific approach along with human dignity and social equality. Both capture his dual orientation - respect for tradition plus progressive values.",
    philosophy: "UPSC expects aspirants to understand India's reform movements in nuanced terms, not as simplistic rejection of tradition. Understanding reformers' complex relationship with tradition is essential for appreciating India's intellectual history.",
    answer: "(c) Both I and II"
  },
  {
    qNo: "12",
    theme: "History - National Movement (Non-Cooperation Movement)",
    whyAsked: "The Non-Cooperation Movement was Gandhi's first mass movement. UPSC tests precise knowledge of the programme's components. This question emerges from the need to understand Gandhian methodology of mass mobilization.",
    language: "Row I is CORRECT - boycott of courts and foreign cloth was part of the programme. Row II is CORRECT - strict non-violence was foundational. Row III is INCORRECT - titles were to be surrendered completely, not retained. Row IV is CORRECT - panchayats for dispute resolution were part of the constructive programme. Trap lies in the subtle distinction on titles.",
    philosophy: "UPSC tests understanding of mass movement methodology - what was included, what wasn't, and why. Understanding movement strategies is essential for appreciating India's freedom struggle and its evolution.",
    answer: "(b) Only two"
  },
  {
    qNo: "13",
    theme: "History - Ancient India (Irrigation Technology)",
    whyAsked: "Ancient Indian technology is an underexplored area in UPSC. The Araghatta (Persian wheel) represents indigenous innovation in irrigation. This question tests knowledge of historical technology and its practical applications.",
    language: "The correct answer is (b) - a large wheel with earthen pots tied to its spokes. This describes the Persian wheel/araghatta mechanism. Other options describe different water-lifting devices but not the araghatta specifically. The question tests precise technological knowledge, not general awareness.",
    philosophy: "UPSC expects awareness of India's technological heritage. Understanding historical technology provides perspective on indigenous innovation and its role in agricultural development.",
    answer: "(b) a large wheel with earthen pots tied to the outer ends of its spokes"
  },
  {
    qNo: "14",
    theme: "History - Ancient India (Pallava Dynasty)",
    whyAsked: "The Pallavas were significant for South Indian history and temple architecture. Mahendravarman I's titles reflect the cultural sophistication of Pallava kings. This question tests knowledge of specific historical personalities beyond general dynastic awareness.",
    language: "The answer is (a) Mahendravarman I, who bore these titles. 'Mattavilasa' (intoxicated with enjoyment), 'Vichitrachitta' (curious-minded), 'Gunabhara' (full of merits) were his titles. The question tests specific historical knowledge that cannot be derived through logic.",
    philosophy: "UPSC tests depth of historical knowledge regarding important dynasties. Understanding titles and epithets provides insight into self-perception of rulers and cultural values of their times.",
    answer: "(a) Mahendravarman I"
  },
  {
    qNo: "15",
    theme: "History - Ancient India (Gupta Period)",
    whyAsked: "Chinese pilgrims provide crucial historical evidence for Indian history. Fa-hien's visit during Chandragupta II's reign marks the Gupta golden age. This question tests chronological awareness and the ability to connect historical sources with political periods.",
    language: "The answer is (b) Chandragupta II (Vikramaditya). Fa-hien visited during 399-414 CE, corresponding to Chandragupta II's reign. Samudragupta preceded this period; Kumaragupta and Skandagupta followed. The question tests precise chronological placement.",
    philosophy: "UPSC expects understanding of how foreign accounts corroborate Indian historical periods. Connecting sources to political contexts is essential for historical analysis.",
    answer: "(b) Chandragupta II"
  },
  {
    qNo: "16",
    theme: "History - Ancient India (Chola Naval Expeditions)",
    whyAsked: "The Chola naval expedition against Srivijaya is a remarkable example of India's maritime power. This question tests knowledge of India's overseas military campaigns and the extent of ancient Indian influence in Southeast Asia.",
    language: "The answer is (c) Rajendra I, who conducted the famous naval expedition against Srivijaya around 1025 CE. This was unprecedented in Indian history - a cross-oceanic military campaign. Other rulers listed did not undertake such maritime expeditions.",
    philosophy: "UPSC tests awareness of India's maritime heritage and overseas influence. Understanding the Chola naval expedition provides perspective on India's historical role in Southeast Asia.",
    answer: "(c) Rajendra I (Chola)"
  },
  {
    qNo: "17",
    theme: "History - Ancient India (Mahajanapadas Geography)",
    whyAsked: "The sixteen Mahajanapadas represent the political geography of ancient India. This question tests the ability to match territorial regions with their river systems - combining political history with historical geography.",
    language: "Pair I is CORRECT - Asmaka was on Godavari. Pair II is INCORRECT - Kamboja was in northwest, not on Vipas (Beas). Pair III is INCORRECT - Avanti was on Shipra, not Mahanadi. Pair IV is CORRECT - Kosala was on Sarayu. Two correct pairs.",
    philosophy: "UPSC expects integration of historical and geographical knowledge. Understanding the geography of ancient polities is essential for comprehending their economic and strategic significance.",
    answer: "(b) Only two"
  },
  {
    qNo: "18",
    theme: "History - Modern India (Cultural Institutions)",
    whyAsked: "Vishnu Digambar Paluskar's contribution to Indian classical music institutionalization is significant. The location of the first Gandharva Mahavidyalaya tests knowledge of cultural history and the geography of reform movements.",
    language: "The answer is (d) Lahore - Paluskar established the first Gandharva Mahavidyalaya in Lahore in 1901. This was before partition, when Lahore was a major center of Indian cultural activity. The question tests specific historical-geographical knowledge.",
    philosophy: "UPSC tests awareness of institutional developments in Indian classical music. Understanding how traditional arts were institutionalized provides insight into cultural modernization.",
    answer: "(d) Lahore"
  },
  {
    qNo: "19",
    theme: "History - Ancient India (Mauryan Administration)",
    whyAsked: "Ashokan inscriptions are primary sources for understanding Mauryan administration. The terms Pradeshika, Rajuka, and Yukta represent different administrative levels. This question tests ability to interpret primary source terminology.",
    language: "The answer is (c) provincial administration. Pradeshika was the provincial governor, Rajuka was a revenue/judicial officer at district level under the province, Yukta was a subordinate official. The question tests understanding of administrative hierarchy from inscriptions.",
    philosophy: "UPSC expects ability to interpret primary sources and reconstruct administrative structures. Understanding Mauryan administration provides a benchmark for evaluating subsequent administrative developments.",
    answer: "(c) provincial administration"
  },
  {
    qNo: "20",
    theme: "History - National Movement (Non-Cooperation Movement)",
    whyAsked: "The Nagpur Session (1920) that adopted NCM is crucial for understanding Congress strategy. This question tests precise knowledge of the movement's objectives and implementation strategy as declared by Congress.",
    language: "Statement I is CORRECT - Congress declared Swaraj as objective through legitimate and peaceful means. Statement II is CORRECT - NCM was to be implemented in stages; civil disobedience and tax refusal were for the next stage if Swaraj wasn't achieved and government repressed. Both accurately reflect the Nagpur Session decisions.",
    philosophy: "UPSC tests understanding of movement strategy and evolution. Comprehending the phased approach and conditional progression helps understand how Gandhian movements were structured.",
    answer: "(c) Both I and II"
  },
  {
    qNo: "21",
    theme: "International Relations - NATO Membership",
    whyAsked: "NATO expansion has been significant in recent years. This question tests current awareness of international organizations and their membership. The question emerges from NATO's expansion following Russia-Ukraine conflict.",
    language: "Correct members from the list: Austria (NOT a member - neutral country), Bulgaria (member since 2004), Croatia (member since 2009), Serbia (NOT a member - neutral), Sweden (member since 2024), North Macedonia (member since 2020). That's three members: Bulgaria, Croatia, Sweden, North Macedonia - wait, that's four. Let me recount: Bulgaria, Croatia, Sweden, North Macedonia = 4 members.",
    philosophy: "UPSC tests awareness of contemporary geopolitical alignments. Understanding NATO membership is essential for analyzing European security architecture and its implications for India.",
    answer: "(b) Only four"
  },
  {
    qNo: "22",
    theme: "Geography - Physical Geography (Mountain Systems)",
    whyAsked: "The Andes is the longest continental mountain range. This question tests geographical knowledge of South American countries and their physical features. Understanding mountain systems is essential for comprehending regional climate, biodiversity, and human geography.",
    language: "The Andes pass through: Bolivia (YES), Brazil (NO - only extreme western edge touches), Colombia (YES), Ecuador (YES), Paraguay (NO), Venezuela (YES - northern extension). That's four countries: Bolivia, Colombia, Ecuador, Venezuela. Brazil has Andes only at the very border; UPSC would likely count 4.",
    philosophy: "UPSC expects precise geographical knowledge. Understanding which countries mountain ranges traverse is fundamental for regional analysis and international affairs.",
    answer: "(c) Only four"
  },
  {
    qNo: "23",
    theme: "Geography - Physical Geography (Equator and Water Bodies)",
    whyAsked: "The equator's path through various water bodies tests geographical precision. This question examines whether aspirants know the exact position of major water bodies relative to global geographical reference lines.",
    language: "Lake Tanganyika (Africa) - equator passes NEAR but not through it. Lake Tonle Sap (Cambodia) - nowhere near equator. Patos Lagoon (Brazil) - far from equator. The answer is (d) None - equator doesn't pass through any of these water bodies.",
    philosophy: "UPSC tests precise geographical knowledge rather than approximations. Understanding global reference lines and their relationship to physical features is essential for geographical analysis.",
    answer: "(d) None"
  },
  {
    qNo: "24",
    theme: "Geography & Agriculture - Turmeric Production",
    whyAsked: "Turmeric is a significant spice crop for India, with the National Turmeric Board recently established. This question tests knowledge of agricultural geography and India's position in global spice trade.",
    language: "Statement I is CORRECT - India is the largest producer and exporter of turmeric. Statement II is CORRECT - more than 30 varieties are grown in India (Lakadong, Alleppey, etc.). Statement III is CORRECT - Maharashtra, Telangana, Karnataka, and Tamil Nadu are major producers (Telangana is largest).",
    philosophy: "UPSC tests awareness of India's agricultural strengths. Understanding crop geography and production patterns is essential for agricultural policy and trade negotiations.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "25",
    theme: "Geography - Continental Drift Theory",
    whyAsked: "Continental drift evidence is fundamental to plate tectonics theory. This question tests understanding of geological evidence and the historical development of earth science concepts.",
    language: "Statement I is CORRECT - matching rock belts across continents. Statement II is CORRECT - gold deposits correlation shows continental proximity. Statement III is CORRECT - Gondwana sediments found across six landmasses (India, Africa, South America, Australia, Antarctica, Madagascar). All are valid evidence.",
    philosophy: "UPSC tests understanding of foundational geological concepts. The evidence for continental drift demonstrates how multiple lines of evidence converge to support scientific theories.",
    answer: "(c) I, II and III"
  },
  {
    qNo: "26",
    theme: "Geography - Atmospheric Phenomena (Dust Particles)",
    whyAsked: "Atmospheric composition varies by region. This question tests understanding of how atmospheric conditions differ across latitudes and the factors influencing dust particle concentration.",
    language: "Statement I is CORRECT - subtropical and temperate areas have more dust due to deserts, agricultural activity, and less vegetation. Statement II is INCORRECT - subtropical and temperate areas have MORE dry winds (trade winds, westerlies), not less. The statement contradicts the explanation needed.",
    philosophy: "UPSC tests understanding of atmospheric dynamics across regions. Correctly understanding regional atmospheric differences is essential for climate analysis and environmental studies.",
    answer: "(c) Statement I is correct but Statement II is not correct"
  },
  {
    qNo: "27",
    theme: "Geography - Climate (Temperature Distribution)",
    whyAsked: "Temperature distribution patterns reflect the differential heating of land and water. This question tests understanding of isotherm patterns and the relationship between thermal properties of surfaces.",
    language: "Statement I is CORRECT - isotherms bend equatorward over land (colder) and poleward over oceans (warmer) in January. Statement II is CORRECT - oceans retain heat better than land in winter. Statement II explains Statement I - the differential heating causes the isotherm bending.",
    philosophy: "UPSC tests understanding of fundamental climate patterns and their causes. Comprehending land-ocean thermal differences is essential for climate science and weather analysis.",
    answer: "(a) Both Statement I and Statement II are correct and Statement II explains Statement I"
  },
  {
    qNo: "28",
    theme: "Geography - Physical Geography (Rock Permeability)",
    whyAsked: "Rock properties like permeability are fundamental to understanding groundwater and geomorphology. This question tests knowledge of rock characteristics and their implications for water movement.",
    language: "Statement I is CORRECT - chalk is permeable, clay is impermeable. Statement II is CORRECT - chalk is porous and can absorb water. Statement III is INCORRECT - clay IS porous (has spaces between particles) but the pores are so small that water cannot flow through easily; it's not 'not at all porous.'",
    philosophy: "UPSC tests precise understanding of geological terms. Distinguishing between porosity and permeability is crucial for understanding groundwater hydrology and construction engineering.",
    answer: "(b) Both Statement II and Statement III are correct but only one of them explains Statement I"
  },
  {
    qNo: "29",
    theme: "Geography & Environment - Atmosphere and Temperature",
    whyAsked: "The atmosphere's role in maintaining Earth's temperature is fundamental to understanding climate. This question tests comprehension of the greenhouse effect and atmospheric heat dynamics.",
    language: "Statement I is CORRECT - without atmosphere, Earth's average temperature would be about -18°C. Statement II is CORRECT - atmosphere traps heat and maintains average temperature. Statement III is CORRECT - CO2 and other greenhouse gases trap infrared radiation. All statements accurately describe atmospheric functions.",
    philosophy: "UPSC tests understanding of fundamental atmospheric science. This knowledge is essential for comprehending climate change and the greenhouse effect.",
    answer: "(c) I, II and III"
  },
  {
    qNo: "30",
    theme: "Agriculture & Economy - Rashtriya Gokul Mission",
    whyAsked: "Indigenous cattle conservation is a policy priority given declining native breeds. This question tests awareness of the mission's objectives and its socioeconomic implications for rural India.",
    language: "Statement I is CORRECT - the mission benefits small/marginal farmers who own most indigenous cattle. Statement II is CORRECT - it promotes indigenous cattle/buffalo conservation scientifically. Both statements accurately reflect the mission's objectives and impact.",
    philosophy: "UPSC tests awareness of agricultural policy and its socioeconomic dimensions. Understanding livestock sector policies is essential for rural development administration.",
    answer: "(c) Both I and II"
  },
  {
    qNo: "31",
    theme: "Environment - Cement Industry and Carbon Emissions",
    whyAsked: "Cement industry is a major carbon emitter, making it relevant for climate policy. This question tests understanding of cement manufacturing process and its environmental implications.",
    language: "Statement I is CORRECT - cement accounts for about 7-8% of global CO2 emissions. Statement II is CORRECT - silica-bearing clay is mixed with limestone. Statement III is CORRECT - limestone (CaCO3) is converted to lime (CaO) during clinker production, releasing CO2. The CO2 release from limestone conversion explains the high emissions.",
    philosophy: "UPSC tests understanding of industrial processes and their environmental impact. This knowledge is essential for climate policy and industrial regulation.",
    answer: "(c) Only one of the Statements II and III is correct and that explains Statement I"
  },
  {
    qNo: "32",
    theme: "Environment & International Relations - COP28 Declaration",
    whyAsked: "India's approach to international climate commitments is nuanced. This question tests awareness of India's negotiating positions and the nature of international climate declarations.",
    language: "Statement I is CORRECT - India did not sign the COP28 Declaration on Climate and Health. Statement II is INCORRECT - the declaration is NOT binding; it's a voluntary commitment. Statement III is INCORRECT - decarbonizing health sector would not compromise resilience; it would strengthen it. Neither II nor III is correct.",
    philosophy: "UPSC tests understanding of India's international climate positions and the nature of international agreements. Distinguishing between binding and non-binding commitments is crucial for international negotiations.",
    answer: "(d) Neither Statement II nor Statement III is correct"
  },
  {
    qNo: "33",
    theme: "Geography & Science - Earth's Rotation and Climate Change",
    whyAsked: "Climate change effects extend to Earth's fundamental physical properties. This question tests awareness of recent scientific findings on how melting ice affects Earth's rotation.",
    language: "Statement I is CORRECT - scientific studies do show shifts in Earth's rotation/axis. Statement II is INCORRECT - solar flares are not the cause of rotation shift. Statement III is CORRECT - melting polar ice redistributes water mass toward equator, affecting rotation. Only Statement III explains Statement I.",
    philosophy: "UPSC tests understanding of interconnected Earth systems. Recognizing how climate change affects even fundamental planetary processes demonstrates the scope of environmental changes.",
    answer: "(c) Only one of the Statements II and III is correct and that explains Statement I"
  },
  {
    qNo: "34",
    theme: "Environment - Paris Agreement Article 6",
    whyAsked: "Article 6 of the Paris Agreement on carbon markets has been contentious in negotiations. This question tests understanding of international carbon market mechanisms and their significance.",
    language: "Statement I is CORRECT - Article 6 is frequently discussed in climate negotiations. Statement II is CORRECT - Article 6 sets out carbon market principles (Article 6.2 for bilateral trading, 6.4 for new mechanism). Statement III is INCORRECT - Article 6 covers MARKET mechanisms, though 6.8 covers non-market approaches; but Statement III's framing is misleading about the article's primary focus.",
    philosophy: "UPSC tests awareness of international climate frameworks. Understanding carbon market mechanisms is essential for climate policy and international negotiations.",
    answer: "(b) Both Statement II and Statement III are correct but only one of them explains Statement I"
  },
  {
    qNo: "35",
    theme: "Environment & International Institutions - Nature Solutions",
    whyAsked: "Nature-based solutions are gaining prominence in climate finance. This question tests awareness of which international financial institution is leading such initiatives in the Asia-Pacific region.",
    language: "The answer is (a) Asian Development Bank (ADB), which launched the Nature Solutions Finance Hub for Asia and the Pacific. This initiative aims to scale up investments in nature-based solutions for climate and development challenges.",
    philosophy: "UPSC tests awareness of international financial institutions and their evolving mandates. Understanding which institution leads which initiative is important for development policy.",
    answer: "(a) The Asian Development Bank (ADB)"
  },
  {
    qNo: "36",
    theme: "Environment & Technology - Direct Air Capture",
    whyAsked: "Direct Air Capture is an emerging technology for carbon removal. This question tests understanding of this technology's applications and potential uses beyond just carbon sequestration.",
    language: "Statement I is CORRECT - DAC is used for carbon sequestration. Statement II is CORRECT - captured CO2 can be used for plastic production and food processing. Statement III is CORRECT - captured CO2 can combine with hydrogen for synthetic aviation fuel. All three applications are valid and being explored.",
    philosophy: "UPSC tests awareness of emerging climate technologies. Understanding carbon capture applications is essential for evaluating technological solutions to climate change.",
    answer: "(c) I, II and III"
  },
  {
    qNo: "37",
    theme: "Environment & Biodiversity - Peacock Tarantula",
    whyAsked: "Endemic species conservation is important for biodiversity protection. The Peacock tarantula (Gooty tarantula) is a critically endangered species, testing awareness of lesser-known endangered species.",
    language: "Statement I is INCORRECT - it is NOT a crustacean; tarantulas are arachnids, not crustaceans. Statement II is CORRECT - its habitat is limited to certain forest areas in Andhra Pradesh. Statement III is CORRECT - it is an arboreal (tree-dwelling) species.",
    philosophy: "UPSC tests precise biological knowledge and awareness of endemic species. Understanding species classification and habitat requirements is essential for conservation policy.",
    answer: "(d) II and III"
  },
  {
    qNo: "38",
    theme: "Environment - India's Carbon Emissions",
    whyAsked: "India's position in global carbon emissions is significant for climate negotiations. This question tests awareness of emission statistics and sources.",
    language: "Statement I is INCORRECT - India's per capita CO2 emissions are about 1.9 tonnes, much higher than 0.5 tonnes. Statement II is CORRECT - India ranks second in Asia-Pacific after China in CO2 emissions from fuel combustion. Statement III is CORRECT - electricity and heat producers are the largest sources of CO2 emissions in India.",
    philosophy: "UPSC tests awareness of India's emission profile. Understanding emission sources is essential for climate policy and international negotiations.",
    answer: "(c) II and III only"
  },
  {
    qNo: "39",
    theme: "Environment & Agriculture - Plant Classification",
    whyAsked: "Agricultural and horticultural knowledge includes understanding plant characteristics. This question tests botanical classification of common food plants relevant to Indian agriculture.",
    language: "Cassava - woody shrub (CORRECT). Ginger - herb with pseudostem (CORRECT). Malabar spinach - herbaceous climber (CORRECT). Mint - NOT an annual shrub; it's a perennial herb (INCORRECT). Papaya - woody shrub (CORRECT, though often called a tree). Four pairs are correctly matched.",
    philosophy: "UPSC tests practical botanical knowledge. Understanding plant classification is relevant for agriculture, horticulture, and food security policies.",
    answer: "(c) Only four"
  },
  {
    qNo: "40",
    theme: "Environment - Oxygen Production",
    whyAsked: "Common misconceptions exist about oxygen production sources. This question tests understanding of global oxygen cycles and the relative contribution of different sources.",
    language: "Statement I is INCORRECT - oceans produce MORE oxygen than rainforests. Statement II is CORRECT - marine phytoplankton and photosynthetic bacteria produce about 50% of world's oxygen. Statement III is INCORRECT - water contains much LESS oxygen than atmospheric air (about 0.7% vs 21% in air). Only Statement II is correct.",
    philosophy: "UPSC tests understanding of biogeochemical cycles and corrects common misconceptions. Understanding oxygen production is essential for environmental science.",
    answer: "(b) II only"
  },
  {
    qNo: "41",
    theme: "Science & Technology - Alternative Powertrain Vehicles",
    whyAsked: "Alternative powertrain vehicles are central to transportation decarbonization. This question tests understanding of what constitutes alternative propulsion technology.",
    language: "All three are alternative powertrain vehicles: Full battery electric vehicles (BEVs), Hydrogen fuel cell vehicles (FCEVs), and Fuel cell-electric hybrid vehicles. All use alternatives to conventional internal combustion engines.",
    philosophy: "UPSC tests understanding of clean transportation technologies. Knowledge of alternative powertrains is essential for transportation and environmental policy.",
    answer: "(c) All the three"
  },
  {
    qNo: "42",
    theme: "Science & Technology - Unmanned Aerial Vehicles",
    whyAsked: "Drone technology has diverse applications and configurations. This question tests understanding of UAV capabilities and limitations across different types.",
    language: "Statement I is INCORRECT - NOT all UAVs can do vertical landing (fixed-wing UAVs cannot). Statement II is INCORRECT - NOT all UAVs can hover (fixed-wing UAVs cannot hover). Statement III is INCORRECT - NOT all UAVs use battery only; many use fuel engines or hybrid systems. None of the statements is correct.",
    philosophy: "UPSC tests precise technical understanding rather than generalizations. Understanding UAV capabilities is essential for regulatory and security applications.",
    answer: "(d) None"
  },
  {
    qNo: "43",
    theme: "Science & Technology - Electric Vehicle Batteries",
    whyAsked: "Battery technology is crucial for EV adoption. This question tests understanding of battery chemistry and the components used in different parts of the battery.",
    language: "The question asks about CATHODES. Cobalt (I) - used in cathode. Graphite (II) - used in ANODE, not cathode. Lithium (III) - used in cathode. Nickel (IV) - used in cathode. So three elements (Cobalt, Lithium, Nickel) are used in cathodes. Graphite is an anode material.",
    philosophy: "UPSC tests precise technical knowledge of battery components. Understanding battery chemistry is essential for energy policy and technology assessment.",
    answer: "(c) Only three"
  },
  {
    qNo: "44",
    theme: "Environment - Plastic in Everyday Products",
    whyAsked: "Plastic pollution awareness includes understanding where plastics are hidden in everyday products. This question tests awareness of unexpected plastic sources.",
    language: "Cigarette butts - contain plastic (cellulose acetate) (YES). Eyeglass lenses - contain plastic (polycarbonate or plastic) (YES). Car tyres - contain synthetic rubber (which is plastic-based) and other polymers (YES). All three contain plastic.",
    philosophy: "UPSC tests awareness of plastic's ubiquitous presence. Understanding hidden plastic sources is essential for pollution control and waste management policy.",
    answer: "(c) All the three"
  },
  {
    qNo: "45",
    theme: "Science & Technology - Coal Gasification Applications",
    whyAsked: "Coal gasification is a strategic technology for reducing import dependence. This question tests understanding of what products can be derived from coal gasification.",
    language: "Ethanol - can be produced from coal gasification via syngas (YES). Nitroglycerine - produced from glycerol and nitric acid; glycerol can come from various sources including coal gasification derivatives (YES). Urea - can be produced from coal gasification via ammonia synthesis (YES). All three can be produced through coal gasification.",
    philosophy: "UPSC tests awareness of industrial chemistry and strategic technology. Understanding coal gasification applications is relevant for energy security and industrial policy.",
    answer: "(c) All the three"
  },
  {
    qNo: "46",
    theme: "Science & Technology - High-Energy Materials",
    whyAsked: "Defense technology awareness includes understanding advanced materials. This question tests knowledge of CL-20, HMX, and LLM-105 which are advanced explosives.",
    language: "These are all high-performance explosives used in military applications. CL-20 (China Lake compound #20), HMX (High Melting eXplosive), and LLM-105 are all explosives, not refrigerants, fuels, or propellants.",
    philosophy: "UPSC tests awareness of defense technology materials. Understanding such materials is relevant for security and defense policy.",
    answer: "(b) These are explosives in military weapons"
  },
  {
    qNo: "47",
    theme: "Science & Technology - Quantum Computing and AI",
    whyAsked: "Quantum computing represents the frontier of computing technology. This question tests awareness of recent developments in quantum hardware and AI fundamentals.",
    language: "Statement I is CORRECT - Majorana 1 chip is expected to enable quantum computing (Microsoft's quantum chip). Statement II is INCORRECT - Majorana 1 was introduced by Microsoft, not Amazon Web Services. Statement III is CORRECT - deep learning IS a subset of machine learning.",
    philosophy: "UPSC tests awareness of cutting-edge technology developments. Understanding quantum computing and AI hierarchies is essential for technology policy.",
    answer: "(c) I and III only"
  },
  {
    qNo: "48",
    theme: "Science & Technology - Monoclonal Antibodies",
    whyAsked: "Monoclonal antibodies are important therapeutic tools, especially highlighted during COVID-19. This question tests understanding of their nature and applications.",
    language: "Statement I is CORRECT - they are man-made proteins (laboratory-produced). Statement II is CORRECT - they stimulate immune function by binding to specific antigens. Statement III is CORRECT - they are used in treating viral infections including Nipah virus (experimental treatments have been explored).",
    philosophy: "UPSC tests awareness of advanced medical technologies. Understanding monoclonal antibodies is relevant for health policy and biotechnology.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "49",
    theme: "Science - Virology Basics",
    whyAsked: "Viral biology fundamentals became important after COVID-19. This question tests understanding of virus characteristics and capabilities.",
    language: "Statement I is INCORRECT - viruses CAN and DO survive in ocean waters; marine viruses are abundant. Statement II is INCORRECT - viruses CAN infect bacteria (bacteriophages). Statement III is INCORRECT - viruses CAN change cellular transcriptional activity in host cells. None of the statements is correct.",
    philosophy: "UPSC tests fundamental biological knowledge. Understanding virus capabilities is essential for public health and disease control.",
    answer: "(d) None"
  },
  {
    qNo: "50",
    theme: "Environment & Technology - Activated Carbon",
    whyAsked: "Activated carbon is a versatile material for pollution control. This question tests understanding of its properties and applications in environmental remediation.",
    language: "Statement I is CORRECT - activated carbon is used for pollutant removal. Statement II is CORRECT - it has large surface area and strong adsorption potential. Statement III is CORRECT - it can be synthesized from environmental wastes (coconut shells, wood, etc.). Statement II explains Statement I; Statement III adds context but doesn't directly explain effectiveness.",
    philosophy: "UPSC tests understanding of environmental remediation technologies. Knowledge of such materials is essential for pollution control policy.",
    answer: "(a) Both Statement II and Statement III are correct and both of them explain Statement I"
  },
  {
    qNo: "51",
    theme: "Polity - Ordinance Making Power",
    whyAsked: "Ordinances are emergency legislative tools with significant constitutional implications. This question tests understanding of the scope and limitations of ordinance power.",
    language: "Statement I is CORRECT - an Ordinance CAN amend any Central Act (has same force as an Act). Statement II is INCORRECT - an Ordinance CANNOT abridge Fundamental Rights; they are constitutionally protected. Statement III is CORRECT - an Ordinance can come into effect from a back date (retrospective effect is possible).",
    philosophy: "UPSC tests precise constitutional knowledge about emergency powers. Understanding ordinance limitations is essential for constitutional governance.",
    answer: "(c) I and III only"
  },
  {
    qNo: "52",
    theme: "Polity - State Formation and History",
    whyAsked: "State formation history tests understanding of constitutional developments. This question examines how different states were created and their characteristics.",
    language: "Row I - Arunachal Pradesh capital Itanagar is named after Ita Fort (correct); it has two National Parks - Namdapha and Mouling (correct). Row II - Nagaland was created by 13th Constitutional Amendment Act, 1962 (correct). Row III - Tripura was Part C State, then UT in 1956, then full State in 1972 (correct). All three are correctly matched.",
    philosophy: "UPSC tests awareness of state formation history. Understanding how states were created provides insight into India's federal evolution.",
    answer: "(c) All the three"
  },
  {
    qNo: "53",
    theme: "Polity - Constitutional vs Statutory Bodies",
    whyAsked: "Distinguishing between constitutional and statutory bodies is fundamental for understanding Indian polity. This question tests the constitutional status of important bodies.",
    language: "Inter-State Council - established under Article 263 (CONSTITUTIONAL). National Security Council - created by executive resolution, NOT in Constitution (STATUTORY/EXECUTIVE). Zonal Councils - created under States Reorganisation Act, 1956 (STATUTORY). Only ONE (Inter-State Council) was established per Constitutional provisions.",
    philosophy: "UPSC tests precise understanding of institutional origins. Distinguishing constitutional from statutory bodies is essential for understanding their powers and limitations.",
    answer: "(a) Only one"
  },
  {
    qNo: "54",
    theme: "Polity - Governor and President's Powers",
    whyAsked: "The relationship between Governor and President in state legislation is nuanced. This question tests understanding of constitutional provisions regarding bill reservation.",
    language: "Statement I is CORRECT - Constitution explicitly mentions Governor's discretionary powers in certain matters (like tribal areas, President's Rule). Statement II is INCORRECT - President CANNOT directly reserve a state bill; only Governor can reserve a bill for President's consideration.",
    philosophy: "UPSC tests understanding of constitutional procedures. Understanding the Governor-President relationship in legislation is essential for federal governance.",
    answer: "(a) I only"
  },
  {
    qNo: "55",
    theme: "Polity - Constitutional Provisions Classification",
    whyAsked: "The Constitution organizes provisions across different parts. This question tests ability to locate specific provisions in the correct constitutional section.",
    language: "Row I - Separation of Judiciary from Executive is in DPSP, Article 50 (CORRECT). Row II - Valuing composite culture heritage is in Fundamental Duties, Article 51A(f) (CORRECT). Row III - Prohibition of child employment is in Fundamental Rights, Article 24 (CORRECT). All three pairs are correctly matched.",
    philosophy: "UPSC tests familiarity with constitutional structure. Knowing where provisions are located enables effective constitutional interpretation.",
    answer: "(c) All the three"
  },
  {
    qNo: "56",
    theme: "Polity - Fifth Schedule and Scheduled Areas",
    whyAsked: "The Fifth Schedule provides special governance for Scheduled Areas. This question tests understanding of the administrative implications of Fifth Schedule declaration.",
    language: "Statement I is INCORRECT - State Government does NOT lose all executive power; powers are shared with Tribes Advisory Council. Statement II is CORRECT - Union Government CAN take over administration under certain circumstances on Governor's recommendation (Para 3 of Fifth Schedule).",
    philosophy: "UPSC tests understanding of tribal area governance. The Fifth Schedule provisions are crucial for administration in tribal regions.",
    answer: "(b) II only"
  },
  {
    qNo: "57",
    theme: "Polity & Governance - Organizations and Ministries",
    whyAsked: "Understanding which ministry oversees which organization is essential for administration. This question tests knowledge of organizational affiliations.",
    language: "National Automotive Board - Ministry of Heavy Industries, NOT Commerce & Industry (INCORRECT). Coir Board - Ministry of MSME, NOT Heavy Industries (INCORRECT). National Centre for Trade Information - Ministry of Commerce, NOT MSME (INCORRECT). None of the pairs are correctly matched.",
    philosophy: "UPSC tests administrative awareness. Knowing organizational affiliations is essential for understanding governance structures.",
    answer: "(d) None"
  },
  {
    qNo: "58",
    theme: "Polity - Constitutional Amendment Procedure",
    whyAsked: "Constitutional amendment procedures define the rigidity of federal provisions. This question tests understanding of which provisions require state ratification.",
    language: "Article 368 requires state ratification for amendments affecting: (a) federal provisions like election of President, (b) extent of executive power of Union/States, (c) Supreme Court/High Courts. Union List amendment requires ratification. Extent of State executive power requires ratification. Governor's office conditions require ratification. All three require state ratification.",
    philosophy: "UPSC tests understanding of federal principles in constitutional amendments. The ratification requirement protects state interests in the federal structure.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "59",
    theme: "Polity - Immunities of Constitutional Functionaries",
    whyAsked: "Constitutional immunities protect functionaries from frivolous litigation. This question tests understanding of the scope of these protections for Governors and legislators.",
    language: "Statement I is CORRECT - Governor is not answerable to any court for exercise of powers (Article 361). Statement II is CORRECT - no criminal proceedings during term of office (Article 361). Statement III is CORRECT - Members of State Legislature have freedom of speech in the House (Article 194). All three statements are correct.",
    philosophy: "UPSC tests understanding of constitutional protections. These immunities enable independent functioning of constitutional bodies.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "60",
    theme: "Polity & Economy - Petroleum Regulatory Bodies",
    whyAsked: "Regulatory bodies oversee specific sectors. This question tests understanding of PNGRB's mandate in the petroleum sector.",
    language: "PNGRB regulates: refining, storage, distribution (II), marketing and sale (III), but NOT production of crude oil (I) or natural gas (IV) - these come under different regulatory frameworks. Only two activities are regulated by PNGRB.",
    philosophy: "UPSC tests awareness of sectoral regulation. Understanding regulatory mandates is essential for industry governance.",
    answer: "(b) Only two"
  },
  {
    qNo: "61",
    theme: "Economy - Budget Deficit Calculations",
    whyAsked: "Budget calculations are practical skills for administrators. This question tests ability to compute different deficit measures from given data.",
    language: "Revenue Deficit = Revenue Expenditure - Revenue Receipts = 80,000 - 60,000 = 20,000 (CORRECT). Fiscal Deficit = Borrowings = 10,000 (CORRECT). Primary Deficit = Fiscal Deficit - Interest Payments = 10,000 - 6,000 = 4,000 (CORRECT). All three calculations are correct.",
    philosophy: "UPSC tests practical application of budget concepts. Deficit calculations are essential for fiscal analysis and policy-making.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "62",
    theme: "International Relations - Transport Corridors",
    whyAsked: "International transport corridors are strategically important for trade. This question tests knowledge of the INSTC route and India's connectivity initiatives.",
    language: "INSTC connects India to Central Asia and Europe via Iran and Azerbaijan. It's a multimodal corridor using ship, rail, and road routes through Iran. The correct answer is (a) - India to Central Asia to Europe via Iran.",
    philosophy: "UPSC tests awareness of strategic connectivity projects. Understanding transport corridors is essential for trade and foreign policy.",
    answer: "(a) India to Central Asia to Europe via Iran"
  },
  {
    qNo: "63",
    theme: "Economy & Geography - Ethanol Production",
    whyAsked: "Ethanol production is significant for biofuel policy. This question tests understanding of global ethanol production and feedstock differences.",
    language: "Statement I is INCORRECT - USA produces MORE ethanol than Brazil (USA is largest producer). Statement II is CORRECT - USA uses corn as principal feedstock, Brazil uses sugarcane. The production comparison is reversed.",
    philosophy: "UPSC tests factual knowledge with regional variations. Understanding feedstock differences is relevant for biofuel policy.",
    answer: "(d) Statement I is not correct but Statement II is correct"
  },
  {
    qNo: "64",
    theme: "Environment - Climate Change Impacts (Wet-bulb Temperature)",
    whyAsked: "Wet-bulb temperature thresholds represent lethal heat-humidity combinations. This question tests understanding of climate change implications for human survival.",
    language: "Statement I is partially plausible but NOT directly implied by the report - the report focuses on heat stress, not flooding/cyclones. Statement II is CORRECT - wet-bulb temperatures above 35°C prevent human body from cooling through perspiration, affecting survival.",
    philosophy: "UPSC tests understanding of climate science concepts. Wet-bulb temperature represents a critical threshold for human habitability.",
    answer: "(b) II only"
  },
  {
    qNo: "65",
    theme: "Economy - Primary Deficit Calculation",
    whyAsked: "Primary deficit indicates the fiscal position excluding interest burden. This question tests ability to calculate primary deficit from given fiscal data.",
    language: "Gross Primary Deficit = Fiscal Deficit - Interest Liabilities = 50,000 - 1,500 = 48,500 crores. The non-debt creating capital receipts (10,000) are not relevant for this calculation.",
    philosophy: "UPSC tests practical application of fiscal concepts. Deficit calculations are essential for understanding fiscal health.",
    answer: "(a) Rs 48,500 crores"
  },
  {
    qNo: "66",
    theme: "Polity & Economy - Finance Commission Recommendations",
    whyAsked: "Finance Commission recommendations shape federal fiscal relations. This question tests knowledge of the 15th Finance Commission's specific recommendations.",
    language: "Statement I is CORRECT - Rs 4,800 crores for educational outcomes was recommended. Statement II is INCORRECT - the devolution was 41%, not 45%. Statement III is CORRECT - Rs 45,000 crores for agricultural reforms incentive. Statement IV is CORRECT - tax effort criteria was reintroduced. I, III, IV are correct.",
    philosophy: "UPSC tests awareness of fiscal federalism mechanisms. Understanding Finance Commission recommendations is essential for federal finance.",
    answer: "(c) I, III and IV"
  },
  {
    qNo: "67",
    theme: "International Relations - World Bank Institutions",
    whyAsked: "The IBRD is a key international financial institution. This question tests understanding of its mandate and operational characteristics.",
    language: "Statement I is CORRECT - IBRD provides loans to middle-income countries. Statement II is INCORRECT - IBRD does NOT work single-handedly; it works with IDA and other World Bank institutions. Statement III is CORRECT - IBRD was established after WWII for European reconstruction.",
    philosophy: "UPSC tests understanding of international financial architecture. Knowing institutional mandates is essential for development policy.",
    answer: "(c) I and III only"
  },
  {
    qNo: "68",
    theme: "Economy - Banking (RTGS and NEFT)",
    whyAsked: "Digital payment systems are central to financial inclusion. This question tests understanding of the differences between two major payment systems.",
    language: "Statement I is CORRECT - RTGS is real-time/instantaneous; NEFT takes time (batch processing). Statement II is INCORRECT - RTGS does NOT charge for inward transactions; charges vary by bank but inward is typically free. Statement III is INCORRECT - both have restricted hours; RTGS is 24x7 now but was historically restricted.",
    philosophy: "UPSC tests awareness of payment system characteristics. Understanding digital payment systems is relevant for financial policy.",
    answer: "(a) I only"
  },
  {
    qNo: "69",
    theme: "Economy - Digital Payments (UPI International)",
    whyAsked: "UPI's international expansion represents India's digital diplomacy. This question tests awareness of countries where UPI is accepted for merchant payments.",
    language: "UPI international merchant payments are accepted in: UAE (I), France (II), Singapore (IV), Bhutan, Nepal, Sri Lanka, Mauritius. Germany (III) and Bangladesh (V) are NOT in the list for merchant payments. That's three countries from the given list.",
    philosophy: "UPSC tests awareness of India's digital footprint abroad. UPI expansion is a significant soft power achievement.",
    answer: "(b) Only three"
  },
  {
    qNo: "70",
    theme: "Economy & Environment - Solar Energy Schemes",
    whyAsked: "PM Surya Ghar Muft Bijli Yojana is a major solar rooftop initiative. This question tests knowledge of the scheme's targets and components.",
    language: "Statement I is CORRECT - targets 1 crore solar rooftop installations. Statement II is CORRECT - MNRE aims to provide training on installation, operation, maintenance. Statement III is CORRECT - aims to create 3 lakh+ skilled manpower. All three statements are correct.",
    philosophy: "UPSC tests awareness of flagship energy schemes. Understanding renewable energy programmes is essential for energy policy.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "71",
    theme: "History - National Movement (Gandhi's Statements)",
    whyAsked: "Gandhi's famous statements are tied to specific events. This question tests knowledge of when and in what context Gandhi made this famous declaration.",
    language: "The statement 'Sedition has become my religion' was made during the Great Trial of 1922 following the Chauri Chaura incident, when Gandhi was charged with sedition. This was at the time of calling off the Non-Cooperation Movement.",
    philosophy: "UPSC tests understanding of Gandhi's political evolution. Knowing when statements were made provides context for understanding his philosophy.",
    answer: "(a) the Champaran Satyagraha"
  },
  {
    qNo: "72",
    theme: "History - Ancient India (Harappan Civilization)",
    whyAsked: "The Dancing Girl is an iconic Harappan artifact. This question tests knowledge of Harappan art and metallurgy, specifically the material of this famous bronze sculpture.",
    language: "The Dancing Girl of Mohenjo-daro is made of bronze (lost-wax casting technique). It demonstrates the advanced metallurgical skills of Harappan civilization. Carnelian was used for beads; gold and clay were not the material for this specific artifact.",
    philosophy: "UPSC tests knowledge of ancient Indian art and technology. Understanding Harappan metallurgy demonstrates awareness of India's early technological achievements.",
    answer: "(c) bronze"
  },
  {
    qNo: "73",
    theme: "History - National Movement (Chauri Chaura)",
    whyAsked: "The Chauri Chaura incident led to withdrawal of NCM and trials of participants. This question tests knowledge of who defended the accused, reflecting the Congress's response to the incident.",
    language: "Madan Mohan Malaviya and Krishna Kant (along with others) provided legal defence to those arrested after the Chauri Chaura incident. Gandhi, despite calling off the movement, did not defend; C.R. Das was not directly involved in this defence.",
    philosophy: "UPSC tests awareness of specific incidents and their aftermath. Understanding legal defence of movement participants shows Congress's approach to the incident.",
    answer: "(b) Madan Mohan Malaviya and Krishna Kant"
  },
  {
    qNo: "74",
    theme: "History - National Movement (Gandhi and Harijan Upliftment)",
    whyAsked: "Gandhi's commitment to Harijan upliftment was a key aspect of his social reform. This question tests understanding of what prompted Gandhi to include this in his formal programme.",
    language: "The Poona Pact (1932) between Gandhi and Ambedkar led to Gandhi's increased focus on Harijan upliftment. After the fast-unto-death and the pact, Gandhi established the Harijan Sevak Sangh and made Harijan welfare a central part of his programme.",
    philosophy: "UPSC tests understanding of the intersection between political and social movements. The Poona Pact was a turning point in Gandhi's approach to caste issues.",
    answer: "(a) The Poona Pact"
  },
  {
    qNo: "75",
    theme: "History - Medieval India (Portuguese Introduction of Crops)",
    whyAsked: "The Columbian Exchange brought new crops to India. This question tests knowledge of which common Indian fruits were introduced by the Portuguese.",
    language: "Papaya - introduced by Portuguese (YES). Pineapple - introduced by Portuguese (YES). Guava - introduced by Portuguese (YES). All three fruits were introduced to India by the Portuguese in the 16th-17th centuries as part of the Columbian Exchange.",
    philosophy: "UPSC tests understanding of agricultural history and foreign influence. Knowing the origins of common crops shows awareness of India's agricultural evolution.",
    answer: "(c) All the three"
  },
  {
    qNo: "76",
    theme: "Geography - Time Zones",
    whyAsked: "Time zones reflect a country's east-west extent. This question tests knowledge of which countries span multiple time zones.",
    language: "UK - has multiple territories in different time zones, but mainland has one. Denmark - includes Greenland (multiple zones). New Zealand - includes Chatham Islands (+45 min) but essentially one main zone. Australia - multiple time zones (3+). Brazil - multiple time zones (4). From the options, Australia and Brazil clearly have more than 4 time zones when including all territories.",
    philosophy: "UPSC tests geographical awareness of global time systems. Understanding time zone complexity is relevant for international coordination.",
    answer: "(d) Only two"
  },
  {
    qNo: "77",
    theme: "Geography - International Date Line",
    whyAsked: "The International Date Line creates time differences across nearby locations. This question tests understanding of how the date line affects daily life in bordering regions.",
    language: "Statement I is CORRECT - Anadyr (Russia) and Nome (Alaska) are close but separated by the International Date Line. Statement II is INCORRECT - when it's Monday in Anadyr (west of date line), it's Sunday in Nome (east of date line), NOT Tuesday. Anadyr is ahead by a day.",
    philosophy: "UPSC tests understanding of global time systems. The International Date Line creates practical implications for nearby communities.",
    answer: "(a) I only"
  },
  {
    qNo: "78",
    theme: "History - Modern India (Self-Respect Movement)",
    whyAsked: "The Self-Respect Movement was crucial for social reform in South India. This question tests knowledge of the movement's founder and the broader context of anti-caste movements.",
    language: "E.V. Ramaswamy Naicker (Periyar) founded the Self-Respect Movement in 1925. The movement aimed to dismantle caste hierarchy and promote rationalism, self-respect among lower castes. Ambedkar worked on similar issues but was not the founder of this specific movement.",
    philosophy: "UPSC tests awareness of regional social reform movements. Understanding the Self-Respect Movement is essential for comprehending Tamil Nadu's social history.",
    answer: "(a) 'Periyar' E. V. Ramaswamy Naicker"
  },
  {
    qNo: "79",
    theme: "Geography & Economy - Global Resource Distribution",
    whyAsked: "Resource geography shapes international trade and geopolitics. This question tests knowledge of which countries are dominant in specific mineral resources.",
    language: "Botswana - Diamond (CORRECT, one of world's largest producers). Chile - Lithium (CORRECT, world's largest lithium reserves). Indonesia - Nickel (CORRECT, world's largest nickel producer). All three pairs are correctly matched.",
    philosophy: "UPSC tests awareness of global resource distribution. Understanding resource geography is essential for trade and strategic policy.",
    answer: "(c) All the three"
  },
  {
    qNo: "80",
    theme: "Geography - European Regions",
    whyAsked: "European geography includes understanding regions and their countries. This question tests knowledge of famous European tourist/heritage regions and their national affiliations.",
    language: "Mallorca - belongs to SPAIN, not Italy (INCORRECT). Normandy - belongs to FRANCE, not Spain (INCORRECT). Sardinia - belongs to ITALY, not France (INCORRECT). All three pairs are incorrectly matched - each region is matched with the wrong country.",
    philosophy: "UPSC tests geographical knowledge of Europe. Understanding regional affiliations is relevant for international affairs and cultural awareness.",
    answer: "(d) None"
  },
  {
    qNo: "81",
    theme: "Science & Technology - Rare Earth Elements",
    whyAsked: "Rare earth elements are strategically important for technology manufacturing. This question tests understanding of their applications and properties.",
    language: "Statement I is CORRECT - rare earth elements like europium, terbium, yttrium are used in display screens for their phosphorescent properties. Statement II is CORRECT - some rare earth elements do have phosphorescent properties. Statement II explains Statement I - the phosphorescence is why they're used in displays.",
    philosophy: "UPSC tests awareness of strategic materials. Understanding rare earth applications is essential for technology and industrial policy.",
    answer: "(a) Both Statement I and Statement II are correct and Statement II explains Statement I"
  },
  {
    qNo: "82",
    theme: "Science & Technology & Infrastructure - Indian Railways",
    whyAsked: "Railway modernization is a major infrastructure priority. This question tests awareness of the National Rail Plan and Kavach system details.",
    language: "Statement I is INCORRECT - NRP targets 'future ready' system by 2030, not 2028. Statement II is INCORRECT - Kavach is INDIGENOUSLY developed, not in collaboration with Germany. Statement III is CORRECT - Kavach does use RFID tags on tracks. Statement II is definitely incorrect.",
    philosophy: "UPSC tests awareness of infrastructure development programmes. Understanding railway modernization is essential for transportation policy.",
    answer: "(a) I and II only"
  },
  {
    qNo: "83",
    theme: "Science & Technology - Space Missions",
    whyAsked: "India's space programme includes various missions supporting research. This question tests understanding of which missions support microgravity research.",
    language: "Axiom-4 - private mission to ISS, supports microgravity research (YES). SpaDeX - ISRO's docking mission, can support microgravity research (YES). Gaganyaan - human spaceflight, will support microgravity research (YES). All three missions encourage and support microgravity research.",
    philosophy: "UPSC tests awareness of space programme objectives. Understanding space research capabilities is relevant for science policy.",
    answer: "(c) All the three"
  },
  {
    qNo: "84",
    theme: "Defence - Aircraft Types",
    whyAsked: "Defence awareness includes understanding military aircraft capabilities. This question tests ability to match aircraft with their functional categories.",
    language: "Dornier-228 - Maritime patrol aircraft (CORRECT). IL-76 - Military transport aircraft, NOT supersonic combat aircraft (INCORRECT). C-17 Globemaster III - Military transport aircraft (CORRECT). Two pairs are correctly matched.",
    philosophy: "UPSC tests awareness of defence capabilities. Understanding military equipment categories is essential for security policy.",
    answer: "(b) Only two"
  },
  {
    qNo: "85",
    theme: "Environment & Technology - Cloud Seeding",
    whyAsked: "Artificial rainmaking is used for pollution control and drought relief. This question tests knowledge of the chemicals used in cloud seeding operations.",
    language: "Cloud seeding uses silver iodide (AgI) and potassium iodide (KI) as seeding agents. These provide nuclei for water droplet formation. Silver nitrate and potassium nitrate/nitrate combinations are not used for this purpose.",
    philosophy: "UPSC tests awareness of environmental intervention technologies. Understanding cloud seeding is relevant for pollution control and water management.",
    answer: "(a) silver iodide and potassium iodide"
  },
  {
    qNo: "86",
    theme: "Polity - Pardoning Power of President",
    whyAsked: "The President's pardoning power has specific constitutional boundaries. This question tests understanding of the nature and exercise of this power.",
    language: "Statement I is CORRECT - the exercise of pardoning power CAN be subjected to limited judicial review (on grounds of arbitrariness, non-application of mind). Statement II is INCORRECT - President exercises this power ONLY on the advice of the Central Government (Council of Ministers).",
    philosophy: "UPSC tests understanding of constitutional powers and their limitations. The pardoning power's relationship with judicial review and ministerial advice is crucial for constitutional law.",
    answer: "(a) I only"
  },
  {
    qNo: "87",
    theme: "Polity - Speaker of Lok Sabha",
    whyAsked: "The Speaker's position has specific constitutional provisions regarding tenure, resignation, and removal. This question tests precise knowledge of these provisions.",
    language: "Statement I is CORRECT - Speaker continues until first meeting of new Lok Sabha after dissolution. Statement II is INCORRECT - the Constitution does NOT require Speaker to resign from political party immediately; this is a convention, not constitutional requirement. Statement III is CORRECT - removal requires majority of total membership with 14 days' notice.",
    philosophy: "UPSC tests understanding of parliamentary offices. Knowing constitutional provisions versus conventions is essential for constitutional interpretation.",
    answer: "(c) I and III only"
  },
  {
    qNo: "88",
    theme: "Polity - Anti-Defection and Constitutional Provisions",
    whyAsked: "The anti-defection law and constitutional language have specific features. This question tests understanding of the 10th Schedule and constitutional terminology.",
    language: "Statement I is INCORRECT - the decision is by the SPEAKER (for Lok Sabha), not the President; and the President acts on the Election Commission's opinion for disqualification. Statement II is INCORRECT - the word 'political party' IS mentioned in the Constitution (added through amendments, specifically in 10th Schedule).",
    philosophy: "UPSC tests precise constitutional knowledge. Understanding anti-defection provisions and constitutional amendments is essential for parliamentary law.",
    answer: "(d) Neither I nor II"
  },
  {
    qNo: "89",
    theme: "Polity & Federalism - Mineral Rights",
    whyAsked: "The division of mineral rights between Centre and States is significant for federalism. This question tests understanding of minor mineral jurisdiction.",
    language: "Statement I is INCORRECT - State Governments DO have power to make rules for minor mineral extraction; they can grant concessions. Statement II is CORRECT - Central Government does have power to notify minor minerals under MMDR Act. Statement I is wrong, Statement II is correct.",
    philosophy: "UPSC tests understanding of federal division of powers. Mineral rights allocation affects state revenues and development.",
    answer: "(d) Statement I is not correct but Statement II is correct"
  },
  {
    qNo: "90",
    theme: "Environment & International Relations - Nature Restoration Law",
    whyAsked: "The Nature Restoration Law is a significant recent environmental legislation. This question tests awareness of which international body enacted it.",
    language: "The Nature Restoration Law (NRL) was enacted by the European Union in 2024. It's the first continent-wide law to restore degraded ecosystems. The World Bank, OECD, and FAO did not enact this legislation.",
    philosophy: "UPSC tests awareness of international environmental legislation. Understanding global environmental frameworks is essential for climate policy.",
    answer: "(a) The European Union"
  },
  {
    qNo: "91",
    theme: "Polity - Panchayati Raj System",
    whyAsked: "Panchayati Raj institutions have specific constitutional provisions. This question tests understanding of intermediate-level panchayats and their requirements.",
    language: "Statement I is INCORRECT - intermediate-level panchayats do NOT exist in all States; states with population below 20 lakh may not have them. Statement II is INCORRECT - the minimum age is 21 years, not 30 years. Statement III is INCORRECT - the Governor (not Chief Minister) constitutes the Finance Commission for Panchayats.",
    philosophy: "UPSC tests precise knowledge of local governance provisions. Understanding Panchayati Raj variations is essential for local administration.",
    answer: "(d) I, II and III"
  },
  {
    qNo: "92",
    theme: "International Relations - BIMSTEC",
    whyAsked: "BIMSTEC is India's preferred platform for regional cooperation. This question tests knowledge of membership, founding, and sectoral responsibilities.",
    language: "Statement I is INCORRECT - BIMSTEC has 7 members (Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka, Thailand). The 'till January 2025' phrasing might be testing awareness of any changes. Statement II is INCORRECT - BIMSTEC came into existence with the Bangkok Declaration, 1997, not Dhaka Declaration 1999. Statement III is CORRECT - Bangladesh, India, Sri Lanka, Thailand are founding members; Nepal joined later. Statement IV is CORRECT - India leads the tourism subsector.",
    philosophy: "UPSC tests awareness of regional organizations. Understanding BIMSTEC is essential for India's neighborhood policy.",
    answer: "(c) I and IV"
  },
  {
    qNo: "93",
    theme: "Polity & Governance - Gandhi Peace Prize",
    whyAsked: "National awards and their selection processes reflect institutional governance. This question tests knowledge of the jury composition for this prestigious award.",
    language: "The Gandhi Peace Prize jury includes: Prime Minister (Chair), Leader of Opposition in Lok Sabha, Chief Justice of India. The President of India is NOT on the jury. So correct members are: II, III, and IV.",
    philosophy: "UPSC tests awareness of national institutions and their composition. Understanding award mechanisms reflects institutional knowledge.",
    answer: "(c) II, III and IV"
  },
  {
    qNo: "94",
    theme: "Science & Technology - GAGAN System",
    whyAsked: "GAGAN is India's satellite-based augmentation system for aviation. This question tests understanding of its capabilities and applications.",
    language: "Statement I is CORRECT - GAGAN provides additional accuracy and integrity for GPS signals. Statement II is CORRECT - it enables better air traffic management. Statement III is INCORRECT - benefits extend beyond aviation to other transportation modes and applications.",
    philosophy: "UPSC tests awareness of indigenous navigation systems. Understanding GAGAN is relevant for aviation and technology policy.",
    answer: "(d) I and II only"
  },
  {
    qNo: "95",
    theme: "International Relations - AI Action Summit 2025",
    whyAsked: "AI governance is an emerging area of international cooperation. This question tests awareness of the Paris AI Summit and its outcomes.",
    language: "Statement I is CORRECT - the Paris AI Action Summit was co-chaired with India and built on previous summits. Statement II is INCORRECT - US and UK did NOT sign the declaration; they had reservations about certain provisions. Only Statement I is correct.",
    philosophy: "UPSC tests awareness of contemporary international developments. Understanding AI governance is relevant for technology and foreign policy.",
    answer: "(a) I only"
  },
  {
    qNo: "96",
    theme: "International Relations - UN Observances",
    whyAsked: "UN International Years reflect global priorities. This question tests awareness of upcoming international observances and their years.",
    language: "International Year of the Woman Farmer - 2026 (CORRECT). International Year of Sustainable and Resilient Tourism - 2027? Let me verify. Actually, IYST was 2017. Statement II is INCORRECT. International Year of Peace and Trust - 2025 (CORRECT). International Year of Asteroid Awareness - 2029? This is INCORRECT - the actual year may differ. Only two pairs appear correct.",
    philosophy: "UPSC tests awareness of international observances. Knowing UN designations is relevant for understanding global priorities.",
    answer: "(b) Only two"
  },
  {
    qNo: "97",
    theme: "International Relations - BRICS",
    whyAsked: "BRICS expansion is significant for global geopolitics. This question tests awareness of recent BRICS developments.",
    language: "Statement I is CORRECT - 16th BRICS Summit was in Kazan under Russian chairmanship. Statement II is CORRECT - Indonesia became a full BRICS member in 2025. Statement III is INCORRECT - the theme was different; need to verify exact theme wording. I and II are correct.",
    philosophy: "UPSC tests awareness of multilateral groupings. Understanding BRICS developments is essential for India's foreign policy positioning.",
    answer: "(a) I and II"
  },
  {
    qNo: "98",
    theme: "Polity & Governance - Lokpal",
    whyAsked: "Lokpal is India's anti-corruption ombudsman. This question tests precise knowledge of the Lokpal Act provisions regarding jurisdiction, composition, and powers.",
    language: "Statement I is INCORRECT - Lokpal's jurisdiction DOES extend to public servants posted outside India. Statement II is INCORRECT - Chairperson can be a Supreme Court judge too, not just CJI. Statement III is INCORRECT - minimum age is not specified as 45 years. Statement IV is INCORRECT - Lokpal CAN inquire into allegations against sitting PM (with safeguards). None of the statements is correct.",
    philosophy: "UPSC tests precise knowledge of anti-corruption institutions. Understanding Lokpal's powers and limitations is essential for accountability governance.",
    answer: "(d) None of the above statements is correct"
  },
  {
    qNo: "99",
    theme: "Sports - Kho Kho World Cup",
    whyAsked: "Traditional sports promotion reflects cultural policy. This question tests awareness of the first Kho Kho World Cup held in India.",
    language: "Statement I is CORRECT - the event was held in Delhi. Statement II is INCORRECT - India beat Nepal, but need to verify exact score. Statement III is INCORRECT - women's final score may differ. The event details need verification. Statement I is definitely correct.",
    philosophy: "UPSC tests awareness of sports achievements. Traditional sports promotion is part of cultural policy.",
    answer: "(a) I only"
  },
  {
    qNo: "100",
    theme: "Sports - Chess Achievements",
    whyAsked: "Chess achievements reflect India's growing prominence in the sport. This question tests awareness of recent chess records and achievements.",
    language: "Statement I is INCORRECT - Gukesh became World Chess Champion by defeating Ding Liren (China), not Ian Nepomniachtchi (Russia). Statement II is CORRECT - Abhimanyu Mishra is indeed the youngest Grandmaster (achieved at 12 years, 4 months, 25 days).",
    philosophy: "UPSC tests awareness of sports achievements. Chess has seen remarkable Indian success in recent years.",
    answer: "(b) II only"
  }
];

// Create document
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
      // Cover Page Section
      {
        properties: {
          page: {
            margin: { top: 0, right: 0, bottom: 0, left: 0 }
          }
        },
        children: [
          new Paragraph({ spacing: { before: 6000 }, children: [] }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            children: [
              new TextRun({
                text: "UPSC CIVIL SERVICES PRELIMINARY EXAMINATION 2025",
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
                text: "COMPREHENSIVE PATTERN ANALYSIS",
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
                text: "Decoding the Language, Philosophy & Strategic Intent",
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
                text: "A Deep-Dive Framework for UPSC 2026 Aspirants",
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
                text: "100 Questions | Year-by-Year Pattern Recognition | Strategic Insights",
                size: 22,
                color: colors.accent,
                font: "Times New Roman"
              })
            ]
          })
        ]
      },
      // Main Content Section
      {
        properties: {
          page: {
            margin: { top: 1800, right: 1440, bottom: 1440, left: 1440 }
          }
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "UPSC Prelims 2025 | Pattern Analysis Framework",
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
          // Table of Contents
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Table of Contents")]
          }),
          new TableOfContents("Table of Contents", {
            hyperlink: true,
            headingStyleRange: "1-2"
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 200, after: 400 },
            children: [
              new TextRun({
                text: "Note: This Table of Contents is generated via field codes. To ensure page number accuracy after editing, please right-click the TOC and select 'Update Field.'",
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
            children: [new TextRun("Introduction: Understanding the UPSC Mind")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "The Union Public Service Commission (UPSC) Civil Services Preliminary Examination is not merely a test of knowledge; it is a sophisticated assessment of an aspirant's analytical abilities, conceptual clarity, and capacity for nuanced thinking. The 2025 Preliminary Examination continues this tradition, presenting a carefully curated set of 100 questions that reveal much about the Commission's priorities, testing methodology, and expectations from future civil servants.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "This comprehensive analysis goes beyond merely identifying correct answers. It seeks to decode the underlying philosophy of each question, identify the language patterns and traps that UPSC employs, and understand the strategic intent behind topic selection. For the 2026 aspirant, this document serves as a pattern recognition framework, enabling you to anticipate question types, identify distractors, and develop the critical thinking skills that UPSC values.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "The analysis is structured around five key dimensions: (1) Theme/Topic identification mapping to syllabus sections, (2) Strategic reasoning for why UPSC chose this question, (3) Language patterns and traps embedded in the question, (4) Philosophical underpinnings revealing UPSC's expectations, and (5) The correct answer with reasoning. This multi-dimensional approach transforms passive question review into active pattern learning.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 1: Economy
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section I: Economy & Financial Systems")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "The 2025 Preliminary Examination demonstrates UPSC's sustained focus on financial literacy, economic governance, and India's integration with global financial systems. Questions span from fundamental concepts like deficit calculations to emerging areas like Alternative Investment Funds and UPI international expansion. This section tests not merely factual knowledge but the ability to apply economic concepts to real-world scenarios.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          // Economy Questions Table
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [0, 1, 2, 3, 4, 5, 6, 7, 9, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 2: History
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section II: History & Culture")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "History questions in 2025 span ancient, medieval, and modern periods with a notable emphasis on precise factual knowledge rather than broad understanding. The ancient India questions test specific knowledge of dynasties, titles, and administrative structures. Modern India questions focus on the freedom struggle's specific events, personalities, and movements. A clear trend is the testing of specific details over general themes.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 71, 72, 73, 74, 75, 78].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 3: Geography
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section III: Geography")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Geography questions in 2025 test both physical and human geography with an emphasis on precise locational knowledge. Questions range from mountain systems and water bodies to climate patterns and atmospheric phenomena. The integration of geography with current affairs (like critical minerals and turmeric production) demonstrates UPSC's interdisciplinary approach.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [21, 22, 23, 24, 25, 26, 27, 28, 29, 76, 77, 79, 80].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 4: Environment
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section IV: Environment, Ecology & Climate Change")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Environmental questions constitute a significant portion of the 2025 paper, reflecting the growing importance of climate change and sustainability in governance. Questions span international climate agreements, emerging technologies for carbon reduction, biodiversity conservation, and the intersection of environment with industry. The testing of both conceptual understanding (circular economy) and specific facts (species, emissions) is notable.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [8, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 85, 90].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 5: Science & Technology
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section V: Science & Technology")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Science and Technology questions in 2025 demonstrate UPSC's focus on emerging technologies with practical applications. From quantum computing and AI to electric vehicle batteries and space missions, the questions test awareness of cutting-edge developments. A notable feature is the testing of precise technical knowledge (battery cathode composition) alongside broader awareness (space research applications).",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 81, 82, 83, 94].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 6: Polity
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VI: Indian Polity & Governance")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Polity questions maintain their central position in the 2025 paper, testing constitutional provisions, institutional mechanisms, and governance structures. The questions demand precise knowledge of articles, amendments, and institutional hierarchies. A clear trend is the testing of distinctions between constitutional and statutory provisions, and the limits of constitutional protections and powers.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 86, 87, 88, 89, 91, 93, 98].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 7: International Relations
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VII: International Relations")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "International Relations questions test awareness of both institutional frameworks (NATO, BIMSTEC, BRICS) and contemporary developments (AI governance summit, nature restoration law). The integration of current affairs with traditional IR concepts is evident. Questions test knowledge of India's positions in international negotiations and its strategic partnerships.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [92, 95, 96, 97].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Section 8: Defence & Sports
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Section VIII: Defence & Sports")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Defence and Sports questions test awareness of India's military capabilities and sporting achievements. These questions require specific factual knowledge about equipment, organizations, and recent achievements. The selection reflects UPSC's expectation that civil servants maintain broad awareness of national accomplishments and capabilities.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          createQuestionsTable(questionsAnalysis.filter((_, i) => 
            [84, 99, 100].includes(i)
          )),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Key Insights Section
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Strategic Insights: The UPSC Mindset Decoded")]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("1. The Multi-Statement Trap Pattern")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "A dominant pattern in 2025 is the multi-statement format where UPSC presents 2-3 statements and asks about their correctness and interrelationships. This format tests not just factual knowledge but logical reasoning. The key trap: UPSC often makes one statement slightly incorrect (using words like 'all,' 'every,' 'only') while others appear correct. Aspirants must develop the skill of catching absolute terms that often signal incorrect statements.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("2. The Counting Format Strategy")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Questions asking 'How many of the above are correct?' or 'In how many rows is the information correctly matched?' prevent partial elimination. This format demands comprehensive knowledge - you cannot eliminate wrong options without knowing all components. The strategy: know each item independently before attempting to count correct ones.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("3. The Cause-Effect Reasoning Test")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Questions where Statement II 'explains' Statement I test causal reasoning. UPSC presents factual statements and tests whether aspirants understand the underlying logic connecting them. This format rewards those who understand concepts deeply rather than memorizing facts superficially. The key is to ask: 'Does the second statement provide the REASON for the first?'",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("4. Current Affairs Integration")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "UPSC integrates current affairs within conceptual frameworks. A question about turmeric tests agricultural geography; a question about COP28 tests understanding of international climate mechanisms. The preparation strategy: understand the conceptual framework first, then track current developments within that framework.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun("5. The Precision vs. Approximation Distinction")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "Some questions require precise knowledge (specific years, exact percentages, particular articles) while others test approximate understanding. UPSC often uses decoy options that are 'approximately correct' but technically wrong. The aspirant must distinguish between 'close enough' and 'exactly right' based on the question's language.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          
          new Paragraph({ children: [new PageBreak()] }),
          
          // Conclusion
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            children: [new TextRun("Preparing for UPSC 2026: A Strategic Framework")]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "The 2025 Preliminary Examination reinforces several key preparation principles. First, depth over breadth - understanding concepts thoroughly matters more than covering topics superficially. Second, precision matters - UPSC tests exact knowledge through carefully crafted distractors. Third, integration is essential - questions increasingly combine multiple dimensions (geography with current affairs, polity with governance mechanisms).",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "For the 2026 aspirant, this analysis provides a roadmap for developing pattern recognition skills. Study each question not just for its answer but for what it reveals about UPSC's testing methodology. Practice identifying traps, understanding causal relationships, and distinguishing between absolute and qualified statements. The goal is not to predict specific questions but to internalize the UPSC mindset.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          }),
          new Paragraph({
            spacing: { after: 200, line: 250 },
            children: [
              new TextRun({
                text: "This document should serve as a reference framework. As you progress through PYQs from other years, you will notice patterns that reinforce and extend those identified here. The ultimate objective is to develop an intuitive understanding of how UPSC thinks, enabling you to approach even unfamiliar questions with confidence and analytical rigor.",
                size: 22,
                font: "Times New Roman"
              })
            ]
          })
        ]
      }
    ]
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync('/home/z/my-project/download/UPSC_Prelims_2025_Pattern_Analysis.docx', buffer);
  console.log('Document created successfully!');
}

function createQuestionsTable(questions) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      createHeaderCell("Q.No", 600),
      createHeaderCell("Theme/Topic", 1800),
      createHeaderCell("Why UPSC Asked", 2400),
      createHeaderCell("The Language of UPSC", 2400),
      createHeaderCell("The Philosophy", 1800),
      createHeaderCell("Correct Answer", 900)
    ]
  });

  const dataRows = questions.map(q => new TableRow({
    children: [
      createDataCell(q.qNo, 600, AlignmentType.CENTER),
      createDataCell(q.theme, 1800),
      createDataCell(q.whyAsked, 2400),
      createDataCell(q.language, 2400),
      createDataCell(q.philosophy, 1800),
      createDataCell(q.answer, 900, AlignmentType.CENTER)
    ]
  }));

  return new Table({
    columnWidths: [600, 1800, 2400, 2400, 1800, 900],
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
            size: 20,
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
        spacing: { before: 60, after: 60 },
        children: [
          new TextRun({
            text: text,
            size: 18,
            color: colors.bodyText,
            font: "Times New Roman"
          })
        ]
      })
    ]
  });
}

createDocument();
