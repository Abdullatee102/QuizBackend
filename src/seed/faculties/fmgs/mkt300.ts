// src/seed/faculties/fmgs/mkt300.ts
import type { SeedCourse } from '../../types.js';

export const mkt300Courses: SeedCourse[] = [
  {
    "code": "MKT 301",
    "title": "Product Planning & Pricing Strategy",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the four stages of the Product Life Cycle (PLC) and describe how marketing strategies adapt across each stage.",
        "options": [],
        "correctAnswer": "The PLC stages are: 1. Introduction (slow sales, high launch costs, focus on building awareness and trial); 2. Growth (rapid sales growth, entering competitors, focus on brand preference and distribution expansion); 3. Maturity (sales peak, fierce price competition, focus on market modification, product differentiation, and customer retention); and 4. Decline (falling sales and profits, focus on harvesting, pruning weak SKUs, or divestment).",
        "gradingPoints": [
          {
            "concept": "introduction growth maturity decline four stages",
            "weight": 0.5,
            "aliases": [
              "four plc stages",
              "lifecycle phases"
            ]
          },
          {
            "concept": "marketing strategy shifts from awareness to differentiation to harvesting",
            "weight": 0.5,
            "aliases": [
              "strategy adaptations",
              "promotional and pricing changes across plc"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Market-Skimming Pricing and Market-Penetration Pricing, discussing appropriate conditions for each.",
        "options": [],
        "correctAnswer": "Market-Skimming sets high initial prices to capture consumer surplus from early adopters with inelastic demand (requires premium brand prestige, high barriers to rival entry, and patented quality). Market-Penetration sets low initial prices to penetrate the market deeply and quickly capture large market share (requires price-sensitive elastic demand, economies of scale to lower unit costs, and capability to deter competitors).",
        "gradingPoints": [
          {
            "concept": "skimming high initial price inelastic demand brand prestige barriers to entry",
            "weight": 0.5,
            "aliases": [
              "skimming strategy conditions",
              "high initial price early adopters"
            ]
          },
          {
            "concept": "penetration low initial price elastic demand economies of scale deterring rivals",
            "weight": 0.5,
            "aliases": [
              "penetration strategy conditions",
              "low initial price volume capture"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the New Product Development (NPD) process through its eight sequential stages.",
        "options": [],
        "correctAnswer": "The NPD process stages are: 1. Idea Generation (brainstorming concepts); 2. Idea Screening (filtering out weak ideas); 3. Concept Development & Testing (creating detailed product concepts and testing with consumers); 4. Marketing Strategy Development; 5. Business Analysis (evaluating sales, cost, and profit projections); 6. Product Development (building physical prototypes); 7. Test Marketing (testing in realistic market settings); and 8. Commercialization (full-scale rollout).",
        "gradingPoints": [
          {
            "concept": "idea generation screening concept testing strategy development business analysis",
            "weight": 0.5,
            "aliases": [
              "first five npd stages",
              "front end of innovation"
            ]
          },
          {
            "concept": "product development prototyping test marketing commercialization rollout",
            "weight": 0.5,
            "aliases": [
              "latter npd stages",
              "prototyping testing launching"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Psychological Pricing strategies: Reference Pricing, Odd-Even Pricing, and Price-Quality Signalling.",
        "options": [],
        "correctAnswer": "Psychological pricing considers the psychological impact of prices rather than pure economics. Reference Pricing uses benchmark prices stored in consumer memory to make an offer seem like a discount. Odd-Even Pricing prices products just below a round number (e.g., ₦4,999 instead of ₦5,000) to convey a perception of significant savings. Price-Quality Signalling leverages the belief that higher price equates to superior quality, especially when consumers cannot assess technical attributes.",
        "gradingPoints": [
          {
            "concept": "reference pricing uses memory comparison benchmarks to convey value",
            "weight": 0.35,
            "aliases": [
              "reference prices",
              "internal reference anchors"
            ]
          },
          {
            "concept": "odd even pricing pricing below round number to perceive bargains",
            "weight": 0.35,
            "aliases": [
              "odd pricing 99 endings",
              "psychological discount perception"
            ]
          },
          {
            "concept": "price quality signalling high price perceived as superior luxury quality",
            "weight": 0.3,
            "aliases": [
              "price as quality proxy",
              "prestige pricing signal"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is a Product Line and what strategies are used for Product Line Stretching versus Product Line Filling?",
        "options": [],
        "correctAnswer": "A product line is a group of closely related products that function similarly, are sold to the same customer groups, and fall within similar price ranges. Product Line Stretching lengthens the line beyond its current range: Downward stretch (adding lower-priced models to block competitors) or Upward stretch (adding premium models for prestige). Product Line Filling adds more items within the present range to plug gaps, satisfy distributors, and utilize excess manufacturing capacity.",
        "gradingPoints": [
          {
            "concept": "product line group of closely related products targeting similar market",
            "weight": 0.3,
            "aliases": [
              "product line definition",
              "closely related product group"
            ]
          },
          {
            "concept": "line stretching expanding beyond range upward premium downward economy",
            "weight": 0.35,
            "aliases": [
              "upward downward stretching",
              "lengthening beyond range"
            ]
          },
          {
            "concept": "line filling adding items within existing range to plug gaps",
            "weight": 0.35,
            "aliases": [
              "filling product line",
              "plugging internal range gaps"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Value-Based Pricing versus Cost-Plus (Cost-Based) Pricing.",
        "options": [],
        "correctAnswer": "Cost-Plus Pricing calculates total production costs per unit and adds a standard markup margin to determine price (product-driven, often ignores customer demand and competitor alternatives). Value-Based Pricing determines customer perceived value of product benefits first, setting price to match that perceived value, and then designs costs backward to ensure profitability (customer-driven).",
        "gradingPoints": [
          {
            "concept": "cost plus starts with costs adds markup product driven ignores demand",
            "weight": 0.5,
            "aliases": [
              "cost based markup",
              "product driven cost plus"
            ]
          },
          {
            "concept": "value based starts with customer perceived value designs costs backward customer driven",
            "weight": 0.5,
            "aliases": [
              "perceived value pricing",
              "customer driven value pricing"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Brand Architecture and contrast Branded House versus House of Brands strategies.",
        "options": [],
        "correctAnswer": "Brand Architecture is the organizational structure of an enterprise brand portfolio. A Branded House (Master Brand, e.g., Virgin, FedEx) uses a single overarching brand across all products and sub-categories; it maximizes brand equity leverage and lowers advertising costs, but a scandal in one sector tarnishes the entire enterprise. A House of Brands (e.g., Unilever, Procter & Gamble) manages individual, distinct brands that operate independently; it isolates brand risks and targets varied niches, but requires massive advertising expenditure for each separate brand.",
        "gradingPoints": [
          {
            "concept": "branded house master brand single identity across all offerings virgin fedex",
            "weight": 0.5,
            "aliases": [
              "branded house master brand",
              "monolithic brand architecture"
            ]
          },
          {
            "concept": "house of brands individual independent brands unilever p&g isolated risks",
            "weight": 0.5,
            "aliases": [
              "house of brands standalone",
              "portfolio of independent brand names"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Dynamic Pricing in digital markets and cite ethical concerns associated with personalized pricing.",
        "options": [],
        "correctAnswer": "Dynamic pricing continuously adjusts prices in real time based on demand algorithms, inventory levels, competitor tracking, and customer behavioral browsing data. Ethical concerns arise from algorithmic price discrimination (charging wealthier or desperate consumers higher prices for essentials), lack of price transparency, and exploiting consumer urgency (e.g., surge pricing during natural emergencies).",
        "gradingPoints": [
          {
            "concept": "continuous real time price adjustments using automated demand algorithms",
            "weight": 0.5,
            "aliases": [
              "dynamic algorithmic pricing",
              "real time price fluctuation"
            ]
          },
          {
            "concept": "ethical issues price discrimination transparency exploitation of urgent need",
            "weight": 0.5,
            "aliases": [
              "pricing ethics concerns",
              "discrimination surge pricing exploitation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Boston Consulting Group (BCG) Growth-Share Matrix: Stars, Cash Cows, Question Marks, and Dogs.",
        "options": [],
        "correctAnswer": "The BCG Matrix classifies strategic business units (SBUs) based on Market Growth Rate and Relative Market Share: Stars (High growth, High share; heavy investment needed to sustain leadership); Cash Cows (Low growth, High share; mature, generates abundant cash with minimal investment); Question Marks (High growth, Low share; requires heavy cash to build share or risk becoming dogs); and Dogs (Low growth, Low share; generates little profit, candidate for divestment).",
        "gradingPoints": [
          {
            "concept": "market growth rate versus relative market share dimensions",
            "weight": 0.3,
            "aliases": [
              "bcg matrix axes",
              "growth and market share grid"
            ]
          },
          {
            "concept": "stars cash cows question marks dogs characteristics and cash flows",
            "weight": 0.7,
            "aliases": [
              "four bcg quadrants",
              "stars cows question marks dogs"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Cannibalization in product line management and how can marketers minimize it?",
        "options": [],
        "correctAnswer": "Cannibalization occurs when an enterprise new product takes sales and market share away from its own existing product line rather than capturing sales from competitors. Marketers minimize it by clearly differentiating target market segments, establishing distinct price-performance tiers, ensuring distinct value propositions, and targeting new customer segments previously unserved.",
        "gradingPoints": [
          {
            "concept": "new product steals sales and profits from firm existing products",
            "weight": 0.5,
            "aliases": [
              "cannibalization definition",
              "eating own product sales"
            ]
          },
          {
            "concept": "minimized via clear segmentation distinct price tiers differentiated positioning",
            "weight": 0.5,
            "aliases": [
              "mitigating cannibalization",
              "clear segmentation and distinct tiers"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Product Planning & Pricing Strategy (MKT 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Product Planning & Pricing Strategy in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Product Planning & Pricing Strategy in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Product Planning & Pricing Strategy?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Product Planning & Pricing Strategy."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Product Planning & Pricing Strategy."
      },
      {
        "type": "cbt",
        "question": "At 300 level in MKT 301 (Product Planning & Pricing Strategy), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Product Planning & Pricing Strategy?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Product Planning & Pricing Strategy (MKT 301)?",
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
    "code": "MKT 399",
    "title": "SIWES Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Training (MKT 399), what is the primary fundamental objective of this domain?",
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
        "question": "At 300 level in MKT 399 (SIWES Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Training (MKT 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Training (MKT 399) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Training (MKT 399) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Training (MKT 399).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Training (MKT 399).",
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
