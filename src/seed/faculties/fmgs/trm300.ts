// src/seed/faculties/fmgs/trm300.ts
import type { SeedCourse } from '../../types.js';

export const trm300Courses: SeedCourse[] = [
  {
    "code": "TRM 301",
    "title": "Transport Economics & Infrastructure Planning",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the concept of Transport Demand as a Derived Demand and discuss factors determining demand elasticity.",
        "options": [],
        "correctAnswer": "Transport demand is a derived demand because passenger and freight transport is rarely undertaken for its own sake, but rather as an intermediate input to satisfy fundamental socio-economic desires (e.g., traveling to workplace, shipping agricultural produce to urban markets). Factors determining demand elasticity include availability of alternative transport modes, trip urgency, proportion of transport cost in final product value, and income levels.",
        "gradingPoints": [
          {
            "concept": "derived demand arises as intermediate input to satisfy socio economic activities",
            "weight": 0.5,
            "aliases": [
              "derived demand concept",
              "transportation not consumed for own sake"
            ]
          },
          {
            "concept": "elasticity determined by modal substitutes urgency cost proportion income",
            "weight": 0.5,
            "aliases": [
              "factors affecting transport elasticity",
              "availability of substitutes and trip necessity"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Cost-Benefit Analysis (CBA) in public transport infrastructure planning, including tangible and intangible externalities.",
        "options": [],
        "correctAnswer": "Cost-Benefit Analysis (CBA) evaluates whether the total socio-economic benefits of a public infrastructure project (e.g., new expressway or railway line) exceed its lifetime costs. Costs include capital construction, land acquisition, and ongoing maintenance. Benefits include travel time savings, reduced vehicle operating costs (VOC), and accident reductions. Externalities evaluated include intangible environmental emissions, noise pollution, and regional economic stimulation.",
        "gradingPoints": [
          {
            "concept": "evaluates total socio economic benefits against lifetime project costs",
            "weight": 0.4,
            "aliases": [
              "cba definition",
              "public investment appraisal"
            ]
          },
          {
            "concept": "benefits travel time savings voc reduction accident decrease externalities emissions noise",
            "weight": 0.6,
            "aliases": [
              "travel time savings and externalities",
              "tangible vs intangible benefits"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Congestion Pricing (Road Pricing) and explain its theoretical economic justification using Marginal Social Cost.",
        "options": [],
        "correctAnswer": "Congestion pricing charges road users a fee during peak hours on congested highway corridors. In transport economics, an additional driver considers only their Private Marginal Cost (own travel time and fuel), ignoring the External Marginal Cost (delay imposed on all other drivers). Congestion pricing bridges this gap by internalizing the external social cost, incentivizing off-peak travel, carpooling, or public transit use.",
        "gradingPoints": [
          {
            "concept": "charges peak hour fee to internalize negative externalities of traffic delay",
            "weight": 0.5,
            "aliases": [
              "congestion pricing mechanism",
              "road user charging"
            ]
          },
          {
            "concept": "bridges gap between marginal private cost and marginal social cost pigouvian tax",
            "weight": 0.5,
            "aliases": [
              "marginal social cost justification",
              "internalizing external congestion costs"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Four-Step Travel Demand Forecasting Model: Trip Generation, Trip Distribution, Mode Choice, and Traffic Assignment.",
        "options": [],
        "correctAnswer": "The traditional urban transportation planning four-step model consists of: 1. Trip Generation (calculates total trips produced by or attracted to each traffic analysis zone based on land use and demographics); 2. Trip Distribution (matches trip origins to destinations using the Gravity Model); 3. Mode Choice (calculates proportions of trips using car, bus, rail using logit utility models); and 4. Traffic Assignment (routes trips onto specific roadway networks using Wardrop equilibrium).",
        "gradingPoints": [
          {
            "concept": "generation distribution mode choice assignment four steps",
            "weight": 0.6,
            "aliases": [
              "four step transport model",
              "urban travel forecasting steps"
            ]
          },
          {
            "concept": "operational models gravity model discrete choice logit traffic network equilibrium",
            "weight": 0.4,
            "aliases": [
              "gravity and logit models",
              "trip distribution and modal split mechanics"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Infrastructure Fixed Costs and Vehicle Operational Variable Costs in transport operations.",
        "options": [],
        "correctAnswer": "Infrastructure Fixed Costs are long-term capital investments that do not vary with short-term traffic volume, such as rights-of-way, rail tracks, highway bridges, signaling systems, and harbor docks. Vehicle Operational Variable Costs vary directly with transport output (kilometers driven or ton-miles), such as fuel consumption, tire wear, driver hourly wages, tolls, and routine vehicle servicing.",
        "gradingPoints": [
          {
            "concept": "infrastructure fixed costs rights of way tracks docks capital overhead",
            "weight": 0.5,
            "aliases": [
              "fixed infrastructure costs",
              "capital terminal and track costs"
            ]
          },
          {
            "concept": "operational variable costs fuel tires wages maintenance varying with distance",
            "weight": 0.5,
            "aliases": [
              "variable vehicle costs",
              "operating costs per kilometer"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Economies of Scale, Economies of Density, and Economies of Scope in transport network economics.",
        "options": [],
        "correctAnswer": "Economies of Scale occur when unit transport cost declines as total firm capacity/fleet size expands. Economies of Density occur when unit cost declines as traffic volume increases over a fixed geographic network (higher load factors and vehicle utilization). Economies of Scope occur when unit cost declines by operating complementary passenger and cargo services across the same shared transport network.",
        "gradingPoints": [
          {
            "concept": "economies of scale unit cost falls as total fleet capacity expands",
            "weight": 0.35,
            "aliases": [
              "scale economies",
              "lower unit cost with fleet expansion"
            ]
          },
          {
            "concept": "economies of density unit cost falls with higher traffic volume over fixed route",
            "weight": 0.35,
            "aliases": [
              "density economies",
              "load factor utilization over fixed network"
            ]
          },
          {
            "concept": "economies of scope cost advantage from shared multi service operations",
            "weight": 0.3,
            "aliases": [
              "scope economies",
              "joint production advantages"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Public-Private Partnerships (PPP) in transport infrastructure, contrasting BOT and BOOT models.",
        "options": [],
        "correctAnswer": "A PPP is a long-term contractual arrangement between a government agency and private sector consortium to finance, construct, and operate public transport assets. In Build-Operate-Transfer (BOT), the private entity finances and builds the asset, operates it for a concession period to recoup capital and profit via user tolls, and transfers ownership to the government. In Build-Own-Operate-Transfer (BOOT), the private entity retains legal ownership of the asset throughout the concession period before transferring it.",
        "gradingPoints": [
          {
            "concept": "long term contract between public agency and private consortium financing infrastructure",
            "weight": 0.4,
            "aliases": [
              "ppp definition",
              "public private partnership"
            ]
          },
          {
            "concept": "bot operates during concession transfers boot owns during concession then transfers",
            "weight": 0.6,
            "aliases": [
              "bot vs boot concession models",
              "build operate transfer mechanics"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Transit-Oriented Development (TOD) and how does it integrate urban land-use with mass transit networks?",
        "options": [],
        "correctAnswer": "Transit-Oriented Development (TOD) is an urban planning strategy that creates high-density, mixed-use commercial and residential communities within easy walking distance (typically 500-800 meters) of high-capacity mass transit hubs (rail or BRT). It integrates land use and transport by reducing private automobile dependence, boosting public transit ridership, reducing carbon emissions, and creating vibrant pedestrian streetscapes.",
        "gradingPoints": [
          {
            "concept": "high density mixed use development within walking distance of mass transit stations",
            "weight": 0.5,
            "aliases": [
              "tod definition",
              "transit oriented urban planning"
            ]
          },
          {
            "concept": "reduces car dependency boosts ridership lowers emissions pedestrian vitality",
            "weight": 0.5,
            "aliases": [
              "tod benefits",
              "integrating land use and mass transit"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Peak-Load Pricing in public transportation and how it manages commuter crowding.",
        "options": [],
        "correctAnswer": "Peak-load pricing charges higher transit fares during peak morning and evening rush hours when demand is inelastic and capacity is strained, and discounted fares during off-peak hours. It manages crowding by flattening the demand curve: incentivizing discretionary travelers to shift trips to off-peak periods, encouraging staggered workplace hours, and generating revenue to cover high peak-period rolling stock capacity costs.",
        "gradingPoints": [
          {
            "concept": "higher fares during rush hours discounted fares off peak",
            "weight": 0.5,
            "aliases": [
              "peak load pricing",
              "variable fare timing"
            ]
          },
          {
            "concept": "flattens demand curve shifts discretionary travel funds peak capacity overhead",
            "weight": 0.5,
            "aliases": [
              "manages crowding",
              "demand smoothing and capacity recovery"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Environmental Impact Assessment (EIA) requirements for major highway and airport transport projects.",
        "options": [],
        "correctAnswer": "An EIA is a formal statutory study that evaluates the prospective environmental and social impacts of a proposed transport project before approval. It examines air pollutant emissions (NOx, PM2.5), noise contours affecting communities, wetland degradation and ecological habitat fragmentation, involuntary resettlement of residents, and mandates documented Environmental Management Plans (EMP) for mitigation.",
        "gradingPoints": [
          {
            "concept": "statutory study assessing environmental social impacts before project approval",
            "weight": 0.4,
            "aliases": [
              "eia definition in transport",
              "environmental impact assessment"
            ]
          },
          {
            "concept": "air pollution noise contours habitat fragmentation resettlement mitigation plan emp",
            "weight": 0.6,
            "aliases": [
              "eia evaluation domains",
              "emissions noise ecology and resettlement"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Transport Economics & Infrastructure Planning (TRM 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Transport Economics & Infrastructure Planning in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Transport Economics & Infrastructure Planning in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Transport Economics & Infrastructure Planning?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Transport Economics & Infrastructure Planning."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Transport Economics & Infrastructure Planning."
      },
      {
        "type": "cbt",
        "question": "At 300 level in TRM 301 (Transport Economics & Infrastructure Planning), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Transport Economics & Infrastructure Planning?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Transport Economics & Infrastructure Planning (TRM 301)?",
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
    "code": "TRM 399",
    "title": "SIWES Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Training (TRM 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Training in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Training in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Training?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Training."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Training."
      },
      {
        "type": "cbt",
        "question": "At 300 level in TRM 399 (SIWES Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Training?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Training (TRM 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Training (TRM 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Training is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Training for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Training integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Training (TRM 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Training.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Training guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Training at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Training leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Training.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Training (TRM 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Training.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Training and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Training. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Training (TRM 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Training mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
