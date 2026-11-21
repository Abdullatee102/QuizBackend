// src/seed/faculties/fns.ts
import type { SeedFaculty } from '../types.js';
import { mhn100Courses } from './fns/mhn100.js';
import { mhn200Courses } from './fns/mhn200.js';
import { mhn300Courses } from './fns/mhn300.js';
import { mhn400Courses } from './fns/mhn400.js';
import { mhn500Courses } from './fns/mhn500.js';
import { msn100Courses } from './fns/msn100.js';
import { msn200Courses } from './fns/msn200.js';
import { msn300Courses } from './fns/msn300.js';
import { msn400Courses } from './fns/msn400.js';
import { msn500Courses } from './fns/msn500.js';
import { mcn100Courses } from './fns/mcn100.js';
import { mcn200Courses } from './fns/mcn200.js';
import { mcn300Courses } from './fns/mcn300.js';
import { mcn400Courses } from './fns/mcn400.js';
import { mcn500Courses } from './fns/mcn500.js';
import { phn100Courses } from './fns/phn100.js';
import { phn200Courses } from './fns/phn200.js';
import { phn300Courses } from './fns/phn300.js';
import { phn400Courses } from './fns/phn400.js';
import { phn500Courses } from './fns/phn500.js';

export const fnsFaculty: SeedFaculty = {
  facultyName: "Faculty of Nursing Sciences",
  code: "FNS",
  departments: [
    {
      deptName: "Mental Health/Psychiatric Nursing",
      code: "MHN",
      courses: [
        ...mhn100Courses,
        ...mhn200Courses,
        ...mhn300Courses,
        ...mhn400Courses,
        ...mhn500Courses,
      ],
    },
    {
      deptName: "Medical/Surgical Nursing",
      code: "MSN",
      courses: [
        ...msn100Courses,
        ...msn200Courses,
        ...msn300Courses,
        ...msn400Courses,
        ...msn500Courses,
      ],
    },
    {
      deptName: "Maternal and Child Health Nursing",
      code: "MCN",
      courses: [
        ...mcn100Courses,
        ...mcn200Courses,
        ...mcn300Courses,
        ...mcn400Courses,
        ...mcn500Courses,
      ],
    },
    {
      deptName: "Public/Community Health Nursing",
      code: "PHN",
      courses: [
        ...phn100Courses,
        ...phn200Courses,
        ...phn300Courses,
        ...phn400Courses,
        ...phn500Courses,
      ],
    }
  ],
};
