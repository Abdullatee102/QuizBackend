// src/seed/faculties/ffcs/fst300.ts
import type { SeedCourse } from '../../types.js';

export const fst300Courses: SeedCourse[] = [
  {
    "code": "FST 301",
    "title": "Food Microbiology & Preservation",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the microbial hurdle technology concept in food preservation and cite four hurdle parameters.",
        "options": [],
        "correctAnswer": "Hurdle Technology combines multiple preservation factors (hurdles) at sub-lethal levels to inhibit microbial growth without compromising sensory quality. Four hurdle parameters include: high temperature (pasteurization), low temperature (refrigeration/chilling), reduced water activity (aw via dehydration or salting), reduced pH (acidification), redox potential (vacuum packaging), and chemical preservatives (sorbates/nitrites).",
        "gradingPoints": [
          {
            "concept": "combines multiple sub lethal preservation barriers to inhibit microbial growth",
            "weight": 0.5,
            "aliases": [
              "hurdle technology definition",
              "multiple barrier preservation concept"
            ]
          },
          {
            "concept": "temperature water activity aw ph redox potential preservatives four hurdles",
            "weight": 0.5,
            "aliases": [
              "four hurdle parameters",
              "temperature aw ph preservatives"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Food Infection and Food Intoxication with representative pathogenic microorganisms.",
        "options": [],
        "correctAnswer": "Food Infection occurs when viable pathogenic microorganisms are ingested with food, colonize the gastrointestinal tract, and cause illness (e.g., Salmonella enterica, Listeria monocytogenes). Food Intoxication occurs when preformed toxic chemical metabolites produced by bacteria growing in food are ingested, causing illness even if the bacteria are killed (e.g., Clostridium botulinum botulinum toxin, Staphylococcus aureus enterotoxin).",
        "gradingPoints": [
          {
            "concept": "food infection ingestion colonization of live pathogens salmonella listeria",
            "weight": 0.5,
            "aliases": [
              "food infection live microbes",
              "viable bacteria ingestion salmonella"
            ]
          },
          {
            "concept": "food intoxication ingestion of preformed bacterial toxins botulinum staph aureus",
            "weight": 0.5,
            "aliases": [
              "food intoxication preformed toxins",
              "toxin ingestion clostridium staphylococcus"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain thermal death time concepts in canning: D-value, z-value, and the 12D concept for Clostridium botulinum.",
        "options": [],
        "correctAnswer": "The D-value (Decimal Reduction Time) is the time in minutes at a given temperature required to destroy 90% (one log cycle) of a microbial population. The z-value is the temperature change in °C required to achieve a ten-fold change in the D-value. The 12D Concept represents commercial sterility in low-acid canning: applying sufficient thermal heat to achieve a 12-decimal reduction in heat-resistant Clostridium botulinum spores, reducing risk to one spore surviving in one trillion cans.",
        "gradingPoints": [
          {
            "concept": "d value time at set temperature reducing microbial population by 90 percent",
            "weight": 0.35,
            "aliases": [
              "d value definition",
              "decimal reduction time 90%"
            ]
          },
          {
            "concept": "z value temperature increase required to change d value tenfold",
            "weight": 0.25,
            "aliases": [
              "z value definition",
              "temperature change for 10x d value"
            ]
          },
          {
            "concept": "12d concept thermal treatment achieving 12 log reductions of botulinum spores",
            "weight": 0.4,
            "aliases": [
              "12d botulinum concept",
              "commercial sterility 12 decimal reduction"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Lactic Acid Fermentation in indigenous food processing (e.g., gari, ogi, fufu).",
        "options": [],
        "correctAnswer": "Lactic acid fermentation uses indigenous lactic acid bacteria (e.g., Lactobacillus plantarum, Leuconostoc mesenteroides) to ferment carbohydrate substrates anaerobically. In cassava (gari/fufu) and maize (ogi), fermentation lowers mash pH to below 4.0, which inhibits spoilage and pathogenic bacteria, detoxifies cyanogenic glucosides (linamarin) in cassava, and develops characteristic sour aroma and extended shelf stability.",
        "gradingPoints": [
          {
            "concept": "anaerobic conversion of carbohydrates by lactic acid bacteria lowering ph",
            "weight": 0.5,
            "aliases": [
              "lab fermentation mechanisms",
              "lactic acid production ph drop"
            ]
          },
          {
            "concept": "inhibits pathogens detoxifies cassava cyanogenic glucosides enhances flavor shelf life",
            "weight": 0.5,
            "aliases": [
              "detoxification of linamarin in gari",
              "pathogen inhibition and sour flavor"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Freeze-Drying (Lyophilization) in food preservation and its primary quality advantages.",
        "options": [],
        "correctAnswer": "Freeze-drying preserves food through sublimation: freezing the food below its triple point, followed by vacuum drying where ice sublimates directly from solid to vapor without passing through a liquid phase. Its primary quality advantages include preserving delicate heat-sensitive nutrients and flavor volatiles, maintaining original food structure and shape, and enabling instant rapid rehydration.",
        "gradingPoints": [
          {
            "concept": "freezes food then sublimates ice directly to vapor under high vacuum",
            "weight": 0.5,
            "aliases": [
              "sublimation under vacuum",
              "freeze drying sublimation principle"
            ]
          },
          {
            "concept": "preserves nutrients flavors shape minimizes shrinkage rapid rehydration",
            "weight": 0.5,
            "aliases": [
              "quality advantages of lyophilization",
              "retains volatile flavors and porosity"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Modified Atmosphere Packaging (MAP) and what gas mixtures are commonly employed?",
        "options": [],
        "correctAnswer": "Modified Atmosphere Packaging (MAP) alters the internal gaseous atmosphere within a sealed food package to suppress microbial respiration and enzymatic spoilage. Common gas mixtures combine Nitrogen (N2: inert filler preventing package collapse), Carbon Dioxide (CO2: antimicrobial agent inhibiting aerobic molds and pseudomonads), and Oxygen (O2: retained at low levels in red meat to maintain oxymyoglobin red bloom or excluded to prevent lipid oxidation).",
        "gradingPoints": [
          {
            "concept": "alters internal gaseous atmosphere inside sealed pack suppressing spoilage",
            "weight": 0.4,
            "aliases": [
              "map packaging definition",
              "protective gas flush packaging"
            ]
          },
          {
            "concept": "nitrogen filler co2 antimicrobial oxygen meat bloom or excluded gas roles",
            "weight": 0.6,
            "aliases": [
              "n2 co2 o2 gas mixtures",
              "roles of nitrogen carbon dioxide oxygen"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Aflatoxins, the fungal species producing them, and mitigation strategies in grain storage.",
        "options": [],
        "correctAnswer": "Aflatoxins are potent, carcinogenic mycotoxins produced by the molds Aspergillus flavus and Aspergillus parasiticus on maize, groundnuts, and grains under warm, humid conditions. Mitigation strategies include rapid grain drying to safe moisture below 12-13%, cleaning and sorting to remove broken discolored kernels, maintaining hermetic storage (e.g., PICS bags), and applying biocontrol agents (Aflasafe) in crop fields.",
        "gradingPoints": [
          {
            "concept": "carcinogenic mycotoxins produced by aspergillus flavus on grains nuts",
            "weight": 0.5,
            "aliases": [
              "aflatoxin definition",
              "aspergillus mold toxins"
            ]
          },
          {
            "concept": "mitigation drying below 13 percent sorting hermetic pics bags biocontrol aflasafe",
            "weight": 0.5,
            "aliases": [
              "aflatoxin control measures",
              "rapid drying hermetic storage aflasafe"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain High-Pressure Processing (HPP) as a non-thermal food preservation technology.",
        "options": [],
        "correctAnswer": "High-Pressure Processing (HPP or Pascalization) subjects packaged foods to intense hydrostatic pressures (400-600 MPa) using water as the transmitting medium. The immense pressure instantaneously inactivates vegetative bacteria, yeasts, and molds by disrupting cell membranes and denaturing critical enzymes, while leaving covalent bonds untouched, thereby preserving fresh taste, color, and heat-labile vitamins.",
        "gradingPoints": [
          {
            "concept": "non thermal preservation using hydrostatic pressure 400 to 600 mpa in water",
            "weight": 0.5,
            "aliases": [
              "hpp pascalization",
              "high hydrostatic pressure processing"
            ]
          },
          {
            "concept": "inactivates vegetative microbes without breaking covalent bonds preserving flavor vitamins",
            "weight": 0.5,
            "aliases": [
              "microbial inactivation mechanism",
              "preserves vitamins and raw fresh taste"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the role of Biofilms in food processing plants and how they contribute to cross-contamination.",
        "options": [],
        "correctAnswer": "A biofilm is a structured community of bacterial cells (e.g., Listeria, Pseudomonas) embedded within a self-produced matrix of extracellular polymeric substances (EPS) adhered to stainless steel surfaces. Biofilms shield bacteria from standard chemical sanitizers and heat, releasing continuous planktonic bacterial cells into processing lines that cross-contaminate finished food products.",
        "gradingPoints": [
          {
            "concept": "bacterial community embedded in self produced extracellular polymeric matrix eps on surfaces",
            "weight": 0.5,
            "aliases": [
              "biofilm definition in food plants",
              "eps matrix bacterial adhesion"
            ]
          },
          {
            "concept": "resists sanitizers detaches cells causing chronic cross contamination of food",
            "weight": 0.5,
            "aliases": [
              "sanitizer resistance cross contamination",
              "persistent contamination source"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of HACCP in food manufacturing and name the seven core principles.",
        "options": [],
        "correctAnswer": "HACCP (Hazard Analysis Critical Control Point) is a systematic preventative approach to food safety that identifies biological, chemical, and physical hazards. The 7 principles are: 1. Conduct a hazard analysis; 2. Determine Critical Control Points (CCPs); 3. Establish critical limits; 4. Establish monitoring procedures; 5. Establish corrective actions; 6. Establish verification procedures; and 7. Establish record-keeping and documentation.",
        "gradingPoints": [
          {
            "concept": "preventative food safety management identifying biological chemical physical hazards",
            "weight": 0.3,
            "aliases": [
              "haccp definition",
              "preventative hazard control"
            ]
          },
          {
            "concept": "hazard analysis ccps critical limits monitoring corrective actions verification documentation 7 principles",
            "weight": 0.7,
            "aliases": [
              "seven haccp principles",
              "hazard ccp limits monitoring corrective verification records"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Food Microbiology & Preservation (FST 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Food Microbiology & Preservation in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Food Microbiology & Preservation in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Food Microbiology & Preservation?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Food Microbiology & Preservation."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Food Microbiology & Preservation."
      },
      {
        "type": "cbt",
        "question": "At 300 level in FST 301 (Food Microbiology & Preservation), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Food Microbiology & Preservation?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Food Microbiology & Preservation (FST 301)?",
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
    "code": "FST 399",
    "title": "SIWES Industrial Attachment",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Industrial Attachment (FST 399), what is the primary fundamental objective of this domain?",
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
        "question": "At 300 level in FST 399 (SIWES Industrial Attachment), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Industrial Attachment (FST 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Industrial Attachment (FST 399) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Industrial Attachment (FST 399) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Industrial Attachment (FST 399).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Industrial Attachment (FST 399).",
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
