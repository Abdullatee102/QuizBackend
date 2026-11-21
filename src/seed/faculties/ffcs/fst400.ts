// src/seed/faculties/ffcs/fst400.ts
import type { SeedCourse } from '../../types.js';

export const fst400Courses: SeedCourse[] = [
  {
    "code": "FST 401",
    "title": "Sensory Evaluation & Food Analysis",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Sensory Evaluation and differentiate between Discriminative, Descriptive, and Affective sensory tests.",
        "options": [],
        "correctAnswer": "Sensory evaluation is a scientific discipline that measures, analyzes, and interprets human sensory reactions to food via sight, smell, taste, touch, and hearing. Discriminative tests determine if an identifiable difference exists between samples (e.g., Triangle Test, Duo-Trio). Descriptive tests quantify the specific sensory attributes and intensities using trained panelists (e.g., Quantitative Descriptive Analysis QDA). Affective (Hedonic) tests measure consumer liking, acceptance, and preference using untrained consumers.",
        "gradingPoints": [
          {
            "concept": "scientific measurement of human sensory reactions to food attributes",
            "weight": 0.3,
            "aliases": [
              "sensory evaluation definition",
              "sensory science discipline"
            ]
          },
          {
            "concept": "discriminative detect difference descriptive quantify attributes affective measure liking",
            "weight": 0.7,
            "aliases": [
              "three sensory test categories",
              "discriminative descriptive affective hedonic"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Triangle Test protocol in sensory discrimination testing.",
        "options": [],
        "correctAnswer": "In a Triangle Test, panelists receive three coded samples simultaneously (two identical and one odd/different) presented in randomized orders (e.g., AAB, ABA, BAA, BBA, BAB, ABB). The panelist is instructed to taste each from left to right and identify the odd sample. Statistical tables based on binomial probability determine if the number of correct selections exceeds chance (1/3 probability) at a chosen significance level (p < 0.05).",
        "gradingPoints": [
          {
            "concept": "three coded samples presented simultaneously two identical one odd",
            "weight": 0.5,
            "aliases": [
              "triangle test setup",
              "two identical one odd sample"
            ]
          },
          {
            "concept": "panelist selects odd sample evaluated via binomial probability tables chance 1 over 3",
            "weight": 0.5,
            "aliases": [
              "identifies odd sample",
              "statistical binomial significance tables"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain proximate analysis of food and describe methods for determining Moisture, Crude Protein, and Crude Fat.",
        "options": [],
        "correctAnswer": "Proximate analysis quantifies the major nutritional macronutrients in a food sample. Moisture is determined by drying sample in a forced-air oven at 105°C to constant weight. Crude Protein is determined via the Kjeldahl method: digesting sample in concentrated H2SO4, distilling ammonia, titrating, and multiplying nitrogen by 6.25. Crude Fat is determined via Soxhlet solvent extraction using petroleum ether to extract non-polar lipids.",
        "gradingPoints": [
          {
            "concept": "quantifies major macronutrient constituents in food samples",
            "weight": 0.25,
            "aliases": [
              "proximate analysis definition",
              "standard nutritional composition"
            ]
          },
          {
            "concept": "moisture oven drying 105c protein kjeldahl nitrogen digestion times 6.25 fat soxhlet extraction",
            "weight": 0.75,
            "aliases": [
              "moisture protein fat methods",
              "oven kjeldahl soxhlet extraction principles"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Kjeldahl method for nitrogen determination and explain the rationale for the 6.25 conversion factor.",
        "options": [],
        "correctAnswer": "The Kjeldahl method comprises three steps: 1. Digestion (heating food with concentrated H2SO4 and catalyst converting organic nitrogen to ammonium sulfate (NH4)2SO4); 2. Distillation (adding NaOH to release volatile NH3, which distills into boric acid solution); and 3. Titration (titrating with standardized HCl). The 6.25 factor is derived because general food proteins contain an average of 16% nitrogen (100 / 16 = 6.25).",
        "gradingPoints": [
          {
            "concept": "digestion with sulfuric acid distillation of ammonia into boric acid titration with hcl",
            "weight": 0.6,
            "aliases": [
              "three kjeldahl steps",
              "digestion distillation titration"
            ]
          },
          {
            "concept": "6.25 factor based on average 16 percent nitrogen content in food proteins",
            "weight": 0.4,
            "aliases": [
              "16% nitrogen basis",
              "100 divided by 16 gives 6.25"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain High-Performance Liquid Chromatography (HPLC) in food analysis and cite two food applications.",
        "options": [],
        "correctAnswer": "HPLC is an analytical separation technique where liquid mobile phase carries dissolved food analytes under high pressure through a column packed with stationary phase material, separating compounds based on polarity and chemical affinity before detection. Applications include: quantifying water-soluble vitamins (B-complex, Vitamin C), identifying mycotoxins (aflatoxins), and profiling sugars in fruit juices.",
        "gradingPoints": [
          {
            "concept": "liquid chromatography separating analytes under high pressure through column based on polarity",
            "weight": 0.5,
            "aliases": [
              "hplc mechanism",
              "liquid phase high pressure separation"
            ]
          },
          {
            "concept": "applications quantifying vitamins mycotoxin detection sugar profiling in beverages",
            "weight": 0.5,
            "aliases": [
              "hplc food applications",
              "vitamin analysis aflatoxin detection"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Gas Chromatography (GC) and why is it preferred for fatty acid profiling and volatile aroma analysis?",
        "options": [],
        "correctAnswer": "Gas Chromatography (GC) vaporizes volatile compounds and carries them with an inert carrier gas (helium/nitrogen) through a capillary column coated with stationary phase. It is preferred for fatty acids (derivatized into volatile fatty acid methyl esters FAMEs) and food volatile aroma compounds because of its exceptional resolution in separating volatile, thermally stable low-molecular-weight organic molecules.",
        "gradingPoints": [
          {
            "concept": "vaporizes volatile compounds carried by inert gas through capillary column",
            "weight": 0.5,
            "aliases": [
              "gc mechanism",
              "gas mobile phase separation"
            ]
          },
          {
            "concept": "exceptional resolution for volatile aroma compounds and fame fatty acid methyl esters",
            "weight": 0.5,
            "aliases": [
              "volatile aromas and fame analysis",
              "fatty acid profiling in oils"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the 9-point Hedonic Scale in consumer sensory acceptance testing.",
        "options": [],
        "correctAnswer": "The 9-point Hedonic Scale is a balanced bipolar rating scale used to quantify consumer liking of a product: 1 = Dislike Extremely, 2 = Dislike Very Much, 3 = Dislike Moderately, 4 = Dislike Slightly, 5 = Neither Like nor Dislike, 6 = Like Slightly, 7 = Like Moderately, 8 = Like Very Much, and 9 = Like Extremely. Responses are converted to numerical scores (1-9) for analysis of variance (ANOVA).",
        "gradingPoints": [
          {
            "concept": "balanced bipolar 9 point rating scale measuring degree of liking acceptance",
            "weight": 0.5,
            "aliases": [
              "9 point scale definition",
              "hedonic consumer liking scale"
            ]
          },
          {
            "concept": "endpoints dislike extremely 1 neutral 5 like extremely 9 converted to anova scores",
            "weight": 0.5,
            "aliases": [
              "scale structure 1 to 9",
              "hedonic anchors and anova"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Atomic Absorption Spectroscopy (AAS) in heavy metal food contaminant testing.",
        "options": [],
        "correctAnswer": "AAS measures the concentration of elemental metal atoms in food by aspirating mineralized sample solution into a high-temperature flame, atomizing it into ground-state atoms, and measuring the absorption of light at a specific resonance wavelength emitted by a hollow cathode lamp. It is used to detect toxic trace heavy metals (Lead Pb, Cadmium Cd, Arsenic As, Mercury Hg) at parts-per-billion levels.",
        "gradingPoints": [
          {
            "concept": "atomizes sample in flame measuring light absorption at characteristic element wavelength",
            "weight": 0.5,
            "aliases": [
              "aas principle",
              "flame atomization light absorption"
            ]
          },
          {
            "concept": "quantifies toxic heavy metals lead cadmium arsenic mercury at trace levels",
            "weight": 0.5,
            "aliases": [
              "heavy metal contaminant detection",
              "pb cd as hg quantification"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Rheology in food science and differentiate between Newtonian and Non-Newtonian food fluids.",
        "options": [],
        "correctAnswer": "Food rheology is the study of the flow and deformation of food materials under applied shear forces. Newtonian fluids maintain a constant viscosity regardless of applied shear rate (e.g., water, vegetable oils, clear honey). Non-Newtonian fluids exhibit viscosity changes as shear rate varies: Shear-thinning/Pseudoplastic (viscosity drops with shear, e.g., tomato ketchup, salad dressing) and Shear-thickening/Dilatant (viscosity increases with shear, e.g., concentrated cornstarch slurry).",
        "gradingPoints": [
          {
            "concept": "study of flow and deformation of food under shear forces",
            "weight": 0.3,
            "aliases": [
              "rheology definition",
              "food flow and deformation"
            ]
          },
          {
            "concept": "newtonian constant viscosity water oil non newtonian viscosity changes with shear ketchup",
            "weight": 0.7,
            "aliases": [
              "newtonian vs non newtonian",
              "constant vs shear dependent viscosity"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe environmental controls and panelist isolation booths in a standard Sensory Evaluation Laboratory.",
        "options": [],
        "correctAnswer": "A sensory lab requires individual partition booths to prevent panelist interaction and facial cue bias. Environmental controls include: controlled positive-pressure ventilation to evacuate food cooking odors, neutral off-white booth walls to avoid visual bias, specialized lighting (red lighting to mask color differences when evaluating texture/flavor alone), constant temperature (20-22°C), and soundproofing to ensure quiet concentration.",
        "gradingPoints": [
          {
            "concept": "individual booths isolating panelists to eliminate peer interaction and bias",
            "weight": 0.5,
            "aliases": [
              "sensory booth isolation",
              "prevents panelist visual cues"
            ]
          },
          {
            "concept": "odor evacuation ventilation colored masking lights constant temperature soundproofing",
            "weight": 0.5,
            "aliases": [
              "sensory lab environmental controls",
              "lighting ventilation temperature controls"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Sensory Evaluation & Food Analysis (FST 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Sensory Evaluation & Food Analysis in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Sensory Evaluation & Food Analysis in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Sensory Evaluation & Food Analysis?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Sensory Evaluation & Food Analysis."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Sensory Evaluation & Food Analysis."
      },
      {
        "type": "cbt",
        "question": "At 400 level in FST 401 (Sensory Evaluation & Food Analysis), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Sensory Evaluation & Food Analysis?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Sensory Evaluation & Food Analysis (FST 401)?",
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
