// src/seed/faculties/fmgs/trm400.ts
import type { SeedCourse } from '../../types.js';

export const trm400Courses: SeedCourse[] = [
  {
    "code": "TRM 401",
    "title": "Fleet Management & Aviation Operations",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the core functions of Fleet Management in commercial transport operations.",
        "options": [],
        "correctAnswer": "Fleet management oversees commercial vehicles throughout their operational lifecycle: vehicle procurement and financing, predictive preventative maintenance scheduling, telematics GPS route tracking, fuel consumption monitoring, driver safety training and compliance management, insurance and accident claims handling, and residual asset disposal / remarketing.",
        "gradingPoints": [
          {
            "concept": "procurement maintenance telematics tracking fuel management safety disposal",
            "weight": 0.7,
            "aliases": [
              "fleet management functions",
              "vehicle lifecycle management"
            ]
          },
          {
            "concept": "minimizes operational costs maximizes fleet availability and safety compliance",
            "weight": 0.3,
            "aliases": [
              "fleet management objectives",
              "cost reduction and uptime"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the role of Vehicle Telematics and GPS tracking in real-time fleet operations.",
        "options": [],
        "correctAnswer": "Telematics integrates telecommunications and vehicular informatics, using onboard GPS and OBD diagnostic sensors to transmit live data via cellular networks to fleet headquarters. It tracks live geographic location, monitors driver behavior (harsh braking, rapid acceleration, idling, speeding), diagnoses engine trouble codes in real time, automates geofence boundary alerts, and optimizes dispatch routing.",
        "gradingPoints": [
          {
            "concept": "integrates telecommunications gps obd sensors transmitting live telemetry",
            "weight": 0.5,
            "aliases": [
              "telematics definition",
              "gps tracking telemetry"
            ]
          },
          {
            "concept": "tracks location monitors driver safety harsh braking engine diagnostics geofencing",
            "weight": 0.5,
            "aliases": [
              "telematics capabilities",
              "safety diagnostics and geofencing"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Preventative Maintenance, Predictive Maintenance, and Corrective Maintenance in fleet engineering.",
        "options": [],
        "correctAnswer": "Preventative maintenance performs scheduled inspections and part replacements at fixed intervals (e.g., every 10,000 km or 3 months) to prevent breakdowns. Predictive maintenance uses IoT sensor telemetry (oil viscosity sensors, vibration analysis, temperature monitors) to service components right before failure occurs, maximizing part lifespan. Corrective maintenance repairs components only after an unexpected breakdown occurs (highest operational cost and downtime).",
        "gradingPoints": [
          {
            "concept": "preventative scheduled calendar distance intervals",
            "weight": 0.35,
            "aliases": [
              "scheduled preventative maintenance",
              "routine interval servicing"
            ]
          },
          {
            "concept": "predictive iot condition monitoring servicing just before failure",
            "weight": 0.35,
            "aliases": [
              "predictive condition based maintenance",
              "telematics sensor servicing"
            ]
          },
          {
            "concept": "corrective repairing after unexpected breakdown highest downtime",
            "weight": 0.3,
            "aliases": [
              "corrective run to failure",
              "emergency breakdown repairs"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Hub-and-Spoke Network Architecture versus Point-to-Point Architecture in commercial airline operations.",
        "options": [],
        "correctAnswer": "Hub-and-Spoke routes flights from outlying airports (spokes) into a central hub airport where passengers and baggage connect to flights to other spokes. It maximizes passenger load factors, connects thousands of city pairs with fewer aircraft, but causes hub congestion and vulnerability to cascading delays. Point-to-Point flies directly between destination pairs without hub stops (popular with low-cost carriers like Ryanair), reducing travel time and connection lost baggage, but requires sufficient passenger volume on every direct route.",
        "gradingPoints": [
          {
            "concept": "hub and spoke routes into central hub for connections higher network connectivity",
            "weight": 0.5,
            "aliases": [
              "hub and spoke model",
              "connecting hub network"
            ]
          },
          {
            "concept": "point to point direct flights lower travel times requires high route density",
            "weight": 0.5,
            "aliases": [
              "point to point direct model",
              "direct low cost carrier routing"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe Airline Revenue Management (Yield Management) and how dynamic pricing and overbooking maximize flight profitability.",
        "options": [],
        "correctAnswer": "Revenue management is the practice of selling the right seat to the right customer at the right time for the right price. Because airline seats are perishable assets (worth zero once the cabin door shuts), airlines use statistical yield models to dynamically adjust fare classes based on booking pace and customer price elasticity. Overbooking intentionally sells more tickets than physical seats to compensate for statistical passenger no-show and cancellation rates.",
        "gradingPoints": [
          {
            "concept": "yield management optimizes revenue for perishable airline seat capacity",
            "weight": 0.4,
            "aliases": [
              "yield management definition",
              "airline revenue management"
            ]
          },
          {
            "concept": "dynamic fare class adjustments and statistical overbooking for no shows",
            "weight": 0.6,
            "aliases": [
              "overbooking and dynamic pricing",
              "compensating for passenger no shows"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Airport Airside versus Landside operations and give examples of facilities in each zone.",
        "options": [],
        "correctAnswer": "Airside encompasses airport areas beyond security checkpoints directly accessible by aircraft: runways, taxiways, aprons/ramps, aircraft hangars, air traffic control towers, and boarding gates. Landside encompasses airport public zones accessible prior to security screening: passenger check-in halls, ticketing counters, baggage drop, parking garages, car rental facilities, and ground transport interchanges.",
        "gradingPoints": [
          {
            "concept": "airside restricted aircraft zones runways taxiways aprons hangars gates",
            "weight": 0.5,
            "aliases": [
              "airside definition and facilities",
              "runway and apron operations"
            ]
          },
          {
            "concept": "landside public passenger zones check in ticketing parking ground transport",
            "weight": 0.5,
            "aliases": [
              "landside definition and facilities",
              "passenger terminal check in landside"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "What is Air Traffic Management (ATM) and what three components compose it: ATS, ATFM, and ASM?",
        "options": [],
        "correctAnswer": "Air Traffic Management (ATM) is the dynamic, integrated management of air traffic and airspace to ensure safe, economical, and efficient flight operations. Its three components are: 1. Air Traffic Services (ATS: air traffic control towers, radar separation, flight information, and alerting services); 2. Air Traffic Flow Management (ATFM: balancing traffic demand with airspace capacity to prevent airport congestion); and 3. Airspace Management (ASM: allocating airspace dynamically between civil and military users).",
        "gradingPoints": [
          {
            "concept": "dynamic integrated management of air traffic and airspace safety efficiency",
            "weight": 0.4,
            "aliases": [
              "atm definition",
              "air traffic management"
            ]
          },
          {
            "concept": "air traffic services ats flow management atfm airspace management asm",
            "weight": 0.6,
            "aliases": [
              "three atm components",
              "ats atfm asm definitions"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe aviation safety governance according to ICAO (International Civil Aviation Organization) Annexes and SMS (Safety Management Systems).",
        "options": [],
        "correctAnswer": "ICAO establishes global Standards and Recommended Practices (SARPs) codified across 19 Annexes (e.g., Annex 13: Aircraft Accident Investigation; Annex 19: Safety Management). A Safety Management System (SMS) is an organized framework mandated by ICAO for airlines and airports to manage safety risks systematically, comprising Safety Policy and Objectives, Safety Risk Management (hazard identification), Safety Assurance (continuous safety monitoring), and Safety Promotion.",
        "gradingPoints": [
          {
            "concept": "icao establishes global sarps standards across annexes accident investigation safety",
            "weight": 0.4,
            "aliases": [
              "icao sarps annexes",
              "international aviation standards"
            ]
          },
          {
            "concept": "sms four pillars policy risk management assurance promotion",
            "weight": 0.6,
            "aliases": [
              "safety management system sms",
              "four pillars of aviation sms"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Cold Chain air cargo logistics for pharmaceuticals and perishable commodities.",
        "options": [],
        "correctAnswer": "Cold Chain air cargo utilizes specialized temperature-controlled active containers (with battery-powered refrigeration units) and passive insulated packaging with phase-change materials to maintain pharmaceutical products (vaccines, biologics) within strict thermal bands (e.g., 2°C to 8°C or -20°C). Air terminals deploy temperature-monitored tarmac dollys and refrigerated cool-rooms (certified under IATA CEIV Pharma) to prevent excursions during aircraft loading.",
        "gradingPoints": [
          {
            "concept": "maintains strict thermal bands for vaccines pharmaceuticals during flight",
            "weight": 0.5,
            "aliases": [
              "cold chain air cargo",
              "temperature controlled pharmaceutical flight"
            ]
          },
          {
            "concept": "active containers passive dry ice tarmac transfer cool rooms iata ceiv pharma",
            "weight": 0.5,
            "aliases": [
              "iata ceiv pharma cooling technologies",
              "temperature monitored ramp transfer"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe sustainable aviation fuels (SAF) and airline carbon offsetting initiatives (CORSIA).",
        "options": [],
        "correctAnswer": "Sustainable Aviation Fuels (SAF) are drop-in jet fuel replacements produced from non-fossil biological or synthetic feedstocks (used cooking oil, agricultural residues, captured carbon) that reduce lifecycle CO2 emissions by up to 80% without requiring engine modifications. CORSIA (Carbon Offsetting and Reduction Scheme for International Aviation) is an ICAO global market-based measure requiring airlines to purchase certified carbon offset credits for emissions exceeding a baseline.",
        "gradingPoints": [
          {
            "concept": "saf drop in bio synthetic fuel reducing lifecycle carbon by up to 80 percent",
            "weight": 0.5,
            "aliases": [
              "sustainable aviation fuels saf",
              "biojet drop in fuels"
            ]
          },
          {
            "concept": "corsia icao market based measure purchasing certified carbon offsets",
            "weight": 0.5,
            "aliases": [
              "corsia offsetting scheme",
              "icao carbon reduction framework"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Fleet Management & Aviation Operations (TRM 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Fleet Management & Aviation Operations in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Fleet Management & Aviation Operations in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Fleet Management & Aviation Operations?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Fleet Management & Aviation Operations."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Fleet Management & Aviation Operations."
      },
      {
        "type": "cbt",
        "question": "At 400 level in TRM 401 (Fleet Management & Aviation Operations), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Fleet Management & Aviation Operations?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Fleet Management & Aviation Operations (TRM 401)?",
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
