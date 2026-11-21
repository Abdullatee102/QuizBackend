// src/seed/faculties/frnr/afm300.ts
import type { SeedCourse } from '../../types.js';

export const afm300Courses: SeedCourse[] = [
  {
    "code": "AFM 301",
    "title": "Fish Hatchery Management, Breeding & Nutrition",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Detail the protocol for induced artificial spawning in Clarias gariepinus using synthetic hormones (Ovaprim) and pituitary gland extract.",
        "options": [],
        "correctAnswer": "Induced spawning involves: 1. Broodstock selection: selecting gravid females with soft distended bellies and reddish urogenital papillae, and mature males with vascularized pointed papillae; 2. Hormone administration: injecting Ovaprim (salmon gonadotropin releasing hormone analogue sGnRHa + domperidone dopamine antagonist) at 0.5 mL/kg body weight intramuscularly above the lateral line; 3. Latency period calculation: incubating injected females for ~10-14 hours depending inversely on water temperature (e.g., 10-11 hours at 28-30°C); 4. Stripping and fertilization: gently stripping eggs into dry plastic bowls, sacrificing male to excise testes, macerating sperm over eggs, and activating motility with clean saline/water; 5. Incubation on kakaban substrata in flow-through hatching troughs until emergence at 24-36 hours.",
        "gradingPoints": [
          {
            "concept": "broodstock selection gravid female criteria mature male papilla",
            "weight": 0.3,
            "aliases": [
              "broodstock selection criteria",
              "gravid female selection"
            ]
          },
          {
            "concept": "hormone dosage Ovaprim 0.5ml/kg latency period temperature dependent",
            "weight": 0.4,
            "aliases": [
              "Ovaprim injection and latency period",
              "hormone dosage and temperature calculation"
            ]
          },
          {
            "concept": "stripping milt maceration dry fertilization kakaban incubation flow-through",
            "weight": 0.3,
            "aliases": [
              "stripping fertilization kakaban substrate",
              "egg incubation protocol"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the nutritional requirements of fish, focusing on essential amino acids, protein-to-energy ratio, and Feed Conversion Ratio (FCR).",
        "options": [],
        "correctAnswer": "Fish have high dietary protein requirements (35-45% crude protein for carnivorous catfish fingerlings) due to using amino acids for protein synthesis and gluconeogenesis. There are 10 essential amino acids (arginine, histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine). The dietary Protein-to-Energy (P:E) ratio must be optimized: insufficient non-protein energy (lipids/carbohydrates) forces costly protein deamination for energy, while excess energy reduces feed intake causing hepatic lipid accumulation. Feed Conversion Ratio (FCR = Total Feed Fed / Wet Weight Gain) measures feed efficiency, with values around 1.0 to 1.3 representing high-efficiency modern commercial diets.",
        "gradingPoints": [
          {
            "concept": "crude protein requirements 10 essential amino acids catfish fingerlings",
            "weight": 0.4,
            "aliases": [
              "protein and amino acid requirements",
              "essential amino acids fish"
            ]
          },
          {
            "concept": "protein to energy ratio sparing protein with non-protein lipids carbohydrates",
            "weight": 0.3,
            "aliases": [
              "P:E ratio protein sparing effect",
              "energy balance in fish nutrition"
            ]
          },
          {
            "concept": "FCR formula total feed divided by weight gain efficiency values 1.0 to 1.3",
            "weight": 0.3,
            "aliases": [
              "FCR definition and formula",
              "feed conversion ratio calculation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Recirculating Aquaculture Systems (RAS) architecture and explain biological nitrification biofilter mechanics.",
        "options": [],
        "correctAnswer": "A Recirculating Aquaculture System (RAS) reuses 90-99% of culture water through continuous closed-loop filtration units: 1. Mechanical solid removal (drum screen filters or swirl separators) removing settleable feces and uneaten feed; 2. Biological filter (fluidized sand or moving bed biofilm reactor MBBR) where autotrophic nitrifying bacteria convert toxic ammonia: Nitrosomonas oxidizes total ammonia nitrogen (TAN) to nitrite (NO2-), and Nitrobacter oxidizes nitrite to relatively non-toxic nitrate (NO3-); 3. Degassing / CO2 stripping cascades; 4. Pure oxygen injection (oxygen cones); 5. Ultraviolet (UV) disinfection or ozonation controlling microbial pathogens.",
        "gradingPoints": [
          {
            "concept": "mechanical filtration drum screen swirl separator removing solids",
            "weight": 0.3,
            "aliases": [
              "mechanical solids removal RAS",
              "drum filter solids separation"
            ]
          },
          {
            "concept": "biological filter Nitrosomonas oxidizing ammonia to nitrite Nitrobacter oxidizing to nitrate",
            "weight": 0.5,
            "aliases": [
              "biological nitrification in RAS",
              "Nitrosomonas Nitrobacter biofilter mechanism"
            ]
          },
          {
            "concept": "degassing oxygen cones UV ozonation disinfection closed loop reuse",
            "weight": 0.2,
            "aliases": [
              "RAS water treatment train",
              "oxygenation and sterilization RAS"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain common parasitic and bacterial diseases in farmed catfish: Columnaris, Edwardsiellosis, and Trichodina.",
        "options": [],
        "correctAnswer": "1. Columnaris (Flavobacterium columnare): gram-negative bacterium causing saddleback lesions, necrotic gill rot, and skin ulcerations, exacerbated by warm water and overcrowding; treated with potassium permanganate or oxytetracycline; 2. Edwardsiellosis / Enteric Septicemia of Catfish (Edwardsiella ictaluri): causes acute septicemia, hole-in-the-head cranial lesions, exophthalmia (pop-eye), and visceral hemorrhages; treated with florfenicol-medicated feeds; 3. Trichodiniasis (Trichodina spp.): disc-shaped ciliated protozoan parasite infesting skin and gills causing excessive mucus secretion, flashing behavior, and respiratory distress; treated with formalin or sodium chloride salt baths.",
        "gradingPoints": [
          {
            "concept": "Columnaris Flavobacterium saddleback lesions gill rot ulcerations",
            "weight": 0.35,
            "aliases": [
              "Columnaris pathology and symptoms",
              "Flavobacterium columnare saddleback"
            ]
          },
          {
            "concept": "Edwardsiella ictaluri hole in the head enteric septicemia visceral hemorrhages",
            "weight": 0.35,
            "aliases": [
              "ESC Edwardsiellosis hole in head",
              "enteric septicemia of catfish"
            ]
          },
          {
            "concept": "Trichodina ciliated protozoan excessive mucus flashing salt formalin bath",
            "weight": 0.3,
            "aliases": [
              "Trichodina parasite pathology",
              "protozoan infestation treatment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the management of Live Food Cultures (Rotifers, Artemia nauplii, Moina) in commercial fish hatcheries.",
        "options": [],
        "correctAnswer": "First-feeding fish larvae possess tiny mouths and immature digestive tracts lacking functional stomach acid and pepsins, unable to digest formulated dry micro-pellets. Live feeds provide exogenous digestive enzymes and required movement cues: 1. Rotifers (Brachionus plicatilis): cultured on microalgae (Chlorella) and enriched with DHA/EPA emulsions for marine/brackish larvae; 2. Artemia salina cysts: decapsulated and hatched in aerated conical incubators at 28°C under continuous light for 24 hours to harvest highly nutritious swimming nauplii; 3. Cladocerans (Moina, Daphnia): cultured in organic-fertilized outdoor earthen pools for freshwater fry weaning.",
        "gradingPoints": [
          {
            "concept": "larval mouth gape digestive enzyme deficiency requiring live prey cues",
            "weight": 0.4,
            "aliases": [
              "importance of live food larval rearing",
              "exogenous enzymes in live feeds"
            ]
          },
          {
            "concept": "Artemia hatching protocol decapsulation 24h aeration rotifers Moina culture",
            "weight": 0.6,
            "aliases": [
              "Artemia and rotifer culture methods",
              "decapsulation and live feed protocols"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain water quality monitoring in intensive fish ponds: Ammonia-Nitrogen equilibrium, Nitrite toxicity, and Methemoglobinemia.",
        "options": [],
        "correctAnswer": "Total Ammonia Nitrogen (TAN) exists in equilibrium between toxic un-ionized ammonia (NH3) and relatively non-toxic ionized ammonium (NH4+): NH3 + H+ <-> NH4+. As water pH and temperature rise, the equilibrium shifts dramatically toward toxic un-ionized NH3, damaging gill epithelial cells. Nitrite (NO2-) absorbed across gills oxidizes hemoglobin iron from ferrous (Fe2+) to ferric (Fe3+) state, forming Methemoglobin (Brown Blood Disease), which cannot bind oxygen and causes fish asphyxiation despite high dissolved oxygen. Adding common salt (NaCl) introduces chloride ions (Cl-) that competitively inhibit nitrite uptake across gill ionocytes.",
        "gradingPoints": [
          {
            "concept": "ammonia equilibrium NH3 un-ionized vs NH4+ ammonium pH temperature dependence",
            "weight": 0.5,
            "aliases": [
              "ammonia toxicity pH relationship",
              "un-ionized ammonia vs ammonium"
            ]
          },
          {
            "concept": "nitrite toxicity brown blood disease methemoglobin chloride competitive inhibition",
            "weight": 0.5,
            "aliases": [
              "brown blood disease nitrite",
              "chloride salt treatment for nitrite toxicity"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe fish feed extrusion processing technology and compare floating extruded pellets with sinking pelleted feeds.",
        "options": [],
        "correctAnswer": "Extrusion cooking subjects feed ingredients to high temperature (120-150°C), moisture, and intense shear pressure inside a barrel screw, forcing the dough through die holes where instantaneous pressure drop vaporizes water, expanding starch cells to create low-density floating pellets. Extrusion gelatinizes starches, enhances digestibility, and deactivates heat-labile anti-nutritional factors (trypsin inhibitors in soybean meal). Floating pellets allow farmers to visually monitor feeding vigor, preventing wasteful overfeeding and pond bottom fouling, whereas sinking pellets are cheaper but harder to monitor.",
        "gradingPoints": [
          {
            "concept": "extrusion mechanism high temperature pressure shear expansion starch gelatinization",
            "weight": 0.5,
            "aliases": [
              "extrusion cooking process",
              "floating feed manufacturing"
            ]
          },
          {
            "concept": "benefits visual feeding monitoring anti-nutritional factor deactivation vs sinking pellets",
            "weight": 0.5,
            "aliases": [
              "floating vs sinking feed advantages",
              "prevention of pond bottom waste"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss monosex tilapia culture techniques: hormonal sex reversal vs YY supermale technology.",
        "options": [],
        "correctAnswer": "Oreochromis niloticus reaches precocious sexual maturity in mixed-sex ponds, causing uncontrolled breeding, severe overcrowding, and stunted unmarketable fish. Monosex male culture eliminates reproduction, as males grow up to 30% faster than females. Methods: 1. Hormonal sex reversal: feeding first-feeding swim-up fry with 17α-methyltestosterone (MT) incorporated feed (60 mg/kg feed) for 21-28 consecutive days; 2. YY Supermale genetic technology: producing genetically male tilapia (GMT) through multi-generation hormonal feminization and progeny testing, resulting in YY males that sire 99% XY male offspring without hormone treatment of final food fish.",
        "gradingPoints": [
          {
            "concept": "precocious breeding problem in tilapia stunted growth male superior growth rate",
            "weight": 0.4,
            "aliases": [
              "rationale for monosex tilapia",
              "tilapia precocious maturation and stunting"
            ]
          },
          {
            "concept": "17α-methyltestosterone hormonal reversal 21-28 days vs YY supermale genetics",
            "weight": 0.6,
            "aliases": [
              "hormonal sex reversal protocol",
              "YY supermale GMT technology"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of pond fertilization, algal bloom management, and Secchi disk depth readings.",
        "options": [],
        "correctAnswer": "Pond fertilization stimulates natural autotrophic food chains (phytoplankton and zooplankton) to sustain fry and herbivorous fish. Inorganic fertilizers (NPK, Urea, Triple Superphosphate) and organic manures (poultry droppings, cattle dung) are applied to establish phytoplankton blooms. Bloom density is monitored using a Secchi disc: optimal depth is 25-40 cm; readings <20 cm indicate excessive bloom risking nighttime deoxygenation; readings >50 cm indicate sparse bloom requiring fertilization. Over-bloomed ponds are corrected by flushing water, aerating, or adding agricultural lime.",
        "gradingPoints": [
          {
            "concept": "organic and inorganic fertilizers stimulating natural plankton food web",
            "weight": 0.4,
            "aliases": [
              "pond fertilization objectives",
              "plankton bloom stimulation"
            ]
          },
          {
            "concept": "Secchi disc depth 25-40cm optimal under 20cm bloom crash risk over 50cm poor",
            "weight": 0.6,
            "aliases": [
              "Secchi disk measurement criteria",
              "algal bloom management thresholds"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe cannibalism management strategies in African catfish nursery operations.",
        "options": [],
        "correctAnswer": "Catfish fingerlings exhibit intense size-dependent cannibalism (type I tail-first swallowing, type II head-first engulfing). Mitigation measures include: 1. Frequent mechanical size-grading (every 5-7 days) using wire/plastic sorting graders to maintain uniform size cohorts; 2. Satiation feeding with high-protein feeds administered at regular intervals throughout day and night; 3. Maintaining adequate stocking density and dim light / dark shelter environments to reduce aggressive territorial encounters; 4. Providing floating artificial hiding substrata.",
        "gradingPoints": [
          {
            "concept": "frequent size-grading every 5-7 days separating uniform size cohorts",
            "weight": 0.5,
            "aliases": [
              "grading catfish fingerlings",
              "size sorting to prevent cannibalism"
            ]
          },
          {
            "concept": "satiation feeding dim lighting hiding shelters reducing aggression",
            "weight": 0.5,
            "aliases": [
              "feeding frequency and shelter management",
              "controlling cannibalism triggers"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Fish Hatchery Management, Breeding & Nutrition (AFM 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Fish Hatchery Management, Breeding & Nutrition in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Fish Hatchery Management, Breeding & Nutrition in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Fish Hatchery Management, Breeding & Nutrition?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Fish Hatchery Management, Breeding & Nutrition."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Fish Hatchery Management, Breeding & Nutrition."
      },
      {
        "type": "cbt",
        "question": "At 300 level in AFM 301 (Fish Hatchery Management, Breeding & Nutrition), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Fish Hatchery Management, Breeding & Nutrition?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Fish Hatchery Management, Breeding & Nutrition (AFM 301)?",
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
    "code": "AFM 399",
    "title": "SIWES Practical Field Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Practical Field Training (AFM 399), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing SIWES Practical Field Training in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing SIWES Practical Field Training in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in SIWES Practical Field Training?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to SIWES Practical Field Training."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to SIWES Practical Field Training."
      },
      {
        "type": "cbt",
        "question": "At 300 level in AFM 399 (SIWES Practical Field Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in SIWES Practical Field Training?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Practical Field Training (AFM 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Practical Field Training (AFM 399) and describe its core operational principles.",
        "options": [],
        "correctAnswer": "SIWES Practical Field Training is grounded in systematic theoretical and empirical frameworks that enable rigorous analysis and practical application. Core operational principles include clear conceptual definition, structured methodology, standardized validation, and alignment with modern professional benchmarks.",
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
        "question": "Analyze the critical methodologies and analytical tools utilized in SIWES Practical Field Training for problem resolution and system optimization.",
        "options": [],
        "correctAnswer": "Methodologies in SIWES Practical Field Training integrate quantitative modeling, empirical observation, and structured design frameworks. Key tools include domain-specific analytical models, diagnostic testing, optimization algorithms, and performance benchmarking to achieve efficient, reliable solutions.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Practical Field Training (AFM 399) and outline mitigation strategies.",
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
        "question": "Evaluate the role of standardization, quality assurance, and regulatory compliance in modern SIWES Practical Field Training.",
        "options": [],
        "correctAnswer": "Standardization and quality assurance in SIWES Practical Field Training guarantee interoperability, safety, structural integrity, and consistency across applications. Regulatory frameworks ensure adherence to national and international statutory codes, minimizing systemic risks and elevating professional standards.",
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
        "question": "Examine the evolutionary trajectory and recent technological or research innovations impacting SIWES Practical Field Training at the 300 level.",
        "options": [],
        "correctAnswer": "Recent advancements in SIWES Practical Field Training leverage digital integration, computational modeling, automation, and sustainable practices. These innovations facilitate rapid data-driven decision-making, elevated precision, reduced waste, and enhanced scalability in contemporary practice.",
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
        "question": "Formulate a structured step-by-step framework for diagnosing and resolving a major operational failure in SIWES Practical Field Training.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Practical Field Training (AFM 399).",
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
        "question": "Explain the mathematical or quantitative principles underpinning performance evaluation in SIWES Practical Field Training.",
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
        "question": "Describe the role of interdisciplinary integration between SIWES Practical Field Training and related contemporary scientific or technological disciplines.",
        "options": [],
        "correctAnswer": "Interdisciplinary synthesis combines insights from computing, management sciences, and physical/biological systems to enrich SIWES Practical Field Training. This cross-pollination yields robust hybrid architectures, comprehensive lifecycle assessment, and innovative solutions to multidimensional societal challenges.",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Practical Field Training (AFM 399).",
        "options": [],
        "correctAnswer": "Rigorous academic research in SIWES Practical Field Training mandates formulating a well-defined research problem, conducting an exhaustive literature review, designing an airtight experimental or computational methodology, performing rigorous statistical verification, and drawing defensible academic conclusions.",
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
