// src/seed/faculties/frnr/wem400.ts
import type { SeedCourse } from '../../types.js';

export const wem400Courses: SeedCourse[] = [
  {
    "code": "WEM 401",
    "title": "Wildlife Nutrition & Habitat Evaluation",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the comparative digestive physiology of ruminant herbivores vs hindgut fermenters in wildlife nutrition.",
        "options": [],
        "correctAnswer": "Ruminants (e.g., buffalo, antelopes) possess a complex four-chambered stomach (rumen, reticulum, omasum, abomasum). Microbial fermentation in the foregut breaks down cellulose and hemicellulose prior to gastric digestion, enabling efficient protein extraction via microbial crude protein digestion. Hindgut fermenters (e.g., zebras, elephants, rhinos) ferment fiber in an enlarged cecum and colon after the stomach. While less efficient per unit intake, hindgut fermenters process large volumes of coarse high-fiber forage rapidly, thriving on low-quality abundant biomass where ruminant gut retention time would cause starvation.",
        "gradingPoints": [
          {
            "concept": "ruminants foregut fermentation four chambers microbial protein synthesis high fiber efficiency",
            "weight": 0.5,
            "aliases": [
              "ruminant digestive anatomy foregut",
              "microbial fermentation in rumen"
            ]
          },
          {
            "concept": "hindgut fermenters cecal fermentation rapid throughput processing high fiber low quality forage",
            "weight": 0.5,
            "aliases": [
              "hindgut fermentation cecum colon",
              "zebra elephant digestive strategy"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Habitat Suitability Index (HSI) models and explain how limiting factors are integrated using geometric mean algorithms.",
        "options": [],
        "correctAnswer": "Habitat Suitability Index (HSI) models quantify habitat quality for a target wildlife species on a normalized scale from 0.0 (unsuitable) to 1.0 (optimal). Suitability index curves relate individual environmental variables (e.g., canopy cover, water distance, forage biomass) to suitability values (SI1, SI2, ...). Integrating these factors using geometric mean algorithms [HSI = (SI1 * SI2 * ... * SIn)^(1/n)] reflects the ecological limiting factor principle: if any single essential resource is zero, total habitat suitability drops to zero.",
        "gradingPoints": [
          {
            "concept": "HSI definition 0.0 to 1.0 scale suitability index curves for habitat variables",
            "weight": 0.5,
            "aliases": [
              "habitat suitability index definition",
              "normalized habitat quality scale"
            ]
          },
          {
            "concept": "geometric mean algorithm ecological limiting factor principle zero resource threshold",
            "weight": 0.5,
            "aliases": [
              "geometric mean HSI calculation",
              "limiting factor integration in HSI"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the nutritional role of natural Mineral Licks (Salt Licks) in wild herbivore physiology and social ecology.",
        "options": [],
        "correctAnswer": "Mineral licks are exposed geological deposits where animals congregate to ingest soil or mineral-rich springs. In herbivore diets, plant foliage in wet seasons contains high potassium and moisture but is severely deficient in sodium, magnesium, and calcium. Mineral licks satisfy acute sodium requirements necessary for fluid homeostasis, nerve impulse transmission, and lactation, while clay minerals adsorb secondary plant toxins (alkaloids, tannins). Socially, licks act as gathering hubs and predator ambush hotspots.",
        "gradingPoints": [
          {
            "concept": "sodium magnesium mineral supplement correcting forage electrolyte deficiency",
            "weight": 0.5,
            "aliases": [
              "salt lick mineral supplementation",
              "correcting sodium deficiency in herbivores"
            ]
          },
          {
            "concept": "clay adsorption of plant tannins toxins predation and social focal point",
            "weight": 0.5,
            "aliases": [
              "toxin detoxification clay",
              "social and ecological role salt licks"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe methods for assessing range forage availability and utilization: Comparative Yield Method vs Utilization Cage clipping.",
        "options": [],
        "correctAnswer": "The Comparative Yield Method ranks sample quadrats on a numerical yield scale (1 to 5) calibrated against standard reference clipped quadrats, enabling rapid non-destructive forage biomass estimation across broad rangelands. Utilization Cages (movable exclosures) protect known vegetation patches from animal grazing over a specified period; comparing forage biomass inside the exclosure cage (ungrazed) against adjacent unprotected grazed plots yields the exact percentage forage utilization by wildlife: % Utilization = [(Ungrazed Biomass - Grazed Biomass) / Ungrazed Biomass] * 100.",
        "gradingPoints": [
          {
            "concept": "comparative yield visual scale calibrated to reference clipped quadrats biomass",
            "weight": 0.5,
            "aliases": [
              "comparative yield method",
              "non-destructive forage ranking"
            ]
          },
          {
            "concept": "utilization cages exclosures comparing grazed vs protected biomass percentage intake",
            "weight": 0.5,
            "aliases": [
              "movable exclosure cage clipping",
              "forage utilization formula"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the physiological adaptations of desert wildlife (e.g., Addax, Dorcas gazelle, Oryx) to extreme arid environments.",
        "options": [],
        "correctAnswer": "Arid wildlife survive without free water through physiological and anatomical adaptations: 1. Concentrated urine with long loops of Henle and dry fecal pellets minimizing water loss; 2. Metabolic water production from fat oxidation; 3. Adaptive heterothermy allowing body temperature to rise during midday heat (storing heat without sweating) and dissipating it by night radiation; 4. Carotid rete mirabile (countercurrent heat exchange cooling blood flowing to the brain); 5. Nocturnal activity patterns.",
        "gradingPoints": [
          {
            "concept": "water conservation concentrated urine long loops of Henle dry feces metabolic water",
            "weight": 0.5,
            "aliases": [
              "renal water conservation adaptations",
              "metabolic water fat oxidation"
            ]
          },
          {
            "concept": "adaptive heterothermy carotid rete countercurrent brain cooling nocturnal behavior",
            "weight": 0.5,
            "aliases": [
              "heat tolerance mechanisms",
              "carotid rete mirabile heat dissipation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe chemical immobilization of wild animals, detailing major drug classes: Opioids, Dissociatives, and Reversal Agents.",
        "options": [],
        "correctAnswer": "Chemical immobilization employs dart rifles to deliver: 1. Potent Opioids (Etorphine M99, Carfentanil): act on mu-opioid receptors producing profound immobilization in large herbivores; 2. Dissociatives (Ketamine, Tiletamine): block NMDA receptors, used in felids combined with sedatives (Xylazine, Medetomidine); 3. Reversal Antagonists (Diprenorphine M5050, Naltrexone for opioids; Atipamezole for alpha-2 agonists): administered intravenously to instantaneously reverse anesthesia and ensure rapid animal recovery.",
        "gradingPoints": [
          {
            "concept": "opioids Etorphine M99 Carfentanil for large herbivores",
            "weight": 0.35,
            "aliases": [
              "Etorphine M99 and opioids",
              "large mammal chemical immobilization"
            ]
          },
          {
            "concept": "dissociatives Ketamine alpha-2 sedatives Xylazine for carnivores",
            "weight": 0.35,
            "aliases": [
              "Ketamine and Xylazine combinations",
              "carnivore immobilization drugs"
            ]
          },
          {
            "concept": "reversal agents Diprenorphine Naltrexone Atipamezole rapid recovery",
            "weight": 0.3,
            "aliases": [
              "antagonist reversal drugs",
              "anesthesia reversal agents"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Discuss the nutritional consequences of Bush Encroachment in African savannah rangelands.",
        "options": [],
        "correctAnswer": "Bush encroachment (woody plant thickening) suppresses native palatable perennial grass cover due to shade and moisture competition, drastically reducing carrying capacity for bulk-grazing herbivores (e.g., zebra, buffalo). Conversely, it creates temporary food abundance for selective browsers (e.g., kudu, black rhino). Over time, unpalatable thorny shrubs dominate, impairing animal mobility, reducing scenic visibility for ecotourism, and increasing wildfire risk.",
        "gradingPoints": [
          {
            "concept": "suppression of palatable perennial grass cover reducing grazing herbivore carrying capacity",
            "weight": 0.5,
            "aliases": [
              "bush encroachment impact on grazers",
              "loss of herbaceous biomass"
            ]
          },
          {
            "concept": "benefits browsers thorns impairing mobility visibility ecotourism degradation",
            "weight": 0.5,
            "aliases": [
              "browser forage increase vs habitat deterioration",
              "rangeland degradation bush thickening"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the principles of Fire Ecology and prescribed burning in wildlife habitat management.",
        "options": [],
        "correctAnswer": "Fire is a vital ecological driver in tropical savannah ecosystems. Prescribed early burning (cool burns conducted early in the dry season when relative humidity is high) clears moribund fibrous grass litter, stimulates nutritious green flush high in crude protein for herbivores, suppresses woody sapling encroachment, and creates firebreaks that prevent catastrophic late-season dry wildfires (hot canopy fires) that destroy trees and small fauna.",
        "gradingPoints": [
          {
            "concept": "early dry season cool burns clearing moribund vegetation stimulating green flush",
            "weight": 0.5,
            "aliases": [
              "early burning benefits",
              "nutritious green flush crude protein"
            ]
          },
          {
            "concept": "bush control preventing destructive late dry season wildfires firebreaks",
            "weight": 0.5,
            "aliases": [
              "prescribed fire management",
              "preventing catastrophic late wildfires"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe methods of diet composition analysis in wild herbivores: Microhistological Fecal Analysis vs DNA Metabarcoding.",
        "options": [],
        "correctAnswer": "Microhistological fecal analysis identifies plant epidermal fragments, stomatal structures, and silica trichomes recovered from animal feces by microscopic comparison with a reference plant histological atlas; it is cost-effective but biased by differential plant digestibility. DNA Metabarcoding extracts environmental plant DNA from fecal samples, amplifying chloroplast barcodes (trnL intron) via high-throughput sequencing; it provides taxonomic resolution down to species level without histological expertise, eliminating digestibility bias.",
        "gradingPoints": [
          {
            "concept": "microhistological analysis plant epidermal fragments stomata fecal atlas digestibility bias",
            "weight": 0.5,
            "aliases": [
              "microhistological fecal analysis",
              "epidermal fragment identification"
            ]
          },
          {
            "concept": "DNA metabarcoding chloroplast trnL high-throughput sequencing species resolution",
            "weight": 0.5,
            "aliases": [
              "DNA metabarcoding herbivore diet",
              "molecular dietary identification"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the concept of Minimum Viable Population (MVP) and Population Viability Analysis (PVA) in wildlife conservation.",
        "options": [],
        "correctAnswer": "Minimum Viable Population (MVP) is the smallest isolated population size having a high probability (e.g., 99%) of surviving for a specified time frame (e.g., 1000 years) despite demographic, environmental, and genetic stochasticity and natural catastrophes. Population Viability Analysis (PVA) uses simulation models (e.g., VORTEX) incorporating birth/death rates, carrying capacity, inbreeding coefficients, and catastrophe frequencies to forecast extinction probability and evaluate conservation management scenarios.",
        "gradingPoints": [
          {
            "concept": "MVP definition smallest population size ensuring long-term survival probability",
            "weight": 0.5,
            "aliases": [
              "minimum viable population definition",
              "MVP stochastic threshold"
            ]
          },
          {
            "concept": "PVA simulation modeling VORTEX demographic genetic environmental stochasticity",
            "weight": 0.5,
            "aliases": [
              "population viability analysis PVA",
              "forecasting extinction probabilities"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Wildlife Nutrition & Habitat Evaluation (WEM 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Wildlife Nutrition & Habitat Evaluation in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Wildlife Nutrition & Habitat Evaluation in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Wildlife Nutrition & Habitat Evaluation?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Wildlife Nutrition & Habitat Evaluation."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Wildlife Nutrition & Habitat Evaluation."
      },
      {
        "type": "cbt",
        "question": "At 400 level in WEM 401 (Wildlife Nutrition & Habitat Evaluation), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Wildlife Nutrition & Habitat Evaluation?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Wildlife Nutrition & Habitat Evaluation (WEM 401)?",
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
