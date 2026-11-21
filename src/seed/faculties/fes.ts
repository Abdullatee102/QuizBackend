// src/seed/faculties/fes.ts
import type { SeedFaculty } from '../types.js';
import { arc100Courses } from './fes/arc100.js';
import { arc200Courses } from './fes/arc200.js';
import { arc300Courses } from './fes/arc300.js';
import { arc400Courses } from './fes/arc400.js';
import { arc500Courses } from './fes/arc500.js';
import { bld100Courses } from './fes/bld100.js';
import { bld200Courses } from './fes/bld200.js';
import { bld300Courses } from './fes/bld300.js';
import { bld400Courses } from './fes/bld400.js';
import { bld500Courses } from './fes/bld500.js';
import { esm100Courses } from './fes/esm100.js';
import { esm200Courses } from './fes/esm200.js';
import { esm300Courses } from './fes/esm300.js';
import { esm400Courses } from './fes/esm400.js';
import { esm500Courses } from './fes/esm500.js';
import { faa100Courses } from './fes/faa100.js';
import { faa200Courses } from './fes/faa200.js';
import { faa300Courses } from './fes/faa300.js';
import { faa400Courses } from './fes/faa400.js';
import { faa500Courses } from './fes/faa500.js';
import { svg100Courses } from './fes/svg100.js';
import { svg200Courses } from './fes/svg200.js';
import { svg300Courses } from './fes/svg300.js';
import { svg400Courses } from './fes/svg400.js';
import { svg500Courses } from './fes/svg500.js';
import { urp100Courses } from './fes/urp100.js';
import { urp200Courses } from './fes/urp200.js';
import { urp300Courses } from './fes/urp300.js';
import { urp400Courses } from './fes/urp400.js';
import { urp500Courses } from './fes/urp500.js';

export const fesFaculty: SeedFaculty = {
  facultyName: "Faculty of Environmental Sciences",
  code: "FES",
  departments: [
    {
      deptName: "Architecture",
      code: "ARC",
      courses: [
        ...arc100Courses,
        ...arc200Courses,
        ...arc300Courses,
        ...arc400Courses,
        ...arc500Courses,
      ],
    },
    {
      deptName: "Building",
      code: "BLD",
      courses: [
        ...bld100Courses,
        ...bld200Courses,
        ...bld300Courses,
        ...bld400Courses,
        ...bld500Courses,
      ],
    },
    {
      deptName: "Estate Management",
      code: "ESM",
      courses: [
        ...esm100Courses,
        ...esm200Courses,
        ...esm300Courses,
        ...esm400Courses,
        ...esm500Courses,
      ],
    },
    {
      deptName: "Fine and Applied Arts",
      code: "FAA",
      courses: [
        ...faa100Courses,
        ...faa200Courses,
        ...faa300Courses,
        ...faa400Courses,
        ...faa500Courses,
      ],
    },
    {
      deptName: "Surveying and Geoinformatics",
      code: "SVG",
      courses: [
        ...svg100Courses,
        ...svg200Courses,
        ...svg300Courses,
        ...svg400Courses,
        ...svg500Courses,
      ],
    },
    {
      deptName: "Urban and Regional Planning",
      code: "URP",
      courses: [
        ...urp100Courses,
        ...urp200Courses,
        ...urp300Courses,
        ...urp400Courses,
        ...urp500Courses,
      ],
    }
  ],
};
