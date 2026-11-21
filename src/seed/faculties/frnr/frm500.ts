// src/seed/faculties/frnr/frm500.ts
import type { SeedCourse } from '../../types.js';

export const frm500Courses: SeedCourse[] = [
  {
    "code": "FRM 501",
    "title": "Forest Policy, Law & Agroforestry Management",
    "level": 500,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Critique the National Forest Policy of Nigeria, focusing on issues of jurisdictional conflict between federal and state forestry services.",
        "options": [],
        "correctAnswer": "The Nigerian constitutional framework assigns exclusive ownership, control, and management of forest reserves to State Governments under the Land Use Act of 1978 and State Forestry Laws, while the Federal Ministry of Environment possesses policy formulation and international treaty compliance authority without direct territorial jurisdiction over reserves. This institutional dichotomy creates severe coordination gaps, inadequate enforcement of logging quotas, under-resourced state forestry departments, and widespread illegal logging across state borders.",
        "gradingPoints": [
          {
            "concept": "state ownership and management under Land Use Act vs federal policy authority",
            "weight": 0.5,
            "aliases": [
              "federal state dichotomy forestry Nigeria",
              "jurisdictional conflict state vs federal"
            ]
          },
          {
            "concept": "consequences enforcement gaps illegal logging underfunded state forestry departments",
            "weight": 0.5,
            "aliases": [
              "policy failures coordination gaps",
              "challenges facing Nigerian forest policy"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles and design criteria of Alley Cropping agroforestry systems.",
        "options": [],
        "correctAnswer": "Alley cropping involves planting arable food crops in alleyways between regularly spaced rows of nitrogen-fixing woody hedgerows (e.g., Leucaena leucocephala, Gliricidia sepium). Design criteria include: 1. Hedgerow spacing (typically 4-6 m alleys to accommodate animal or mechanical tillage); 2. Periodic pruning during cropping season to minimize light competition; 3. Mulching prunings on soil to add organic matter and nutrients; 4. Selecting hedgerow species with deep taproots to avoid root competition with shallow-rooted crops.",
        "gradingPoints": [
          {
            "concept": "planting annual crops between rows of nitrogen-fixing woody hedgerows",
            "weight": 0.4,
            "aliases": [
              "alley cropping definition",
              "hedgerow intercropping principles"
            ]
          },
          {
            "concept": "design criteria 4-6m spacing pruning for light competition deep root taproot selection",
            "weight": 0.6,
            "aliases": [
              "alley cropping management pruning and spacing",
              "hedgerow management criteria"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss the concept of Community-Based Forest Management (CBFM) and its role in sustainable forest conservation.",
        "options": [],
        "correctAnswer": "Community-Based Forest Management (CBFM) devolves forest governance, user rights, and conservation responsibilities to local forest-dwelling communities. By providing legal tenure, equitable benefit-sharing mechanisms from timber/NTFP harvests, and integrating indigenous ecological knowledge, CBFM transforms local inhabitants from perceived poachers or encroachers into active forest custodians, significantly lowering surveillance costs and curbing illegal deforestation.",
        "gradingPoints": [
          {
            "concept": "devolution of governance rights and responsibilities to local communities",
            "weight": 0.5,
            "aliases": [
              "CBFM definition devolution of tenure",
              "participatory community forest management"
            ]
          },
          {
            "concept": "benefit-sharing tenure security indigenous knowledge lower enforcement costs",
            "weight": 0.5,
            "aliases": [
              "incentives in community forestry",
              "benefits of community stewardship"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the international conventions governing forest conservation: CITES, CBD, and UNFCCC Paris Agreement.",
        "options": [],
        "correctAnswer": "1. CITES (Convention on International Trade in Endangered Species): regulates and bans cross-border commercial trade in endangered timber species (e.g., Pterocarpus erinaceus/Rosewood under Appendix II); 2. CBD (Convention on Biological Diversity): legally binds nations to conserve forest biodiversity, promote sustainable utilization, and ensure fair sharing of genetic resources (Nagoya Protocol); 3. UNFCCC Paris Agreement: enshrines forest carbon conservation and Article 5 (REDD+) as critical Nationally Determined Contributions (NDCs) for climate mitigation.",
        "gradingPoints": [
          {
            "concept": "CITES regulation and trade prohibition endangered timber species Appendices",
            "weight": 0.35,
            "aliases": [
              "CITES role timber protection",
              "trade ban on endangered species"
            ]
          },
          {
            "concept": "CBD biodiversity conservation sustainable use fair genetic resource sharing",
            "weight": 0.35,
            "aliases": [
              "CBD convention biodiversity objectives",
              "Nagoya protocol"
            ]
          },
          {
            "concept": "UNFCCC Paris Agreement Article 5 REDD+ NDCs climate mitigation",
            "weight": 0.3,
            "aliases": [
              "UNFCCC role forests climate change",
              "Paris agreement forest role"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe silvopastoral agroforestry systems and explain tree-fodder-livestock ecological interactions.",
        "options": [],
        "correctAnswer": "Silvopasture integrates multipurpose trees, forage grasses/legumes, and grazing livestock on the same land unit. Ecological interactions include: 1. Trees provide thermal shade, reducing heat stress and improving animal weight gain and milk yield; 2. Fodder trees (Acacia, Leucaena) supply high-protein dry season feed; 3. Livestock dung and urine recycle nutrients back to pasture and tree root zones; 4. Deep tree roots capture leaching nutrients and stabilize soils against hooved compaction.",
        "gradingPoints": [
          {
            "concept": "silvopasture definition deliberate integration of trees forage and grazing animals",
            "weight": 0.4,
            "aliases": [
              "silvopastoral system definition",
              "combining trees and livestock"
            ]
          },
          {
            "concept": "interactions thermal shade protein fodder dung nutrient recycling erosion control",
            "weight": 0.6,
            "aliases": [
              "ecological interactions in silvopasture",
              "tree-pasture-livestock benefits"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of Sustainable Forest Management (SFM) and forest certification systems (FSC and PEFC).",
        "options": [],
        "correctAnswer": "Sustainable Forest Management (SFM) ensures that forest resource stewardship meets current economic, social, and ecological demands without compromising future generation needs. Third-party certification systems—Forest Stewardship Council (FSC) and Programme for the Endorsement of Forest Certification (PEFC)—audit forest operations against principles including legal compliance, indigenous people rights, biodiversity preservation, and sustained yield. Certified products receive Chain-of-Custody (CoC) tracking to guarantee certified origin to green market consumers.",
        "gradingPoints": [
          {
            "concept": "SFM definition balancing economic social ecological demands sustainably",
            "weight": 0.5,
            "aliases": [
              "sustainable forest management principles",
              "SFM definition"
            ]
          },
          {
            "concept": "FSC PEFC third-party auditing Chain-of-Custody CoC certification",
            "weight": 0.5,
            "aliases": [
              "forest certification schemes",
              "FSC and PEFC Chain-of-Custody"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Examine the legal status of Forest Reserves, National Parks, and Game Reserves under Nigerian wildlife and forestry jurisprudence.",
        "options": [],
        "correctAnswer": "In Nigeria, Forest Reserves are gazetted and administered by State Forestry Laws, allowing regulated harvesting of timber under permit licenses; Game Reserves are state-designated primarily for wildlife preservation but may allow restricted access; National Parks (e.g., Kainji Lake, Old Oyo, Cross River) are established by Federal Enactment (National Park Service Act) and fall under exclusive federal jurisdiction with strict preservation status prohibiting logging, farming, mining, and human settlement.",
        "gradingPoints": [
          {
            "concept": "forest reserves state-gazetted extractive permits licensed logging",
            "weight": 0.4,
            "aliases": [
              "legal status forest reserves Nigeria",
              "state forestry administration"
            ]
          },
          {
            "concept": "national parks federal statutory enactment strict non-consumptive preservation",
            "weight": 0.6,
            "aliases": [
              "National Park Service Act",
              "federal exclusive jurisdiction national parks"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Homegarden (Chagga/tropical multi-strata) agroforestry systems and discuss their resilience to climatic and economic shocks.",
        "options": [],
        "correctAnswer": "Tropical homegardens are highly intensive, intimate multi-layered agroforestry systems located around homesteads mimicking natural tropical rainforest structure: top canopy (timber/fruit trees like Coconut, Breadfruit), mid-layer (coffee, banana, citrus), lower layer (cassava, vegetables, spices), and ground layer (tubers, poultry, small ruminants). High vertical stratification and biological diversity buffer against climatic extremes, ensure continuous year-round food security, and provide diversified household income streams.",
        "gradingPoints": [
          {
            "concept": "homegarden intimate multi-layered structure mimicking rainforest canopy layers",
            "weight": 0.5,
            "aliases": [
              "tropical homegarden structure",
              "multi-strata home gardens"
            ]
          },
          {
            "concept": "resilience microclimate buffering continuous food security diversified income",
            "weight": 0.5,
            "aliases": [
              "homegarden ecological economic resilience",
              "household food security year-round"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss the environmental crime of illegal logging in Nigeria and recommend effective legal and technological countermeasures.",
        "options": [],
        "correctAnswer": "Illegal logging drives habitat destruction, loss of government tax revenues, and armed insecurity in forest reserves. Root causes include corruption, porous borders, obsolete penal codes with minimal fines, and weak surveillance. Countermeasures include: 1. Reforming forestry statutes to impose severe criminal custodial sentences and asset forfeiture; 2. Deploying acoustic gunshot/chainsaw sensors and drone surveillance; 3. Implementing DNA/isotope wood fingerprinting to verify timber origin at export ports; 4. Empowering community forest wardens.",
        "gradingPoints": [
          {
            "concept": "drivers of illegal logging corruption porous borders archaic legal fines",
            "weight": 0.4,
            "aliases": [
              "illegal logging causes Nigeria",
              "challenges in combating timber theft"
            ]
          },
          {
            "concept": "countermeasures legal reforms drone/acoustic monitoring DNA wood tracing",
            "weight": 0.6,
            "aliases": [
              "solutions to illegal logging",
              "technological and legal remedies"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the role of Windbreaks and Shelterbelts in arresting desertification in the arid and semi-arid zones of Northern Nigeria.",
        "options": [],
        "correctAnswer": "Shelterbelts are multi-row linear plantations of trees and shrubs established perpendicular to prevailing desiccating winds (e.g., harmattan winds in Sudan/Sahel zones). A shelterbelt provides aerodynamic protection over a leeward distance equal to 20 to 30 times its height (20-30H). It dramatically reduces wind velocity, suppresses soil erosion and sand dune encroachment, reduces evapotranspiration rates in adjacent agricultural crops, and moderates microclimate temperatures.",
        "gradingPoints": [
          {
            "concept": "shelterbelts linear multi-row plantings perpendicular to prevailing winds",
            "weight": 0.4,
            "aliases": [
              "shelterbelt definition design",
              "windbreak planting orientation"
            ]
          },
          {
            "concept": "aerodynamic protection 20-30H leeward zone erosion control reduced evapotranspiration",
            "weight": 0.6,
            "aliases": [
              "shelterbelt mechanics and microclimate benefits",
              "desertification control mechanism"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Forest Policy, Law & Agroforestry Management (FRM 501), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Forest Policy, Law & Agroforestry Management in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Forest Policy, Law & Agroforestry Management in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Forest Policy, Law & Agroforestry Management?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Forest Policy, Law & Agroforestry Management."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Forest Policy, Law & Agroforestry Management."
      },
      {
        "type": "cbt",
        "question": "At 500 level in FRM 501 (Forest Policy, Law & Agroforestry Management), how is rigorous methodological evaluation typically performed?",
        "options": [
          "By applying validated discipline-standard analytical tools, formulas, and structural guidelines.",
          "By guessing parameters without experimental or mathematical justification.",
          "By relying solely on subjective informal discussions.",
          "By bypassing all quality control and peer-reviewed protocols."
        ],
        "correctAnswer": "By applying validated discipline-standard analytical tools, formulas, and structural guidelines."
      },
      {
        "type": "cbt",
        "question": "What is the significance of error control and validation in Forest Policy, Law & Agroforestry Management?",
        "options": [
          "It prevents researchers from publishing innovative discoveries.",
          "It is completely unnecessary in modern professional practice.",
          "It artificially inflates computational complexity without measurable benefit.",
          "It ensures reliability, repeatability, and consistency across theoretical and experimental applications."
        ],
        "correctAnswer": "It ensures reliability, repeatability, and consistency across theoretical and experimental applications."
      },
      {
        "type": "cbt",
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Forest Policy, Law & Agroforestry Management (FRM 501)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      }
    ]
  },
  {
    "code": "FRM 599",
    "title": "B.Tech. Final Year Project II",
    "level": 500,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Tech. Final Year Project (FRM 599), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing B.Tech. Final Year Project in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing B.Tech. Final Year Project in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in B.Tech. Final Year Project?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to B.Tech. Final Year Project."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to B.Tech. Final Year Project."
      },
      {
        "type": "cbt",
        "question": "At 500 level in FRM 599 (B.Tech. Final Year Project), how is rigorous methodological evaluation typically performed?",
        "options": [
          "By applying validated discipline-standard analytical tools, formulas, and structural guidelines.",
          "By guessing parameters without experimental or mathematical justification.",
          "By relying solely on subjective informal discussions.",
          "By bypassing all quality control and peer-reviewed protocols."
        ],
        "correctAnswer": "By applying validated discipline-standard analytical tools, formulas, and structural guidelines."
      },
      {
        "type": "cbt",
        "question": "What is the significance of error control and validation in B.Tech. Final Year Project?",
        "options": [
          "It prevents researchers from publishing innovative discoveries.",
          "It is completely unnecessary in modern professional practice.",
          "It artificially inflates computational complexity without measurable benefit.",
          "It ensures reliability, repeatability, and consistency across theoretical and experimental applications."
        ],
        "correctAnswer": "It ensures reliability, repeatability, and consistency across theoretical and experimental applications."
      },
      {
        "type": "cbt",
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Tech. Final Year Project (FRM 599)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of B.Tech. Final Year Project (FRM 599) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "B.Tech. Final Year Project is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
        "gradingPoints": [
          {
            "concept": "theoretical foundation and conceptual framework",
            "weight": 0.5,
            "aliases": [
              "theoretical basis",
              "core concepts",
              "foundational principles"
            ]
          },
          {
            "concept": "operational principles and standardized validation",
            "weight": 0.5,
            "aliases": [
              "operational methodology",
              "validation standards",
              "practical implementation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Analyze the critical methodologies and analytical tools utilized in B.Tech. Final Year Project for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in B.Tech. Final Year Project integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
        "gradingPoints": [
          {
            "concept": "quantitative modeling and empirical observation",
            "weight": 0.5,
            "aliases": [
              "analytical modeling",
              "structured methodology",
              "empirical tools"
            ]
          },
          {
            "concept": "optimization algorithms and performance benchmarking",
            "weight": 0.5,
            "aliases": [
              "performance evaluation",
              "system optimization",
              "solution reliability"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Tech. Final Year Project (FRM 599) and outline mitigation strategies.",
        "options": [],
        "correctAnswer": "Key challenges encompass system complexity, environmental or operational constraints, and ethical responsibilities. Effective mitigation strategies require adherence to professional codes of conduct, robust risk assessment, preventive error control, and continuous peer-reviewed auditing.",
        "gradingPoints": [
          {
            "concept": "operational challenges and ethical responsibilities",
            "weight": 0.5,
            "aliases": [
              "system constraints",
              "professional ethics",
              "safety considerations"
            ]
          },
          {
            "concept": "mitigation strategies and risk management",
            "weight": 0.5,
            "aliases": [
              "risk control",
              "preventive measures",
              "auditing standards"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern B.Tech. Final Year Project.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in B.Tech. Final Year Project guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
        "gradingPoints": [
          {
            "concept": "standardization and quality assurance frameworks",
            "weight": 0.5,
            "aliases": [
              "qa standards",
              "interoperability",
              "structural integrity"
            ]
          },
          {
            "concept": "regulatory compliance and statutory codes",
            "weight": 0.5,
            "aliases": [
              "statutory compliance",
              "national guidelines",
              "risk reduction"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting B.Tech. Final Year Project at the 500 level.",
        "options": [],
        "correctAnswer": "Recent advancements in B.Tech. Final Year Project leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
        "gradingPoints": [
          {
            "concept": "evolutionary advancements and digital integration",
            "weight": 0.5,
            "aliases": [
              "technological innovations",
              "computational modeling",
              "modern advancements"
            ]
          },
          {
            "concept": "data driven decision making and sustainable practices",
            "weight": 0.5,
            "aliases": [
              "precision enhancement",
              "scalability",
              "sustainability"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in B.Tech. Final Year Project.",
        "options": [],
        "correctAnswer": "A structured diagnostic framework involves: (1) Problem definition and baseline data acquisition, (2) Root cause identification using diagnostic tools, (3) Formulation of evidence-based corrective interventions, (4) Controlled execution, and (5) Post-implementation verification and documentation.",
        "gradingPoints": [
          {
            "concept": "problem definition and root cause identification",
            "weight": 0.5,
            "aliases": [
              "problem identification",
              "data acquisition",
              "root cause analysis"
            ]
          },
          {
            "concept": "corrective interventions and verification documentation",
            "weight": 0.5,
            "aliases": [
              "implementation of solutions",
              "post verification",
              "standard documentation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Tech. Final Year Project (FRM 599).",
        "options": [],
        "correctAnswer": "Model A focuses primarily on deterministic, classical approaches offering exact analytical solutions under controlled boundary conditions, whereas Model B incorporates stochastic, adaptive, or empirical elements accommodating real-world uncertainty and dynamic perturbations.",
        "gradingPoints": [
          {
            "concept": "deterministic classical model principles and boundaries",
            "weight": 0.5,
            "aliases": [
              "deterministic approach",
              "exact analytical solutions",
              "model a analysis"
            ]
          },
          {
            "concept": "stochastic adaptive model characteristics and uncertainty handling",
            "weight": 0.5,
            "aliases": [
              "stochastic paradigm",
              "adaptive modeling",
              "empirical elements"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in B.Tech. Final Year Project.",
        "options": [],
        "correctAnswer": "Performance evaluation relies on quantitative relationships governing rate of progress, efficiency ratios, variance metrics, and sensitivity coefficients. Mathematical formulations quantify throughput, resource consumption, and reliability margins under varying load conditions.",
        "gradingPoints": [
          {
            "concept": "efficiency ratios and variance metrics",
            "weight": 0.5,
            "aliases": [
              "quantitative formulations",
              "rate equations",
              "efficiency calculations"
            ]
          },
          {
            "concept": "reliability margins and sensitivity coefficients",
            "weight": 0.5,
            "aliases": [
              "sensitivity analysis",
              "performance metrics",
              "load evaluation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the role of interdisciplinary integration between B.Tech. Final Year Project and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich B.Tech. Final Year Project. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
        "gradingPoints": [
          {
            "concept": "cross disciplinary synthesis with computing and physical sciences",
            "weight": 0.5,
            "aliases": [
              "interdisciplinary integration",
              "cross pollination",
              "hybrid methodologies"
            ]
          },
          {
            "concept": "lifecycle assessment and multidimensional problem solving",
            "weight": 0.5,
            "aliases": [
              "lifecycle analysis",
              "societal problem solving",
              "robust architectures"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Tech. Final Year Project (FRM 599).",
        "options": [],
        "correctAnswer": "Rigorous academic research in B.Tech. Final Year Project mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
        "gradingPoints": [
          {
            "concept": "research problem formulation and methodological design",
            "weight": 0.5,
            "aliases": [
              "problem definition",
              "experimental design",
              "methodology"
            ]
          },
          {
            "concept": "statistical verification and defensible academic conclusions",
            "weight": 0.5,
            "aliases": [
              "data analysis",
              "statistical validation",
              "thesis conclusions"
            ]
          }
        ]
      }
    ]
  }
];
