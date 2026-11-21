// src/seed/faculties/ffcs/ntd500.ts
import type { SeedCourse } from '../../types.js';

export const ntd500Courses: SeedCourse[] = [
  {
    "code": "NTD 501",
    "title": "Public Health Nutrition & Dietetics Internship",
    "level": 500,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the Global Nutrition Targets for 2025 endorsed by the World Health Assembly (WHA).",
        "options": [],
        "correctAnswer": "The six WHA global nutrition targets are: 1. 40% reduction in the number of children under 5 who are stunted; 2. 50% reduction of anemia in women of reproductive age; 3. 30% reduction in low birth weight; 4. No increase in childhood overweight; 5. Increase the rate of exclusive breastfeeding in the first 6 months up to at least 50%; and 6. Reduce and maintain childhood wasting to less than 5%.",
        "gradingPoints": [
          {
            "concept": "six wha targets stunting anemia low birth weight overweight breastfeeding wasting",
            "weight": 0.7,
            "aliases": [
              "six global nutrition targets",
              "wha 2025 targets"
            ]
          },
          {
            "concept": "specific percentage reduction benchmarks 40 percent stunting 50 percent anemia 50 percent breastfeeding",
            "weight": 0.3,
            "aliases": [
              "target numerical thresholds",
              "percentage benchmarks wha"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Infant and Young Child Feeding (IYCF) guidelines: Exclusive Breastfeeding and Complementary Feeding.",
        "options": [],
        "correctAnswer": "WHO/UNICEF IYCF guidelines mandate: early initiation of breastfeeding within one hour of birth; Exclusive Breastfeeding (EBF) for the first 6 months of life (no water, liquids, or teas; only breast milk and drops); timely introduction of safe, nutritionally adequate, age-appropriate semi-solid complementary foods at 6 months; and continued breastfeeding alongside complementary foods up to 2 years of age or beyond.",
        "gradingPoints": [
          {
            "concept": "early initiation within 1 hour exclusive breastfeeding for first 6 months with zero water",
            "weight": 0.5,
            "aliases": [
              "exclusive breastfeeding ebf",
              "initiation and 6 months ebf"
            ]
          },
          {
            "concept": "timely complementary feeding introduced at 6 months continued breastfeeding to 2 years",
            "weight": 0.5,
            "aliases": [
              "complementary feeding at 6 months",
              "continued breastfeeding to 2 years"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Nutrition Transition (Popkin) and its role in the global surge of non-communicable diseases (NCDs).",
        "options": [],
        "correctAnswer": "Barry Popkin Nutrition Transition describes the structural shift in human dietary intake and physical activity patterns associated with economic development and urbanization. Populations transition from traditional, fiber-rich, plant-based diets to diets high in saturated fats, animal protein, refined sugars, and ultra-processed foods, accompanied by sedentary screen-based lifestyles, directly triggering the global epidemic of cardiovascular disease, obesity, and diabetes.",
        "gradingPoints": [
          {
            "concept": "shift from traditional high fiber diets to ultra processed high fat sugar diets",
            "weight": 0.5,
            "aliases": [
              "nutrition transition popkin",
              "dietary shift to processed foods"
            ]
          },
          {
            "concept": "coupled with sedentary lifestyles driving surge in obesity type 2 diabetes cardiovascular ncds",
            "weight": 0.5,
            "aliases": [
              "sedentary shift ncd epidemic",
              "drives obesity diabetes and hypertension"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Biofortification and how does it differ from Commercial Industrial Food Fortification?",
        "options": [],
        "correctAnswer": "Commercial industrial fortification adds micronutrients to food vehicles during factory processing (e.g., adding Vitamin A to refined flour or vegetable oil). Biofortification uses conventional selective plant breeding or agronomic biotechnology to increase the nutritional density of staple food crops while they grow in the soil (e.g., Vitamin A-biofortified yellow cassava, orange-fleshed sweet potato, and iron-biofortified pearl millet), reaching remote rural subsistence farmers who buy minimal factory foods.",
        "gradingPoints": [
          {
            "concept": "industrial fortification adds nutrients during factory processing post harvest",
            "weight": 0.4,
            "aliases": [
              "factory fortification",
              "post harvest nutrient addition"
            ]
          },
          {
            "concept": "biofortification breeds crops with higher nutrient density in soil reaching rural farmers",
            "weight": 0.6,
            "aliases": [
              "biofortification definition",
              "yellow cassava orange sweet potato breeding"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Emergency Nutrition interventions: SMART surveys and Cluster Feeding operations during humanitarian crises.",
        "options": [],
        "correctAnswer": "During humanitarian crises (conflict, famine), SMART (Standardized Monitoring and Assessment of Relief and Transitions) methodology conducts rapid, standardized population surveys measuring acute malnutrition (GAM and SAM rates) and crude mortality rates to establish crisis severity. Emergency cluster feeding sets up Blanket Supplementary Feeding Programs (BSFP) for vulnerable populations and Targeted Supplementary Feeding (TSFP) alongside inpatient therapeutic care.",
        "gradingPoints": [
          {
            "concept": "smart surveys standardized rapid methodology assessing gam sam and mortality",
            "weight": 0.5,
            "aliases": [
              "smart methodology in nutrition",
              "rapid emergency surveys gam sam"
            ]
          },
          {
            "concept": "cluster feeding blanket supplementary targeted supplementary and therapeutic inpatient feeding",
            "weight": 0.5,
            "aliases": [
              "cluster feeding interventions",
              "bsfp and tsfp operations"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Behavioral Change Communication (BCC) strategies for maternal and child nutrition programs.",
        "options": [],
        "correctAnswer": "BCC is a strategic interactive process with communities to develop tailored messages and approaches that foster positive nutritional practices. Strategies include: formative research identifying cultural barriers to exclusive breastfeeding, designing community support groups (Mother-to-Mother support groups), interpersonal counselling during antenatal visits, engaging grandmothers and male partners as influencers, and mass media radio dramas promoting diverse complementary feeding.",
        "gradingPoints": [
          {
            "concept": "strategic interactive communication fostering sustained positive nutrition behaviors",
            "weight": 0.4,
            "aliases": [
              "bcc definition in nutrition",
              "social and behavior change sbcc"
            ]
          },
          {
            "concept": "mother to mother support groups interpersonal counselling male involvement radio dramas",
            "weight": 0.6,
            "aliases": [
              "bcc implementation tactics",
              "peer groups counselling mass media"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What are Ready-to-Use Supplementary Foods (RUSF) and how do they differ from RUTF in nutrition programming?",
        "options": [],
        "correctAnswer": "Ready-to-Use Therapeutic Food (RUTF) is an intensive, high-energy, nutrient-dense medical paste specifically formulated to treat Severe Acute Malnutrition (SAM) in children without complications until recovery. Ready-to-Use Supplementary Food (RUSF) is a lipid-based nutrient supplement formulated with lower nutrient concentrations to treat Moderate Acute Malnutrition (MAM) or prevent malnutrition in vulnerable populations during seasonal hunger gaps.",
        "gradingPoints": [
          {
            "concept": "rutf intensive medical paste treating severe acute malnutrition sam",
            "weight": 0.5,
            "aliases": [
              "rutf for sam treatment",
              "therapeutic food for severe malnutrition"
            ]
          },
          {
            "concept": "rusf supplementary paste treating moderate acute malnutrition mam preventing decline",
            "weight": 0.5,
            "aliases": [
              "rusf for mam treatment",
              "supplementary food moderate malnutrition"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Scaling Up Nutrition (SUN) movement and its multi-sectoral approach to reducing stunting.",
        "options": [],
        "correctAnswer": "The SUN movement is a global multi-stakeholder partnership uniting governments, civil society, donors, and businesses to end malnutrition. Its multi-sectoral approach combines Nutrition-Specific interventions (direct actions: breastfeeding promotion, micronutrient supplementation, SAM treatment) with Nutrition-Sensitive interventions (underlying determinants: agriculture food security, water and sanitation WASH, female education, and social safety nets).",
        "gradingPoints": [
          {
            "concept": "global multi stakeholder movement uniting partners to end malnutrition",
            "weight": 0.4,
            "aliases": [
              "sun movement definition",
              "scaling up nutrition partnership"
            ]
          },
          {
            "concept": "combines nutrition specific direct actions with nutrition sensitive wash agriculture education",
            "weight": 0.6,
            "aliases": [
              "nutrition specific vs nutrition sensitive",
              "multi sectoral direct and indirect interventions"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Food-Based Dietary Guidelines (FBDGs) and explain the Nigerian Food Guide pyramid.",
        "options": [],
        "correctAnswer": "Food-Based Dietary Guidelines (FBDGs) provide science-based, culturally tailored dietary advice expressed in terms of everyday foods rather than abstract nutrients. The Nigerian Food Guide pyramid categorizes foods into consumption tiers: Bread, grains, and tubers at the wide base (eat most); Vegetables and fruits on the second tier (eat liberally); Meat, fish, eggs, dairy, and legumes on the third tier (eat moderately); and Fats, oils, and sweets at the narrow apex (eat least).",
        "gradingPoints": [
          {
            "concept": "science based culturally tailored advice expressed in foods rather than nutrients",
            "weight": 0.4,
            "aliases": [
              "fbdg definition",
              "food based guidelines"
            ]
          },
          {
            "concept": "nigerian pyramid grains tubers base vegetables fruits middle animal legumes sweets apex",
            "weight": 0.6,
            "aliases": [
              "nigerian food pyramid tiers",
              "base grains middle vegetables apex fats"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss ethical dilemmas encountered by clinical dietitians during end-of-life care and artificial tube feeding withdrawal.",
        "options": [],
        "correctAnswer": "In end-of-life palliative care, dietitians face ethical dilemmas balancing Autonomy (respecting patient or surrogate advance directives), Beneficence (desire to provide nourishment), and Non-Maleficence (avoiding harm). In terminal dementia or dying patients, artificial tube feeding does not prolong survival or improve comfort, and often causes fluid overload, aspiration pneumonia, and distress. Ethical practice prioritizes comfort feeding by mouth as tolerated and providing compassionate emotional support.",
        "gradingPoints": [
          {
            "concept": "ethical balancing autonomy beneficence non maleficence advance directives",
            "weight": 0.5,
            "aliases": [
              "autonomy beneficence non maleficence",
              "ethical principles in palliative feeding"
            ]
          },
          {
            "concept": "tube feeding in terminal illness causes aspiration overload distress comfort feeding prioritized",
            "weight": 0.5,
            "aliases": [
              "futility of artificial nutrition",
              "comfort feeding over tube feeding"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Public Health Nutrition & Dietetics Internship (NTD 501), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Public Health Nutrition & Dietetics Internship in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Public Health Nutrition & Dietetics Internship in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Public Health Nutrition & Dietetics Internship?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Public Health Nutrition & Dietetics Internship."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Public Health Nutrition & Dietetics Internship."
      },
      {
        "type": "cbt",
        "question": "At 500 level in NTD 501 (Public Health Nutrition & Dietetics Internship), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Public Health Nutrition & Dietetics Internship?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Public Health Nutrition & Dietetics Internship (NTD 501)?",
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
    "code": "NTD 599",
    "title": "B.Tech. Final Year Project II",
    "level": 500,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of B.Tech. Final Year Project (NTD 599), what is the primary fundamental objective of this domain?",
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
        "question": "At 500 level in NTD 599 (B.Tech. Final Year Project), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in B.Tech. Final Year Project (NTD 599)?",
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
        "question": "Explain the fundamental theoretical foundation of B.Tech. Final Year Project (NTD 599) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to B.Tech. Final Year Project (NTD 599) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in B.Tech. Final Year Project (NTD 599).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in B.Tech. Final Year Project (NTD 599).",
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
