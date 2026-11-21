// src/seed/faculties/fmgs/trm500.ts
import type { SeedCourse } from '../../types.js';

export const trm500Courses: SeedCourse[] = [
  {
    "code": "TRM 501",
    "title": "Maritime Transport & International Logistics",
    "level": 500,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the difference between Liner Shipping and Tramp Shipping in maritime freight operations.",
        "options": [],
        "correctAnswer": "Liner shipping operates container and general cargo vessels on fixed, published schedules along set port rotations, charging standardized freight tariffs published in carrier books (like an ocean bus service). Tramp shipping operates bulk carriers and tankers on customized charter contracts, following no fixed schedule or set route, carrying full ship-loads of dry or liquid bulk commodities (grain, oil, iron ore) wherever cargo owners charter them (like an ocean taxi).",
        "gradingPoints": [
          {
            "concept": "liner fixed published schedules set port rotations containerized cargo",
            "weight": 0.5,
            "aliases": [
              "liner shipping definition",
              "scheduled container services"
            ]
          },
          {
            "concept": "tramp chartered voyages on demand bulk cargo no fixed schedule",
            "weight": 0.5,
            "aliases": [
              "tramp shipping definition",
              "charter bulk operations"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the three primary types of Charter Parties in tramp shipping: Voyage Charter, Time Charter, and Bareboat (Demise) Charter.",
        "options": [],
        "correctAnswer": "In a Voyage Charter, the charterer hires the vessel for a single specific voyage between designated ports; the shipowner pays for fuel (bunkers), crew, and port fees. In a Time Charter, the charterer hires the vessel for a fixed time duration (e.g., 6 months); the owner provides ship and crew, while the charterer directs voyages and pays for fuel, port dues, and canal fees. In a Bareboat Charter, the charterer hires the vessel hull alone without crew or provisions, assuming total operational and financial control.",
        "gradingPoints": [
          {
            "concept": "voyage charter single trip owner pays fuel crew port fees",
            "weight": 0.35,
            "aliases": [
              "voyage charter contract",
              "single voyage terms"
            ]
          },
          {
            "concept": "time charter fixed duration charterer pays fuel port fees owner provides crew",
            "weight": 0.35,
            "aliases": [
              "time charter contract",
              "duration hire operational expenses"
            ]
          },
          {
            "concept": "bareboat demise charter ship hull alone charterer provides crew total control",
            "weight": 0.3,
            "aliases": [
              "bareboat charter demise",
              "bare hull hire without crew"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Container Terminal operations and the role of Ship-to-Shore (STS) Gantry Cranes and Automated Guided Vehicles (AGVs).",
        "options": [],
        "correctAnswer": "A modern container terminal manages the high-speed transfer of containers between ocean vessels and landside transport (rail and trucking). Ship-to-Shore (STS) gantry cranes straddle container vessels at berth to lift containers on and off vessel cell guides at rates exceeding 30 moves per hour. AGVs or terminal tractors transport containers between the berth apron and the automated container yard stacks, where Rubber-Tired Gantry (RTG) cranes stack and sort containers.",
        "gradingPoints": [
          {
            "concept": "terminal manages rapid transfer between ocean vessels and inland rail truck",
            "weight": 0.4,
            "aliases": [
              "container terminal role",
              "quayside to yard transfer"
            ]
          },
          {
            "concept": "sts gantry cranes lift from ship agvs transport to yard rtg stack containers",
            "weight": 0.6,
            "aliases": [
              "sts cranes agvs rtg stacks",
              "quayside crane and yard automation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Cabotage Law and explain the objectives of the Nigerian Cabotage Act (Coastal and Inland Shipping Act 2003).",
        "options": [],
        "correctAnswer": "Cabotage law restricts the domestic coastal trade and shipping within a nation territorial waters to vessels registered, built, owned, and crewed by citizens of that nation. The Nigerian Coastal and Inland Shipping (Cabotage) Act 2003 aims to restrict domestic coastal shipping to Nigerian-flagged vessels built in Nigeria, owned by Nigerian citizens, and crewed by Nigerian seafarers, promoting domestic indigenous fleet ownership and maritime employment.",
        "gradingPoints": [
          {
            "concept": "restricts domestic coastal trade to nationally owned crewed registered vessels",
            "weight": 0.5,
            "aliases": [
              "cabotage law definition",
              "coastal shipping restrictions"
            ]
          },
          {
            "concept": "nigerian act four pillars built owned registered crewed by nigerians",
            "weight": 0.5,
            "aliases": [
              "nigerian cabotage act 2003",
              "indigenous maritime capacity development"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Maritime Conventions governed by IMO: SOLAS, MARPOL, and STCW.",
        "options": [],
        "correctAnswer": "The International Maritime Organization (IMO) governs international maritime safety: 1. SOLAS (Safety of Life at Sea: mandates ship construction standards, fire safety, lifesaving equipment, and emergency communications); 2. MARPOL (International Convention for the Prevention of Pollution from Ships: regulates discharge of oil, noxious chemicals, sewage, garbage, and atmospheric emissions); and 3. STCW (Standards of Training, Certification and Watchkeeping: sets qualification benchmarks for seafarers).",
        "gradingPoints": [
          {
            "concept": "solas safety of life at sea vessel construction lifesaving emergency equipment",
            "weight": 0.35,
            "aliases": [
              "solas convention",
              "shipboard safety and construction"
            ]
          },
          {
            "concept": "marpol prevention of maritime pollution oil sewage garbage emissions",
            "weight": 0.35,
            "aliases": [
              "marpol convention",
              "marine environmental protection"
            ]
          },
          {
            "concept": "stcw standards of training certification watchkeeping seafarer competency",
            "weight": 0.3,
            "aliases": [
              "stcw convention",
              "seafarer training and certification"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Flag of Convenience (Open Registry) shipping versus National (Closed) Registry.",
        "options": [],
        "correctAnswer": "A National Registry requires vessels to be owned by domestic citizens and crewed by national sailors, strictly subject to national labor and tax laws. A Flag of Convenience (FOC) or Open Registry (e.g., Panama, Liberia, Marshall Islands) registers ships owned by foreign shipowners with minimal residency requirements, offering low corporate taxes, light regulatory inspections, and freedom to hire inexpensive multinational crews.",
        "gradingPoints": [
          {
            "concept": "national closed registry strict ownership domestic labor and tax enforcement",
            "weight": 0.5,
            "aliases": [
              "national registry",
              "closed flag state rules"
            ]
          },
          {
            "concept": "flag of convenience open registry low taxes foreign ownership flexible multinational crew",
            "weight": 0.5,
            "aliases": [
              "foc open registry",
              "panama liberia tax and crew benefits"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the ISPS Code (International Ship and Port Facility Security Code) and its three security levels.",
        "options": [],
        "correctAnswer": "The ISPS Code is a comprehensive mandatory maritime security framework established under SOLAS Chapter XI-2 to detect and deter maritime terrorism, piracy, and smuggling. It defines three security levels: Security Level 1 (Normal: minimum protective security measures maintained at all times); Security Level 2 (Heightened: additional protective measures implemented during heightened risk of incident); and Security Level 3 (Exceptional: specific protective measures for the duration when an incident is probable or imminent).",
        "gradingPoints": [
          {
            "concept": "mandatory framework under solas detecting deterring terrorism piracy smuggling",
            "weight": 0.4,
            "aliases": [
              "isps code purpose",
              "maritime security governance"
            ]
          },
          {
            "concept": "security level 1 normal level 2 heightened level 3 exceptional imminent",
            "weight": 0.6,
            "aliases": [
              "three isps security levels",
              "normal heightened exceptional levels"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Port Congestion, its economic causes in developing nations, and how Inland Dry Ports (ICDs) alleviate it.",
        "options": [],
        "correctAnswer": "Port congestion occurs when vessel arrivals exceed berth throughput, causing ships to anchor offshore for weeks and incurring massive demurrage charges. In developing nations, causes include poor landside multimodal evacuation roads, manual customs inspection delays, and lack of port yard cranes. Inland Container Depots (ICDs) / Dry Ports alleviate congestion by acting as inland sea-ports, moving bonded containers immediately inland by rail for customs clearance away from congested coastal docks.",
        "gradingPoints": [
          {
            "concept": "causes vessel queues offshore demurrage inadequate roads manual customs yard bottlenecks",
            "weight": 0.5,
            "aliases": [
              "causes of port congestion",
              "berth delays and demurrage costs"
            ]
          },
          {
            "concept": "inland dry ports icds evacuate bonded cargo inland by rail clearing cargo off docks",
            "weight": 0.5,
            "aliases": [
              "inland container depots icd role",
              "decongesting seaports via dry ports"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is General Average in maritime law and marine insurance?",
        "options": [],
        "correctAnswer": "General Average is an ancient maritime law principle where all cargo owners and the shipowner proportionally share a voluntary sacrifice or extraordinary expenditure intentionally incurred to preserve the vessel and cargo from total loss during a maritime peril (e.g., jettisoning heavy containers overboard to refloat a stranded ship during a storm).",
        "gradingPoints": [
          {
            "concept": "proportional sharing of voluntary sacrifice or expense by all cargo and ship owners",
            "weight": 0.5,
            "aliases": [
              "general average definition",
              "shared sacrifice principle"
            ]
          },
          {
            "concept": "incurred intentionally to preserve vessel and remaining cargo from common peril",
            "weight": 0.5,
            "aliases": [
              "common peril preservation",
              "jettisoning cargo to save ship"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Decarbonization in maritime transport: IMO 2050 greenhouse gas targets and alternative marine fuels.",
        "options": [],
        "correctAnswer": "The IMO revised strategy mandates net-zero greenhouse gas emissions from international maritime shipping by or around 2050, with intermediate targets of 20-30% reduction by 2030 and 70-80% by 2040. Meeting these targets requires operational energy efficiency (wind-assisted propulsion, hull air lubrication) and transitioning from heavy fuel oil to zero/near-zero carbon alternative fuels: green methanol, green ammonia, liquefied natural gas (LNG as a transition fuel), and hydrogen fuel cells.",
        "gradingPoints": [
          {
            "concept": "imo revised strategy net zero ghg emissions by or around 2050",
            "weight": 0.4,
            "aliases": [
              "imo net zero 2050 target",
              "maritime decarbonization targets"
            ]
          },
          {
            "concept": "alternative fuels green methanol green ammonia lng hydrogen wind propulsion",
            "weight": 0.6,
            "aliases": [
              "alternative marine fuels",
              "methanol ammonia hydrogen wind assistance"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Maritime Transport & International Logistics (TRM 501), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Maritime Transport & International Logistics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Maritime Transport & International Logistics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Maritime Transport & International Logistics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Maritime Transport & International Logistics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Maritime Transport & International Logistics."
      },
      {
        "type": "cbt",
        "question": "At 500 level in TRM 501 (Maritime Transport & International Logistics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Maritime Transport & International Logistics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Maritime Transport & International Logistics (TRM 501)?",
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
    "code": "TRM 599",
    "title": "B.Sc. Final Year Project II",
    "level": 500,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Sc. Final Year Project (TRM 599), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing B.Sc. Final Year Project in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing B.Sc. Final Year Project in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in B.Sc. Final Year Project?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to B.Sc. Final Year Project."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to B.Sc. Final Year Project."
      },
      {
        "type": "cbt",
        "question": "At 500 level in TRM 599 (B.Sc. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in B.Sc. Final Year Project?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Sc. Final Year Project (TRM 599)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Sc. Final Year Project (TRM 599) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "B.Sc. Final Year Project is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in B.Sc. Final Year Project for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in B.Sc. Final Year Project integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Sc. Final Year Project (TRM 599) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern B.Sc. Final Year Project.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in B.Sc. Final Year Project guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting B.Sc. Final Year Project at the 500 level.",
        "options": [],
        "correctAnswer": "Recent advancements in B.Sc. Final Year Project leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in B.Sc. Final Year Project.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Sc. Final Year Project (TRM 599).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in B.Sc. Final Year Project.",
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
        "question": "Describe the role of interdisciplinary integration between B.Sc. Final Year Project and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich B.Sc. Final Year Project. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Sc. Final Year Project (TRM 599).",
        "options": [],
        "correctAnswer": "Rigorous academic research in B.Sc. Final Year Project mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
