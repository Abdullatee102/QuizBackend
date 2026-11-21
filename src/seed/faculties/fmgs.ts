// src/seed/faculties/fmgs.ts
import type { SeedFaculty } from '../types.js';
import { acc100Courses } from './fmgs/acc100.js';
import { acc200Courses } from './fmgs/acc200.js';
import { acc300Courses } from './fmgs/acc300.js';
import { acc400Courses } from './fmgs/acc400.js';
import { acc500Courses } from './fmgs/acc500.js';
import { mkt100Courses } from './fmgs/mkt100.js';
import { mkt200Courses } from './fmgs/mkt200.js';
import { mkt300Courses } from './fmgs/mkt300.js';
import { mkt400Courses } from './fmgs/mkt400.js';
import { mkt500Courses } from './fmgs/mkt500.js';
import { mgt100Courses } from './fmgs/mgt100.js';
import { mgt200Courses } from './fmgs/mgt200.js';
import { mgt300Courses } from './fmgs/mgt300.js';
import { mgt400Courses } from './fmgs/mgt400.js';
import { mgt500Courses } from './fmgs/mgt500.js';
import { trm100Courses } from './fmgs/trm100.js';
import { trm200Courses } from './fmgs/trm200.js';
import { trm300Courses } from './fmgs/trm300.js';
import { trm400Courses } from './fmgs/trm400.js';
import { trm500Courses } from './fmgs/trm500.js';

export const fmgsFaculty: SeedFaculty = {
  facultyName: "Faculty of Management Sciences",
  code: "FMGS",
  departments: [
    {
      deptName: "Accounting",
      code: "ACC",
      courses: [
        ...acc100Courses,
        ...acc200Courses,
        ...acc300Courses,
        ...acc400Courses,
        ...acc500Courses,
      ],
    },
    {
      deptName: "Marketing",
      code: "MKT",
      courses: [
        ...mkt100Courses,
        ...mkt200Courses,
        ...mkt300Courses,
        ...mkt400Courses,
        ...mkt500Courses,
      ],
    },
    {
      deptName: "Management and Accounting",
      code: "MGT",
      courses: [
        ...mgt100Courses,
        ...mgt200Courses,
        ...mgt300Courses,
        ...mgt400Courses,
        ...mgt500Courses,
      ],
    },
    {
      deptName: "Transport Management",
      code: "TRM",
      courses: [
        ...trm100Courses,
        ...trm200Courses,
        ...trm300Courses,
        ...trm400Courses,
        ...trm500Courses,
      ],
    }
  ],
};
