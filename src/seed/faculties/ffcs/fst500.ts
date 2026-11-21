// src/seed/faculties/ffcs/fst500.ts
import type { SeedCourse } from '../../types.js';

export const fst500Courses: SeedCourse[] = [
  {
    "code": "FST 501",
    "title": "Food Quality Control & Product Development",
    "level": 500,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Differentiate between Quality Control (QC) and Quality Assurance (QA) in the food processing industry.",
        "options": [],
        "correctAnswer": "Quality Control (QC) is a reactive, operational inspection process focused on testing, measuring, and inspecting raw materials and finished products to identify and reject defective items before shipment (product-oriented). Quality Assurance (QA) is a proactive, systemic management framework focused on designing, documenting, and auditing processes to prevent defects from occurring in the first place (process-oriented).",
        "gradingPoints": [
          {
            "concept": "qc reactive product oriented inspection testing rejecting defects",
            "weight": 0.5,
            "aliases": [
              "qc inspection focus",
              "testing finished products"
            ]
          },
          {
            "concept": "qa proactive process oriented system preventing defects through standard procedures",
            "weight": 0.5,
            "aliases": [
              "qa prevention focus",
              "quality assurance systems"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the ISO 22000 Food Safety Management System standard and its integration with HACCP and PRP.",
        "options": [],
        "correctAnswer": "ISO 22000 is an international food safety management standard that integrates the principles of HACCP with Prerequisite Programs (PRPs) under an ISO 9001 management framework. It establishes interactive communication along the supply chain, systemic management review, hazard control plans combining Operational PRPs (oPRPs) and Critical Control Points (CCPs), and continual improvement cycles.",
        "gradingPoints": [
          {
            "concept": "international food safety standard integrating haccp with prerequisite programs prps",
            "weight": 0.5,
            "aliases": [
              "iso 22000 standard definition",
              "combines haccp and prps"
            ]
          },
          {
            "concept": "interactive supply chain communication oprps ccps continual improvement",
            "weight": 0.5,
            "aliases": [
              "iso 22000 core pillars",
              "operational prps and ccp management"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Stage-Gate process for New Product Development (NPD) in commercial food companies.",
        "options": [],
        "correctAnswer": "The Stage-Gate process divides NPD into distinct Stages (where development work occurs) separated by decision Gates (where cross-functional executives review deliverables and decide to Go, Kill, Hold, or Recycle): Idea Discovery -> Gate 1 -> Scoping -> Gate 2 -> Business Case Formulation -> Gate 3 -> Kitchen/Pilot Development -> Gate 4 -> Factory Scale-up Testing -> Gate 5 -> Commercial Launch.",
        "gradingPoints": [
          {
            "concept": "staged innovation framework with operational stages and executive decision gates",
            "weight": 0.5,
            "aliases": [
              "stage gate process definition",
              "cooper stage gate model"
            ]
          },
          {
            "concept": "gates evaluate criteria deciding go kill hold or recycle at each milestone",
            "weight": 0.5,
            "aliases": [
              "gate decision criteria",
              "go kill decisions across npd lifecycle"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Statistical Process Control (SPC) and the use of Shewhart Control Charts in food canning operations.",
        "options": [],
        "correctAnswer": "Statistical Process Control (SPC) uses statistical methods to monitor and control a production process to ensure it operates at its full potential without variation. Shewhart Control Charts (e.g., X-bar and R charts) plot sample metrics (can fill weight, seam thickness) over time between an Upper Control Limit (UCL) and Lower Control Limit (LCL). Points drifting outside control limits signal assignable cause variation, prompting immediate machine recalibration before out-of-spec cans are produced.",
        "gradingPoints": [
          {
            "concept": "statistical monitoring of process metrics to detect abnormal variation",
            "weight": 0.4,
            "aliases": [
              "spc definition",
              "statistical process control"
            ]
          },
          {
            "concept": "shewhart charts plot metrics between ucl and lcl detecting out of control trends",
            "weight": 0.6,
            "aliases": [
              "control charts ucl lcl",
              "x bar and r charts detecting drifts"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Total Quality Management (TQM) and how do Deming 14 Points apply to food processing plants?",
        "options": [],
        "correctAnswer": "TQM is an organization-wide management philosophy dedicated to continuous improvement of all processes, products, and services with complete customer satisfaction as the target. Deming 14 points apply by: ceasing dependence on mass inspection (building quality into processes), breaking down departmental barriers between R&D, production, and marketing, driving out fear of reporting hygiene issues, and instituting continuous worker training in food safety.",
        "gradingPoints": [
          {
            "concept": "organization wide philosophy dedicated to continuous quality improvement customer focus",
            "weight": 0.4,
            "aliases": [
              "tqm definition",
              "total quality management"
            ]
          },
          {
            "concept": "deming points building quality in breaking silos continuous training reporting safety",
            "weight": 0.6,
            "aliases": [
              "deming 14 points in food",
              "ceasing mass inspection continuous training"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the role of NAFDAC and SON in food quality regulation and enforcement in Nigeria.",
        "options": [],
        "correctAnswer": "NAFDAC (National Agency for Food and Drug Administration and Control) regulates and controls the manufacture, importation, exportation, advertisement, distribution, sale, and use of food, drugs, and chemicals in Nigeria, issuing mandatory NAFDAC registration numbers. SON (Standards Organisation of Nigeria) establishes mandatory Nigerian Industrial Standards (NIS) for food commodities, inspecting factories and issuing MANCAP quality certification stamps.",
        "gradingPoints": [
          {
            "concept": "nafdac regulates safety import distribution sale issuing registration numbers",
            "weight": 0.5,
            "aliases": [
              "nafdac statutory role",
              "nafdac food safety enforcement"
            ]
          },
          {
            "concept": "son establishes industrial standards nis inspects factories issues mancap certification",
            "weight": 0.5,
            "aliases": [
              "son statutory role",
              "standards organisation of nigeria mancap"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Shelf-Life Testing protocols: Real-Time Storage versus Accelerated Shelf-Life Testing (ASLT).",
        "options": [],
        "correctAnswer": "Real-Time shelf-life testing stores food packages under actual commercial conditions (e.g., 25°C, 65% RH) and periodically samples them for chemical, microbiological, and sensory degradation until failure occurs (accurate but time-consuming). Accelerated Shelf-Life Testing (ASLT) stores food under elevated environmental stress (e.g., 40°C, 85% RH) to speed up kinetic degradation rates, using the Arrhenius kinetic equation (Q10 temperature coefficient) to extrapolate real-time shelf life rapidly.",
        "gradingPoints": [
          {
            "concept": "real time testing under actual ambient conditions periodically sampling to failure",
            "weight": 0.4,
            "aliases": [
              "real time shelf life",
              "ambient condition storage testing"
            ]
          },
          {
            "concept": "aslt stores under elevated stress using arrhenius kinetics q10 to extrapolate shelf life",
            "weight": 0.6,
            "aliases": [
              "accelerated testing aslt",
              "arrhenius equation q10 temperature factor"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Good Manufacturing Practice (GMP) and Good Hygiene Practice (GHP) in food factory design?",
        "options": [],
        "correctAnswer": "GMP and GHP provide foundational hygiene and operational guidelines that prevent contamination in food manufacture: facility layout ensuring linear forward workflow without cross-traffic between raw and cooked zones; rounded coving between walls and floors to facilitate sanitization; food-grade non-corrosive stainless steel contact surfaces; automated handwashing stations; and strict employee hairnets and protective uniform protocols.",
        "gradingPoints": [
          {
            "concept": "foundational guidelines for hygiene and sanitary operations preventing contamination",
            "weight": 0.4,
            "aliases": [
              "gmp ghp definition",
              "sanitary manufacturing prerequisites"
            ]
          },
          {
            "concept": "linear layout segregation of raw cooked coved walls stainless steel surfaces hygiene stations",
            "weight": 0.6,
            "aliases": [
              "factory design principles",
              "hygienic design stainless steel coving"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Traceability and Recall Systems in industrial food supply chains.",
        "options": [],
        "correctAnswer": "Food traceability is the ability to track a food product, its ingredients, and packaging materials through all stages of production, processing, and distribution (one-step-forward, one-step-back rule). A Recall System uses batch lot numbers printed on packaging to rapidly identify, quarantine, and retrieve contaminated or mislabeled food from retail shelves and consumer distribution channels, mitigating public health catastrophes.",
        "gradingPoints": [
          {
            "concept": "ability to trace ingredients and finished products through all supply chain stages",
            "weight": 0.5,
            "aliases": [
              "traceability definition",
              "one step forward one step back tracking"
            ]
          },
          {
            "concept": "recall system uses batch lot numbers to rapidly quarantine and retrieve defective product",
            "weight": 0.5,
            "aliases": [
              "product recall protocols",
              "batch lot retrieval from shelves"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Food Fraud and Economically Motivated Adulteration (EMA) with historical examples.",
        "options": [],
        "correctAnswer": "Food fraud / EMA is the intentional deception of consumers by substituting, diluting, tampering, or misrepresenting food products or ingredients for illicit financial gain. Prominent examples include: diluting milk and adding toxic melamine to artificially inflate Kjeldahl protein readings (2008 scandal), diluting extra virgin olive oil with cheap hazelnut/canola oil, and injecting industrial Sudan dye into palm oil to enhance red coloration.",
        "gradingPoints": [
          {
            "concept": "intentional substitution dilution or adulteration of food for financial gain",
            "weight": 0.5,
            "aliases": [
              "food fraud ema definition",
              "economically motivated adulteration"
            ]
          },
          {
            "concept": "melanine in milk olive oil dilution sudan dye in palm oil examples",
            "weight": 0.5,
            "aliases": [
              "historical food fraud examples",
              "melamine sudan dye olive oil fraud"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Food Quality Control & Product Development (FST 501), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Food Quality Control & Product Development in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Food Quality Control & Product Development in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Food Quality Control & Product Development?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Food Quality Control & Product Development."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Food Quality Control & Product Development."
      },
      {
        "type": "cbt",
        "question": "At 500 level in FST 501 (Food Quality Control & Product Development), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Food Quality Control & Product Development?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Food Quality Control & Product Development (FST 501)?",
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
    "code": "FST 599",
    "title": "B.Tech. Final Year Project II",
    "level": 500,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Tech. Final Year Project (FST 599), what is the primary fundamental objective of this domain?",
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
        "question": "At 500 level in FST 599 (B.Tech. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Tech. Final Year Project (FST 599)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Tech. Final Year Project (FST 599) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Tech. Final Year Project (FST 599) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Tech. Final Year Project (FST 599).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Tech. Final Year Project (FST 599).",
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
