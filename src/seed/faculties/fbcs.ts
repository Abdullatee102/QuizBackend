// src/seed/faculties/fbcs.ts
import type { SeedFaculty } from '../types.js';
import { cpt100Courses } from './fbcs/cpt100.js';
import { cpt200Courses } from './fbcs/cpt200.js';
import { cpt300Courses } from './fbcs/cpt300.js';
import { cpt400Courses } from './fbcs/cpt400.js';
import { cpt500Courses } from './fbcs/cpt500.js';
import { hbt100Courses } from './fbcs/hbt100.js';
import { hbt200Courses } from './fbcs/hbt200.js';
import { hbt300Courses } from './fbcs/hbt300.js';
import { hbt400Courses } from './fbcs/hbt400.js';
import { hbt500Courses } from './fbcs/hbt500.js';
import { mmp100Courses } from './fbcs/mmp100.js';
import { mmp200Courses } from './fbcs/mmp200.js';
import { mmp300Courses } from './fbcs/mmp300.js';
import { mmp400Courses } from './fbcs/mmp400.js';
import { mmp500Courses } from './fbcs/mmp500.js';
import { mah100Courses } from './fbcs/mah100.js';
import { mah200Courses } from './fbcs/mah200.js';
import { mah300Courses } from './fbcs/mah300.js';
import { mah400Courses } from './fbcs/mah400.js';
import { mah500Courses } from './fbcs/mah500.js';
import { pht100Courses } from './fbcs/pht100.js';
import { pht200Courses } from './fbcs/pht200.js';
import { pht300Courses } from './fbcs/pht300.js';
import { pht400Courses } from './fbcs/pht400.js';
import { pht500Courses } from './fbcs/pht500.js';

export const fbcsFaculty: SeedFaculty = {
  facultyName: "Faculty of Basic Clinical Sciences",
  code: "FBCS",
  departments: [
    {
      deptName: "Chemical Pathology",
      code: "CPT",
      courses: [
        ...cpt100Courses,
        ...cpt200Courses,
        ...cpt300Courses,
        ...cpt400Courses,
        ...cpt500Courses,
      ],
    },
    {
      deptName: "Haematology and Blood Transfusion",
      code: "HBT",
      courses: [
        ...hbt100Courses,
        ...hbt200Courses,
        ...hbt300Courses,
        ...hbt400Courses,
        ...hbt500Courses,
      ],
    },
    {
      deptName: "Medical Microbiology and Parasitology",
      code: "MMP",
      courses: [
        ...mmp100Courses,
        ...mmp200Courses,
        ...mmp300Courses,
        ...mmp400Courses,
        ...mmp500Courses,
      ],
    },
    {
      deptName: "Morbid Anatomy & Histopathology",
      code: "MAH",
      courses: [
        ...mah100Courses,
        ...mah200Courses,
        ...mah300Courses,
        ...mah400Courses,
        ...mah500Courses,
      ],
    },
    {
      deptName: "Pharmacology & Therapeutics",
      code: "PHT",
      courses: [
        ...pht100Courses,
        ...pht200Courses,
        ...pht300Courses,
        ...pht400Courses,
        ...pht500Courses,
      ],
    }
  ],
};
