// src/seed/faculties/fbms.ts
import type { SeedFaculty } from '../types.js';
import { ana100Courses } from './fbms/ana100.js';
import { ana200Courses } from './fbms/ana200.js';
import { ana300Courses } from './fbms/ana300.js';
import { ana400Courses } from './fbms/ana400.js';
import { ana500Courses } from './fbms/ana500.js';
import { phs100Courses } from './fbms/phs100.js';
import { phs200Courses } from './fbms/phs200.js';
import { phs300Courses } from './fbms/phs300.js';
import { phs400Courses } from './fbms/phs400.js';
import { phs500Courses } from './fbms/phs500.js';
import { mls100Courses } from './fbms/mls100.js';
import { mls200Courses } from './fbms/mls200.js';
import { mls300Courses } from './fbms/mls300.js';
import { mls400Courses } from './fbms/mls400.js';
import { mls500Courses } from './fbms/mls500.js';

export const fbmsFaculty: SeedFaculty = {
  facultyName: "Faculty of Basic Medical Sciences",
  code: "FBMS",
  departments: [
    {
      deptName: "Anatomy",
      code: "ANA",
      courses: [
        ...ana100Courses,
        ...ana200Courses,
        ...ana300Courses,
        ...ana400Courses,
        ...ana500Courses,
      ],
    },
    {
      deptName: "Physiology",
      code: "PHS",
      courses: [
        ...phs100Courses,
        ...phs200Courses,
        ...phs300Courses,
        ...phs400Courses,
        ...phs500Courses,
      ],
    },
    {
      deptName: "Medical Laboratory Science",
      code: "MLS",
      courses: [
        ...mls100Courses,
        ...mls200Courses,
        ...mls300Courses,
        ...mls400Courses,
        ...mls500Courses,
      ],
    }
  ],
};
