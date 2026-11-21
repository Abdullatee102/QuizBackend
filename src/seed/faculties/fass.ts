// src/seed/faculties/fass.ts
import type { SeedFaculty } from '../types.js';
import { els100Courses } from './fass/els100.js';
import { els200Courses } from './fass/els200.js';
import { els300Courses } from './fass/els300.js';
import { els400Courses } from './fass/els400.js';
import { els500Courses } from './fass/els500.js';
import { his100Courses } from './fass/his100.js';
import { his200Courses } from './fass/his200.js';
import { his300Courses } from './fass/his300.js';
import { his400Courses } from './fass/his400.js';
import { his500Courses } from './fass/his500.js';
import { phl100Courses } from './fass/phl100.js';
import { phl200Courses } from './fass/phl200.js';
import { phl300Courses } from './fass/phl300.js';
import { phl400Courses } from './fass/phl400.js';
import { phl500Courses } from './fass/phl500.js';
import { pol100Courses } from './fass/pol100.js';
import { pol200Courses } from './fass/pol200.js';
import { pol300Courses } from './fass/pol300.js';
import { pol400Courses } from './fass/pol400.js';
import { pol500Courses } from './fass/pol500.js';
import { psy100Courses } from './fass/psy100.js';
import { psy200Courses } from './fass/psy200.js';
import { psy300Courses } from './fass/psy300.js';
import { psy400Courses } from './fass/psy400.js';
import { psy500Courses } from './fass/psy500.js';
import { soc100Courses } from './fass/soc100.js';
import { soc200Courses } from './fass/soc200.js';
import { soc300Courses } from './fass/soc300.js';
import { soc400Courses } from './fass/soc400.js';
import { soc500Courses } from './fass/soc500.js';
import { lis100Courses } from './fass/lis100.js';
import { lis200Courses } from './fass/lis200.js';
import { lis300Courses } from './fass/lis300.js';
import { lis400Courses } from './fass/lis400.js';
import { lis500Courses } from './fass/lis500.js';
import { mcm100Courses } from './fass/mcm100.js';
import { mcm200Courses } from './fass/mcm200.js';
import { mcm300Courses } from './fass/mcm300.js';
import { mcm400Courses } from './fass/mcm400.js';
import { mcm500Courses } from './fass/mcm500.js';
import { eco100Courses } from './fass/eco100.js';
import { eco200Courses } from './fass/eco200.js';
import { eco300Courses } from './fass/eco300.js';
import { eco400Courses } from './fass/eco400.js';
import { eco500Courses } from './fass/eco500.js';

export const fassFaculty: SeedFaculty = {
  facultyName: "Faculty of Arts and Social Sciences",
  code: "FASS",
  departments: [
    {
      deptName: "English and Literary Studies",
      code: "ELS",
      courses: [
        ...els100Courses,
        ...els200Courses,
        ...els300Courses,
        ...els400Courses,
        ...els500Courses,
      ],
    },
    {
      deptName: "History and International Studies",
      code: "HIS",
      courses: [
        ...his100Courses,
        ...his200Courses,
        ...his300Courses,
        ...his400Courses,
        ...his500Courses,
      ],
    },
    {
      deptName: "Philosophy",
      code: "PHL",
      courses: [
        ...phl100Courses,
        ...phl200Courses,
        ...phl300Courses,
        ...phl400Courses,
        ...phl500Courses,
      ],
    },
    {
      deptName: "Political Science",
      code: "POL",
      courses: [
        ...pol100Courses,
        ...pol200Courses,
        ...pol300Courses,
        ...pol400Courses,
        ...pol500Courses,
      ],
    },
    {
      deptName: "Psychology",
      code: "PSY",
      courses: [
        ...psy100Courses,
        ...psy200Courses,
        ...psy300Courses,
        ...psy400Courses,
        ...psy500Courses,
      ],
    },
    {
      deptName: "Sociology",
      code: "SOC",
      courses: [
        ...soc100Courses,
        ...soc200Courses,
        ...soc300Courses,
        ...soc400Courses,
        ...soc500Courses,
      ],
    },
    {
      deptName: "Library and Information Science",
      code: "LIS",
      courses: [
        ...lis100Courses,
        ...lis200Courses,
        ...lis300Courses,
        ...lis400Courses,
        ...lis500Courses,
      ],
    },
    {
      deptName: "Mass Communication",
      code: "MCM",
      courses: [
        ...mcm100Courses,
        ...mcm200Courses,
        ...mcm300Courses,
        ...mcm400Courses,
        ...mcm500Courses,
      ],
    },
    {
      deptName: "Economics",
      code: "ECO",
      courses: [
        ...eco100Courses,
        ...eco200Courses,
        ...eco300Courses,
        ...eco400Courses,
        ...eco500Courses,
      ],
    }
  ],
};
