// src/seed/faculties/fmgs/mgt400.ts
import type { SeedCourse } from '../../types.js';

export const mgt400Courses: SeedCourse[] = [
  {
    "code": "MGT 401",
    "title": "Strategic Management & Business Policy",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the Strategic Management Process: Environmental Scanning, Strategy Formulation, Strategy Implementation, and Strategy Evaluation.",
        "options": [],
        "correctAnswer": "The strategic management process comprises four continuous phases: 1. Environmental Scanning (analyzing external PESTEL/industry trends and internal SWOT strengths/weaknesses); 2. Strategy Formulation (establishing corporate vision, long-term goals, and choosing competitive strategies); 3. Strategy Implementation (executing strategy through organizational structure, budgets, policies, and resource allocation); and 4. Strategy Evaluation & Control (monitoring performance against benchmarks and initiating corrective adjustments).",
        "gradingPoints": [
          {
            "concept": "environmental scanning formulation implementation evaluation four phases",
            "weight": 0.6,
            "aliases": [
              "four strategic management phases",
              "strategic management lifecycle"
            ]
          },
          {
            "concept": "clear operational description of each phase from vision to corrective control",
            "weight": 0.4,
            "aliases": [
              "descriptions of strategic phases",
              "scanning formulation execution control"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Corporate-Level Strategy, Business-Level Strategy, and Functional-Level Strategy.",
        "options": [],
        "correctAnswer": "Corporate-Level Strategy defines the overall scope and direction of the entire corporation, determining which industries to compete in (e.g., conglomerate diversification, mergers, divestment). Business-Level Strategy determines how a specific strategic business unit (SBU) competes successfully within its particular industry (e.g., cost leadership vs differentiation). Functional-Level Strategy coordinates specific operational departments (marketing, finance, operations, HR) to execute the business-level strategy effectively.",
        "gradingPoints": [
          {
            "concept": "corporate level overall scope industries portfolio choices",
            "weight": 0.35,
            "aliases": [
              "corporate strategy",
              "diversification and portfolio"
            ]
          },
          {
            "concept": "business level competitive posture within single industry sbu",
            "weight": 0.35,
            "aliases": [
              "business unit strategy",
              "competitive advantage posture"
            ]
          },
          {
            "concept": "functional level departmental execution operations marketing finance hr",
            "weight": 0.3,
            "aliases": [
              "functional strategy",
              "departmental tactical alignment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is a PESTEL Analysis and what environmental macro-forces does it examine in corporate strategic planning?",
        "options": [],
        "correctAnswer": "PESTEL Analysis is a strategic tool used to identify and evaluate external macro-environmental forces impacting an enterprise: Political (government policies, political stability, trade tariffs), Economic (interest rates, inflation, exchange rates, unemployment), Sociocultural (demographics, lifestyle trends, consumer values), Technological (automation, R&D innovations, digital disruption), Environmental (climate change, carbon regulations, sustainability), and Legal (labor laws, consumer protection, health regulations).",
        "gradingPoints": [
          {
            "concept": "political economic sociocultural technological environmental legal macro forces",
            "weight": 0.7,
            "aliases": [
              "pestel forces",
              "six macro environmental factors"
            ]
          },
          {
            "concept": "evaluates external opportunities and threats in strategic planning",
            "weight": 0.3,
            "aliases": [
              "macro environmental evaluation",
              "scanning external environment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Core Competencies (Prahalad and Hamel) and the three tests to identify them.",
        "options": [],
        "correctAnswer": "Core Competencies are an organization unique bundle of integrated technical skills, technologies, and collective learning that distinguish it from rivals. Prahalad and Hamel provide three tests: 1. Potential access to a wide variety of markets (reusable across multiple product categories); 2. Significant contribution to perceived customer value and benefits; and 3. Difficult for competitors to imitate because it is complex and deeply embedded in organizational culture.",
        "gradingPoints": [
          {
            "concept": "unique bundle of integrated skills technologies providing competitive advantage",
            "weight": 0.4,
            "aliases": [
              "core competencies definition",
              "collective organizational learning"
            ]
          },
          {
            "concept": "three tests access to multiple markets customer value contribution difficulty to imitate",
            "weight": 0.6,
            "aliases": [
              "prahalad hamel three tests",
              "market access customer value inimitability"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Mergers, Acquisitions (Takeovers), and Strategic Alliances.",
        "options": [],
        "correctAnswer": "A Merger is a mutual agreement where two independent firms of relatively equal size consolidate into a single new legal entity. An Acquisition occurs when one purchasing firm buys out and absorbs another target company (which may be friendly or hostile). A Strategic Alliance is a cooperative partnership where independent firms collaborate and share resources on specific ventures while retaining their separate corporate identities.",
        "gradingPoints": [
          {
            "concept": "merger consolidation of two equals into new entity",
            "weight": 0.35,
            "aliases": [
              "merger definition",
              "consolidation of equals"
            ]
          },
          {
            "concept": "acquisition one firm purchases and absorbs target company",
            "weight": 0.35,
            "aliases": [
              "acquisition definition",
              "takeover absorption"
            ]
          },
          {
            "concept": "strategic alliance cooperative partnership sharing resources retaining autonomy",
            "weight": 0.3,
            "aliases": [
              "strategic alliance definition",
              "collaborative venture independent entities"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Organizational Inertia and how does McKinsey 7S Framework facilitate corporate strategic realignment?",
        "options": [],
        "correctAnswer": "Organizational inertia is the resistance of an established enterprise to change its existing structures, processes, and culture despite shifting external environments. The McKinsey 7S Framework facilitates realignment by assessing seven interdependent organizational elements: Hard elements (Strategy, Structure, Systems) and Soft elements (Shared Values, Style, Staff, Skills), demonstrating that changing strategy requires harmonizing all other six elements.",
        "gradingPoints": [
          {
            "concept": "organizational inertia resistance to changing established routines and culture",
            "weight": 0.4,
            "aliases": [
              "organizational inertia definition",
              "structural resistance to change"
            ]
          },
          {
            "concept": "mckinsey 7s strategy structure systems shared values style staff skills",
            "weight": 0.6,
            "aliases": [
              "7s elements",
              "hard and soft 7s elements realignment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Vertical Integration (Backward and Forward) versus Horizontal Integration.",
        "options": [],
        "correctAnswer": "Vertical Integration occurs when an enterprise expands into different stages of its own value chain. Backward integration moves upstream toward raw materials/suppliers (e.g., bread manufacturer purchasing wheat flour mill). Forward integration moves downstream toward distributors/retailers (e.g., shoe maker opening retail shoe stores). Horizontal Integration occurs when an enterprise acquires or merges with competitor firms operating at the same stage of the supply chain to boost market share.",
        "gradingPoints": [
          {
            "concept": "backward vertical integration upstream toward suppliers raw materials",
            "weight": 0.35,
            "aliases": [
              "backward integration",
              "upstream supplier acquisition"
            ]
          },
          {
            "concept": "forward vertical integration downstream toward distribution retailers",
            "weight": 0.35,
            "aliases": [
              "forward integration",
              "downstream distribution capture"
            ]
          },
          {
            "concept": "horizontal integration acquires rivals operating at same supply chain stage",
            "weight": 0.3,
            "aliases": [
              "horizontal integration",
              "merging with competitors at same level"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Corporate Social Responsibility (CSR) according to Carroll CSR Pyramid.",
        "options": [],
        "correctAnswer": "Carroll CSR Pyramid depicts four levels of corporate social obligations: 1. Economic Responsibilities (base: be profitable, produce goods consumers desire; foundation); 2. Legal Responsibilities (obey laws, regulations, and tax codes); 3. Ethical Responsibilities (do what is right, just, and fair beyond legal minimums); and 4. Philanthropic Responsibilities (apex: be a good corporate citizen, contribute resources to community welfare).",
        "gradingPoints": [
          {
            "concept": "economic base legal ethical philanthropic apex four pyramid levels",
            "weight": 0.7,
            "aliases": [
              "carroll four responsibilities",
              "economic legal ethical philanthropic"
            ]
          },
          {
            "concept": "progression from foundational profitability to voluntary community contributions",
            "weight": 0.3,
            "aliases": [
              "pyramid hierarchy",
              "foundation to apex progression"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Strategy Implementation Failure and why does execution frequently stumble according to Kaplan and Norton?",
        "options": [],
        "correctAnswer": "Strategy implementation failure occurs when sound corporate strategies fail to achieve projected results due to poor execution. Execution stumbles due to four barriers: 1. Vision Barrier (only 5% of workforce understands strategy); 2. People Barrier (incentives and career rewards not linked to strategic goals); 3. Resource Barrier (budgets allocated to short-term fires rather than strategic programs); and 4. Management Barrier (executive meetings spend 85% of time on tactical operations rather than strategy).",
        "gradingPoints": [
          {
            "concept": "failure of execution despite sound formulated strategy",
            "weight": 0.4,
            "aliases": [
              "implementation failure",
              "strategy execution breakdown"
            ]
          },
          {
            "concept": "vision barrier people barrier resource barrier management barrier",
            "weight": 0.6,
            "aliases": [
              "four execution barriers",
              "kaplan norton execution barriers"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Corporate Governance mechanisms that resolve the Principal-Agent Problem between shareholders and executive managers.",
        "options": [],
        "correctAnswer": "The Principal-Agent problem arises when self-interested managers (agents) pursue personal enrichment at the expense of shareholder (principal) wealth. Corporate governance mechanisms resolve this through: an independent Board of Directors with outside oversight committees, performance-contingent executive compensation (stock options vesting over time), mandatory external statutory financial audits, and threat of hostile takeovers if management destroys market capitalization.",
        "gradingPoints": [
          {
            "concept": "principal agent conflict between shareholder wealth and managerial self interest",
            "weight": 0.4,
            "aliases": [
              "agency problem definition",
              "principal agent misalignment"
            ]
          },
          {
            "concept": "independent board stock options vesting external audits takeover threat",
            "weight": 0.6,
            "aliases": [
              "governance mitigation mechanisms",
              "board oversight stock incentives audits"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Strategic Management & Business Policy (MGT 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Strategic Management & Business Policy in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Strategic Management & Business Policy in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Strategic Management & Business Policy?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Strategic Management & Business Policy."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Strategic Management & Business Policy."
      },
      {
        "type": "cbt",
        "question": "At 400 level in MGT 401 (Strategic Management & Business Policy), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Strategic Management & Business Policy?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Strategic Management & Business Policy (MGT 401)?",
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
    "code": "MGT 499",
    "title": "B.Sc. Final Year Project II",
    "level": 400,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Sc. Final Year Project (MGT 499), what is the primary fundamental objective of this domain?",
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
        "question": "At 400 level in MGT 499 (B.Sc. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Sc. Final Year Project (MGT 499)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Sc. Final Year Project (MGT 499) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Sc. Final Year Project (MGT 499) and outline mitigation strategies.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting B.Sc. Final Year Project at the 400 level.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Sc. Final Year Project (MGT 499).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Sc. Final Year Project (MGT 499).",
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
