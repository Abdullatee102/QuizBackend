// src/seed/faculties/fmgs/acc400.ts
import type { SeedCourse } from '../../types.js';

export const acc400Courses: SeedCourse[] = [
  {
    "code": "ACC 401",
    "title": "Advanced Financial Accounting & Reporting",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the principles of Group Accounts and Consolidated Financial Statements under IFRS 10.",
        "options": [],
        "correctAnswer": "IFRS 10 defines control as the basis for consolidation: an investor controls an investee when it has power over the investee, exposure or rights to variable returns from its involvement, and the ability to use its power to affect those returns. Consolidated financial statements combine assets, liabilities, income, expenses, and cash flows of the parent and subsidiaries as if they were a single economic entity, eliminating intra-group balances and transactions.",
        "gradingPoints": [
          {
            "concept": "control power exposure to variable returns ability to affect returns ifrs 10",
            "weight": 0.5,
            "aliases": [
              "ifrs 10 control criteria",
              "power variable returns link"
            ]
          },
          {
            "concept": "consolidates parent and subsidiaries as single economic entity eliminates intra group",
            "weight": 0.5,
            "aliases": [
              "single economic entity concept",
              "eliminates intercompany balances"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "How is Goodwill on Acquisition calculated in business combinations according to IFRS 3?",
        "options": [],
        "correctAnswer": "Under IFRS 3, Goodwill is recognized at acquisition date as: Goodwill = Consideration Transferred + Non-Controlling Interest (NCI) + Fair Value of Previously Held Equity Interest - Net Identifiable Assets Acquired (at fair value). If the resulting amount is negative, it is recognized immediately in profit or loss as a Bargain Purchase Gain (negative goodwill).",
        "gradingPoints": [
          {
            "concept": "goodwill formula consideration plus nci minus fair value net identifiable assets",
            "weight": 0.6,
            "aliases": [
              "ifrs 3 goodwill formula",
              "acquisition goodwill calculation"
            ]
          },
          {
            "concept": "negative goodwill recognized immediately as bargain purchase gain in profit or loss",
            "weight": 0.4,
            "aliases": [
              "bargain purchase gain",
              "negative goodwill treatment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Non-Controlling Interest (NCI) and compare the Proportionate Share Method versus Fair Value (Full Goodwill) Method.",
        "options": [],
        "correctAnswer": "NCI represents the equity in a subsidiary not attributable, directly or indirectly, to a parent. Under the Proportionate Share method, NCI is measured at its proportionate share of the subsidiary net identifiable assets; goodwill calculated reflects only the parent share (partial goodwill). Under the Fair Value method, NCI is measured at fair value (including market share price); goodwill calculated reflects both parent and NCI shares (full goodwill).",
        "gradingPoints": [
          {
            "concept": "nci equity in subsidiary not attributable to parent",
            "weight": 0.3,
            "aliases": [
              "nci definition",
              "minority interest equity"
            ]
          },
          {
            "concept": "proportionate share measures nci at net asset share partial goodwill",
            "weight": 0.35,
            "aliases": [
              "proportionate method partial goodwill",
              "net assets proportion"
            ]
          },
          {
            "concept": "fair value method measures nci at market fair value full goodwill",
            "weight": 0.35,
            "aliases": [
              "fair value method full goodwill",
              "full goodwill recognition"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe how Intra-Group Unrealized Profit on Inventory is eliminated upon consolidation.",
        "options": [],
        "correctAnswer": "When a group company sells goods to another at a profit margin and some goods remain unsold in closing inventory at year end, the unrealized intra-group profit must be eliminated upon consolidation. The accounting entry debit the selling company profit (Retained Earnings or Cost of Sales) and credits consolidated Inventory on the Statement of Financial Position to reduce inventory back to original cost to the group.",
        "gradingPoints": [
          {
            "concept": "eliminates unrealized profit on unsold inventory held within group",
            "weight": 0.5,
            "aliases": [
              "provision for unrealized profit pup",
              "eliminating intercompany inventory profit"
            ]
          },
          {
            "concept": "debits retained earnings cost of sales credits consolidated inventory to cost",
            "weight": 0.5,
            "aliases": [
              "elimination journal entry",
              "reduces inventory to group cost"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Equity Method of accounting for Investments in Associates under IAS 28.",
        "options": [],
        "correctAnswer": "An associate is an entity over which the investor has significant influence (typically holding 20% to 50% voting rights). Under the Equity Method, the investment is initially recognized at cost and subsequently adjusted for the investor post-acquisition share of the associate profit or loss (credited to profit or loss) and other comprehensive income, while dividends received reduce the carrying amount of the investment.",
        "gradingPoints": [
          {
            "concept": "significant influence holding 20 to 50 percent voting power",
            "weight": 0.4,
            "aliases": [
              "associate definition",
              "significant influence criteria"
            ]
          },
          {
            "concept": "initial cost adjusted for post acquisition share of profit dividends reduce carrying value",
            "weight": 0.6,
            "aliases": [
              "equity method mechanics",
              "share of profit increases investment dividends decrease"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the accounting treatment of Leases under IFRS 16 from the lessee perspective.",
        "options": [],
        "correctAnswer": "IFRS 16 eliminates the operating vs finance lease distinction for lessees, introducing a single on-balance sheet model. At lease commencement, the lessee recognizes a Right-of-Use (ROU) Asset and a corresponding Lease Liability (measured at present value of future lease payments discounted at incremental borrowing rate). Subsequently, the ROU asset is depreciated over lease term, and interest expense is accrued on the lease liability.",
        "gradingPoints": [
          {
            "concept": "single on balance sheet model recognizing right of use asset and lease liability",
            "weight": 0.5,
            "aliases": [
              "rou asset and lease liability",
              "ifrs 16 on balance sheet model"
            ]
          },
          {
            "concept": "lease liability discounted present value rou asset depreciated interest on liability",
            "weight": 0.5,
            "aliases": [
              "subsequent measurement ifrs 16",
              "depreciation and interest expense split"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Revenue from Contracts with Customers five-step model under IFRS 15.",
        "options": [],
        "correctAnswer": "The IFRS 15 five-step revenue model consists of: 1. Identify the contract with a customer; 2. Identify the performance obligations in the contract; 3. Determine the transaction price; 4. Allocate the transaction price to the performance obligations; and 5. Recognize revenue when (or as) the entity satisfies a performance obligation by transferring promised goods or services to the customer.",
        "gradingPoints": [
          {
            "concept": "five steps identify contract identify obligations determine price allocate price recognize revenue",
            "weight": 0.7,
            "aliases": [
              "ifrs 15 five steps",
              "revenue recognition five step model"
            ]
          },
          {
            "concept": "revenue recognized upon transfer of control satisfying performance obligation",
            "weight": 0.3,
            "aliases": [
              "satisfying performance obligation",
              "transfer of control to customer"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Impairment of Assets according to IAS 36 and how is the Recoverable Amount determined?",
        "options": [],
        "correctAnswer": "An asset is impaired when its carrying amount exceeds its recoverable amount. Recoverable Amount is the higher of an asset Fair Value Less Costs of Disposal (net selling price) and its Value in Use (present value of estimated future cash flows expected from continuous use and ultimate disposal). If carrying amount exceeds recoverable amount, an impairment loss is recognized immediately in profit or loss.",
        "gradingPoints": [
          {
            "concept": "impairment occurs when carrying amount exceeds recoverable amount",
            "weight": 0.4,
            "aliases": [
              "ias 36 impairment definition",
              "carrying value exceeds recoverable"
            ]
          },
          {
            "concept": "recoverable amount is higher of fair value less costs to sell and value in use",
            "weight": 0.6,
            "aliases": [
              "recoverable amount definition",
              "higher of fv less costs and viu"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Foreign Currency Translation under IAS 21: Functional Currency versus Presentation Currency.",
        "options": [],
        "correctAnswer": "Functional Currency is the currency of the primary economic environment in which the entity operates (influences sales prices and operating expenses). Presentation Currency is the currency in which financial statements are presented. When translating foreign operations: assets and liabilities are translated at closing spot rate at reporting date; income and expenses are translated at transaction (or average) exchange rates; resulting translation differences are recognized in Other Comprehensive Income (OCI).",
        "gradingPoints": [
          {
            "concept": "functional currency primary economic environment presentation currency reporting currency",
            "weight": 0.5,
            "aliases": [
              "functional vs presentation currency",
              "primary economic environment currency"
            ]
          },
          {
            "concept": "assets liabilities at closing rate income expenses at average differences in oci",
            "weight": 0.5,
            "aliases": [
              "translation rules ias 21",
              "closing rate assets average rate p&l oci reserve"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Segment Reporting under IFRS 8 and the quantitative thresholds for reportable operating segments.",
        "options": [],
        "correctAnswer": "IFRS 8 requires entities to report financial and descriptive information about operating segments based on internal management reports reviewed by the Chief Operating Decision Maker (CODM). An operating segment is reportable if it meets any 10% quantitative threshold: reported revenue is 10%+ of combined internal/external revenue, reported profit/loss is 10%+ of absolute combined profit/loss, or assets are 10%+ of combined assets.",
        "gradingPoints": [
          {
            "concept": "management approach segments identified by codm internal reporting",
            "weight": 0.5,
            "aliases": [
              "codm management approach",
              "chief operating decision maker reports"
            ]
          },
          {
            "concept": "10 percent thresholds for revenue profit loss or assets",
            "weight": 0.5,
            "aliases": [
              "10% quantitative thresholds",
              "10 percent revenue profit asset rule"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Advanced Financial Accounting & Reporting (ACC 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Advanced Financial Accounting & Reporting in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Advanced Financial Accounting & Reporting in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Advanced Financial Accounting & Reporting?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Advanced Financial Accounting & Reporting."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Advanced Financial Accounting & Reporting."
      },
      {
        "type": "cbt",
        "question": "At 400 level in ACC 401 (Advanced Financial Accounting & Reporting), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Advanced Financial Accounting & Reporting?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Advanced Financial Accounting & Reporting (ACC 401)?",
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
    "code": "ACC 499",
    "title": "B.Sc. Final Year Project II",
    "level": 400,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Sc. Final Year Project (ACC 499), what is the primary fundamental objective of this domain?",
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
        "question": "At 400 level in ACC 499 (B.Sc. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Sc. Final Year Project (ACC 499)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Sc. Final Year Project (ACC 499) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Sc. Final Year Project (ACC 499) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Sc. Final Year Project (ACC 499).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Sc. Final Year Project (ACC 499).",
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
