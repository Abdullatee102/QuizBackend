// src/seed/faculties/ffcs/htm400.ts
import type { SeedCourse } from '../../types.js';

export const htm400Courses: SeedCourse[] = [
  {
    "code": "HTM 401",
    "title": "Tourism Planning & Sustainable Development",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain Butler Tourism Area Life Cycle (TALC) model through its six sequential stages.",
        "options": [],
        "correctAnswer": "The TALC model charts destination evolution over time: 1. Exploration (small number of adventurous visitors, virgin natural environment, minimal facilities); 2. Involvement (local community provides basic facilities, advertising begins); 3. Development (mass tourism arrivals, outside corporate investment, rapid infrastructure construction); 4. Consolidation (growth slows, tourism dominates local economy, carrying capacity strained); 5. Stagnation (peak visitors, environmental degradation, loss of original appeal); leading to either 6. Decline (loss of market share to rivals) or Rejuvenation (reinvention via new attractions/ecotourism).",
        "gradingPoints": [
          {
            "concept": "exploration involvement development consolidation stagnation decline rejuvenation stages",
            "weight": 0.7,
            "aliases": [
              "six butler talc stages",
              "destination lifecycle stages"
            ]
          },
          {
            "concept": "evolution from adventurous visitors to mass tourism to capacity strain and renewal",
            "weight": 0.3,
            "aliases": [
              "destination evolution narrative",
              "mass tourism to rejuvenation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Environmental, Socio-Cultural, and Economic Carrying Capacity of tourism destinations.",
        "options": [],
        "correctAnswer": "Carrying capacity is the maximum level of visitor use an area can accommodate without unacceptable degradation: 1. Environmental/Physical Carrying Capacity (the limit beyond which the physical natural ecosystem suffers irreversible biological damage or trail erosion); 2. Socio-Cultural Carrying Capacity (the threshold where tourism arrivals disrupt local resident cultural traditions, causing resentment and hostility, e.g., Doxey Irridex); and 3. Economic Carrying Capacity (the point where tourism crowding crowds out local industries or causes hyper-inflation).",
        "gradingPoints": [
          {
            "concept": "environmental ecosystem damage flora fauna trail erosion limits",
            "weight": 0.35,
            "aliases": [
              "physical environmental capacity",
              "ecological degradation threshold"
            ]
          },
          {
            "concept": "socio cultural resident resentment disruption of cultural traditions",
            "weight": 0.35,
            "aliases": [
              "cultural carrying capacity",
              "resident tolerance threshold doxey"
            ]
          },
          {
            "concept": "economic displacement of local industries and price inflation threshold",
            "weight": 0.3,
            "aliases": [
              "economic carrying capacity",
              "economic displacement limit"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Doxey Irridex (Irritation Index) measuring host community attitudes toward tourism growth.",
        "options": [],
        "correctAnswer": "George Doxey Irridex models resident sentiment across four progressive stages as tourism expands: 1. Euphoria (initial enthusiasm, visitors welcomed with open arms, economic optimism); 2. Apathy (tourists taken for granted, contact becomes commercial and formal); 3. Irritation (residents become annoyed by overcrowding, traffic congestion, and price inflation); and 4. Antagonism (open hostility and resentment toward tourists, blame tourists for all social problems).",
        "gradingPoints": [
          {
            "concept": "euphoria apathy irritation antagonism four progressive stages",
            "weight": 0.7,
            "aliases": [
              "four doxey stages",
              "doxey irritation index"
            ]
          },
          {
            "concept": "shifts from initial warm welcome to commercial apathy to open resident hostility",
            "weight": 0.3,
            "aliases": [
              "host community attitude shift",
              "resident sentiment progression"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Community-Based Tourism (CBT) and how does it ensure equitable distribution of economic benefits?",
        "options": [],
        "correctAnswer": "Community-Based Tourism (CBT) is tourism owned, managed, and driven by local community residents. It ensures equitable benefit distribution by keeping revenues directly within the community (eliminating external corporate leakages), empowering local democratic committees to allocate tourism profits into collective public goods (clinics, boreholes, schools), and offering visitors authentic cultural heritage experiences managed by indigenous guides.",
        "gradingPoints": [
          {
            "concept": "tourism owned managed and operated directly by local community residents",
            "weight": 0.5,
            "aliases": [
              "cbt definition",
              "community owned tourism"
            ]
          },
          {
            "concept": "prevents revenue leakage funds collective public goods schools boreholes empowerment",
            "weight": 0.5,
            "aliases": [
              "equitable benefit distribution",
              "retention of tourism revenue locally"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Economic Leakage in international tourism and contrast Internal versus External Leakage.",
        "options": [],
        "correctAnswer": "Economic leakage occurs when tourism revenue generated in a destination country flows out of the local economy to foreign entities. Internal Leakage occurs within the destination when domestic hotels import foreign luxury food, alcohol, and equipment rather than buying locally. External Leakage occurs when tourists pay foreign-owned airlines, foreign tour operators, and multinational booking agencies in their home countries before ever arriving at the destination.",
        "gradingPoints": [
          {
            "concept": "tourism revenue flowing out of host economy to foreign entities",
            "weight": 0.4,
            "aliases": [
              "economic leakage definition",
              "loss of tourism expenditure"
            ]
          },
          {
            "concept": "internal importing foreign foods goods locally external foreign airlines tour operators",
            "weight": 0.6,
            "aliases": [
              "internal vs external leakage",
              "import leakage vs pre payment overseas"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Destination Management Organizations (DMOs) and their role in brand marketing and stakeholder coordination.",
        "options": [],
        "correctAnswer": "A Destination Management Organization (DMO) is a coordinating entity (often a public-private partnership or national tourism board) responsible for the holistic management and strategic marketing of a destination. Key roles include: formulating long-term tourism master plans, spearheading unified destination brand advertising, harmonizing diverse private stakeholders (hotels, airlines, restaurants, attractions), and managing visitor information centers.",
        "gradingPoints": [
          {
            "concept": "coordinating entity managing and promoting a destination holistically",
            "weight": 0.4,
            "aliases": [
              "dmo definition",
              "destination management organization"
            ]
          },
          {
            "concept": "branding marketing stakeholder harmonization master planning visitor services",
            "weight": 0.6,
            "aliases": [
              "dmo strategic functions",
              "unified destination branding and coordination"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Ecotourism principles according to The International Ecotourism Society (TIES).",
        "options": [],
        "correctAnswer": "TIES defines ecotourism as responsible travel to natural areas that conserves the environment, sustains the well-being of the local people, and involves interpretation and education. Core principles include: minimizing physical, behavioral, and psychological impacts; building environmental and cultural awareness and respect; providing direct financial benefits for ecological conservation; generating financial benefits for local people; and delivering memorable interpretive experiences to visitors.",
        "gradingPoints": [
          {
            "concept": "responsible travel to natural areas conserving environment sustaining local well being",
            "weight": 0.5,
            "aliases": [
              "ties ecotourism definition",
              "responsible nature based travel"
            ]
          },
          {
            "concept": "minimizes impacts builds awareness direct conservation funds local community benefits",
            "weight": 0.5,
            "aliases": [
              "ties core principles",
              "environmental education and local benefit"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Pro-Poor Tourism (PPT) and what specific interventions unlock tourism benefits for marginalized populations?",
        "options": [],
        "correctAnswer": "Pro-Poor Tourism (PPT) is an approach to tourism development that results in net increased benefits for poor, marginalized communities. Interventions include: linking local smallholder farmers to hotel supply chains (local food sourcing), training youth as certified cultural guides and artisans, establishing designated craft markets, developing pedestrian walking tours in traditional villages, and building microcredit schemes for local homestays.",
        "gradingPoints": [
          {
            "concept": "tourism development delivering net increased economic benefits to poor populations",
            "weight": 0.5,
            "aliases": [
              "pro poor tourism definition",
              "ppt framework"
            ]
          },
          {
            "concept": "local food sourcing artisan markets guide training homestay microcredit interventions",
            "weight": 0.5,
            "aliases": [
              "ppt intervention mechanisms",
              "linking poor producers to hotel chains"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Cultural Commodification in tourism and its impact on indigenous rituals and authenticity.",
        "options": [],
        "correctAnswer": "Cultural commodification occurs when indigenous cultural traditions, sacred ceremonies, religious dances, and authentic art forms are repackaged, shortened, and commercialized as theatrical entertainment for tourist consumption. While it generates revenue and revives dying arts, it risks eroding spiritual meaning, fostering staged authenticity (\"staged culture\"), and transforming sacred communal rituals into trivialized monetary performances.",
        "gradingPoints": [
          {
            "concept": "repackaging indigenous sacred traditions dances into commercial tourist entertainment",
            "weight": 0.5,
            "aliases": [
              "cultural commodification definition",
              "commercialization of rituals"
            ]
          },
          {
            "concept": "erodes spiritual meaning creates staged authenticity trivializes cultural identity",
            "weight": 0.5,
            "aliases": [
              "staged authenticity impacts",
              "loss of cultural depth and commercial distortion"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Crisis Management Planning for tourism destinations facing natural disasters or political instability.",
        "options": [],
        "correctAnswer": "Crisis management planning ensures destinations can prepare for, respond to, and recover from unforeseen shocks (pandemics, terrorism, floods). It follows four phases: 1. Reduction (identifying vulnerabilities, hazard mapping); 2. Readiness (establishing emergency communication centers, multi-agency protocols); 3. Response (rapid guest evacuation, real-time crisis press briefings, transparent updates); and 4. Recovery (post-crisis marketing campaigns, discounted fam-trips for travel agents, rebuilding infrastructure).",
        "gradingPoints": [
          {
            "concept": "four crisis phases reduction readiness response recovery 4rs",
            "weight": 0.6,
            "aliases": [
              "four crisis management phases",
              "4rs crisis framework"
            ]
          },
          {
            "concept": "hazard mapping communication hubs evacuation transparent pr recovery marketing",
            "weight": 0.4,
            "aliases": [
              "crisis operational interventions",
              "evacuation pr and recovery campaigns"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Tourism Planning & Sustainable Development (HTM 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Tourism Planning & Sustainable Development in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Tourism Planning & Sustainable Development in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Tourism Planning & Sustainable Development?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Tourism Planning & Sustainable Development."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Tourism Planning & Sustainable Development."
      },
      {
        "type": "cbt",
        "question": "At 400 level in HTM 401 (Tourism Planning & Sustainable Development), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Tourism Planning & Sustainable Development?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Tourism Planning & Sustainable Development (HTM 401)?",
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
