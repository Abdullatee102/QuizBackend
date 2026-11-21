// src/seed/faculties/ffcs/cfs500.ts
import type { SeedCourse } from '../../types.js';

export const cfs500Courses: SeedCourse[] = [
  {
    "code": "CFS 501",
    "title": "Family Studies & Community Development Seminar",
    "level": 500,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Family Systems Theory and its core concepts: Interdependence, Subsystems, Boundaries, and Homeostasis.",
        "options": [],
        "correctAnswer": "Family Systems Theory conceptualizes the family as an emotional, interconnected unit where individuals cannot be understood in isolation. Key concepts are: Interdependence (change in one member automatically affects all other members); Subsystems (smaller structural units: marital, parental, sibling subsystems); Boundaries (invisible physical and emotional borders defining identity: open, closed, or permeable); and Homeostasis (the family ongoing drive to maintain structural stability and equilibrium despite internal/external disruptions).",
        "gradingPoints": [
          {
            "concept": "family as emotional interconnected unit where parts cannot be analyzed in isolation",
            "weight": 0.4,
            "aliases": [
              "family systems theory",
              "systemic family view"
            ]
          },
          {
            "concept": "interdependence subsystems boundaries homeostasis four core concepts",
            "weight": 0.6,
            "aliases": [
              "four family systems concepts",
              "interdependence boundaries homeostasis"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Analyze structural shifts in traditional African Family Systems resulting from urbanization and globalization.",
        "options": [],
        "correctAnswer": "Urbanization and globalization have spurred profound structural transformations: transition from extended communal kinship networks to isolated nuclear and single-parent households; migration of youths to urban cities weakening elder authority and informal childcare safety nets; increased female formal labor participation altering traditional gender roles; and the erosion of collective ancestral family landholding in favor of privatized individual ownership.",
        "gradingPoints": [
          {
            "concept": "transition from extended communal kinship networks to nuclear single parent households",
            "weight": 0.5,
            "aliases": [
              "extended to nuclear family shift",
              "erosion of extended family safety net"
            ]
          },
          {
            "concept": "rural urban youth migration female labor force participation privatized land tenure",
            "weight": 0.5,
            "aliases": [
              "economic drivers of family shifts",
              "gender role alterations and urban migration"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Community Needs Assessment (CNA) methodologies in rural community development programming.",
        "options": [],
        "correctAnswer": "A Community Needs Assessment systematically identifies the strengths, resources, and critical deficiencies of a community to guide development programs. Methodologies combine quantitative primary surveys (demographic, income, health audits) and qualitative Participatory Rural Appraisal (PRA) tools: community town hall forums, key informant interviews with community elders, focus groups, and asset mapping to co-create sustainable development priorities.",
        "gradingPoints": [
          {
            "concept": "systematic identification of community assets resources and unmet deficiencies",
            "weight": 0.4,
            "aliases": [
              "cna definition",
              "community assessment purpose"
            ]
          },
          {
            "concept": "mixed methods surveys pra tools town halls key informant interviews asset mapping",
            "weight": 0.6,
            "aliases": [
              "cna methodologies",
              "surveys townhalls and asset mapping"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Social Capital Theory (Bourdieu, Putnam) and differentiate between Bonding, Bridging, and Linking social capital.",
        "options": [],
        "correctAnswer": "Social Capital refers to the social networks, trust, and shared norms that enable collective action and cooperation for mutual benefit. Bonding social capital connects inward-looking, homogeneous groups sharing identical social identities (close family, tight-knit ethnic groups). Bridging social capital connects outward-looking, heterogeneous social groups across diverse backgrounds (inter-faith civic associations). Linking social capital connects community members vertically to people in authority, financial institutions, and political power.",
        "gradingPoints": [
          {
            "concept": "social networks trust and norms facilitating collective community action",
            "weight": 0.4,
            "aliases": [
              "social capital definition",
              "networks and trust for cooperation"
            ]
          },
          {
            "concept": "bonding inward homogeneous bridging outward heterogeneous linking vertical authority",
            "weight": 0.6,
            "aliases": [
              "bonding bridging linking capital",
              "three types of social capital"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Gender Mainstreaming in community development policy formulation.",
        "options": [],
        "correctAnswer": "Gender Mainstreaming is the public policy concept of assessing the different implications for women and men of any planned community development action, legislation, or program. It ensures that women and men perspectives, needs, and resource access (land ownership, credit, agricultural inputs) are integral dimensions of project design, implementation, monitoring, and evaluation so that gender inequality is actively dismantled rather than perpetuated.",
        "gradingPoints": [
          {
            "concept": "systematic assessment of development implications for women and men",
            "weight": 0.5,
            "aliases": [
              "gender mainstreaming definition",
              "gender integration in policy"
            ]
          },
          {
            "concept": "integrates gender perspectives ensuring equal resource access credit land decision making",
            "weight": 0.5,
            "aliases": [
              "dismantling gender inequality",
              "equal access to credit land and governance"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Family Economic Resilience and strategies for mitigating macroeconomic inflation and currency devaluation shocks.",
        "options": [],
        "correctAnswer": "Family Economic Resilience is a household capacity to absorb financial shocks, adapt to inflation, and recover without falling into permanent poverty. Mitigation strategies include: diversifying household income streams through home-based micro-enterprises, cultivating backyard subsistence vegetable gardens, participating in rotating savings credit associations (ROSCAs / Esusu), bulk purchasing non-perishable food commodities, and substituting expensive imported goods with nutritious local staples.",
        "gradingPoints": [
          {
            "concept": "household capacity to absorb financial shocks adapt and recover from poverty",
            "weight": 0.4,
            "aliases": [
              "economic resilience definition",
              "household shock absorption"
            ]
          },
          {
            "concept": "income diversification roscas esusu homestead gardening bulk purchasing local substitution",
            "weight": 0.6,
            "aliases": [
              "inflation coping strategies",
              "esusu savings gardening and substitution"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Microfinance and how do microcredit and financial literacy programs empower rural female entrepreneurs?",
        "options": [],
        "correctAnswer": "Microfinance provides collateral-free financial services (small loans, micro-savings, micro-insurance) to low-income individuals excluded from traditional banking. It empowers rural women by providing capital to launch agricultural processing and trading micro-enterprises, while financial literacy training equips them with bookkeeping, pricing, and savings habits. This enhances female economic independence, elevates household nutrition spending, and strengthens female bargaining power in domestic decisions.",
        "gradingPoints": [
          {
            "concept": "collateral free financial services small loans savings to unbanked individuals",
            "weight": 0.4,
            "aliases": [
              "microfinance definition",
              "microcredit to unbanked"
            ]
          },
          {
            "concept": "enables micro enterprise launch bookkeeping financial literacy elevates household welfare",
            "weight": 0.6,
            "aliases": [
              "empowering rural female entrepreneurs",
              "business startup and domestic bargaining power"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Family Stress Theory (Reuben Hill ABC-X Model) and its application in family crisis counseling.",
        "options": [],
        "correctAnswer": "The ABC-X model explains how families respond to acute crisis: A (the Stressor Event: e.g., sudden death, job loss); interacting with B (the Family Resources: coping skills, financial reserves, social support); interacting with C (the Family Perception/Definition of the stressor); produces X (the Crisis: catastrophic disruption or resilient adaptation). In family counseling, clinicians assist families by bolstering resources (B) and reframing cognitive perceptions (C) to prevent severe crisis disorganization.",
        "gradingPoints": [
          {
            "concept": "abc x model explaining family crisis response and adaptation",
            "weight": 0.4,
            "aliases": [
              "reuben hill abc x model",
              "family stress model"
            ]
          },
          {
            "concept": "a stressor b resources c cognitive perception x resulting crisis outcome",
            "weight": 0.6,
            "aliases": [
              "four model components",
              "stressor resources perception crisis"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Sustainable Livelihoods Framework (SLF) and its five asset capitals: Human, Natural, Financial, Social, and Physical capitals.",
        "options": [],
        "correctAnswer": "The DFID Sustainable Livelihoods Framework analyzes how impoverished communities achieve secure livelihoods by mobilizing five core asset capitals: 1. Human Capital (skills, health, education, labor capability); 2. Natural Capital (clean water, arable land, timber, biodiversity); 3. Financial Capital (savings, cash income, credit access); 4. Social Capital (networks of trust, kinship, community groups); and 5. Physical Capital (roads, shelter, transport, irrigation, communication tools).",
        "gradingPoints": [
          {
            "concept": "framework analyzing how households mobilize asset capitals for secure livelihoods",
            "weight": 0.4,
            "aliases": [
              "sustainable livelihoods framework",
              "dfid slf model"
            ]
          },
          {
            "concept": "human natural financial social physical five asset capitals",
            "weight": 0.6,
            "aliases": [
              "five asset capitals",
              "human natural financial social physical"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Program Evaluation in community development: Formative Evaluation, Process Evaluation, and Summative/Impact Evaluation.",
        "options": [],
        "correctAnswer": "Program evaluation assesses community development interventions: Formative Evaluation occurs during program design and early piloting to refine methods and test feasibility. Process Evaluation assesses implementation fidelity, tracking whether planned activities, staffing, and participant recruitments are operating as intended. Summative (Impact) Evaluation measures the final long-term outcomes and net changes attributable directly to the intervention (e.g., reductions in child malnutrition or increases in household income).",
        "gradingPoints": [
          {
            "concept": "formative assesses design feasibility during early development",
            "weight": 0.35,
            "aliases": [
              "formative evaluation",
              "early pilot testing"
            ]
          },
          {
            "concept": "process tracks implementation fidelity operational delivery of activities",
            "weight": 0.35,
            "aliases": [
              "process evaluation",
              "fidelity and implementation tracking"
            ]
          },
          {
            "concept": "summative impact measures final long term outcomes and net attributable changes",
            "weight": 0.3,
            "aliases": [
              "summative impact evaluation",
              "measuring final net program outcomes"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Family Studies & Community Development Seminar (CFS 501), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Family Studies & Community Development Seminar in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Family Studies & Community Development Seminar in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Family Studies & Community Development Seminar?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Family Studies & Community Development Seminar."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Family Studies & Community Development Seminar."
      },
      {
        "type": "cbt",
        "question": "At 500 level in CFS 501 (Family Studies & Community Development Seminar), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Family Studies & Community Development Seminar?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Family Studies & Community Development Seminar (CFS 501)?",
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
    "code": "CFS 599",
    "title": "B.Tech. Final Year Project II",
    "level": 500,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Tech. Final Year Project (CFS 599), what is the primary fundamental objective of this domain?",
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
        "question": "At 500 level in CFS 599 (B.Tech. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Tech. Final Year Project (CFS 599)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Tech. Final Year Project (CFS 599) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Tech. Final Year Project (CFS 599) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Tech. Final Year Project (CFS 599).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Tech. Final Year Project (CFS 599).",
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
