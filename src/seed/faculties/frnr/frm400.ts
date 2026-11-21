// src/seed/faculties/frnr/frm400.ts
import type { SeedCourse } from '../../types.js';

export const frm400Courses: SeedCourse[] = [
  {
    "code": "FRM 401",
    "title": "Wood Science & Forest Economics",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the anatomical structure of wood, contrasting the cellular organization of hardwoods (Angiosperms) and softwoods (Gymnosperms).",
        "options": [],
        "correctAnswer": "Softwoods (Gymnosperms) possess a relatively simple anatomical structure comprising 90-95% tracheids (which perform both mechanical support and conductive functions) and ray parenchyma, lacking specialized vessel pores. Hardwoods (Angiosperms) possess complex cellular specialization: vessels (pores) dedicated to sap conduction, wood fibers (libriform fibers and fiber tracheids) providing mechanical strength, and axial/ray parenchyma cells storing nutrients.",
        "gradingPoints": [
          {
            "concept": "softwood anatomy tracheids performing both conduction and support lack vessels",
            "weight": 0.5,
            "aliases": [
              "gymnosperm wood structure",
              "tracheid dominated softwood anatomy"
            ]
          },
          {
            "concept": "hardwood anatomy specialized vessel elements fibers and parenchyma cells",
            "weight": 0.5,
            "aliases": [
              "angiosperm hardwood anatomy",
              "vessel and fiber specialization"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Fiber Saturation Point (FSP) and the mechanisms of wood shrinkage and swelling in timber seasoning.",
        "options": [],
        "correctAnswer": "Fiber Saturation Point (FSP) is the moisture content (typically ~28-30% dry weight basis) at which cell lumens are completely devoid of free liquid water, but cell walls remain fully saturated with bound water. Above FSP, removal of free water produces no dimensional change. Below FSP, loss of bound water from microfibrils causes shrinkage. Wood shrinks anisotropically: tangentially (greatest, ~6-10%), radially (~3-5%), and longitudinally (minimal, <0.2%), causing seasoning defects like warping, cupping, and checking if dried unevenly.",
        "gradingPoints": [
          {
            "concept": "FSP definition cell walls saturated with bound water lumens empty 28-30%",
            "weight": 0.5,
            "aliases": [
              "fiber saturation point definition",
              "bound water vs free water threshold"
            ]
          },
          {
            "concept": "anisotropic shrinkage tangential greater than radial dimensional changes below FSP",
            "weight": 0.5,
            "aliases": [
              "wood shrinkage below FSP",
              "tangential vs radial shrinkage differential"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Heartwood and Sapwood in tree stems regarding biological function, color, and natural durability.",
        "options": [],
        "correctAnswer": "Sapwood is the physiological active outer wood zone containing living parenchyma, functioning in water conduction and carbohydrate storage; it is typically light-colored and susceptible to insect and fungal attack. Heartwood is the dead inner core formed by senescence; vessels are blocked by tyloses and impregnated with polyphenolic extractives, tannins, and resins, conferring darker color, lower permeability, and high natural decay resistance.",
        "gradingPoints": [
          {
            "concept": "sapwood active sap conduction living cells light color low durability",
            "weight": 0.5,
            "aliases": [
              "sapwood function and characteristics",
              "outer conducting xylem"
            ]
          },
          {
            "concept": "heartwood dead core tyloses extractive impregnation high decay resistance",
            "weight": 0.5,
            "aliases": [
              "heartwood extractives and durability",
              "inner non-conducting xylem"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Faustmann Formula for Land Expectation Value (LEV) in forest economics.",
        "options": [],
        "correctAnswer": "The Faustmann Formula calculates the Land Expectation Value (LEV) or Soil Expectation Value (SEV), representing the net present value (NPV) of bare land devoted to an infinite series of identical timber rotations: LEV = [Net Revenues at harvest - Incurred Establishment Costs] / [(1 + r)^T - 1], where r is discount interest rate and T is rotation length. It establishes the maximum price an investor should pay for bare land for sustainable timber production.",
        "gradingPoints": [
          {
            "concept": "Faustmann formula definition NPV of infinite series of forest rotations",
            "weight": 0.5,
            "aliases": [
              "land expectation value LEV Faustmann",
              "soil expectation value SEV infinite rotations"
            ]
          },
          {
            "concept": "mathematical variables net revenue establishment costs discount rate rotation length",
            "weight": 0.5,
            "aliases": [
              "Faustmann equation variables",
              "discounting infinite perpetual timber cycle"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe chemical wood preservatives and pressure impregnation methods used to protect timber against biodeterioration.",
        "options": [],
        "correctAnswer": "Wood preservatives include oil-borne types (creosote, pentachlorophenol) and water-borne inorganic salts (Copper Azole, Alkaline Copper Quaternary ACQ, and previously CCA). Pressure impregnation methods utilize the Full-Cell Process (Bethell process, applying initial vacuum to pull preservative deep into lumens for maximum retention) or Empty-Cell Process (Rueping or Lowry process, using initial air pressure to leave cell walls coated while withdrawing excess preservative from lumens).",
        "gradingPoints": [
          {
            "concept": "preservative types creosote water-borne copper formulations",
            "weight": 0.4,
            "aliases": [
              "wood preservative chemicals",
              "oil-borne and water-borne preservatives"
            ]
          },
          {
            "concept": "pressure impregnation full-cell Bethell vs empty-cell Rueping Lowry processes",
            "weight": 0.6,
            "aliases": [
              "full-cell and empty-cell methods",
              "vacuum pressure impregnation techniques"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the non-market economic valuation methods for forest ecosystem services: Contingent Valuation Method (CVM) and Hedonic Pricing.",
        "options": [],
        "correctAnswer": "Ecosystem services (watershed protection, biodiversity, carbon sequestration) lack direct market prices. Contingent Valuation Method (CVM) is a stated preference technique using structured survey questionnaires to elicit individuals Willingness to Pay (WTP) for forest conservation or Willingness to Accept (WTA) compensation for resource degradation. Hedonic Pricing is a revealed preference technique that infers the environmental value of forest amenities by analyzing price differentials in related market goods (e.g., real estate property values proximate to preserved woodlands).",
        "gradingPoints": [
          {
            "concept": "Contingent Valuation Method stated preference survey eliciting WTP and WTA",
            "weight": 0.5,
            "aliases": [
              "CVM willingness to pay stated preference",
              "hypothetical valuation surveys"
            ]
          },
          {
            "concept": "Hedonic Pricing revealed preference analyzing related market prices real estate",
            "weight": 0.5,
            "aliases": [
              "hedonic pricing method",
              "property price differentials forest amenities"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe mechanical testing of wood and define Modulus of Elasticity (MOE) and Modulus of Rupture (MOR).",
        "options": [],
        "correctAnswer": "Mechanical testing evaluates wood load-bearing capacity under static bending, compression, tension, and shear. Modulus of Elasticity (MOE) measures the stiffness or resistance of wood to elastic deformation under bending stress. Modulus of Rupture (MOR) measures the maximum bending strength or ultimate load-bearing capacity of a timber specimen before fiber fracture occurs: MOR = (1.5 * P_max * L) / (b * d^2).",
        "gradingPoints": [
          {
            "concept": "MOE stiffness and resistance to elastic deflection under load",
            "weight": 0.5,
            "aliases": [
              "modulus of elasticity definition wood",
              "timber stiffness measurement"
            ]
          },
          {
            "concept": "MOR ultimate bending strength maximum stress before fracture",
            "weight": 0.5,
            "aliases": [
              "modulus of rupture definition wood",
              "ultimate fiber stress bending strength"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of Forest Carbon Sequestration and carbon credit trading under REDD+ mechanism.",
        "options": [],
        "correctAnswer": "Trees capture atmospheric CO2 through photosynthesis and store carbon in aboveground biomass, belowground roots, deadwood, litter, and soil organic carbon. REDD+ (Reducing Emissions from Deforestation and Forest Degradation in Developing Countries) is an international climate finance mechanism that awards certified carbon credits (1 credit = 1 metric ton CO2 equivalent prevented or sequestered) to forest nations for verified conservation and sustainable management, tradeable in compliance or voluntary carbon markets.",
        "gradingPoints": [
          {
            "concept": "carbon sequestration biomass root litter and soil organic carbon pools",
            "weight": 0.5,
            "aliases": [
              "forest carbon pools",
              "photosynthetic carbon storage"
            ]
          },
          {
            "concept": "REDD+ mechanism financial compensation certified carbon credits verified emissions reduction",
            "weight": 0.5,
            "aliases": [
              "REDD+ framework and carbon trading",
              "carbon credits 1 ton CO2 equivalent"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the manufacturing process and structural advantages of engineered wood products: Plywood and Cross-Laminated Timber (CLT).",
        "options": [],
        "correctAnswer": "Plywood is manufactured by rotary peeling logs into thin veneers, applying thermosetting resin adhesives, and cross-laminating adjacent veneer plies with grain orientations perpendicular (90 degrees) to each other under hydraulic hot pressing. Cross-Laminated Timber (CLT) stacks and bonds dimensional lumber planks perpendicularly. Cross-lamination dimensional stability substantially eliminates directional shrinkage, distributes tensile strength in both planar directions, and prevents splitting along grain lines.",
        "gradingPoints": [
          {
            "concept": "manufacturing veneers lumber planks resin adhesive hot press cross-lamination",
            "weight": 0.5,
            "aliases": [
              "plywood and CLT manufacturing process",
              "rotary peeling veneer adhesive bonding"
            ]
          },
          {
            "concept": "structural benefits alternating 90-degree grain orientation dimensional stability",
            "weight": 0.5,
            "aliases": [
              "orthotropic balance CLT advantages",
              "eliminating natural grain weakness and splitting"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Cost-Benefit Analysis (CBA) in forest investment appraisal: Net Present Value (NPV), Internal Rate of Return (IRR), and Benefit-Cost Ratio (BCR).",
        "options": [],
        "correctAnswer": "Cost-Benefit Analysis evaluates long-term forestry capital projects by discounting cash flows: 1. Net Present Value (NPV): sum of discounted net cash flows over rotation; projects are viable if NPV > 0; 2. Internal Rate of Return (IRR): the discount rate that equates NPV to zero; viable if IRR exceeds the opportunity cost of capital; 3. Benefit-Cost Ratio (BCR): ratio of present value of benefits to present value of costs; viable if BCR > 1.0.",
        "gradingPoints": [
          {
            "concept": "NPV sum of discounted cash flows viable if greater than zero",
            "weight": 0.35,
            "aliases": [
              "NPV in forest investment",
              "net present value decision rule"
            ]
          },
          {
            "concept": "IRR discount rate equating NPV to zero hurdle rate comparison",
            "weight": 0.35,
            "aliases": [
              "IRR definition and rule",
              "internal rate of return project viability"
            ]
          },
          {
            "concept": "BCR ratio of discounted benefits to costs viable if greater than 1",
            "weight": 0.3,
            "aliases": [
              "benefit cost ratio BCR",
              "BCR decision rule"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Wood Science & Forest Economics (FRM 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Wood Science & Forest Economics in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Wood Science & Forest Economics in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Wood Science & Forest Economics?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Wood Science & Forest Economics."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Wood Science & Forest Economics."
      },
      {
        "type": "cbt",
        "question": "At 400 level in FRM 401 (Wood Science & Forest Economics), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Wood Science & Forest Economics?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Wood Science & Forest Economics (FRM 401)?",
        "options": [
          "Outdated conventions with no relevance to current standards.",
          "Arbitrary threshold levels determined without reference data.",
          "Subjective intuition devoid of quantitative or qualitative evidence.",
          "Standardized benchmarks aligned with professional, ethical, and academic requirements."
        ],
        "correctAnswer": "Standardized benchmarks aligned with professional, ethical, and academic requirements."
      }
    ]
  }
];
