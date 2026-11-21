// src/seed/faculties/ffcs.ts
import type { SeedFaculty } from '../types.js';
import { fst100Courses } from './ffcs/fst100.js';
import { fst200Courses } from './ffcs/fst200.js';
import { fst300Courses } from './ffcs/fst300.js';
import { fst400Courses } from './ffcs/fst400.js';
import { fst500Courses } from './ffcs/fst500.js';
import { ntd100Courses } from './ffcs/ntd100.js';
import { ntd200Courses } from './ffcs/ntd200.js';
import { ntd300Courses } from './ffcs/ntd300.js';
import { ntd400Courses } from './ffcs/ntd400.js';
import { ntd500Courses } from './ffcs/ntd500.js';
import { cfs100Courses } from './ffcs/cfs100.js';
import { cfs200Courses } from './ffcs/cfs200.js';
import { cfs300Courses } from './ffcs/cfs300.js';
import { cfs400Courses } from './ffcs/cfs400.js';
import { cfs500Courses } from './ffcs/cfs500.js';
import { htm100Courses } from './ffcs/htm100.js';
import { htm200Courses } from './ffcs/htm200.js';
import { htm300Courses } from './ffcs/htm300.js';
import { htm400Courses } from './ffcs/htm400.js';
import { htm500Courses } from './ffcs/htm500.js';

export const ffcsFaculty: SeedFaculty = {
  facultyName: "Faculty of Food and Consumer Sciences",
  code: "FFCS",
  departments: [
    {
      deptName: "Food Science",
      code: "FST",
      courses: [
        ...fst100Courses,
        ...fst200Courses,
        ...fst300Courses,
        ...fst400Courses,
        ...fst500Courses,
      ],
    },
    {
      deptName: "Nutrition and Dietetics",
      code: "NTD",
      courses: [
        ...ntd100Courses,
        ...ntd200Courses,
        ...ntd300Courses,
        ...ntd400Courses,
        ...ntd500Courses,
      ],
    },
    {
      deptName: "Consumer and Food Science",
      code: "CFS",
      courses: [
        ...cfs100Courses,
        ...cfs200Courses,
        ...cfs300Courses,
        ...cfs400Courses,
        ...cfs500Courses,
      ],
    },
    {
      deptName: "Hospitality and Tourism Management",
      code: "HTM",
      courses: [
        ...htm100Courses,
        ...htm200Courses,
        ...htm300Courses,
        ...htm400Courses,
        ...htm500Courses,
      ],
    }
  ],
};
