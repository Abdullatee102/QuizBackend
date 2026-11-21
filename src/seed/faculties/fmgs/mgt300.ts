// src/seed/faculties/fmgs/mgt300.ts
import type { SeedCourse } from '../../types.js';

export const mgt300Courses: SeedCourse[] = [
  {
    "code": "MGT 301",
    "title": "Human Resource Management",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Job Analysis and differentiate between a Job Description and a Job Specification.",
        "options": [],
        "correctAnswer": "Job Analysis is the systematic process of collecting and examining information about the responsibilities, duties, and work environment of a specific job. A Job Description outlines the tasks, reporting lines, responsibilities, and operational duties of the job (what the job entails). A Job Specification defines the minimum human qualifications, skills, education, experience, and competencies a candidate must possess to perform the job successfully (who is qualified).",
        "gradingPoints": [
          {
            "concept": "job analysis systematic process gathering information about job duties and environment",
            "weight": 0.4,
            "aliases": [
              "job analysis definition",
              "analyzing job responsibilities"
            ]
          },
          {
            "concept": "job description outlines duties tasks responsibilities what job entails",
            "weight": 0.3,
            "aliases": [
              "job description definition",
              "tasks and responsibilities document"
            ]
          },
          {
            "concept": "job specification outlines qualifications skills competencies required of candidate",
            "weight": 0.3,
            "aliases": [
              "job specification definition",
              "candidate qualifications and skills"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Internal Recruitment and External Recruitment, discussing pros and cons of each.",
        "options": [],
        "correctAnswer": "Internal recruitment fills vacancies from within existing staff (pros: boosts morale, shorter onboarding, lower cost, proven track record; cons: limits fresh ideas, causes internal rivalry, creates another vacancy). External recruitment attracts candidates outside the organization (pros: brings innovative perspectives, wider talent pool, specialized skills; cons: higher advertising/recruiting costs, longer onboarding, cultural fit risk).",
        "gradingPoints": [
          {
            "concept": "internal recruitment pros morale low cost proven record cons insularity vacancy",
            "weight": 0.5,
            "aliases": [
              "internal hiring trade offs",
              "internal recruitment pros cons"
            ]
          },
          {
            "concept": "external recruitment pros fresh ideas specialized skills cons high cost onboarding risk",
            "weight": 0.5,
            "aliases": [
              "external hiring trade offs",
              "external recruitment pros cons"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Performance Appraisal process and describe 360-degree feedback evaluation.",
        "options": [],
        "correctAnswer": "Performance Appraisal is the periodic formal assessment of an employee job performance, accomplishments, and developmental needs against predetermined benchmarks. In 360-degree feedback, performance evaluations are collected anonymously from all around the employee: their supervisor, direct peers, subordinates, customers, as well as a self-appraisal, delivering a comprehensive holistic assessment of strengths and blind spots.",
        "gradingPoints": [
          {
            "concept": "periodic formal evaluation of performance against predetermined standards",
            "weight": 0.4,
            "aliases": [
              "performance appraisal definition",
              "employee evaluation process"
            ]
          },
          {
            "concept": "360 degree feedback gathers input from supervisor peers subordinates customers self",
            "weight": 0.6,
            "aliases": [
              "360 degree evaluation",
              "multi source feedback system"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe standard Training Needs Assessment (TNA) and the ADDIE instructional design model.",
        "options": [],
        "correctAnswer": "A Training Needs Assessment (TNA) analyzes discrepancies between current employee skills and required organizational competencies across organizational, task, and individual levels. The ADDIE instructional model guides training development: Analysis (identifying skill gaps); Design (setting learning objectives); Development (creating training materials); Implementation (delivering workshops); and Evaluation (measuring effectiveness via Kirkpatrick levels).",
        "gradingPoints": [
          {
            "concept": "tna analyzes skill gaps across organizational task individual levels",
            "weight": 0.4,
            "aliases": [
              "training needs assessment",
              "identifying competency gaps"
            ]
          },
          {
            "concept": "addie analysis design development implementation evaluation stages",
            "weight": 0.6,
            "aliases": [
              "addie framework",
              "instructional design stages"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Collective Bargaining and the dispute resolution process in industrial labor relations.",
        "options": [],
        "correctAnswer": "Collective Bargaining is the formal negotiation process between labor unions representing employees and management to determine employment terms, wages, benefits, and working conditions. When an impasse occurs, dispute resolution progresses through: Negotiation (direct talks), Mediation (neutral third-party advisory facilitator), Conciliation, Arbitration (binding decision by neutral arbitrator), and adjudication via the Industrial Court.",
        "gradingPoints": [
          {
            "concept": "negotiation between labor unions and management over terms wages conditions",
            "weight": 0.5,
            "aliases": [
              "collective bargaining definition",
              "union management negotiations"
            ]
          },
          {
            "concept": "dispute escalation negotiation mediation conciliation arbitration industrial court",
            "weight": 0.5,
            "aliases": [
              "labor dispute resolution",
              "mediation and arbitration stages"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Human Resource Planning (HRP) and how do organizations balance labor supply and labor demand?",
        "options": [],
        "correctAnswer": "Human Resource Planning (HRP) is the strategic forecasting of an organization future human talent requirements and availability. Organizations forecast labor demand (via trend analysis, Delphi technique) and internal labor supply (via Markov analysis, skill inventories). If demand exceeds supply, they hire, train, or outsource. If supply exceeds demand, they freeze hiring, offer voluntary retirement, or downsize.",
        "gradingPoints": [
          {
            "concept": "strategic forecasting of future human talent requirements and availability",
            "weight": 0.4,
            "aliases": [
              "hrp definition",
              "workforce planning"
            ]
          },
          {
            "concept": "balances demand vs supply hiring training vs attrition retirement downsizing",
            "weight": 0.6,
            "aliases": [
              "balancing workforce deficits and surpluses",
              "labor surplus and shortage reconciliation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Total Rewards Strategy: Direct Compensation, Indirect Benefits, and Non-Financial Recognition.",
        "options": [],
        "correctAnswer": "A Total Rewards Strategy encompasses everything an employee values in the employment relationship. Direct Financial Compensation includes base salary, overtime, commissions, and performance bonuses. Indirect Financial Compensation (Benefits) includes health insurance, pensions, paid parental leave, and company housing. Non-Financial Rewards include professional development opportunities, work-life balance flexibility, and public achievement recognition.",
        "gradingPoints": [
          {
            "concept": "direct financial compensation base salary commissions bonuses",
            "weight": 0.35,
            "aliases": [
              "direct compensation",
              "salary and cash bonuses"
            ]
          },
          {
            "concept": "indirect financial benefits health insurance pensions leave housing",
            "weight": 0.35,
            "aliases": [
              "employee benefits perks",
              "insurance pensions leave"
            ]
          },
          {
            "concept": "non financial rewards growth flexibility work life balance public recognition",
            "weight": 0.3,
            "aliases": [
              "non monetary recognition",
              "career growth recognition"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Succession Planning and why is it vital for organizational continuity?",
        "options": [],
        "correctAnswer": "Succession Planning is the systematic identification and development of internal employees to fill key executive and leadership roles as incumbents retire, resign, or advance. It is vital for continuity because it prevents catastrophic leadership vacuums, retains high-potential talent through planned career trajectories, and reduces expensive external executive headhunting costs.",
        "gradingPoints": [
          {
            "concept": "systematic identification and grooming of internal talent for key leadership roles",
            "weight": 0.5,
            "aliases": [
              "succession planning definition",
              "leadership pipeline grooming"
            ]
          },
          {
            "concept": "prevents leadership vacuums preserves continuity retains high potential talent",
            "weight": 0.5,
            "aliases": [
              "organizational continuity importance",
              "retains high potential leaders"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Employee Onboarding (Induction) and how it influences new-hire retention.",
        "options": [],
        "correctAnswer": "Onboarding is the structured process of integrating new hires into an organization, familiarizing them with corporate culture, operational tools, compliance standards, and team roles. Effective onboarding accelerates time-to-productivity, alleviates anxiety, clarifies expectations, and fosters early social belonging, which significantly decreases first-year employee turnover.",
        "gradingPoints": [
          {
            "concept": "structured integration of new hires into culture tools processes team roles",
            "weight": 0.5,
            "aliases": [
              "onboarding induction definition",
              "integrating new employees"
            ]
          },
          {
            "concept": "accelerates productivity clarifies expectations reduces early turnover",
            "weight": 0.5,
            "aliases": [
              "onboarding retention impact",
              "lowers first year employee churn"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Diversity, Equity, and Inclusion (DEI) initiatives and their strategic benefits for enterprise management.",
        "options": [],
        "correctAnswer": "Diversity encompasses hiring across diverse demographics (gender, ethnicity, age, background). Equity ensures fair access, opportunity, and compensation tailored to individual needs. Inclusion creates a workplace culture where all voices are welcomed and respected. Strategic benefits include richer problem-solving perspectives, higher creative innovation, improved employer brand reputation, and better understanding of diverse customer markets.",
        "gradingPoints": [
          {
            "concept": "diversity representation equity fair treatment inclusion belonging",
            "weight": 0.5,
            "aliases": [
              "dei definitions",
              "diversity equity inclusion pillars"
            ]
          },
          {
            "concept": "strategic benefits superior innovation problem solving employer brand market empathy",
            "weight": 0.5,
            "aliases": [
              "dei strategic advantages",
              "diverse creative perspectives and brand reputation"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Human Resource Management (MGT 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Human Resource Management in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Human Resource Management in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Human Resource Management?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Human Resource Management."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Human Resource Management."
      },
      {
        "type": "cbt",
        "question": "At 300 level in MGT 301 (Human Resource Management), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Human Resource Management?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Human Resource Management (MGT 301)?",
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
    "code": "MGT 399",
    "title": "SIWES Industrial Attachment",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Industrial Attachment (MGT 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Industrial Attachment in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Industrial Attachment in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Industrial Attachment?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Industrial Attachment."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Industrial Attachment."
      },
      {
        "type": "cbt",
        "question": "At 300 level in MGT 399 (SIWES Industrial Attachment), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Industrial Attachment?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Industrial Attachment (MGT 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Industrial Attachment (MGT 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Industrial Attachment is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Industrial Attachment for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Industrial Attachment integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Industrial Attachment (MGT 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Industrial Attachment.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Industrial Attachment guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Industrial Attachment at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Industrial Attachment leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Industrial Attachment.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Industrial Attachment (MGT 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Industrial Attachment.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Industrial Attachment and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Industrial Attachment. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Industrial Attachment (MGT 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Industrial Attachment mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
