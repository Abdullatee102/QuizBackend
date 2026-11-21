// src/seed/faculties/fag.ts
import type { SeedFaculty } from '../types.js';
import { aer100Courses } from './fag/aer100.js';
import { aer200Courses } from './fag/aer200.js';
import { aer300Courses } from './fag/aer300.js';
import { aer400Courses } from './fag/aer400.js';
import { aer500Courses } from './fag/aer500.js';
import { anb100Courses } from './fag/anb100.js';
import { anb200Courses } from './fag/anb200.js';
import { anb300Courses } from './fag/anb300.js';
import { anb400Courses } from './fag/anb400.js';
import { anb500Courses } from './fag/anb500.js';
import { aph100Courses } from './fag/aph100.js';
import { aph200Courses } from './fag/aph200.js';
import { aph300Courses } from './fag/aph300.js';
import { aph400Courses } from './fag/aph400.js';
import { aph500Courses } from './fag/aph500.js';
import { cep100Courses } from './fag/cep100.js';
import { cep200Courses } from './fag/cep200.js';
import { cep300Courses } from './fag/cep300.js';
import { cep400Courses } from './fag/cep400.js';
import { cep500Courses } from './fag/cep500.js';
import { cps100Courses } from './fag/cps100.js';
import { cps200Courses } from './fag/cps200.js';
import { cps300Courses } from './fag/cps300.js';
import { cps400Courses } from './fag/cps400.js';
import { cps500Courses } from './fag/cps500.js';
import { aec100Courses } from './fag/aec100.js';
import { aec200Courses } from './fag/aec200.js';
import { aec300Courses } from './fag/aec300.js';
import { aec400Courses } from './fag/aec400.js';
import { aec500Courses } from './fag/aec500.js';

export const fagFaculty: SeedFaculty = {
  facultyName: "Faculty of Agricultural Sciences",
  code: "FAG",
  departments: [
    {
      deptName: "Agricultural Extension and Rural Development",
      code: "AER",
      courses: [
        ...aer100Courses,
        ...aer200Courses,
        ...aer300Courses,
        ...aer400Courses,
        ...aer500Courses,
      ],
    },
    {
      deptName: "Animal Nutrition and Biotechnology",
      code: "ANB",
      courses: [
        ...anb100Courses,
        ...anb200Courses,
        ...anb300Courses,
        ...anb400Courses,
        ...anb500Courses,
      ],
    },
    {
      deptName: "Animal Production and Health",
      code: "APH",
      courses: [
        ...aph100Courses,
        ...aph200Courses,
        ...aph300Courses,
        ...aph400Courses,
        ...aph500Courses,
      ],
    },
    {
      deptName: "Crop and Environmental Protection",
      code: "CEP",
      courses: [
        ...cep100Courses,
        ...cep200Courses,
        ...cep300Courses,
        ...cep400Courses,
        ...cep500Courses,
      ],
    },
    {
      deptName: "Crop Production & Soil Science",
      code: "CPS",
      courses: [
        ...cps100Courses,
        ...cps200Courses,
        ...cps300Courses,
        ...cps400Courses,
        ...cps500Courses,
      ],
    },
    {
      deptName: "Agricultural Economics",
      code: "AEC",
      courses: [
        ...aec100Courses,
        ...aec200Courses,
        ...aec300Courses,
        ...aec400Courses,
        ...aec500Courses,
      ],
    }
  ],
};
