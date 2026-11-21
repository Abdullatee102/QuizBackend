// src/seed/faculties/frnr/wem300.ts
import type { SeedCourse } from '../../types.js';

export const wem300Courses: SeedCourse[] = [
  {
    "code": "WEM 301",
    "title": "Protected Area Management & Wildlife Policies",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the IUCN Protected Area Management Categories (Categories I through VI) and their corresponding conservation objectives.",
        "options": [],
        "correctAnswer": "The IUCN recognizes 6 management categories: Category Ia (Strict Nature Reserve: strictly for scientific research); Category Ib (Wilderness Area: large unmodified areas preserving natural condition); Category II (National Park: ecosystem protection and spiritual, scientific, educational, and recreational opportunities); Category III (Natural Monument or Feature: protection of specific outstanding natural features); Category IV (Habitat/Species Management Area: conservation through active management intervention); Category V (Protected Landscape/Seascape: safeguarding areas shaped by harmonious human-nature interaction); Category VI (Protected Area with Sustainable Use of Natural Resources: conserving ecosystems while allowing non-industrial sustainable utilization).",
        "gradingPoints": [
          {
            "concept": "IUCN categories Ia Ib strict nature reserve wilderness category II national park",
            "weight": 0.5,
            "aliases": [
              "strict reserve wilderness national park",
              "categories I and II conservation focus"
            ]
          },
          {
            "concept": "categories III IV V VI natural monument habitat active intervention sustainable use",
            "weight": 0.5,
            "aliases": [
              "categories III to VI definitions",
              "species management landscape sustainable use"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe census and sampling techniques for wild animal populations: Line Transect distance sampling vs Camera Trapping.",
        "options": [],
        "correctAnswer": "Line Transect Distance Sampling involves observers walking pre-determined transect lines, recording sighted animals and their perpendicular distances from the transect line. A detection function g(y) is modeled to estimate the effective strip half-width (ESW) and calculate population density correcting for undetected animals. Camera Trapping uses passive infrared motion-sensor cameras arrayed on grids to monitor cryptic, nocturnal, or low-density wildlife (e.g., leopards, pangolins). Spatially Explicit Capture-Recapture (SECR) models individual encounter histories to estimate animal density and spatial movement without physical handling.",
        "gradingPoints": [
          {
            "concept": "line transect perpendicular distance detection function effective strip width density",
            "weight": 0.5,
            "aliases": [
              "distance sampling methodology",
              "line transect calculation detection function"
            ]
          },
          {
            "concept": "camera trapping motion sensor cryptic fauna SECR capture recapture",
            "weight": 0.5,
            "aliases": [
              "camera trap survey SECR",
              "infrared cameras density estimation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Analyze Human-Wildlife Conflict (HWC) in agricultural interface zones and propose effective mitigation strategies.",
        "options": [],
        "correctAnswer": "Human-Wildlife Conflict occurs when wildlife presence directly threatens human livelihoods, safety, or assets (crop raiding by elephants/primates, livestock predation by lions/hyenas, and human casualties), leading to retaliatory killings. Mitigation strategies comprise: 1. Physical and sensory barriers (chili-dung smoke fences, beehive fences, solar-powered electric fencing); 2. Early warning systems (acoustic alarms, community patrol watchtowers); 3. Habitat zonation and buffer land use planning; 4. Rapid compensation or insurance schemes for verifiable crop/livestock losses; 5. Community conservancies with direct revenue sharing.",
        "gradingPoints": [
          {
            "concept": "HWC drivers crop raiding livestock predation retaliatory killings",
            "weight": 0.4,
            "aliases": [
              "causes of human wildlife conflict",
              "crop raiding and carnivore predation"
            ]
          },
          {
            "concept": "mitigation barriers beehive chili electric fences insurance revenue sharing",
            "weight": 0.6,
            "aliases": [
              "HWC mitigation measures",
              "beehive fencing and conflict solutions"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of In-situ vs Ex-situ wildlife conservation and evaluate the role of Species Survival Plans (SSP).",
        "options": [],
        "correctAnswer": "In-situ conservation preserves endangered species in their natural habitats (National Parks, Biosphere Reserves, Sanctuaries), maintaining natural evolutionary processes and ecological relationships. Ex-situ conservation preserves species outside their native habitats (zoos, botanical gardens, cryopreservation seed banks, captive breeding centers) when wild populations face immediate extinction risks. Species Survival Plans (SSP) coordinate cooperative captive breeding programs across accredited zoological institutions using studbooks to maximize genetic diversity (avoiding inbreeding depression) for eventual reintroduction into restored natural habitats.",
        "gradingPoints": [
          {
            "concept": "in-situ natural habitat evolution vs ex-situ captive breeding zoos cryobanks",
            "weight": 0.5,
            "aliases": [
              "in-situ vs ex-situ conservation differences",
              "on-site vs off-site conservation"
            ]
          },
          {
            "concept": "Species Survival Plans studbooks genetic diversity pedigree reintroduction",
            "weight": 0.5,
            "aliases": [
              "SSP breeding studbook management",
              "preventing inbreeding captive populations"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Biosphere Reserve concept established by UNESCO Man and the Biosphere (MAB) Program.",
        "options": [],
        "correctAnswer": "A UNESCO Biosphere Reserve reconciles biodiversity conservation with sustainable socio-economic development through a zonation architecture: 1. Core Area: strictly protected ecosystem dedicated to long-term biodiversity preservation and monitoring with minimal human disruption; 2. Buffer Zone: surrounds or adjoins core areas, used for cooperative activities compatible with sound ecological practices (scientific research, environmental education, ecotourism); 3. Transition Area: outer zone where local communities, conservation agencies, and scientists collaborate to manage resources sustainably.",
        "gradingPoints": [
          {
            "concept": "core area strictly protected non-destructive monitoring research",
            "weight": 0.35,
            "aliases": [
              "core zone biosphere reserve",
              "strictly protected core"
            ]
          },
          {
            "concept": "buffer zone low-impact research education compatible ecotourism",
            "weight": 0.35,
            "aliases": [
              "buffer zone definition and activities",
              "ecological buffer"
            ]
          },
          {
            "concept": "transition area outer sustainable socioeconomic community development",
            "weight": 0.3,
            "aliases": [
              "transition zone sustainable livelihoods",
              "outer cooperative area"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the pathophysiology and wildlife reservoir dynamics of major zoonotic diseases: Anthrax, Rabies, and Ebola virus disease.",
        "options": [],
        "correctAnswer": "Zoonoses are infectious diseases transmissible between animals and humans. Anthrax (Bacillus anthracis) produces dormant spores in soil; grazing herbivores ingest spores causing severe septicemia; humans acquire cutaneous, gastrointestinal, or pulmonary anthrax from infected carcasses. Rabies (Lyssavirus) is maintained in wild carnivores and bats, transmitted via saliva bites, migrating through peripheral nerves to the central nervous system causing fatal acute encephalitis. Ebola virus utilizes fruit bats (Pteropodidae) and non-human primates as reservoirs, causing fatal hemorrhagic fever via spillover during bushmeat hunting and handling.",
        "gradingPoints": [
          {
            "concept": "Anthrax Bacillus anthracis soil spores herbivore septicemia carcass transmission",
            "weight": 0.35,
            "aliases": [
              "anthrax transmission and epidemiology",
              "Bacillus anthracis wildlife dynamics"
            ]
          },
          {
            "concept": "Rabies Lyssavirus bat carnivore reservoirs bite saliva neurotropism",
            "weight": 0.35,
            "aliases": [
              "rabies reservoir and pathology",
              "Lyssavirus transmission"
            ]
          },
          {
            "concept": "Ebola filovirus fruit bat reservoirs bushmeat spillover hemorrhagic fever",
            "weight": 0.3,
            "aliases": [
              "Ebola bat reservoirs bushmeat hunting",
              "zoonotic spillover Ebola"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Game Ranching vs Game Farming and examine the economic viability of wildlife commercialization in Africa.",
        "options": [],
        "correctAnswer": "Game Ranching is the extensive management of free-ranging multi-species wildlife herds on large, unfenced or fenced natural rangelands for sustainable meat harvesting, trophy hunting, and live animal sales. Game Farming is intensive husbandry of single or few selected wildlife species (e.g., ostrich, crocodile, cane rat) in small, fenced enclosures with supplemental feeding and veterinary care. Wildlife ranching often demonstrates higher ecological resilience in arid savannahs than cattle pastoralism due to diverse foraging niches, superior drought tolerance, and disease immunity.",
        "gradingPoints": [
          {
            "concept": "game ranching extensive natural rangelands multi-species free-ranging harvest",
            "weight": 0.5,
            "aliases": [
              "game ranching definition and features",
              "extensive wildlife ranching"
            ]
          },
          {
            "concept": "game farming intensive small enclosures artificial feed single-species husbandry",
            "weight": 0.5,
            "aliases": [
              "game farming intensive production",
              "crocodile ostrich cane rat farming"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the environmental impacts of safari tourism on wildlife behavior and describe carrying capacity management in parks.",
        "options": [],
        "correctAnswer": "Intensive safari tourism generates off-road vehicular soil compaction, dust pollution, habitat degradation, and behavioral stress in wildlife (e.g., predator hunting disruption, cheetah mother separation from cubs, habituation to human food leading to aggressive begging). Management interventions include: 1. Strict off-road driving prohibitions with hefty fines; 2. Limiting the number of vehicles allowed at a single animal sighting; 3. Seasonal trail rotation and resting zones; 4. Mandatory certified ranger escorts.",
        "gradingPoints": [
          {
            "concept": "safari impacts soil compaction dust off-road tracking behavioral stress hunting disruption",
            "weight": 0.5,
            "aliases": [
              "tourist impacts on wildlife behavior",
              "off-road vehicle damage in parks"
            ]
          },
          {
            "concept": "management vehicle sighting limits fines trail rotation designated tracks",
            "weight": 0.5,
            "aliases": [
              "safari carrying capacity management",
              "visitor regulation in game parks"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Evaluate the role of international hunting conventions and the IUCN Guiding Principles on Trophy Hunting.",
        "options": [],
        "correctAnswer": "Trophy hunting involves selective legal harvesting of designated individual wild animals (typically mature post-reproductive males) for sport trophies under strict quota allocations. Under IUCN guiding principles, trophy hunting can support conservation if it: 1. Operates on biologically sustainable quotas based on scientific censuses; 2. Re-invests substantial revenues into anti-poaching surveillance and protected area operational costs; 3. Generates tangible socioeconomic benefits for local communal conservancies; 4. Maintains transparent, corruption-free governance.",
        "gradingPoints": [
          {
            "concept": "sustainable quotas scientific censuses selective harvesting post-reproductive males",
            "weight": 0.5,
            "aliases": [
              "trophy hunting scientific quotas",
              "selective sport hunting criteria"
            ]
          },
          {
            "concept": "conservation financing anti-poaching community revenue sharing governance",
            "weight": 0.5,
            "aliases": [
              "economic revenue reinvestment in conservation",
              "IUCN principles on trophy hunting"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Analyze the institutional structure and law enforcement challenges of the National Park Service of Nigeria.",
        "options": [],
        "correctAnswer": "The Nigeria National Park Service (NNPS) operates under the Federal Ministry of Environment, headquartered in Abuja, administering seven national parks across ecological zones. Major operational challenges include: 1. Inadequate armed patrol rangers covering massive geographic territories; 2. Outgunned staff facing heavily armed trans-border poachers and illegal mining cartels; 3. Encroachment from pastoralist herdsmen during dry seasons; 4. Chronic underfunding for surveillance drones, off-road patrol vehicles, and field communication gear.",
        "gradingPoints": [
          {
            "concept": "institutional mandate NNPS Federal Ministry of Environment national parks",
            "weight": 0.4,
            "aliases": [
              "NNPS mandate and structure",
              "Nigeria National Park Service"
            ]
          },
          {
            "concept": "challenges arms deficiency pastoral encroachment underfunding vast territory",
            "weight": 0.6,
            "aliases": [
              "law enforcement challenges NNPS",
              "anti-poaching challenges in Nigerian parks"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Protected Area Management & Wildlife Policies (WEM 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Protected Area Management & Wildlife Policies in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Protected Area Management & Wildlife Policies in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Protected Area Management & Wildlife Policies?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Protected Area Management & Wildlife Policies."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Protected Area Management & Wildlife Policies."
      },
      {
        "type": "cbt",
        "question": "At 300 level in WEM 301 (Protected Area Management & Wildlife Policies), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Protected Area Management & Wildlife Policies?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Protected Area Management & Wildlife Policies (WEM 301)?",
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
    "code": "WEM 399",
    "title": "SIWES Practical Field Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Practical Field Training (WEM 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Practical Field Training in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Practical Field Training in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Practical Field Training?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Practical Field Training."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Practical Field Training."
      },
      {
        "type": "cbt",
        "question": "At 300 level in WEM 399 (SIWES Practical Field Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Practical Field Training?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Practical Field Training (WEM 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Practical Field Training (WEM 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Practical Field Training is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Practical Field Training for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Practical Field Training integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Practical Field Training (WEM 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Practical Field Training.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Practical Field Training guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Practical Field Training at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Practical Field Training leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Practical Field Training.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Practical Field Training (WEM 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Practical Field Training.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Practical Field Training and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Practical Field Training. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Practical Field Training (WEM 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Practical Field Training mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
