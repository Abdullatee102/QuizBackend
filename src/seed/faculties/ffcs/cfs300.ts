// src/seed/faculties/ffcs/cfs300.ts
import type { SeedCourse } from '../../types.js';

export const cfs300Courses: SeedCourse[] = [
  {
    "code": "CFS 301",
    "title": "Textiles, Clothing & Interior Design",
    "level": 300,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Classify textile fibers into Natural and Synthetic fibers, providing examples and performance characteristics of each.",
        "options": [],
        "correctAnswer": "Textile fibers classify into: Natural fibers sourced from plants/animals (e.g., Cotton: cellulosic, breathable, absorbent, wrinkles easily; Wool: proteinaceous, crimped, flame-retardant, high thermal insulation; Silk: protein filament, lustrous, high tensile strength) and Synthetic fibers produced through petrochemical polymerization (e.g., Polyester: wrinkle-resistant, hydrophobic, durable; Nylon: exceptionally strong, abrasion-resistant; Acrylic: wool-like warmth, lightweight).",
        "gradingPoints": [
          {
            "concept": "natural fibers plant animal origins cotton wool silk properties",
            "weight": 0.5,
            "aliases": [
              "natural fiber characteristics",
              "plant animal cellulosic protein fibers"
            ]
          },
          {
            "concept": "synthetic petrochemical polymers polyester nylon acrylic properties",
            "weight": 0.5,
            "aliases": [
              "synthetic fiber characteristics",
              "petrochemical polymer fibers"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the three fundamental basic weave structures in fabric manufacturing: Plain, Twill, and Satin weaves.",
        "options": [],
        "correctAnswer": "Plain Weave interlacing warp and weft yarns alternately in an over-one, under-one checkerboard pattern (most durable, reversible, e.g., muslin, calico). Twill Weave features diagonal surface wales created by passing weft yarns over two and under one or more warp yarns with a stepped progression (strong, tear-resistant, drapes well, e.g., denim, gabardine). Satin Weave utilizes long yarn floats over four or more yarns with staggered tie-points, producing a smooth, lustrous face with snag-prone characteristics.",
        "gradingPoints": [
          {
            "concept": "plain weave over one under one checkerboard durable reversible",
            "weight": 0.35,
            "aliases": [
              "plain weave 1x1",
              "checkerboard plain interlacing"
            ]
          },
          {
            "concept": "twill weave diagonal wales stepped interlacing tear resistant denim",
            "weight": 0.35,
            "aliases": [
              "twill diagonal ridges",
              "diagonal wale structure denim"
            ]
          },
          {
            "concept": "satin weave long yarn floats lustrous smooth snag prone",
            "weight": 0.3,
            "aliases": [
              "satin long floats",
              "lustrous smooth float weave"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Principles of Interior Design: Balance, Rhythm, Proportion/Scale, Emphasis, and Harmony/Unity.",
        "options": [],
        "correctAnswer": "Principles of Interior Design organize spatial compositions: Balance creates equilibrium (symmetrical/formal, asymmetrical/informal, or radial). Proportion and Scale ensure furniture dimensions relate pleasantly to human size and room volume. Emphasis creates a dominant focal point (e.g., feature wall or artwork). Rhythm establishes visual movement across space via repetition, progression, or radiation. Harmony and Unity synthesize all elements through cohesive color schemes and textures.",
        "gradingPoints": [
          {
            "concept": "balance proportion scale emphasis rhythm harmony unity principles",
            "weight": 0.6,
            "aliases": [
              "five interior design principles",
              "principles of spatial design"
            ]
          },
          {
            "concept": "concise architectural description of how each principle organizes spaces",
            "weight": 0.4,
            "aliases": [
              "application of interior principles",
              "equilibrium focal points and unity"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Color Theory in interior spaces: Color Harmonies (Monochromatic, Complementary, Analogous, Triadic) and psychological spatial effects.",
        "options": [],
        "correctAnswer": "Color harmonies define aesthetic combinations: Monochromatic uses tints and shades of a single hue (calming). Complementary pairs opposite wheel hues (e.g., blue and orange; high contrast dynamic). Analogous combines adjacent wheel hues (e.g., blue, blue-green, green; restful natural harmony). Triadic uses three equidistant hues. Psychologically, warm colors (red, yellow) visually advance, making rooms feel cozy or smaller, while cool colors (blue, green) visually recede, expanding perceived room size.",
        "gradingPoints": [
          {
            "concept": "monochromatic complementary analogous triadic color harmonies",
            "weight": 0.5,
            "aliases": [
              "four color harmonies",
              "color wheel combinations"
            ]
          },
          {
            "concept": "warm colors advance cozier cool colors recede expand perceived space",
            "weight": 0.5,
            "aliases": [
              "psychological spatial color effects",
              "advancing warm receding cool colors"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Ergonomics and Anthropometry in functional residential kitchen design, including the Kitchen Work Triangle.",
        "options": [],
        "correctAnswer": "Ergonomics and anthropometry adapt kitchen spaces to human body dimensions to minimize physical fatigue, bending, and accidents. Countertop heights are calibrated to standing elbow levels (85-90 cm). The Kitchen Work Triangle connects the three primary activity centers: the Sink (prep/cleaning), the Refrigerator (food storage), and the Range/Cooktop (cooking), requiring total perimeter walking distance between 4.0 and 7.9 meters without intersecting cross-traffic.",
        "gradingPoints": [
          {
            "concept": "adapts counter heights clearances to human body dimensions minimizing fatigue",
            "weight": 0.4,
            "aliases": [
              "anthropometric kitchen dimensions",
              "ergonomic workspace adaptation"
            ]
          },
          {
            "concept": "kitchen work triangle connects sink refrigerator range perimeter 4.0 to 7.9 meters",
            "weight": 0.6,
            "aliases": [
              "work triangle dimensions",
              "sink fridge stove triangle"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain chemical finishes applied to textiles: Flame-Retardant, Water-Repellent, and Wrinkle-Resistant finishes.",
        "options": [],
        "correctAnswer": "Textile chemical finishes alter fabric performance: Flame-Retardant finishes apply phosphorus or halogen compounds that promote protective charring and self-extinguish flames upon removal of ignition. Water-Repellent finishes coat yarn surfaces with fluorochemicals or silicones that lower surface energy, causing water droplets to bead up and roll off without blocking fabric air permeability. Wrinkle-Resistant finishes use cross-linking resin polymers that link cellulosic chains, preventing creasing after laundering.",
        "gradingPoints": [
          {
            "concept": "flame retardant promotes charring self extinguishing mechanism",
            "weight": 0.35,
            "aliases": [
              "flame retardant finish",
              "fire resistant chemical coating"
            ]
          },
          {
            "concept": "water repellent fluorochemical coating beads water preserves breathability",
            "weight": 0.35,
            "aliases": [
              "water repellent finish",
              "hydrophobic surface treatment"
            ]
          },
          {
            "concept": "wrinkle resistant cross links cellulose polymers preventing laundering creases",
            "weight": 0.3,
            "aliases": [
              "wrinkle resistant finish",
              "durable press resin treatment"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe sustainable apparel practices: Fast Fashion environmental impacts and Circular Fashion models.",
        "options": [],
        "correctAnswer": "Fast fashion relies on rapid manufacturing of cheap, trendy clothing, generating severe environmental impacts: massive water consumption, toxic dye water pollution, microfiber synthetic shedding into oceans, and mountains of non-biodegradable landfill waste. Circular Fashion models eliminate waste through closed-loop recycling, designing durable garments for disassembly, upcycling textile remnants, apparel resale/rental platforms, and utilizing biodegradable organic fibers.",
        "gradingPoints": [
          {
            "concept": "fast fashion water pollution microplastics landfill textile waste impacts",
            "weight": 0.5,
            "aliases": [
              "fast fashion environmental footprint",
              "textile pollution and landfill waste"
            ]
          },
          {
            "concept": "circular fashion design for disassembly closed loop recycling apparel resale",
            "weight": 0.5,
            "aliases": [
              "circular fashion model",
              "closed loop textile recycling"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Lighting Design in residential interiors: Ambient, Task, and Accent lighting.",
        "options": [],
        "correctAnswer": "A layered lighting design integrates three layers: 1. Ambient Lighting (general background illumination providing uniform visibility and safety across the entire room, e.g., recessed ceiling downlights); 2. Task Lighting (focused, glare-free directional illumination targeted at specific work surfaces, e.g., under-cabinet kitchen LED strips, desk reading lamps); and 3. Accent Lighting (high-intensity directional illumination creating visual drama by highlighting architectural features or artwork, e.g., wall sconces, spotlights).",
        "gradingPoints": [
          {
            "concept": "ambient general background illumination uniform visibility",
            "weight": 0.35,
            "aliases": [
              "ambient lighting layer",
              "general room lighting"
            ]
          },
          {
            "concept": "task focused directional illumination on work surfaces kitchen desk",
            "weight": 0.35,
            "aliases": [
              "task lighting layer",
              "functional work illumination"
            ]
          },
          {
            "concept": "accent highlights architectural features artwork creating visual drama",
            "weight": 0.3,
            "aliases": [
              "accent lighting layer",
              "decorative highlight illumination"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Space Planning in residential architecture and how does Bubble Diagramming inform layout development?",
        "options": [],
        "correctAnswer": "Space planning is the allocation and arrangement of interior spaces and circulation pathways to ensure maximum functional utility, privacy, and aesthetic flow. Bubble Diagramming is an early conceptual sketching tool where functional zones (e.g., living, kitchen, bedrooms, bathrooms) are represented as freeform labeled bubbles connected by lines indicating spatial adjacencies, circulation paths, and noise separation before drawing rigid structural floorplans.",
        "gradingPoints": [
          {
            "concept": "allocation arrangement of interior spaces circulation and functional zones",
            "weight": 0.4,
            "aliases": [
              "space planning definition",
              "spatial flow and functional zoning"
            ]
          },
          {
            "concept": "bubble diagramming conceptual sketches mapping adjacencies circulation acoustic buffers",
            "weight": 0.6,
            "aliases": [
              "bubble diagram role",
              "mapping spatial adjacencies"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss Universal Design principles in home interior architecture for aging populations and persons with disabilities.",
        "options": [],
        "correctAnswer": "Universal Design creates living environments usable by all people regardless of age, size, or physical ability. Key residential adaptations include: step-free zero-threshold entrance doorways (minimum 36-inch clear door width for wheelchair clearance), non-slip textured flooring, lever-style door and faucet handles replacing rotating knobs, curbless walk-in showers with wall-anchored grab bars, and multi-level kitchen prep counters accessible from seated positions.",
        "gradingPoints": [
          {
            "concept": "environments usable by all people regardless of age physical capability",
            "weight": 0.4,
            "aliases": [
              "universal design concept",
              "barrier free accessible architecture"
            ]
          },
          {
            "concept": "zero threshold doors 36 inch widths non slip floors grab bars lever handles curbless showers",
            "weight": 0.6,
            "aliases": [
              "accessible residential features",
              "wheelchair clearances and lever hardware"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Textiles, Clothing & Interior Design (CFS 301), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Textiles, Clothing & Interior Design in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Textiles, Clothing & Interior Design in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Textiles, Clothing & Interior Design?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Textiles, Clothing & Interior Design."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Textiles, Clothing & Interior Design."
      },
      {
        "type": "cbt",
        "question": "At 300 level in CFS 301 (Textiles, Clothing & Interior Design), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Textiles, Clothing & Interior Design?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Textiles, Clothing & Interior Design (CFS 301)?",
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
    "code": "CFS 399",
    "title": "SIWES Industrial Training",
    "level": 300,
    "semester": "rain",
    "questions": [
      {
        "type": "cbt",
        "question": "In the study of SIWES Industrial Training (CFS 399), what is the primary fundamental objective of this domain?",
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
        "question": "At 300 level in CFS 399 (SIWES Industrial Training), how is rigorous methodological evaluation typically performed?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in SIWES Industrial Training (CFS 399)?",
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
        "question": "Explain the fundamental theoretical foundation of SIWES Industrial Training (CFS 399) and describe its core operational principles.",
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
        "question": "Discuss the key challenges, safety constraints, or ethical considerations inherent to SIWES Industrial Training (CFS 399) and outline mitigation strategies.",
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
        "question": "Compare and contrast two prevailing models or theoretical paradigms used in SIWES Industrial Training (CFS 399).",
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
        "question": "Synthesize the primary criteria required for conducting rigorous academic research or final project execution in SIWES Industrial Training (CFS 399).",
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
