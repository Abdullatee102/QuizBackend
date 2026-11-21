// src/seed/faculties/ffcs/ntd400.ts
import type { SeedCourse } from '../../types.js';

export const ntd400Courses: SeedCourse[] = [
  {
    "code": "NTD 401",
    "title": "Community Nutrition & Assessment",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the ABCD methods of nutritional assessment in community health.",
        "options": [],
        "correctAnswer": "The ABCD methods are: 1. Anthropometry (physical body measurements: height, weight, BMI, mid-upper arm circumference MUAC, waist-to-hip ratio); 2. Biochemical assessment (laboratory testing of blood, serum, and urine for nutrient levels, e.g., hemoglobin, serum ferritin, albumin); 3. Clinical examination (detecting physical signs of nutrient deficiency on hair, eyes, skin, tongue, and nails); and 4. Dietary assessment (evaluating food intake via 24-hour recalls, food frequency questionnaires, and weighed food records).",
        "gradingPoints": [
          {
            "concept": "anthropometric physical body measurements height weight muac",
            "weight": 0.25,
            "aliases": [
              "anthropometry",
              "body measurements"
            ]
          },
          {
            "concept": "biochemical laboratory tests blood urine hemoglobin ferritin",
            "weight": 0.25,
            "aliases": [
              "biochemical laboratory",
              "serum and urine tests"
            ]
          },
          {
            "concept": "clinical physical signs on skin eyes hair nails",
            "weight": 0.25,
            "aliases": [
              "clinical examination",
              "physical deficiency signs"
            ]
          },
          {
            "concept": "dietary 24 hour recall food frequency questionnaires food records",
            "weight": 0.25,
            "aliases": [
              "dietary evaluation",
              "food intake surveys"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Stunting, Wasting, and Underweight in child malnutrition using WHO Z-scores.",
        "options": [],
        "correctAnswer": "Using WHO growth standards: Stunting is low Height-for-Age (< -2 Z-scores), reflecting chronic, long-term malnutrition and cumulative growth failure. Wasting is low Weight-for-Height (< -2 Z-scores), reflecting acute, severe, recent nutritional deficit and rapid weight loss (severe acute malnutrition if < -3 Z-scores or MUAC < 11.5 cm). Underweight is low Weight-for-Age (< -2 Z-scores), a composite index reflecting either stunting, wasting, or both.",
        "gradingPoints": [
          {
            "concept": "stunting low height for age chronic long term cumulative malnutrition",
            "weight": 0.35,
            "aliases": [
              "stunting definition",
              "height for age deficit"
            ]
          },
          {
            "concept": "wasting low weight for height acute severe recent deficit rapid loss",
            "weight": 0.35,
            "aliases": [
              "wasting definition",
              "weight for height deficit"
            ]
          },
          {
            "concept": "underweight low weight for age composite index of both",
            "weight": 0.3,
            "aliases": [
              "underweight definition",
              "weight for age composite"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Mid-Upper Arm Circumference (MUAC) and explain its cut-off categories for screening child malnutrition.",
        "options": [],
        "correctAnswer": "MUAC measures the circumference of the left upper arm midway between the olecranon process (elbow) and acromion process (shoulder). It is a rapid, proxy screening tool for mortality risk in children aged 6-59 months. Color-coded cut-offs are: Red (< 11.5 cm indicates Severe Acute Malnutrition SAM, requiring immediate therapeutic feeding); Yellow (11.5 cm to 12.4 cm indicates Moderate Acute Malnutrition MAM); and Green (>= 12.5 cm indicates normal nutritional status).",
        "gradingPoints": [
          {
            "concept": "measures left upper arm circumference midpoint screening tool for children 6 to 59 months",
            "weight": 0.4,
            "aliases": [
              "muac measurement protocol",
              "mid upper arm circumference screening"
            ]
          },
          {
            "concept": "red under 11.5 cm sam yellow 11.5 to 12.4 cm mam green 12.5 cm or higher normal",
            "weight": 0.6,
            "aliases": [
              "muac cut off categories",
              "color coded muac thresholds"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the 24-Hour Dietary Recall method and the Automated Multiple-Pass Method (AMPM).",
        "options": [],
        "correctAnswer": "A 24-hour dietary recall asks a respondent to remember and report all food and drinks consumed during the preceding 24 hours. The USDA Automated Multiple-Pass Method (AMPM) reduces recall bias through five sequential passes: 1. Quick list (uninterrupted list of all foods consumed); 2. Forgotten foods probe (probing for commonly forgotten snacks, sweets, drinks); 3. Time and occasion (logging eating times and contexts); 4. Detail cycle (detailed descriptions, cooking methods, portion sizes using visual models); and 5. Final review probe.",
        "gradingPoints": [
          {
            "concept": "interview collecting all food and beverage intake over preceding 24 hour day",
            "weight": 0.4,
            "aliases": [
              "24 hour recall definition",
              "dietary intake interview"
            ]
          },
          {
            "concept": "ampm five passes quick list forgotten foods time detail review",
            "weight": 0.6,
            "aliases": [
              "ampm five steps",
              "automated multiple pass method"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Food Insecurity and explain the Household Food Insecurity Access Scale (HFIAS).",
        "options": [],
        "correctAnswer": "Food insecurity exists when people lack physical, social, or economic access to sufficient, safe, and nutritious food that meets dietary needs for an active, healthy life. The HFIAS is an experience-based survey tool developed by USAID/FANTA that assesses household food insecurity across three universal domains through 9 standard occurrence questions: anxiety and uncertainty about food supply, insufficient quality of food, and insufficient food quantity/intake.",
        "gradingPoints": [
          {
            "concept": "lack of physical social economic access to sufficient safe nutritious food",
            "weight": 0.4,
            "aliases": [
              "food insecurity definition",
              "inadequate food access"
            ]
          },
          {
            "concept": "hfias assesses anxiety food quality deficit and food quantity reduction over 9 questions",
            "weight": 0.6,
            "aliases": [
              "hfias scale domains",
              "three household insecurity domains"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Double Burden of Malnutrition in developing countries.",
        "options": [],
        "correctAnswer": "The Double Burden of Malnutrition is the coexistence of undernutrition (stunting, wasting, micronutrient deficiencies) alongside overnutrition (overweight, obesity, and diet-related non-communicable diseases like type 2 diabetes and hypertension). This paradox occurs simultaneously at national, community, household (stunted child with overweight mother), and individual levels, driven by rapid urbanization and the dietary transition toward cheap, ultra-processed, calorie-dense foods.",
        "gradingPoints": [
          {
            "concept": "coexistence of undernutrition and overnutrition obesity within same population",
            "weight": 0.5,
            "aliases": [
              "double burden definition",
              "undernutrition alongside obesity"
            ]
          },
          {
            "concept": "manifests at community household and individual levels driven by dietary transition",
            "weight": 0.5,
            "aliases": [
              "manifestation levels",
              "household and nutrition transition dynamics"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Community-Based Management of Acute Malnutrition (CMAM) and the role of Ready-to-Use Therapeutic Food (RUTF).",
        "options": [],
        "correctAnswer": "CMAM is a decentralized public health model that treats severe acute malnutrition (SAM) predominantly in community outpatient settings rather than crowded hospitals. Children with SAM without medical complications are treated at home with Ready-to-Use Therapeutic Food (RUTF: lipid-based energy-dense peanut paste fortified with micronutrients that requires no cooking or water dilution, preventing waterborne bacterial contamination), reserving inpatient stabilization centers solely for complicated cases.",
        "gradingPoints": [
          {
            "concept": "decentralized outpatient community treatment of sam without medical complications",
            "weight": 0.5,
            "aliases": [
              "cmam model definition",
              "outpatient management of malnutrition"
            ]
          },
          {
            "concept": "rutf lipid peanut paste fortified waterless no cooking prevents bacterial infection",
            "weight": 0.5,
            "aliases": [
              "rutf role characteristics",
              "plumpy nut therapeutic paste"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain National Micronutrient Deficiency Control Programs in Nigeria (Vitamin A, Iodine, Iron/Folate).",
        "options": [],
        "correctAnswer": "In Nigeria, micronutrient control employs three strategies: 1. Supplementation (semi-annual high-dose Vitamin A capsules given to children 6-59 months during Maternal Newborn and Child Health MNCH weeks; iron-folic acid IFA tablets given to pregnant women at antenatal care); 2. Food Fortification (mandatory fortification of wheat flour, vegetable oil, and sugar with Vitamin A, and salt with Iodine); and 3. Dietary Diversification through nutrition education and homestead gardening.",
        "gradingPoints": [
          {
            "concept": "supplementation vitamin a mnch weeks ifa iron folate antenatal tablets",
            "weight": 0.4,
            "aliases": [
              "supplementation programs",
              "mnch vitamin a and ifa tablets"
            ]
          },
          {
            "concept": "mandatory food fortification salt with iodine flour oil sugar with vitamin a dietary diversity",
            "weight": 0.6,
            "aliases": [
              "fortification and diversification",
              "mandatory fortification standards"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the First 1,000 Days of Life concept and why it represents a critical window of opportunity in public health nutrition.",
        "options": [],
        "correctAnswer": "The First 1,000 Days spans from conception through a child second birthday (270 pregnancy days + 365 year one + 365 year two). It represents a critical window because rapid brain development, neural myelination, linear skeletal growth, and metabolic immune programming occur during this period. Nutritional stunting incurred during this window causes irreversible cognitive deficits, reduced school achievement, and lifelong chronic disease risks that cannot be undone later.",
        "gradingPoints": [
          {
            "concept": "period from conception to child second birthday 1000 days",
            "weight": 0.4,
            "aliases": [
              "first 1000 days timeline",
              "conception to 2 years"
            ]
          },
          {
            "concept": "rapid brain and linear growth stunting during window causes irreversible cognitive and health damage",
            "weight": 0.6,
            "aliases": [
              "critical neurodevelopment window",
              "irreversible stunting and cognitive deficits"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Participatory Rural Appraisal (PRA) tools used in community nutrition planning.",
        "options": [],
        "correctAnswer": "Participatory Rural Appraisal (PRA) enables community members to actively analyze their own nutritional conditions, resources, and priorities. Key PRA tools include: Community Mapping (locating water sources, farmlands, markets), Seasonal Calendars (mapping seasonal hunger gaps and disease outbreaks across months), Transect Walks (observing sanitation and agriculture across the village), and Focus Group Discussions to co-design culturally acceptable community nutrition interventions.",
        "gradingPoints": [
          {
            "concept": "empowers community members to analyze own nutritional problems and resources",
            "weight": 0.4,
            "aliases": [
              "pra definition",
              "participatory community assessment"
            ]
          },
          {
            "concept": "community mapping seasonal hunger calendars transect walks focus groups",
            "weight": 0.6,
            "aliases": [
              "four pra tools",
              "mapping seasonal calendars transect walks"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Community Nutrition & Assessment (NTD 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Community Nutrition & Assessment in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Community Nutrition & Assessment in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Community Nutrition & Assessment?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Community Nutrition & Assessment."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Community Nutrition & Assessment."
      },
      {
        "type": "cbt",
        "question": "At 400 level in NTD 401 (Community Nutrition & Assessment), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Community Nutrition & Assessment?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Community Nutrition & Assessment (NTD 401)?",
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
