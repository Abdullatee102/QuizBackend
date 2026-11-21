// src/seed/faculties/ffcs/ntd300.ts
import type { SeedCourse } from '../../types.js';

export const ntd300Courses: SeedCourse[] = [
  {
    "code": "NTD 301",
    "title": "Clinical Nutrition & Diet Therapy",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Medical Nutrition Therapy (MNT) for managing Type 2 Diabetes Mellitus, highlighting glycemic index and carbohydrate counting.",
        "options": [],
        "correctAnswer": "MNT for Type 2 Diabetes aims to achieve target blood glucose levels, normalize lipid profiles, and prevent macrovascular/microvascular complications. Dietitians use Carbohydrate Counting to match insulin secretion with carbohydrate intake, and prioritize low-Glycemic Index (GI) and high-fiber complex carbohydrates (whole grains, legumes) that digest slowly, preventing postprandial glucose spikes.",
        "gradingPoints": [
          {
            "concept": "aims to achieve glycemic control normalize lipids prevent complications",
            "weight": 0.4,
            "aliases": [
              "diabetes mnt goals",
              "glycemic target control"
            ]
          },
          {
            "concept": "carbohydrate counting low glycemic index high fiber foods avoiding spikes",
            "weight": 0.6,
            "aliases": [
              "carb counting low gi foods",
              "complex carbs and postprandial control"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the DASH diet (Dietary Approaches to Stop Hypertension) and its dietary composition.",
        "options": [],
        "correctAnswer": "The DASH diet is an evidence-based nutritional pattern designed to lower blood pressure. Its dietary composition emphasizes abundant consumption of fruits, vegetables, whole grains, and low-fat dairy products; rich in potassium, calcium, and magnesium; while strictly restricting sodium intake (to under 1,500-2,300 mg/day), saturated fats, red meat, and added sugars.",
        "gradingPoints": [
          {
            "concept": "evidence based nutritional pattern to lower blood pressure and cardiovascular risk",
            "weight": 0.4,
            "aliases": [
              "dash diet definition",
              "hypertension dietary management"
            ]
          },
          {
            "concept": "high fruits vegetables whole grains low fat dairy potassium restriction of sodium saturated fat",
            "weight": 0.6,
            "aliases": [
              "dash dietary composition",
              "low sodium high potassium minerals"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Enteral Nutrition and Parenteral Nutrition in hospitalized patients.",
        "options": [],
        "correctAnswer": "Enteral nutrition delivers liquid nutritional formulas directly into the gastrointestinal tract via feeding tubes (nasogastric, gastrostomy PEG) when patients cannot ingest food orally but maintain a functioning GI tract (preserves gut mucosal barrier, lower cost, lower infection risk). Parenteral nutrition bypasses the gastrointestinal tract entirely, infusing specialized nutrient solutions directly into the bloodstream via peripheral or central intravenous catheters (used when the GI tract is non-functional or obstructed).",
        "gradingPoints": [
          {
            "concept": "enteral tube feeding into functional gastrointestinal tract preserves gut mucosal integrity",
            "weight": 0.5,
            "aliases": [
              "enteral nutrition gi tract",
              "tube feeding nasogastric peg"
            ]
          },
          {
            "concept": "parenteral intravenous infusion bypassing non functional gi tract central line",
            "weight": 0.5,
            "aliases": [
              "parenteral nutrition intravenous",
              "tpn central line catheter"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain nutritional management of Chronic Kidney Disease (CKD) stages 3-4 prior to dialysis.",
        "options": [],
        "correctAnswer": "In CKD stages 3-4, diet therapy focuses on slowing disease progression and preventing uremic toxicity: restricting dietary protein (0.6-0.8 g/kg/day of high biological value protein to reduce urea burden); restricting sodium to control hypertension; monitoring and restricting potassium to prevent fatal cardiac arrhythmias; restricting dietary phosphorus (and prescribing phosphate binders) to prevent renal osteodystrophy; and monitoring fluid intake.",
        "gradingPoints": [
          {
            "concept": "protein restriction 0.6 to 0.8 g per kg reducing nitrogenous uremic waste",
            "weight": 0.4,
            "aliases": [
              "protein restriction in ckd",
              "reduced protein burden"
            ]
          },
          {
            "concept": "sodium restriction potassium monitoring phosphorus restriction fluid balance",
            "weight": 0.6,
            "aliases": [
              "mineral and fluid management ckd",
              "potassium phosphorus sodium control"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is the Nutrition Care Process (NCP) and what four steps comprise its standardized framework?",
        "options": [],
        "correctAnswer": "The Nutrition Care Process (NCP) is a standardized model developed by dietitians to provide high-quality nutritional care. Its four steps are: 1. Nutrition Assessment (collecting dietary, biochemical, anthropometric, and clinical data); 2. Nutrition Diagnosis (identifying specific problem using PES statements: Problem, Etiology, Signs/Symptoms); 3. Nutrition Intervention (formulating goals and implementing diet therapy); and 4. Nutrition Monitoring & Evaluation (tracking progress and outcomes).",
        "gradingPoints": [
          {
            "concept": "standardized framework providing systematic personalized nutritional care",
            "weight": 0.3,
            "aliases": [
              "ncp definition",
              "nutrition care framework"
            ]
          },
          {
            "concept": "assessment diagnosis pes intervention monitoring evaluation four steps",
            "weight": 0.7,
            "aliases": [
              "four ncp steps",
              "adime assessment diagnosis intervention monitoring"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Celiac Disease, its autoimmune mechanism, and dietary management with a Gluten-Free Diet.",
        "options": [],
        "correctAnswer": "Celiac Disease is an autoimmune enteropathy triggered by the ingestion of gluten (prolamin proteins in wheat, barley, rye) in genetically susceptible individuals. Gluten peptides trigger an immune response causing chronic inflammation, blunting of small intestinal villi, and malabsorption of nutrients. Dietary management requires strict, lifelong adherence to a 100% gluten-free diet, eliminating wheat, rye, barley, and non-certified oats, and verifying foods for cross-contact.",
        "gradingPoints": [
          {
            "concept": "autoimmune enteropathy triggered by gluten causing intestinal villous atrophy and malabsorption",
            "weight": 0.5,
            "aliases": [
              "celiac disease mechanism",
              "villous blunting gluten enteropathy"
            ]
          },
          {
            "concept": "lifelong 100 percent gluten free diet eliminating wheat barley rye avoiding cross contact",
            "weight": 0.5,
            "aliases": [
              "gluten free diet management",
              "eliminating gluten sources"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Refeeding Syndrome and how clinical dietitians prevent it in severely malnourished patients.",
        "options": [],
        "correctAnswer": "Refeeding Syndrome is a potentially fatal metabolic disturbance that occurs when aggressive carbohydrate feeding is introduced to severely malnourished patients. Carbohydrate intake triggers massive insulin secretion, causing rapid cellular uptake of glucose, phosphate, potassium, and magnesium, resulting in severe hypophosphatemia, cardiac arrhythmias, and respiratory failure. Dietitians prevent it by starting caloric refeeding low and slow (10-15 kcal/kg/day), correcting electrolyte deficits before feeding, and supplementing thiamine.",
        "gradingPoints": [
          {
            "concept": "metabolic disturbance from aggressive feeding triggering insulin surge hypophosphatemia",
            "weight": 0.5,
            "aliases": [
              "refeeding syndrome mechanism",
              "hypophosphatemia insulin surge"
            ]
          },
          {
            "concept": "prevented by starting low and slow 10 to 15 kcal per kg correcting electrolytes thiamine",
            "weight": 0.5,
            "aliases": [
              "preventing refeeding syndrome",
              "gradual caloric titration thiamine"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe nutritional therapy for Liver Cirrhosis and hepatic encephalopathy.",
        "options": [],
        "correctAnswer": "Nutritional therapy for cirrhosis provides high energy (30-35 kcal/kg/day) and adequate protein (1.2-1.5 g/kg/day, often utilizing branched-chain amino acids BCAAs) to prevent muscle wasting and sarcopenia. In hepatic encephalopathy, historical severe protein restriction is avoided; instead, vegetable and dairy proteins are emphasized over animal proteins, lactulose is administered to trap ammonia in the bowel, and late-evening carbohydrate snacks are prescribed to minimize overnight muscle catabolism.",
        "gradingPoints": [
          {
            "concept": "high energy 30 to 35 kcal per kg adequate protein 1.2 to 1.5 g avoiding sarcopenia",
            "weight": 0.5,
            "aliases": [
              "cirrhosis energy protein requirements",
              "high calorie adequate protein"
            ]
          },
          {
            "concept": "vegetable dairy proteins bcaas lactulose late evening snack for encephalopathy",
            "weight": 0.5,
            "aliases": [
              "encephalopathy management",
              "bcaas and evening snack to prevent catabolism"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain diet therapy in inflammatory bowel disease (IBD: Crohn Disease and Ulcerative Colitis) during acute flare versus remission.",
        "options": [],
        "correctAnswer": "During acute IBD flares, diet therapy focuses on gut rest and reducing bowel irritation: low-residue, low-fiber, lactose-free diets, with exclusive enteral nutrition (EEN) formulas if necessary, and correcting iron/vitamin B12/zinc deficiencies. During clinical remission, patients gradually reintroduce fiber and varied whole foods, identifying personal trigger foods while maintaining high-protein, nutrient-dense anti-inflammatory nutrition.",
        "gradingPoints": [
          {
            "concept": "acute flare low residue low fiber gut rest exclusive enteral nutrition correcting deficiencies",
            "weight": 0.5,
            "aliases": [
              "acute flare diet",
              "low residue low fiber feeding"
            ]
          },
          {
            "concept": "remission gradual fiber reintroduction nutrient dense anti inflammatory diet",
            "weight": 0.5,
            "aliases": [
              "remission diet plan",
              "high protein whole food reintroduction"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss nutritional care in cancer cachexia and managing chemotherapy side effects.",
        "options": [],
        "correctAnswer": "Cancer cachexia is a multifactorial wasting syndrome characterized by progressive loss of skeletal muscle mass driven by systemic pro-inflammatory cytokines. Nutritional care provides energy-dense and protein-dense foods, small frequent meals, and omega-3 fatty acids (EPA) to downregulate inflammation. Chemotherapy side effects are managed symptomatically: nausea (cold, non-greasy foods, ginger), dysgeusia/metallic taste (plastic utensils, tart citrus flavors), and mucositis (soft, non-acidic bland purees).",
        "gradingPoints": [
          {
            "concept": "muscle wasting driven by systemic inflammation energy protein dense intake epa",
            "weight": 0.5,
            "aliases": [
              "cancer cachexia definition management",
              "protein dense feeding and omega 3"
            ]
          },
          {
            "concept": "symptom management nausea cold bland dysgeusia tart flavors mucositis soft purees",
            "weight": 0.5,
            "aliases": [
              "chemotherapy side effect diet",
              "managing nausea dysgeusia and mouth sores"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Clinical Nutrition & Diet Therapy (NTD 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Clinical Nutrition & Diet Therapy in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Clinical Nutrition & Diet Therapy in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Clinical Nutrition & Diet Therapy?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Clinical Nutrition & Diet Therapy."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Clinical Nutrition & Diet Therapy."
      },
      {
        "type": "cbt",
        "question": "At 300 level in NTD 301 (Clinical Nutrition & Diet Therapy), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Clinical Nutrition & Diet Therapy?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Clinical Nutrition & Diet Therapy (NTD 301)?",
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
    "code": "NTD 399",
    "title": "SIWES Internship",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Internship (NTD 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Internship in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Internship in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Internship?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Internship."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Internship."
      },
      {
        "type": "cbt",
        "question": "At 300 level in NTD 399 (SIWES Internship), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Internship?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Internship (NTD 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Internship (NTD 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Internship is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Internship for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Internship integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Internship (NTD 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Internship.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Internship guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Internship at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Internship leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Internship.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Internship (NTD 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Internship.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Internship and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Internship. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Internship (NTD 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Internship mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
