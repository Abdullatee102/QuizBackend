// src/seed/faculties/fmgs/acc300.ts
import type { SeedCourse } from '../../types.js';

export const acc300Courses: SeedCourse[] = [
  {
    "code": "ACC 301",
    "title": "Auditing & Assurance Services",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the fundamental objective of an external statutory audit and define the concept of True and Fair View.",
        "options": [],
        "correctAnswer": "The primary objective of a statutory audit is to enable the independent auditor to express an objective professional opinion on whether the financial statements are prepared in all material respects in accordance with applicable financial reporting frameworks (e.g., IFRS/GAAP). A True and Fair View implies that financial statements are free from material misstatements, objectively reflect economic reality, and adhere to accounting standards without misleading users.",
        "gradingPoints": [
          {
            "concept": "independent professional opinion on financial statements in accordance with framework",
            "weight": 0.5,
            "aliases": [
              "statutory audit objective",
              "independent audit opinion on statements"
            ]
          },
          {
            "concept": "true and fair view free from material misstatements reflects economic reality",
            "weight": 0.5,
            "aliases": [
              "true and fair view definition",
              "unbiased objective reflection of accounts"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Audit Risk and its three constituent components: Inherent Risk, Control Risk, and Detection Risk.",
        "options": [],
        "correctAnswer": "Audit Risk is the risk that an auditor expresses an inappropriate clean opinion when financial statements are materially misstated. Inherent Risk is the susceptibility of an assertion or account to material misstatement assuming zero internal controls. Control Risk is the risk that internal controls fail to prevent or detect material misstatement. Detection Risk is the risk that audit procedures fail to uncover existing material misstatements.",
        "gradingPoints": [
          {
            "concept": "audit risk expressing clean opinion when statements materially misstated",
            "weight": 0.25,
            "aliases": [
              "audit risk definition",
              "risk of inappropriate audit opinion"
            ]
          },
          {
            "concept": "inherent risk susceptibility before internal controls",
            "weight": 0.25,
            "aliases": [
              "inherent risk definition",
              "raw account vulnerability"
            ]
          },
          {
            "concept": "control risk internal controls fail to catch error",
            "weight": 0.25,
            "aliases": [
              "control risk definition",
              "failure of entity controls"
            ]
          },
          {
            "concept": "detection risk auditor substantive testing fails to discover error",
            "weight": 0.25,
            "aliases": [
              "detection risk definition",
              "auditor testing blind spot"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the five fundamental ethical principles outlined in the IFAC/ICAN Code of Ethics for Professional Accountants.",
        "options": [],
        "correctAnswer": "The five fundamental ethical principles are: 1. Integrity (straightforwardness and honesty in all professional relationships); 2. Objectivity (not allowing bias, conflict of interest, or undue influence to override judgments); 3. Professional Competence and Due Care (maintaining professional knowledge and diligence); 4. Confidentiality (respecting confidentiality of client information); and 5. Professional Behavior (complying with laws and avoiding actions discrediting the profession).",
        "gradingPoints": [
          {
            "concept": "integrity honesty objectivity impartiality",
            "weight": 0.4,
            "aliases": [
              "integrity and objectivity",
              "honesty and lack of bias"
            ]
          },
          {
            "concept": "professional competence due care confidentiality professional behavior",
            "weight": 0.6,
            "aliases": [
              "competence confidentiality behavior",
              "due care secrecy professional conduct"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Materiality in auditing and how does an auditor establish planning materiality?",
        "options": [],
        "correctAnswer": "Information is material if its omission or misstatement could reasonably influence the economic decisions of users taken on the basis of the financial statements. An auditor establishes planning materiality by applying a professional percentage benchmark to a chosen financial base (e.g., 0.5%–1% of Gross Revenue, 5% of Profit Before Tax, or 1%–2% of Total Assets) taking into account risk and stakeholder sensitivity.",
        "gradingPoints": [
          {
            "concept": "omission or misstatement influencing economic decisions of financial statement users",
            "weight": 0.5,
            "aliases": [
              "materiality definition",
              "threshold influencing user decisions"
            ]
          },
          {
            "concept": "percentage benchmark applied to financial base revenue profit total assets",
            "weight": 0.5,
            "aliases": [
              "planning materiality calculation",
              "benchmark on profit or revenue"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the four types of Audit Opinions that an external auditor can issue: Unqualified, Qualified, Adverse, and Disclaimer of Opinion.",
        "options": [],
        "correctAnswer": "An Unqualified (Clean) Opinion states financial statements present a true and fair view in all material respects. A Qualified Opinion (\"Except for...\") is issued when misstatements or lack of evidence are material but not pervasive. An Adverse Opinion is issued when misstatements are both material and pervasive, rendering statements misleading. A Disclaimer of Opinion is issued when inability to obtain sufficient appropriate evidence is both material and pervasive.",
        "gradingPoints": [
          {
            "concept": "unqualified clean true and fair qualified material but not pervasive",
            "weight": 0.5,
            "aliases": [
              "clean vs qualified opinion",
              "unqualified and except for opinions"
            ]
          },
          {
            "concept": "adverse material and pervasive misstatement disclaimer pervasive limitation on scope",
            "weight": 0.5,
            "aliases": [
              "adverse and disclaimer opinions",
              "pervasive misstatement vs scope limitation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the difference between Substantive Procedures and Tests of Controls in audit methodology.",
        "options": [],
        "correctAnswer": "Tests of Controls are audit procedures designed to evaluate the operational effectiveness of client internal controls in preventing or detecting material misstatements (e.g., inspecting approval signatures or testing user access logs). Substantive Procedures are audit tests designed to directly detect material monetary misstatements at the assertion level, comprising Substantive Analytical Procedures and Tests of Details (e.g., physical stock counts, bank confirmations).",
        "gradingPoints": [
          {
            "concept": "tests of controls evaluate operational effectiveness of client internal controls",
            "weight": 0.5,
            "aliases": [
              "control testing",
              "evaluating control effectiveness"
            ]
          },
          {
            "concept": "substantive procedures directly detect monetary misstatements tests of details analytical",
            "weight": 0.5,
            "aliases": [
              "substantive testing",
              "detecting monetary errors directly"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What constitutes Sufficient Appropriate Audit Evidence according to ISA 500?",
        "options": [],
        "correctAnswer": "Sufficient relates to the quantity of audit evidence, influenced by the auditor assessment of risk and quality of evidence. Appropriate relates to the quality of audit evidence, encompassing relevance (logical connection to the audit assertion) and reliability (influenced by its source, external independent sources being more reliable than internal client documents, and original documents being more reliable than photocopies).",
        "gradingPoints": [
          {
            "concept": "sufficiency measures quantity of audit evidence needed",
            "weight": 0.4,
            "aliases": [
              "quantity of evidence",
              "sufficient measure of volume"
            ]
          },
          {
            "concept": "appropriateness measures quality relevance to assertion and reliability of source",
            "weight": 0.6,
            "aliases": [
              "quality relevance reliability",
              "relevance and reliability of evidence"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain External Confirmations (ISA 505) and describe Positive versus Negative confirmation requests.",
        "options": [],
        "correctAnswer": "External confirmation is direct written evidence obtained by the auditor from an independent third party (e.g., bank, debtor). In a Positive Confirmation, the third party must respond directly to the auditor in all cases, confirming whether they agree or disagree with the stated balance. In a Negative Confirmation, the third party is asked to respond only if they disagree with the stated balance (provides weaker audit evidence).",
        "gradingPoints": [
          {
            "concept": "direct written evidence from independent third party bank debtor",
            "weight": 0.4,
            "aliases": [
              "external confirmation isa 505",
              "direct third party verification"
            ]
          },
          {
            "concept": "positive requires response in all cases negative requires response only on disagreement",
            "weight": 0.6,
            "aliases": [
              "positive vs negative confirmation",
              "response required vs response on dispute"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Management Letter (Letter of Weakness) issued by external auditors following an audit.",
        "options": [],
        "correctAnswer": "A Management Letter is a formal written communication sent by the auditor to those charged with governance (Board Audit Committee) detailing internal control deficiencies identified during the audit. It describes the weakness observed, the potential operational or financial risk it poses, and constructive auditor recommendations for remedial action.",
        "gradingPoints": [
          {
            "concept": "written communication to governance detailing internal control deficiencies",
            "weight": 0.5,
            "aliases": [
              "management letter definition",
              "letter of weakness to board"
            ]
          },
          {
            "concept": "details observed weakness financial risk and actionable recommendations",
            "weight": 0.5,
            "aliases": [
              "structure of management letter",
              "deficiency risk and recommendation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the auditor statutory responsibilities regarding Fraud Detection according to ISA 240.",
        "options": [],
        "correctAnswer": "Primary responsibility for prevention and detection of fraud rests with management and governance. The auditor responsibility under ISA 240 is to obtain reasonable assurance that financial statements as a whole are free from material misstatement whether caused by error or fraud, maintaining professional skepticism throughout the audit and actively investigating fraud risk factors (e.g., management override of controls).",
        "gradingPoints": [
          {
            "concept": "primary fraud prevention rests with management and governance",
            "weight": 0.4,
            "aliases": [
              "management responsibility for fraud",
              "primary role of governance"
            ]
          },
          {
            "concept": "auditor obtains reasonable assurance maintains professional skepticism investigates override",
            "weight": 0.6,
            "aliases": [
              "auditor reasonable assurance isa 240",
              "professional skepticism and fraud risks"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Auditing & Assurance Services (ACC 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Auditing & Assurance Services in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Auditing & Assurance Services in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Auditing & Assurance Services?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Auditing & Assurance Services."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Auditing & Assurance Services."
      },
      {
        "type": "cbt",
        "question": "At 300 level in ACC 301 (Auditing & Assurance Services), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Auditing & Assurance Services?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Auditing & Assurance Services (ACC 301)?",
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
    "code": "ACC 303",
    "title": "Management Accounting",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Activity-Based Costing (ABC) and contrast it with Traditional Volume-Based Overhead Absorption.",
        "options": [],
        "correctAnswer": "Traditional costing pools overheads into broad departments and absorbs them using a single volume-based driver (e.g., machine hours or direct labor hours), which distorts product costs in diverse production settings. Activity-Based Costing (ABC) assigns overhead costs to specific business activities (e.g., setup, inspection, purchasing) and assigns costs to products based on their actual consumption of individual Cost Drivers, yielding accurate product profitability.",
        "gradingPoints": [
          {
            "concept": "traditional uses single volume driver distorting product costs",
            "weight": 0.5,
            "aliases": [
              "traditional overhead absorption",
              "volume based distortion"
            ]
          },
          {
            "concept": "abc identifies activities cost pools and assigns costs via cost drivers",
            "weight": 0.5,
            "aliases": [
              "activity based costing mechanisms",
              "cost pools and cost drivers"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Marginal Costing and Absorption Costing, illustrating how profit differs when inventory levels fluctuate.",
        "options": [],
        "correctAnswer": "Absorption costing treats both fixed and variable production overheads as product costs, carrying fixed overhead in inventory valuation. Marginal costing treats fixed overhead strictly as a period cost written off immediately. When production exceeds sales (inventory rises), Absorption Costing reports higher profit than Marginal Costing because fixed overhead is deferred in closing inventory. When sales exceed production, Marginal Costing reports higher profit.",
        "gradingPoints": [
          {
            "concept": "absorption includes fixed overhead in inventory marginal writes off as period expense",
            "weight": 0.5,
            "aliases": [
              "absorption vs marginal product cost",
              "inventory valuation difference"
            ]
          },
          {
            "concept": "when inventory increases absorption profit higher when inventory falls marginal profit higher",
            "weight": 0.5,
            "aliases": [
              "profit reconciliation inventory change",
              "inventory fluctuations impact on profit"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Cost-Volume-Profit (CVP) analysis assumptions and limitations in corporate decision-making.",
        "options": [],
        "correctAnswer": "CVP analysis models the relationship between operating costs, production volumes, and profit. Key assumptions include: selling price per unit remains constant, costs are linear and separable into fixed and variable components, unit variable cost is constant, productivity and efficiency are unchanged, and inventory changes are zero (sales equals production). Limitations include unrealistic linearity over long ranges and difficulty separating semi-variable costs.",
        "gradingPoints": [
          {
            "concept": "models relationship between costs volume and operational profit",
            "weight": 0.3,
            "aliases": [
              "cvp analysis definition",
              "break even modeling"
            ]
          },
          {
            "concept": "assumptions constant price linear costs constant unit variable cost zero inventory delta",
            "weight": 0.5,
            "aliases": [
              "cvp assumptions",
              "linear costs constant selling price"
            ]
          },
          {
            "concept": "limitations non linear real world curves stepped fixed costs product mix changes",
            "weight": 0.2,
            "aliases": [
              "cvp limitations",
              "unrealistic linearity assumption"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Limiting Factor Analysis (Key Factor Analysis) in short-term profit maximization decisions.",
        "options": [],
        "correctAnswer": "A limiting factor is a production constraint that restricts business activity (e.g., shortage of direct labor hours, machine capacity, or raw materials). To maximize short-term profit with a single limiting factor, an enterprise should rank products based on their Contribution Margin per unit of Limiting Factor (Contribution / Limiting Factor per unit) and allocate scarce resources to the highest-ranked products first.",
        "gradingPoints": [
          {
            "concept": "limiting factor restricts production capacity labor materials machine hours",
            "weight": 0.4,
            "aliases": [
              "key factor constraint",
              "production bottleneck"
            ]
          },
          {
            "concept": "rank products by contribution per unit of limiting factor allocate scarce resource to highest",
            "weight": 0.6,
            "aliases": [
              "contribution per limiting factor",
              "optimal production plan ranking"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Balanced Scorecard by Kaplan and Norton and its four operational perspectives in management control.",
        "options": [],
        "correctAnswer": "The Balanced Scorecard is a strategic performance measurement system that supplements traditional lagging financial indicators with leading operational measures. Its four perspectives are: 1. Financial Perspective (e.g., ROI, cash flow); 2. Customer Perspective (e.g., customer satisfaction, retention); 3. Internal Business Processes (e.g., cycle time, quality defect rate); and 4. Learning and Growth (e.g., employee training, IT innovation).",
        "gradingPoints": [
          {
            "concept": "balances financial metrics with operational leading indicators",
            "weight": 0.4,
            "aliases": [
              "balanced scorecard definition",
              "holistic strategic control"
            ]
          },
          {
            "concept": "financial customer internal business processes learning and growth perspectives",
            "weight": 0.6,
            "aliases": [
              "four scorecard perspectives",
              "kaplan and norton four domains"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Incremental Budgeting and Zero-Based Budgeting (ZBB).",
        "options": [],
        "correctAnswer": "Incremental Budgeting takes the previous period actual or budgeted figures and adjusts them by an incremental percentage for inflation and growth; it is quick but encourages budgetary slack and perpetuates waste. Zero-Based Budgeting (ZBB) requires every departmental manager to justify all proposed expenditures from a zero baseline for each new budget cycle, tying every dollar to business objectives and eliminating inefficient historical spending.",
        "gradingPoints": [
          {
            "concept": "incremental adjusts prior budget by percentage quick but perpetuates waste",
            "weight": 0.5,
            "aliases": [
              "incremental budgeting",
              "historical baseline plus percentage"
            ]
          },
          {
            "concept": "zbb justifies every expense from zero base eliminates waste tied to objectives",
            "weight": 0.5,
            "aliases": [
              "zero based budgeting zbb",
              "zero baseline expenditure justification"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Transfer Pricing in decentralized divisional corporations and contrast Market-based, Cost-based, and Negotiated transfer prices.",
        "options": [],
        "correctAnswer": "Transfer pricing is the internal price charged when one autonomous division of an enterprise sells goods or services to another division within the same firm. Market-based pricing sets the transfer price at external market competitive rates (ideal when active markets exist). Cost-based pricing uses full cost or variable cost plus markup (used when no external market exists). Negotiated pricing lets divisional managers negotiate terms freely.",
        "gradingPoints": [
          {
            "concept": "internal price charged for goods services transferred between corporate divisions",
            "weight": 0.4,
            "aliases": [
              "transfer pricing definition",
              "internal goods pricing"
            ]
          },
          {
            "concept": "market based cost based negotiated transfer pricing mechanisms",
            "weight": 0.6,
            "aliases": [
              "three transfer price methods",
              "market vs cost vs negotiated"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Standard Costing and explain Material Price Variance and Material Usage Variance.",
        "options": [],
        "correctAnswer": "Standard Costing establishes predetermined target costs per unit for direct materials, labor, and overhead to benchmark against actual performance. Material Price Variance measures the difference between actual price paid and standard price expected: MPV = (Standard Price - Actual Price) × Actual Quantity Purchased. Material Usage Variance measures the difference between actual quantity consumed and standard quantity allowed: MUV = (Standard Quantity Allowed - Actual Quantity Consumed) × Standard Price.",
        "gradingPoints": [
          {
            "concept": "predetermined target costs benchmarked against actual costs",
            "weight": 0.4,
            "aliases": [
              "standard costing definition",
              "predetermined cost benchmarking"
            ]
          },
          {
            "concept": "mpv sp minus ap times aq muv sq minus aq times sp formulas",
            "weight": 0.6,
            "aliases": [
              "price and usage variance formulas",
              "material variances calculation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Target Costing and how is the Target Cost calculated from Target Price and Desired Profit Margin?",
        "options": [],
        "correctAnswer": "Target Costing is a customer-oriented cost management approach practiced during product development. Rather than calculating cost and adding markup, it works backward from competitive market reality: Target Cost = Target Selling Price - Desired Profit Margin. If projected cost exceeds target cost, cross-functional engineering teams use Value Engineering to eliminate unnecessary costs without degrading customer value.",
        "gradingPoints": [
          {
            "concept": "customer focused pricing target cost equals target price minus desired profit",
            "weight": 0.6,
            "aliases": [
              "target costing formula",
              "market driven cost planning"
            ]
          },
          {
            "concept": "value engineering redesigns product eliminating waste to hit target cost",
            "weight": 0.4,
            "aliases": [
              "value engineering role",
              "cost reduction during design"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Return on Investment (ROI) versus Residual Income (RI) in divisional performance evaluation.",
        "options": [],
        "correctAnswer": "ROI measures divisional profitability relative to invested capital: ROI = Controllable Operating Profit / Controllable Capital Employed; its drawback is that division managers may reject profitable corporate projects if the project ROI is lower than their current high division average (sub-optimization). Residual Income is the operating profit earned above the cost of capital: RI = Operating Profit - (Cost of Capital × Capital Employed); it aligns divisional incentives with total corporate wealth maximization.",
        "gradingPoints": [
          {
            "concept": "roi ratio profit over capital drawback sub optimization rejecting good projects",
            "weight": 0.5,
            "aliases": [
              "roi formula drawback",
              "sub optimal project rejection"
            ]
          },
          {
            "concept": "ri absolute profit above cost of capital aligns goal congruence",
            "weight": 0.5,
            "aliases": [
              "residual income formula",
              "ri overcomes roi sub optimization"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Management Accounting (ACC 303), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Management Accounting in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Management Accounting in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Management Accounting?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Management Accounting."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Management Accounting."
      },
      {
        "type": "cbt",
        "question": "At 300 level in ACC 303 (Management Accounting), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Management Accounting?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Management Accounting (ACC 303)?",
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
    "code": "ACC 399",
    "title": "SIWES Industrial Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Industrial Training (ACC 399), what is the primary fundamental objective of this domain?",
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
        "question": "At 300 level in ACC 399 (SIWES Industrial Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Industrial Training (ACC 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Industrial Training (ACC 399) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Industrial Training (ACC 399) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Industrial Training (ACC 399).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Industrial Training (ACC 399).",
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
