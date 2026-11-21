// src/seed/faculties/fmgs/mkt400.ts
import type { SeedCourse } from '../../types.js';

export const mkt400Courses: SeedCourse[] = [
  {
    "code": "MKT 401",
    "title": "Strategic Marketing Management & Global Marketing",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Porter Generic Strategies: Cost Leadership, Differentiation, and Focus within marketing contexts.",
        "options": [],
        "correctAnswer": "In marketing, Cost Leadership aims to capture market share by offering the lowest prices enabled by scale efficiencies and lean logistics. Differentiation creates unique brand perceptions, premium features, and superior service that command price premiums. Focus concentrates marketing efforts on a narrow niche customer segment or geographic market, serving that specialized niche with tailored differentiation or tailored cost advantages.",
        "gradingPoints": [
          {
            "concept": "cost leadership scale efficiencies lowest industry price",
            "weight": 0.35,
            "aliases": [
              "cost leadership strategy",
              "lowest price market leader"
            ]
          },
          {
            "concept": "differentiation unique brand features premium customer service",
            "weight": 0.35,
            "aliases": [
              "differentiation strategy",
              "unique value proposition"
            ]
          },
          {
            "concept": "focus narrow niche market specialized differentiation or cost focus",
            "weight": 0.3,
            "aliases": [
              "focus niche strategy",
              "tailored niche marketing"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Ansoff Product-Market Growth Matrix: Market Penetration, Market Development, Product Development, and Diversification.",
        "options": [],
        "correctAnswer": "The Ansoff Matrix identifies four growth strategies: 1. Market Penetration (selling existing products in existing markets via promotions, aggressive pricing, or customer retention); 2. Market Development (taking existing products into new geographic or demographic markets); 3. Product Development (creating new products for existing markets); and 4. Diversification (introducing new products into completely new markets; highest risk strategy).",
        "gradingPoints": [
          {
            "concept": "market penetration existing products existing markets market development existing products new markets",
            "weight": 0.5,
            "aliases": [
              "penetration and market development",
              "existing products strategies"
            ]
          },
          {
            "concept": "product development new products existing markets diversification new products new markets",
            "weight": 0.5,
            "aliases": [
              "product development and diversification",
              "new products strategies"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Global Market Entry Modes: Exporting, Licensing/Franchising, Joint Ventures, and Wholly Owned Subsidiaries.",
        "options": [],
        "correctAnswer": "Exporting involves manufacturing domestically and selling goods abroad (lowest financial risk and capital commitment, limited local control). Licensing/Franchising grants foreign entities rights to use intellectual property or business models for royalties (low capital, risk of creating competitors). Joint Ventures establish shared ownership and management with a local partner (shared risk, cultural insight, potential conflict). Wholly Owned Subsidiaries involve direct foreign investment establishing full local ownership (maximum control and profit retention, highest capital risk).",
        "gradingPoints": [
          {
            "concept": "exporting low risk low capital limited market control",
            "weight": 0.25,
            "aliases": [
              "exporting entry mode",
              "indirect direct exporting"
            ]
          },
          {
            "concept": "licensing franchising royalty rights low capital risk of partner copying",
            "weight": 0.25,
            "aliases": [
              "licensing and franchising",
              "intellectual property rights transfer"
            ]
          },
          {
            "concept": "joint ventures shared ownership local insight potential partnership friction",
            "weight": 0.25,
            "aliases": [
              "joint venture alliances",
              "shared capital local partner"
            ]
          },
          {
            "concept": "wholly owned subsidiaries direct investment total control highest financial risk",
            "weight": 0.25,
            "aliases": [
              "foreign direct investment fdi",
              "100% owned subsidiaries"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Standardization (Global) and Adaptation (Localization) marketing strategies in international marketing.",
        "options": [],
        "correctAnswer": "Standardization uses a uniform marketing mix (product, advertising, packaging) across all international countries, leveraging economies of scale and global brand consistency (e.g., iPhone). Adaptation customizes the marketing mix to accommodate local cultural values, consumer tastes, legal regulations, and economic realities of each foreign country (e.g., McDonald spicy menus in India), maximizing local market appeal at higher operating costs.",
        "gradingPoints": [
          {
            "concept": "standardization uniform global marketing mix economies of scale brand consistency",
            "weight": 0.5,
            "aliases": [
              "global standardization",
              "uniform worldwide mix"
            ]
          },
          {
            "concept": "adaptation tailors marketing mix to local cultural regulatory economic differences",
            "weight": 0.5,
            "aliases": [
              "localization adaptation",
              "customized regional marketing"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Customer Relationship Management (CRM) and how does it drive Customer Lifetime Value (CLV)?",
        "options": [],
        "correctAnswer": "CRM is a strategic management philosophy and software platform that tracks, organizes, and manages all interactions with prospective and existing customers across their lifecycle. It drives CLV by analyzing purchasing patterns to deliver targeted cross-selling, automating customer support to resolve complaints rapidly, and personalizing loyalty rewards, thereby reducing churn and maximizing long-term cumulative revenue.",
        "gradingPoints": [
          {
            "concept": "systematic tracking and management of customer lifecycle interactions",
            "weight": 0.5,
            "aliases": [
              "crm strategic definition",
              "managing customer lifecycle"
            ]
          },
          {
            "concept": "drives clv cross selling personalization retention churn reduction",
            "weight": 0.5,
            "aliases": [
              "clv enhancement mechanisms",
              "retention loyalty cross sell"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Digital Marketing Attribution Models: First-Click, Last-Click, Linear, and Data-Driven Attribution.",
        "options": [],
        "correctAnswer": "Attribution models assign financial credit to marketing touchpoints along a consumer conversion path. First-Click gives 100% credit to the initial touchpoint that created awareness. Last-Click gives 100% credit to the final touchpoint clicked immediately before purchase. Linear divides credit equally across all touchpoints in the journey. Data-Driven Attribution uses machine learning to analyze conversion data and assign dynamic proportional credit based on each touchpoint actual statistical influence.",
        "gradingPoints": [
          {
            "concept": "first click initial touchpoint last click final conversion touchpoint",
            "weight": 0.5,
            "aliases": [
              "first touch vs last touch",
              "single touchpoint attribution"
            ]
          },
          {
            "concept": "linear equal distribution data driven machine learning algorithmic credit",
            "weight": 0.5,
            "aliases": [
              "multi touch attribution models",
              "linear and algorithmic attribution"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Omnichannel Marketing and explain how unified brand experiences are achieved across online and offline touchpoints.",
        "options": [],
        "correctAnswer": "Omnichannel marketing harmonizes all customer touchpoints (e-commerce, physical retail, mobile apps, social media, call centers) into a seamless, interconnected brand experience. Unified experiences are achieved by synchronizing master customer profiles, maintaining centralized real-time inventory visibility across warehouses and retail shelves, and enabling cross-channel fulfillment such as buy-online-pickup-in-store (BOPIS) and universal shopping carts.",
        "gradingPoints": [
          {
            "concept": "harmonizes all physical and digital touchpoints into seamless unified journey",
            "weight": 0.5,
            "aliases": [
              "omnichannel marketing definition",
              "unified customer experience"
            ]
          },
          {
            "concept": "synchronized customer profiles unified inventory cross channel fulfillment bopis",
            "weight": 0.5,
            "aliases": [
              "omnichannel enablers",
              "real time inventory cross channel fulfillment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the concept of Sustainable / Green Marketing and the regulatory penalties associated with Greenwashing.",
        "options": [],
        "correctAnswer": "Sustainable or Green Marketing is the development and promotion of products and practices that are environmentally safe, ethically sourced, and minimize carbon footprints. Greenwashing is the deceptive or unsubstantiated marketing practice of misleading consumers into believing a company or product is eco-friendly. Regulatory penalties include legal fines for false advertising, mandatory advertising retractions, and catastrophic brand reputational loss.",
        "gradingPoints": [
          {
            "concept": "development and promotion of eco friendly ethically sourced products",
            "weight": 0.4,
            "aliases": [
              "green marketing definition",
              "sustainable marketing practices"
            ]
          },
          {
            "concept": "greenwashing deceptive eco claims leading to regulatory fines and brand loss",
            "weight": 0.6,
            "aliases": [
              "greenwashing definition and penalties",
              "misleading environmental claims consequences"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is a Marketing Audit and what six major components does it examine?",
        "options": [],
        "correctAnswer": "A Marketing Audit is a comprehensive, systematic, independent, and periodic examination of a company marketing environment, objectives, strategies, and activities to identify problem areas and opportunities. Its six components are: 1. Marketing Environment Audit; 2. Marketing Strategy Audit; 3. Marketing Organization Audit; 4. Marketing Systems Audit; 5. Marketing Productivity Audit; and 6. Marketing Function Audit.",
        "gradingPoints": [
          {
            "concept": "systematic independent comprehensive periodic examination of marketing posture",
            "weight": 0.4,
            "aliases": [
              "marketing audit definition",
              "strategic marketing health check"
            ]
          },
          {
            "concept": "environment strategy organization systems productivity function six components",
            "weight": 0.6,
            "aliases": [
              "six audit components",
              "marketing audit domains"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Viral Marketing and the core psychological triggers that drive Organic Brand Advocacy.",
        "options": [],
        "correctAnswer": "Viral marketing utilizes social networks and digital word-of-mouth to achieve exponential message dissemination similar to a biological virus. Psychological triggers that drive organic brand advocacy include social currency (sharing to look knowledgeable or cool), high-arousal emotional connection (awe, humor, excitement), public visibility, practical value (useful life hacks), and compelling storytelling that embeds the brand naturally.",
        "gradingPoints": [
          {
            "concept": "exponential digital word of mouth diffusion through social networks",
            "weight": 0.4,
            "aliases": [
              "viral marketing definition",
              "exponential word of mouth"
            ]
          },
          {
            "concept": "social currency high arousal emotion practical utility storytelling triggers",
            "weight": 0.6,
            "aliases": [
              "berger contagious triggers",
              "social currency emotion practical value"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Strategic Marketing Management & Global Marketing (MKT 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Strategic Marketing Management & Global Marketing in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Strategic Marketing Management & Global Marketing in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Strategic Marketing Management & Global Marketing?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Strategic Marketing Management & Global Marketing."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Strategic Marketing Management & Global Marketing."
      },
      {
        "type": "cbt",
        "question": "At 400 level in MKT 401 (Strategic Marketing Management & Global Marketing), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Strategic Marketing Management & Global Marketing?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Strategic Marketing Management & Global Marketing (MKT 401)?",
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
    "code": "MKT 499",
    "title": "B.Sc. Final Year Project II",
    "level": 400,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Sc. Final Year Project (MKT 499), what is the primary fundamental objective of this domain?",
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
        "question": "At 400 level in MKT 499 (B.Sc. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Sc. Final Year Project (MKT 499)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Sc. Final Year Project (MKT 499) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Sc. Final Year Project (MKT 499) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Sc. Final Year Project (MKT 499).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Sc. Final Year Project (MKT 499).",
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
