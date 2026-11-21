// src/seed/faculties/frnr/afm400.ts
import type { SeedCourse } from '../../types.js';

export const afm400Courses: SeedCourse[] = [
  {
    "code": "AFM 401",
    "title": "Fisheries Stock Assessment & Marine Resource Management",
    "level": 400,
    "semester": "harmattan",
    "questions": [
      {
        "type": "theory",
        "question": "Explain the concept of Maximum Sustainable Yield (MSY) in fisheries management using the Schaefer and Fox Surplus Production Models.",
        "options": [],
        "correctAnswer": "Maximum Sustainable Yield (MSY) is the maximum harvest that can be extracted from a wild fish stock indefinitely without causing long-term population decline. Surplus production models relate annual yield to fishing effort (f) and biomass (B). The Schaefer Model assumes a symmetric parabolic curve based on logistic population growth: Yield = a*f - b*f^2; MSY occurs at effort f_MSY = a / (2b) when biomass is at half the virgin carrying capacity (B_MSY = K / 2). The Fox Model assumes an asymmetric Gompertz growth curve: Yield = f * exp(c - d*f), accounting for stocks that maintain higher productivity at lower biomass levels.",
        "gradingPoints": [
          {
            "concept": "MSY definition maximum perpetual harvest without stock depletion",
            "weight": 0.4,
            "aliases": [
              "maximum sustainable yield definition",
              "MSY biological reference point"
            ]
          },
          {
            "concept": "Schaefer parabolic model logistic growth f_MSY = a/2b half carrying capacity",
            "weight": 0.35,
            "aliases": [
              "Schaefer surplus production model",
              "parabolic yield effort curve"
            ]
          },
          {
            "concept": "Fox model asymmetric Gompertz curve logarithmic biomass relationship",
            "weight": 0.25,
            "aliases": [
              "Fox surplus production model",
              "Gompertz surplus production"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe the Von Bertalanffy Growth Function (VBGF) and explain its parameters in fish population dynamics.",
        "options": [],
        "correctAnswer": "The Von Bertalanffy Growth Function (VBGF) models length-at-age growth in fish based on physiological anabolic and catabolic rates: L(t) = L_inf * [1 - exp(-K * (t - t0))]. Parameters: 1. L_inf (asymptotic length): the theoretical maximum average body length a fish would reach if it lived indefinitely; 2. K (growth curvature parameter): the rate at which the fish approaches asymptotic length (higher K indicates faster growth to maturity and shorter lifespan); 3. t0 (theoretical age at length zero): mathematical correction parameter adjusting for larval growth before hatching.",
        "gradingPoints": [
          {
            "concept": "VBGF formula L(t) = L_inf * [1 - exp(-K * (t - t0))] length-at-age equation",
            "weight": 0.4,
            "aliases": [
              "Von Bertalanffy equation formula",
              "fish growth function"
            ]
          },
          {
            "concept": "parameters L_inf asymptotic length K growth coefficient t0 theoretical age zero",
            "weight": 0.6,
            "aliases": [
              "VBGF parameter definitions",
              "L-infinity K and t0 explanation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Differentiate between Fishing Mortality (F), Natural Mortality (M), and Total Mortality (Z) in fisheries stock assessment.",
        "options": [],
        "correctAnswer": "In fish stock dynamics, Total Instantaneous Mortality Rate (Z) is the sum of Fishing Mortality (F) and Natural Mortality (M): Z = F + M. Natural mortality (M) results from predation, disease, senescence, starvation, and environmental stress. Fishing mortality (F) results from commercial, artisanal, and recreational fishing harvests. The Exploitation Rate (E = F / Z) indicates stock status: under optimal exploitation, E_opt is approximately 0.5 (where F = M). If E > 0.5, the fish stock is experiencing overfishing.",
        "gradingPoints": [
          {
            "concept": "mortality components Z = F + M fishing and natural mortality definitions",
            "weight": 0.5,
            "aliases": [
              "total mortality equation Z = F + M",
              "instantaneous mortality rates"
            ]
          },
          {
            "concept": "exploitation rate E = F/Z threshold E > 0.5 indicating overfishing",
            "weight": 0.5,
            "aliases": [
              "exploitation rate calculation",
              "overfishing threshold E = 0.5"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Virtual Population Analysis (VPA) and Catch-at-Age models in modern fisheries stock assessment.",
        "options": [],
        "correctAnswer": "Virtual Population Analysis (VPA) is a cohort analysis method that reconstructs past fish stock numbers and fishing mortality rates backward in time from historic commercial catch-at-age data. Starting with the oldest age group in a cohort using an assumed terminal fishing mortality rate (F_term), the Gulland/Pope cohort approximation calculates: N(t) = [N(t+1) * exp(M/2) + C(t)] * exp(M/2). Because errors converge rather than propagate when calculating backward in time, VPA provides robust historical biomass and recruitment estimates.",
        "gradingPoints": [
          {
            "concept": "reconstructing past population backward in time from catch-at-age data",
            "weight": 0.5,
            "aliases": [
              "VPA cohort analysis principle",
              "backward calculation of fish stock"
            ]
          },
          {
            "concept": "terminal mortality F_term convergence of errors backward in time Pope approximation",
            "weight": 0.5,
            "aliases": [
              "Pope cohort formula",
              "error convergence in VPA"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe fisheries input controls vs output controls as regulatory instruments in sustainable fisheries management.",
        "options": [],
        "correctAnswer": "Input Controls regulate the amount of fishing effort applied to a fishery: restrictions on number and size of fishing vessels (limited entry licensing), engine horsepower limits, closed fishing seasons, closed nursery areas (marine protected areas), and gear restrictions (minimum mesh size limits to allow juvenile fish escape). Output Controls directly regulate the volume or composition of fish catch removed: Total Allowable Catches (TAC), Individual Transferable Quotas (ITQ), bag limits, and minimum landing size restrictions.",
        "gradingPoints": [
          {
            "concept": "input controls effort restrictions vessel licensing gear mesh closed seasons/areas",
            "weight": 0.5,
            "aliases": [
              "input controls definition and examples",
              "fishing effort regulations"
            ]
          },
          {
            "concept": "output controls catch removal quotas TAC ITQ bag limits minimum landing size",
            "weight": 0.5,
            "aliases": [
              "output controls definition and examples",
              "total allowable catch ITQ"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the Tragedy of the Commons in open-access marine fisheries and economic rent dissipation.",
        "options": [],
        "correctAnswer": "In open-access fisheries lacking property rights or quota enforcement, fish stocks represent non-excludable common-pool resources. Individual fishermen have no incentive to conserve fish, as any fish left unharvested is captured by a rival. As fishing effort increases beyond the Maximum Economic Yield (MEY), economic rent (supernormal profit) is dissipated until total revenue equals total cost (Open-Access Equilibrium, where economic profit is zero). Beyond this point, biological overfishing drives stock collapse.",
        "gradingPoints": [
          {
            "concept": "non-excludable open-access lack of property rights individual incentive failure",
            "weight": 0.5,
            "aliases": [
              "tragedy of the commons fisheries",
              "open access resource dilemma"
            ]
          },
          {
            "concept": "rent dissipation MEY vs open-access equilibrium total revenue equals total cost",
            "weight": 0.5,
            "aliases": [
              "economic rent dissipation",
              "Gordon-Schaefer bioeconomic model"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe acoustic survey techniques and scientific echo-sounders in pelagic fish biomass estimation.",
        "options": [],
        "correctAnswer": "Hydroacoustic surveys utilize calibrated scientific echo-sounders (split-beam transducers) to emit acoustic pulses into the water column. The reflected echo signals from fish swim bladders (Target Strength, TS) are processed by echo-integration software. Echo-integration calculates the Nautical Area Scattering Coefficient (NASC, s_A), which is divided by the mean target strength of the species to estimate fish density (numbers/km^2) across transect survey grids, providing rapid fishery-independent pelagic stock estimates.",
        "gradingPoints": [
          {
            "concept": "split-beam transducers target strength TS swim bladder sound reflection",
            "weight": 0.5,
            "aliases": [
              "hydroacoustic surveys echo-sounder",
              "target strength measurement"
            ]
          },
          {
            "concept": "echo-integration NASC scattering coefficient density estimation per area",
            "weight": 0.5,
            "aliases": [
              "echo-integration methodology",
              "NASC biomass calculation"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain the United Nations Convention on the Law of the Sea (UNCLOS) provisions regarding Exclusive Economic Zones (EEZ).",
        "options": [],
        "correctAnswer": "UNCLOS (1982) grants coastal states sovereign rights over an Exclusive Economic Zone (EEZ) extending up to 200 nautical miles from territorial baselines. Within the EEZ, the coastal state possesses sovereign rights for exploring, exploiting, conserving, and managing living marine resources (fisheries). Coastal states must determine Total Allowable Catch (TAC) and promote optimum utilization; where the coastal state lacks capacity to harvest the entire TAC, it is obligated under Article 62 to grant other nations access to the surplus catch under bilateral licensing agreements.",
        "gradingPoints": [
          {
            "concept": "200 nautical miles EEZ boundary sovereign rights over living marine resources",
            "weight": 0.5,
            "aliases": [
              "UNCLOS EEZ definition 200 nautical miles",
              "exclusive economic zone sovereignty"
            ]
          },
          {
            "concept": "TAC determination optimum utilization Article 62 surplus catch licensing",
            "weight": 0.5,
            "aliases": [
              "TAC obligation under UNCLOS",
              "access to surplus fishery resources"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Describe destructive fishing practices in artisanal and coastal fisheries and evaluate their ecological repercussions.",
        "options": [],
        "correctAnswer": "Destructive practices include: 1. Blast/Dynamite Fishing: explosives shatter coral reefs and indiscriminately kill all marine life regardless of size; 2. Poison/Chemical Fishing (cyanide, gamalin 20): toxic compounds stun fish while killing coral polyps, symbiotic zooxanthellae, and non-target organisms; 3. Monofilament beach seines with fine mosquito-mesh cod-ends: sweep juvenile and larval fish from coastal nursery mangrove creeks, destroying future recruitment cohorts.",
        "gradingPoints": [
          {
            "concept": "blast fishing explosives reef shattering indiscriminate mortality",
            "weight": 0.35,
            "aliases": [
              "dynamite fishing impacts",
              "blast fishing on coral ecosystems"
            ]
          },
          {
            "concept": "chemical poisons cyanide gamalin killing non-target organisms and coral polyps",
            "weight": 0.35,
            "aliases": [
              "poison fishing chemical toxicity",
              "cyanide fishing effects"
            ]
          },
          {
            "concept": "fine mesh beach seines mosquito nets harvesting juveniles depleting recruitment",
            "weight": 0.3,
            "aliases": [
              "beach seine net damage",
              "recruitment overfishing fine mesh"
            ]
          }
        ]
      },
      {
        "type": "theory",
        "question": "Explain Marine Protected Areas (MPAs) and No-Take Zones in replenishing overexploited coastal fisheries through Spillover Effect.",
        "options": [],
        "correctAnswer": "Marine Protected Areas (MPAs) and strict No-Take Marine Reserves prohibit all extractive fishing activities within boundaries. Within the reserve, fish live longer, grow larger, and produce exponentially greater egg batches (large mature females produce disproportionately higher viable eggs). As density increases within the reserve, adult fish emigrate across boundaries into fished areas (Spillover Effect), while larval dispersal through ocean currents re-seeds depleted external fishing grounds.",
        "gradingPoints": [
          {
            "concept": "no-take zones prohibition of extractive fishing growth to mature fecund size",
            "weight": 0.5,
            "aliases": [
              "MPA no-take reserve protection",
              "maternal fecundity in reserves"
            ]
          },
          {
            "concept": "spillover effect adult migration across borders larval export currents",
            "weight": 0.5,
            "aliases": [
              "spillover effect definition",
              "larval dispersal restocking fisheries"
            ]
          }
        ]
      },
      {
        "type": "cbt",
        "question": "In the study of Fisheries Stock Assessment & Marine Resource Management (AFM 401), what is the primary fundamental objective of this domain?",
        "options": [
          "To replace scientific and theoretical methodology with casual approximations.",
          "To eliminate all standard operational procedures and empirical guidelines.",
          "To exclusively record historical narrative without analytical or quantitative methods.",
          "To systematically analyze and apply principles governing Fisheries Stock Assessment & Marine Resource Management in academic and practical contexts."
        ],
        "correctAnswer": "To systematically analyze and apply principles governing Fisheries Stock Assessment & Marine Resource Management in academic and practical contexts."
      },
      {
        "type": "cbt",
        "question": "Which of the following represents a core theoretical concept examined in Fisheries Stock Assessment & Marine Resource Management?",
        "options": [
          "Random classification without systematic categorization.",
          "Disregarding standard validation metrics and professional benchmarks.",
          "Unregulated trial-and-error without empirical evaluation.",
          "The foundational principles, standard models, and operational frameworks specific to Fisheries Stock Assessment & Marine Resource Management."
        ],
        "correctAnswer": "The foundational principles, standard models, and operational frameworks specific to Fisheries Stock Assessment & Marine Resource Management."
      },
      {
        "type": "cbt",
        "question": "At 400 level in AFM 401 (Fisheries Stock Assessment & Marine Resource Management), how is rigorous methodological evaluation typically performed?",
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
        "question": "What is the significance of error control and validation in Fisheries Stock Assessment & Marine Resource Management?",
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
        "question": "Which standard metric or indicator is essential when evaluating outcomes in Fisheries Stock Assessment & Marine Resource Management (AFM 401)?",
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
