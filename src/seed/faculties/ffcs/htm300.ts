// src/seed/faculties/ffcs/htm300.ts
import type { SeedCourse } from '../../types.js';

export const htm300Courses: SeedCourse[] = [
  {
    "code": "HTM 301",
    "title": "Hotel Front Office & Accommodation Management",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the Guest Cycle in hotel front office management through its four distinct stages.",
        "options": [],
        "correctAnswer": "The Guest Cycle comprises four sequential stages: 1. Pre-Arrival (room reservation, processing special requests, securing credit card pre-authorization); 2. Arrival (greeting, registration, assigning rooms, key card issuance, establishing credit); 3. Occupancy (guest coordination, concierge service, billing room charges to folio, maintaining security); and 4. Departure (reconciling guest folios, settlement of account, collecting keys, arranging airport transfer, and initiating housekeeping turn-over).",
        "gradingPoints": [
          {
            "concept": "pre arrival arrival occupancy departure four stages",
            "weight": 0.6,
            "aliases": [
              "four guest cycle stages",
              "hotel guest cycle phases"
            ]
          },
          {
            "concept": "operational front office responsibilities across each stage from reservation to settlement",
            "weight": 0.4,
            "aliases": [
              "guest cycle operations",
              "reservation registration folio departure"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain key hotel operational metrics: Average Daily Rate (ADR), Occupancy Rate (OCC), and RevPAR, providing formulas.",
        "options": [],
        "correctAnswer": "Key hotel metrics are: 1. Occupancy Rate (OCC) = (Total Rooms Sold / Total Available Rooms) × 100; measures asset utilization. 2. Average Daily Rate (ADR) = Total Room Revenue / Total Rooms Sold; measures average price realized per occupied room. 3. Revenue Per Available Room (RevPAR) = Total Room Revenue / Total Available Rooms (or ADR × Occupancy Rate); provides the ultimate benchmark of operational and pricing performance.",
        "gradingPoints": [
          {
            "concept": "occupancy rate formula rooms sold over available rooms times 100",
            "weight": 0.3,
            "aliases": [
              "occupancy rate formula",
              "occ formula rooms sold available"
            ]
          },
          {
            "concept": "adr formula room revenue over rooms sold",
            "weight": 0.3,
            "aliases": [
              "adr formula",
              "average daily rate formula"
            ]
          },
          {
            "concept": "revpar formula room revenue over available rooms or adr times occupancy",
            "weight": 0.4,
            "aliases": [
              "revpar formula",
              "revenue per available room formula"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Night Audit function in hotel financial management.",
        "options": [],
        "correctAnswer": "The Night Audit is an operational accounting review conducted nightly by the front office team. Key functions include: auditing and reconciling all daily departmental financial transactions (restaurant, spa, room service postings against room folios); rolling the hotel business day forward; balancing guest ledgers and city ledgers; posting room and tax charges automatically; generating daily manager operating reports; and monitoring room status discrepancies between front office and housekeeping.",
        "gradingPoints": [
          {
            "concept": "nightly accounting review reconciling all departmental postings against guest folios",
            "weight": 0.5,
            "aliases": [
              "night audit definition",
              "reconciling daily transactions"
            ]
          },
          {
            "concept": "rolls business day balances ledgers posts room tax generates daily manager report",
            "weight": 0.5,
            "aliases": [
              "night audit functions",
              "rolling the day posting room charges"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Property Management Systems (PMS) and their core operational module integrations.",
        "options": [],
        "correctAnswer": "A Property Management System (PMS) is the centralized software application that manages all hotel operations. Core integrations include: Front Desk & Reservations module, Housekeeping room-status tracking, Point of Sale (POS) dining integrations, Central Reservation Systems (CRS) and Online Travel Agency (OTA) channel managers, Electronic Key Card encoders, and Back-Office Accounting ledgers.",
        "gradingPoints": [
          {
            "concept": "centralized software application managing comprehensive hotel operations",
            "weight": 0.4,
            "aliases": [
              "pms definition",
              "property management system"
            ]
          },
          {
            "concept": "reservations housekeeping pos channel manager keycards accounting modules",
            "weight": 0.6,
            "aliases": [
              "pms module integrations",
              "pos ota channel manager housekeeping integration"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Housekeeping Management room status codes and communication protocols with Front Desk.",
        "options": [],
        "correctAnswer": "Housekeeping and Front Desk communicate room status via standardized PMS codes: Clean & Inspected (ready for guest check-in), Clean & Vacant (cleaned but pending supervisor inspection), Dirty & Vacant (departed guest, awaiting cleaning), Occupied & Dirty (stay-over guest requiring daily service), Out of Order (OOO: room undergoing mechanical maintenance, removed from inventory). Room Status Discrepancies (e.g., front desk shows occupied while housekeeping shows vacant \"Sleeper\") are investigated immediately to prevent fraud.",
        "gradingPoints": [
          {
            "concept": "standard room status codes clean inspected dirty vacant occupied dirty ooo",
            "weight": 0.5,
            "aliases": [
              "room status codes",
              "housekeeping codes"
            ]
          },
          {
            "concept": "real time pms communication investigating status discrepancies sleeper skipper",
            "weight": 0.5,
            "aliases": [
              "status discrepancy reconciliation",
              "sleeper skipper room discrepancies"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Yield Management in hotel revenue optimization and strategies for high-demand versus low-demand periods.",
        "options": [],
        "correctAnswer": "Yield Management dynamically prices hotel rooms to maximize revenue based on anticipated demand and booking pace. During High-Demand periods (major conferences, festivals), hotels enforce Minimum Length of Stay (MLOS) restrictions, eliminate discounts, close lower-tier rate categories, and charge premium rates. During Low-Demand periods, hotels stimulate volume by packaging value-adds (free breakfast/spa vouchers), opening discounted OTA channels, and offering group corporate rates.",
        "gradingPoints": [
          {
            "concept": "dynamic pricing strategy maximizing revenue based on anticipated demand cycles",
            "weight": 0.4,
            "aliases": [
              "yield management hotel",
              "hotel revenue optimization"
            ]
          },
          {
            "concept": "high demand mlos premium rates restrict discounts low demand packages value adds ota discounts",
            "weight": 0.6,
            "aliases": [
              "high vs low demand tactics",
              "mlos vs value adding packages"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe hotel Overbooking strategies, calculating walk cost risks and no-show probabilities.",
        "options": [],
        "correctAnswer": "Overbooking is the deliberate practice of confirming reservations for more rooms than the hotel physical capacity to compensate for anticipated guest cancellations, early departures, and no-shows. The hotel calculates the optimal overbooking level by balancing the marginal revenue of selling an extra room against the marginal cost of \"Walking\" a guest (arranging alternative accommodation at competitor hotel, paid transportation, complimentary meal, and goodwill compensation).",
        "gradingPoints": [
          {
            "concept": "deliberate reservation of excess rooms to compensate for cancellations no shows",
            "weight": 0.5,
            "aliases": [
              "hotel overbooking definition",
              "hedging against no shows"
            ]
          },
          {
            "concept": "balances marginal room revenue against walk cost alternative hotel transit compensation",
            "weight": 0.5,
            "aliases": [
              "walking guest cost trade off",
              "calculating walking costs and compensation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Hotel Security protocols: Key Card encryption, Emergency Evacuation, and Asset Protection.",
        "options": [],
        "correctAnswer": "Hotel security encompasses guest safety and asset protection: RFID/smart keycards programmed with encrypted temporal timestamps that expire automatically at checkout, elevator access restricted by room keycard readers, closed-circuit television (CCTV) coverage of corridors and public perimeters, discrete emergency fire evacuation plans with illuminated exit signage, in-room digital electronic safes, and strict guest anonymity protocols prohibiting sharing room numbers verbally at check-in.",
        "gradingPoints": [
          {
            "concept": "encrypted rfid keycards expiring at checkout elevator access control",
            "weight": 0.4,
            "aliases": [
              "keycard access control",
              "rfid lock encryption"
            ]
          },
          {
            "concept": "cctv fire evacuation plans in room safes guest anonymity protection protocols",
            "weight": 0.6,
            "aliases": [
              "safety and evacuation measures",
              "in room safes and guest privacy"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Green Hotel initiatives and environmental sustainability certifications (e.g., LEED, Green Key).",
        "options": [],
        "correctAnswer": "Green hotel initiatives minimize environmental footprints through: linen and towel reuse programs that reduce laundry water and detergent consumption, motion-sensor LED lighting and keycard energy management systems, low-flow aerated showerheads and dual-flush toilets, comprehensive composting of kitchen food waste, elimination of single-use plastic toiletry bottles, and attaining independent green certifications (LEED for sustainable construction, Green Key for environmental management).",
        "gradingPoints": [
          {
            "concept": "practices reducing environmental footprint water energy waste consumption",
            "weight": 0.4,
            "aliases": [
              "green hotel definition",
              "sustainable hotel initiatives"
            ]
          },
          {
            "concept": "linen reuse energy keycards low flow plumbing composting leed green key certification",
            "weight": 0.6,
            "aliases": [
              "specific green practices",
              "leed certification linen reuse waste reduction"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Service Recovery in hospitality management: the Service Recovery Paradox and the LAST model.",
        "options": [],
        "correctAnswer": "The Service Recovery Paradox describes the situation where a customer who experiences a service failure, but has it resolved exceptionally well by staff, ends up with higher brand loyalty than a customer who experienced zero failures. The LAST model guides frontline recovery: Listen (actively listening to guest complaint without interruption), Apologize (sincerely acknowledging frustration), Solve (offering immediate corrective action or compensatory upgrade), and Thank (thanking guest for bringing issue to light).",
        "gradingPoints": [
          {
            "concept": "service recovery paradox exceptional resolution creates higher loyalty than zero failure",
            "weight": 0.5,
            "aliases": [
              "service recovery paradox definition",
              "higher loyalty after successful resolution"
            ]
          },
          {
            "concept": "last model listen apologize solve thank framework",
            "weight": 0.5,
            "aliases": [
              "last recovery framework",
              "listen apologize solve thank"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Hotel Front Office & Accommodation Management (HTM 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Hotel Front Office & Accommodation Management in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Hotel Front Office & Accommodation Management in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Hotel Front Office & Accommodation Management?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Hotel Front Office & Accommodation Management."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Hotel Front Office & Accommodation Management."
      },
      {
        "type": "cbt",
        "question": "At 300 level in HTM 301 (Hotel Front Office & Accommodation Management), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Hotel Front Office & Accommodation Management?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Hotel Front Office & Accommodation Management (HTM 301)?",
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
    "code": "HTM 399",
    "title": "SIWES Industrial Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Industrial Training (HTM 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Industrial Training in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Industrial Training in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Industrial Training?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Industrial Training."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Industrial Training."
      },
      {
        "type": "cbt",
        "question": "At 300 level in HTM 399 (SIWES Industrial Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Industrial Training?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Industrial Training (HTM 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Industrial Training (HTM 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Industrial Training is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Industrial Training for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Industrial Training integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Industrial Training (HTM 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Industrial Training.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Industrial Training guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Industrial Training at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Industrial Training leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Industrial Training.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Industrial Training (HTM 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Industrial Training.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Industrial Training and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Industrial Training. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Industrial Training (HTM 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Industrial Training mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
