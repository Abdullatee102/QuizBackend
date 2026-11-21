// src/seed/faculties/frnr/frm300.ts
import type { SeedCourse } from '../../types.js';

export const frm300Courses: SeedCourse[] = [
  {
    "code": "FRM 301",
    "title": "Forest Mensuration & Biometrics",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Define Forest Mensuration and explain the mathematical principles involved in determining the volume of standing trees using Huber, Smalian, and Newton formulas.",
        "options": [],
        "correctAnswer": "Forest Mensuration is the branch of forestry dealing with the measurement of standing and felled timber, tree dimensions (diameter, height, bark thickness, crown dimensions), age, and stand increment. Tree stem volume calculation models assume stem cross-sections resemble geometric frustums (neiloid, paraboloid, cone): 1. Smalian formula: V = [(A1 + A2) / 2] * L, using end cross-sectional areas; 2. Huber formula: V = Am * L, using cross-sectional area at midpoint; 3. Newton formula: V = [(A1 + 4Am + A2) / 6] * L, the most accurate formula accounting for stem taper.",
        "gradingPoints": [
          {
            "concept": "definition of forest mensuration measurement of dimensions standing felled increment",
            "weight": 0.4,
            "aliases": [
              "mensuration definition",
              "measurement of tree dimensions and volume"
            ]
          },
          {
            "concept": "Huber Smalian Newton formulas end areas mid cross section taper",
            "weight": 0.6,
            "aliases": [
              "Smalian Huber Newton volume formulas",
              "frustum formulas for tree logs"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of sample plot designs (Fixed Area vs Variable Probability sampling/Bitterlich point sampling) in forest inventory.",
        "options": [],
        "correctAnswer": "In forest inventory, Fixed Area Sampling uses standardized sample units (circular, rectangular, or strip plots) where probability of inclusion is equal for all trees within the boundary. Variable Probability Sampling (Bitterlich relascope point sampling or horizontal point sampling) selects trees based on angle gauge / relascope sighting where tree inclusion probability is proportional to its basal area. Bitterlich method allows direct estimation of Stand Basal Area per hectare by multiplying count of borderline-exceeding trees by a Basal Area Factor (BAF) without measuring plot area.",
        "gradingPoints": [
          {
            "concept": "fixed area sampling equal inclusion probability circular strip rectangular plots",
            "weight": 0.5,
            "aliases": [
              "fixed area plot design",
              "standard sample plots in inventory"
            ]
          },
          {
            "concept": "Bitterlich angle gauge probability proportional to basal area BAF",
            "weight": 0.5,
            "aliases": [
              "relascope point sampling",
              "variable probability Bitterlich method"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the concepts of Mean Annual Increment (MAI) and Current Annual Increment (CAI) and discuss their significance in determining forest stand rotation age.",
        "options": [],
        "correctAnswer": "Current Annual Increment (CAI) is the growth increment of a forest stand in a single year. Mean Annual Increment (MAI) is total stand volume accumulation divided by stand age (MAI = Y(t) / t). Biologically, CAI peaks earlier than MAI. The culmination of MAI occurs at the exact point where the CAI curve intersects the MAI curve from above. In forestry economics and sustained yield management, this point of culmination of MAI defines the biological rotation age that maximizes long-term wood volume production over multiple rotations.",
        "gradingPoints": [
          {
            "concept": "definitions CAI single year growth MAI total yield divided by age",
            "weight": 0.5,
            "aliases": [
              "CAI and MAI definitions",
              "current vs mean annual increment"
            ]
          },
          {
            "concept": "intersection of CAI and MAI biological rotation age maximum sustained yield",
            "weight": 0.5,
            "aliases": [
              "culmination of MAI rotation age",
              "intersection point maximizing yield"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the construction and application of Stand Yield Tables and Site Index curves in evaluating forest plantation productivity.",
        "options": [],
        "correctAnswer": "A Yield Table presents expected volume, basal area, number of stems, and diameter distribution of a forest stand across successive age classes stratified by site quality. Site Index (SI) is the average dominant/co-dominant tree height at a chosen base reference age (e.g., 20 or 25 years). Because dominant height growth is relatively unaffected by stand density or thinning, Site Index curves provide an objective, reliable measure of site quality (soil fertility, moisture, climate) for projecting plantation harvest yields.",
        "gradingPoints": [
          {
            "concept": "yield table components volume basal area stems across age and site classes",
            "weight": 0.5,
            "aliases": [
              "yield table definition and tables",
              "plantation yield projections"
            ]
          },
          {
            "concept": "site index dominant height at base age independent of density",
            "weight": 0.5,
            "aliases": [
              "site index curves",
              "dominant height site evaluation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe instruments used for tree height measurement in forestry and explain the trigonometric principles governing hypsometer operation.",
        "options": [],
        "correctAnswer": "Hypsometers (such as the Haga altimeter, Blume-Leiss, Suunto clinometer, and Vertex laser hypsometer) measure tree height based on trigonometry. On level ground, with known horizontal distance (D) to the tree, height H = D * (tan α + tan β), where α is angle of elevation to tree tip and β is angle of depression to tree base. On sloping ground, topographic slope corrections or two-angle subtractions are applied to eliminate elevation distortion.",
        "gradingPoints": [
          {
            "concept": "hypsometer instruments Suunto Haga Blume-Leiss Vertex laser",
            "weight": 0.4,
            "aliases": [
              "tree height instruments",
              "clinometer and altimeter types"
            ]
          },
          {
            "concept": "trigonometric principles horizontal distance tangent angles slope correction",
            "weight": 0.6,
            "aliases": [
              "trigonometric height measurement",
              "tangent formula level and sloping ground"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Form Factor in forest mensuration and differentiate between Absolute, Normal, and Breast-Height Form Factors.",
        "options": [],
        "correctAnswer": "A tree stem Form Factor (F) is the ratio of actual stem volume to the volume of a geometric cylinder having the same height and a specified reference diameter: F = V / (A_ref * H). 1. Absolute Form Factor: cylinder base matches stem ground diameter; 2. Normal (True) Form Factor: cylinder base is taken at a fixed fraction of total height (e.g., 1/10th or 1/20th height); 3. Breast-Height (Artificial) Form Factor: cylinder base is taken at standard DBH (1.3 m). Artificial form factor is most commonly applied in operational inventory.",
        "gradingPoints": [
          {
            "concept": "form factor ratio of actual tree volume to cylindrical volume",
            "weight": 0.4,
            "aliases": [
              "form factor definition",
              "ratio of tree volume to cylinder"
            ]
          },
          {
            "concept": "absolute normal true breast-height artificial form factors",
            "weight": 0.6,
            "aliases": [
              "types of form factors",
              "artificial vs true form factor"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe stratified random sampling methodology and how it reduces sampling error in heterogenous natural forests.",
        "options": [],
        "correctAnswer": "Stratified random sampling divides a heterogeneous forest population into relatively homogeneous sub-populations (strata) based on vegetative cover, slope, timber volume class, or age, and then randomly draws sample plots independently within each stratum. By isolating between-stratum variation from within-stratum variance, the overall sampling variance is substantially minimized, yielding more precise population volume estimates with fewer total sample plots than simple random sampling.",
        "gradingPoints": [
          {
            "concept": "dividing heterogeneous population into homogeneous strata",
            "weight": 0.5,
            "aliases": [
              "stratification of forest stands",
              "homogeneous sub-populations"
            ]
          },
          {
            "concept": "isolating between-strata variance reducing overall sampling error precision",
            "weight": 0.5,
            "aliases": [
              "reducing sampling error",
              "minimizing within stratum variance"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the application of Geographic Information Systems (GIS) and Remote Sensing in modern forest inventory and monitoring.",
        "options": [],
        "correctAnswer": "Remote Sensing and GIS provide multi-temporal spatial data for large-scale forest resource appraisal. Satellite imagery (Landsat, Sentinel) and LiDAR acquire spectral reflectance and 3D canopy point cloud data. Normalized Difference Vegetation Index (NDVI) assesses forest vigor and canopy cover. Digital Elevation Models (DEM) model terrain slope and watershed boundaries. Integrating GPS coordinates with GIS layers allows rapid detection of deforestation hotspots, fire damage assessment, and spatial timber volume estimation.",
        "gradingPoints": [
          {
            "concept": "satellite imagery LiDAR spectral data 3D canopy height NDVI",
            "weight": 0.5,
            "aliases": [
              "remote sensing sensors and vegetation indices",
              "LiDAR and satellite reflectance"
            ]
          },
          {
            "concept": "GIS spatial analysis deforestation detection volume mapping GPS integration",
            "weight": 0.5,
            "aliases": [
              "GIS forest management application",
              "spatial inventory layers"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the bark factor in timber measurement and why bark thickness must be accounted for in log volume determination.",
        "options": [],
        "correctAnswer": "Bark comprises between 10% to 25% of gross standing tree volume but contains negligible commercial lumber value. The Bark Factor is used to convert diameter outside bark (DOB) to diameter inside bark (DIB): DIB = DOB - 2 * (bark thickness). Overlooking bark thickness leads to gross overestimation of net merchantable timber volume and financial miscalculations during log auctions and mill processing.",
        "gradingPoints": [
          {
            "concept": "bark factor converting DOB to DIB subtracting twice bark thickness",
            "weight": 0.5,
            "aliases": [
              "DOB to DIB conversion",
              "diameter inside bark calculation"
            ]
          },
          {
            "concept": "preventing overestimation of net merchantable timber volume financial accuracy",
            "weight": 0.5,
            "aliases": [
              "merchantable timber volume correction",
              "sawmill recovery accuracy"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Stand Density Index (SDI) and 3/2 Self-Thinning Rule in forest plantation dynamics.",
        "options": [],
        "correctAnswer": "Reineke Stand Density Index (SDI) quantifies stand stocking density by relating the number of trees per hectare to the quadratic mean diameter (QMD) relative to a standard reference diameter of 25 cm (10 inches). Yoda 3/2 Power Rule (Self-Thinning Law) describes the boundary relationship between mean plant biomass and plant population density in crowded stands, where log(biomass) = -3/2 * log(density) + k. As trees grow, density-dependent mortality inevitably eliminates suppressed individuals.",
        "gradingPoints": [
          {
            "concept": "Reineke Stand Density Index QMD relationship to stem density",
            "weight": 0.5,
            "aliases": [
              "SDI definition Reineke",
              "quadratic mean diameter stocking"
            ]
          },
          {
            "concept": "Yoda self-thinning rule slope -3/2 density dependent mortality",
            "weight": 0.5,
            "aliases": [
              "self thinning law",
              "3/2 power rule biomass density relationship"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Forest Mensuration & Biometrics (FRM 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Forest Mensuration & Biometrics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Forest Mensuration & Biometrics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Forest Mensuration & Biometrics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Forest Mensuration & Biometrics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Forest Mensuration & Biometrics."
      },
      {
        "type": "cbt",
        "question": "At 300 level in FRM 301 (Forest Mensuration & Biometrics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Forest Mensuration & Biometrics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Forest Mensuration & Biometrics (FRM 301)?",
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
    "code": "FRM 399",
    "title": "SIWES Practical Field Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Practical Field Training (FRM 399), what is the primary fundamental objective of this domain?",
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
        "question": "At 300 level in FRM 399 (SIWES Practical Field Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Practical Field Training (FRM 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Practical Field Training (FRM 399) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Practical Field Training (FRM 399) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Practical Field Training (FRM 399).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Practical Field Training (FRM 399).",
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
