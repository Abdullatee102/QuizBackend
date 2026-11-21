// src/seed/faculties/fmgs/acc100.ts
import type { SeedCourse } from '../../types.js';

export const acc100Courses: SeedCourse[] = [
  {
    "code": "ACC 101",
    "title": "Financial Accounting I",
    "level": 100,
    "semester": "harmattan",
    "questions": [
      {
        "type": "cbt",
        "question": "What is the fundamental accounting equation?",
        "options": [
          "Assets = Liabilities - Equity",
          "Assets = Liabilities + Equity",
          "Equity = Assets + Liabilities",
          "Liabilities = Assets + Equity"
        ],
        "correctAnswer": "Assets = Liabilities + Equity"
      },
      {
        "type": "cbt",
        "question": "In double-entry bookkeeping, an increase in an asset is recorded as a:",
        "options": [
          "Credit",
          "Debit",
          "Liability",
          "Revenue"
        ],
        "correctAnswer": "Debit"
      },
      {
        "type": "cbt",
        "question": "Which financial statement shows a company financial position at a specific point in time?",
        "options": [
          "Income Statement",
          "Cash Flow Statement",
          "Balance Sheet (Statement of Financial Position)",
          "Statement of Changes in Equity"
        ],
        "correctAnswer": "Balance Sheet (Statement of Financial Position)"
      },
      {
        "type": "cbt",
        "question": "What is the primary purpose of preparing a Trial Balance?",
        "options": [
          "To compute income taxes payable",
          "To verify the mathematical equality of debit and credit balances in the ledger",
          "To distribute annual dividends to shareholders",
          "To value warehouse inventory"
        ],
        "correctAnswer": "To verify the mathematical equality of debit and credit balances in the ledger"
      },
      {
        "type": "cbt",
        "question": "Under the accrual basis of accounting, when should revenue be recognized?",
        "options": [
          "When cash is received in the bank",
          "When goods are delivered or services are performed regardless of when cash is received",
          "At the end of the calendar year only",
          "When signed purchase orders are printed"
        ],
        "correctAnswer": "When goods are delivered or services are performed regardless of when cash is received"
      },
      {
        "type": "cbt",
        "question": "What accounting principle assumes that a business will continue to operate indefinitely into the foreseeable future?",
        "options": [
          "Going Concern Principle",
          "Conservatism / Prudence",
          "Historical Cost Principle",
          "Entity Concept"
        ],
        "correctAnswer": "Going Concern Principle"
      },
      {
        "type": "cbt",
        "question": "Which accounting ledger account normally carries a credit balance?",
        "options": [
          "Cash at Bank",
          "Accounts Receivable (Debtors)",
          "Sales Revenue",
          "Salaries Expense"
        ],
        "correctAnswer": "Sales Revenue"
      },
      {
        "type": "cbt",
        "question": "What is Depreciation in financial accounting?",
        "options": [
          "A reserve of cash kept in safe vaults",
          "The systematic allocation of the depreciable amount of a tangible asset over its estimated useful life",
          "The sudden drop in currency exchange rates",
          "The annual repair cost of machinery"
        ],
        "correctAnswer": "The systematic allocation of the depreciable amount of a tangible asset over its estimated useful life"
      },
      {
        "type": "cbt",
        "question": "What is a Bank Reconciliation Statement prepared to reconcile?",
        "options": [
          "Differences between the Cash Book bank balance and the Bank Statement balance",
          "Sales invoices and supplier receipts",
          "General ledger and petty cash vouchers",
          "Budgeted revenue and actual tax payments"
        ],
        "correctAnswer": "Differences between the Cash Book bank balance and the Bank Statement balance"
      },
      {
        "type": "cbt",
        "question": "Which book of prime entry is used to record sales of goods made on credit?",
        "options": [
          "Cash Receipts Journal",
          "Sales Day Book (Sales Journal)",
          "General Journal",
          "Petty Cash Book"
        ],
        "correctAnswer": "Sales Day Book (Sales Journal)"
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Financial Accounting (ACC 101) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Financial Accounting is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Financial Accounting for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Financial Accounting integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Financial Accounting (ACC 101) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Financial Accounting.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Financial Accounting guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Financial Accounting at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Financial Accounting leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "ACC 103",
    "title": "Introduction to Accounting II",
    "level": 100,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "What are Bad Debts in financial accounting?",
        "options": [
          "Debts owed to banks with high interest rates",
          "Amounts owed by credit customers that are deemed irrecoverable and written off as expenses",
          "Cash borrowed by company directors",
          "Discounts allowed to prompt customers"
        ],
        "correctAnswer": "Amounts owed by credit customers that are deemed irrecoverable and written off as expenses"
      },
      {
        "type": "cbt",
        "question": "What is a Suspense Account used for in bookkeeping?",
        "options": [
          "A temporary account used to record the discrepancy between total debits and credits in a trial balance until errors are found",
          "A secret corporate account for executive bonuses",
          "An account for future unknown capital projects",
          "A foreign currency savings deposit"
        ],
        "correctAnswer": "A temporary account used to record the discrepancy between total debits and credits in a trial balance until errors are found"
      },
      {
        "type": "cbt",
        "question": "What is a Control Account in ledger accounting?",
        "options": [
          "An account that controls physical factory machinery",
          "A summary general ledger account that reflects the aggregate balances of individual subsidiary ledgers",
          "An account monitored exclusively by tax authorities",
          "A bank overdraft account"
        ],
        "correctAnswer": "A summary general ledger account that reflects the aggregate balances of individual subsidiary ledgers"
      },
      {
        "type": "cbt",
        "question": "What is the Imprest System in petty cash management?",
        "options": [
          "A system where the cashier is reimbursed the exact amount spent to restore cash to a predetermined float level",
          "A system where petty cash is never audited",
          "Borrowing cash from personal funds",
          "Paying suppliers strictly via cryptocurrency"
        ],
        "correctAnswer": "A system where the cashier is reimbursed the exact amount spent to restore cash to a predetermined float level"
      },
      {
        "type": "cbt",
        "question": "Which type of error does NOT affect the mathematical agreement of a Trial Balance?",
        "options": [
          "Error of Principle",
          "Single-entry posting error",
          "Addition error in ledger column",
          "Transposition error in one account only"
        ],
        "correctAnswer": "Error of Principle"
      },
      {
        "type": "cbt",
        "question": "How is Cost of Goods Sold (COGS) calculated?",
        "options": [
          "Opening Inventory + Purchases - Closing Inventory",
          "Sales - Gross Profit + Net Profit",
          "Purchases + Expenses - Assets",
          "Closing Inventory - Opening Inventory"
        ],
        "correctAnswer": "Opening Inventory + Purchases - Closing Inventory"
      },
      {
        "type": "cbt",
        "question": "What is Carriage Inwards in accounting?",
        "options": [
          "Transport cost incurred in delivering goods sold to customers",
          "Freight and transport cost incurred in bringing purchased goods into the business premises",
          "Port storage fees on exports",
          "Vehicle license registration fees"
        ],
        "correctAnswer": "Freight and transport cost incurred in bringing purchased goods into the business premises"
      },
      {
        "type": "cbt",
        "question": "What is Working Capital?",
        "options": [
          "Current Assets minus Current Liabilities",
          "Total Assets minus Total Equity",
          "Non-Current Assets plus Cash",
          "Long-term Bank Loans minus Reserves"
        ],
        "correctAnswer": "Current Assets minus Current Liabilities"
      },
      {
        "type": "cbt",
        "question": "In partnership accounting, what is Goodwill?",
        "options": [
          "A mandatory charitable donation",
          "An intangible asset representing the excess value of a business reputation and customer base over its net identifiable assets",
          "A partner personal life insurance",
          "A trade discount granted to friends"
        ],
        "correctAnswer": "An intangible asset representing the excess value of a business reputation and customer base over its net identifiable assets"
      },
      {
        "type": "cbt",
        "question": "Which account records the distribution of net profit among partners (interest on capital, drawings, salary)?",
        "options": [
          "Profit and Loss Account",
          "Partnership Appropriation Account",
          "Revaluation Account",
          "Realization Account"
        ],
        "correctAnswer": "Partnership Appropriation Account"
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Introduction to Accounting (ACC 103) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Introduction to Accounting is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Introduction to Accounting for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Introduction to Accounting integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Introduction to Accounting (ACC 103) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Introduction to Accounting.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Introduction to Accounting guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Introduction to Accounting at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Introduction to Accounting leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "ECO 101",
    "title": "Principles of Economics I",
    "level": 100,
    "semester": "harmattan",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Principles of Economics (ECO 101), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Principles of Economics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Principles of Economics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Principles of Economics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Principles of Economics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Principles of Economics."
      },
      {
        "type": "cbt",
        "question": "At 100 level in ECO 101 (Principles of Economics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Principles of Economics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Principles of Economics (ECO 101)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Principles of Economics?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Principles of Economics, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Principles of Economics (ECO 101)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Principles of Economics?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Principles of Economics?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Principles of Economics (ECO 101) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Principles of Economics is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Principles of Economics for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Principles of Economics integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Principles of Economics (ECO 101) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Principles of Economics.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Principles of Economics guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Principles of Economics at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Principles of Economics leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "MTH 101",
    "title": "Elementary Mathematics I",
    "level": 100,
    "semester": "harmattan",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Elementary Mathematics (MTH 101), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Elementary Mathematics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Elementary Mathematics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Elementary Mathematics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Elementary Mathematics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Elementary Mathematics."
      },
      {
        "type": "cbt",
        "question": "At 100 level in MTH 101 (Elementary Mathematics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Elementary Mathematics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Elementary Mathematics (MTH 101)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Elementary Mathematics?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Elementary Mathematics, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Elementary Mathematics (MTH 101)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Elementary Mathematics?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Elementary Mathematics?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Elementary Mathematics (MTH 101) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Elementary Mathematics is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Elementary Mathematics for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Elementary Mathematics integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Elementary Mathematics (MTH 101) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Elementary Mathematics.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Elementary Mathematics guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Elementary Mathematics at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Elementary Mathematics leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "GST 111",
    "title": "Communication in English I",
    "level": 100,
    "semester": "harmattan",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Communication in English (GST 111), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Communication in English in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Communication in English in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Communication in English?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Communication in English."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Communication in English."
      },
      {
        "type": "cbt",
        "question": "At 100 level in GST 111 (Communication in English), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Communication in English?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Communication in English (GST 111)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Communication in English?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Communication in English, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Communication in English (GST 111)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Communication in English?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Communication in English?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Communication in English (GST 111) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Communication in English is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Communication in English for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Communication in English integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Communication in English (GST 111) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Communication in English.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Communication in English guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Communication in English at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Communication in English leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "LIB 101",
    "title": "Use of Library and Study Skills",
    "level": 100,
    "semester": "harmattan",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Use of Library and Study Skills (LIB 101), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Use of Library and Study Skills in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Use of Library and Study Skills in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Use of Library and Study Skills?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Use of Library and Study Skills."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Use of Library and Study Skills."
      },
      {
        "type": "cbt",
        "question": "At 100 level in LIB 101 (Use of Library and Study Skills), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Use of Library and Study Skills?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Use of Library and Study Skills (LIB 101)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Use of Library and Study Skills?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Use of Library and Study Skills, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Use of Library and Study Skills (LIB 101)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Use of Library and Study Skills?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Use of Library and Study Skills?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Use of Library and Study Skills (LIB 101) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Use of Library and Study Skills is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Use of Library and Study Skills for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Use of Library and Study Skills integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Use of Library and Study Skills (LIB 101) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Use of Library and Study Skills.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Use of Library and Study Skills guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Use of Library and Study Skills at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Use of Library and Study Skills leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "ECO 102",
    "title": "Principles of Economics II",
    "level": 100,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Principles of Economics (ECO 102), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Principles of Economics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Principles of Economics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Principles of Economics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Principles of Economics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Principles of Economics."
      },
      {
        "type": "cbt",
        "question": "At 100 level in ECO 102 (Principles of Economics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Principles of Economics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Principles of Economics (ECO 102)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Principles of Economics?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Principles of Economics, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Principles of Economics (ECO 102)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Principles of Economics?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Principles of Economics?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Principles of Economics (ECO 102) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Principles of Economics is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Principles of Economics for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Principles of Economics integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Principles of Economics (ECO 102) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Principles of Economics.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Principles of Economics guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Principles of Economics at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Principles of Economics leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "MTH 102",
    "title": "Elementary Mathematics II",
    "level": 100,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Elementary Mathematics (MTH 102), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Elementary Mathematics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Elementary Mathematics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Elementary Mathematics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Elementary Mathematics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Elementary Mathematics."
      },
      {
        "type": "cbt",
        "question": "At 100 level in MTH 102 (Elementary Mathematics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Elementary Mathematics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Elementary Mathematics (MTH 102)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Elementary Mathematics?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Elementary Mathematics, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Elementary Mathematics (MTH 102)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Elementary Mathematics?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Elementary Mathematics?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Elementary Mathematics (MTH 102) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Elementary Mathematics is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Elementary Mathematics for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Elementary Mathematics integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Elementary Mathematics (MTH 102) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Elementary Mathematics.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Elementary Mathematics guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Elementary Mathematics at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Elementary Mathematics leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  },
  {
    "code": "GST 121",
    "title": "Use of English II & Logic",
    "level": 100,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of Use of English II & Logic (GST 121), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Use of English II & Logic in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Use of English II & Logic in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Use of English II & Logic?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Use of English II & Logic."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Use of English II & Logic."
      },
      {
        "type": "cbt",
        "question": "At 100 level in GST 121 (Use of English II & Logic), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Use of English II & Logic?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Use of English II & Logic (GST 121)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      },
      {
        "type": "cbt",
        "question": "How do practitioners and researchers address complex constraints in Use of English II & Logic?",
        "options": [
          "Through systematic problem decomposition, structured analysis, and evidence-based modeling.",
          "By abandoning formal problem-solving frameworks.",
          "By modifying the constraints arbitrarily to produce trivial outcomes.",
          "By deferring the analysis indefinitely without resolution."
        ],
        "correctAnswer": "Through systematic problem decomposition, structured analysis, and evidence-based modeling."
      },
      {
        "type": "cbt",
        "question": "In Use of English II & Logic, why is documentation and standardization critical for professional practice?",
        "options": [
          "It restricts access to authorized personnel exclusively.",
          "It replaces all technical innovation with bureaucratic stagnation.",
          "It is solely an administrative burden with no operational value.",
          "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
        ],
        "correctAnswer": "It guarantees auditability, knowledge transfer, safety compliance, and reproducibility."
      },
      {
        "type": "cbt",
        "question": "What is the primary risk of neglecting foundational principles in Use of English II & Logic (GST 121)?",
        "options": [
          "Guaranteed optimization of all resource parameters.",
          "Automatic compliance with national regulatory guidelines.",
          "Accelerated execution speed with no negative repercussions.",
          "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
        ],
        "correctAnswer": "Systemic failure, erroneous conclusions, and compromised structural or analytical integrity."
      },
      {
        "type": "cbt",
        "question": "Which analytical technique is most effective when handling multi-variable challenges in Use of English II & Logic?",
        "options": [
          "Multivariate analysis, sensitivity testing, and parametric optimization.",
          "Single-variable isolation while ignoring all interdependent variables.",
          "Random parameter variation without baseline control.",
          "Intuitive estimation based on unverified assumptions."
        ],
        "correctAnswer": "Multivariate analysis, sensitivity testing, and parametric optimization."
      },
      {
        "type": "cbt",
        "question": "In the context of 100-level curriculum, what is the expected learning outcome for Use of English II & Logic?",
        "options": [
          "Bypassing analytical evaluation in favor of informal conjecture.",
          "Superficial awareness of peripheral concepts without foundational comprehension.",
          "Passive memorization of introductory terminology without practical application.",
          "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
        ],
        "correctAnswer": "Demonstrating comprehensive mastery of core theory, practical problem-solving, and professional ethics."
      },
      {
        "type": "theory",
        "question": "Explain the fundamental theoretical foundation of Use of English II & Logic (GST 121) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "Use of English II & Logic is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in Use of English II & Logic for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in Use of English II & Logic integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to Use of English II & Logic (GST 121) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern Use of English II & Logic.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in Use of English II & Logic guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting Use of English II & Logic at the 100 level.",
        "options": [],
        "correctAnswer": "Recent advancements in Use of English II & Logic leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
      }
    ]
  }
];
