// src/seed/faculties/frnr.ts
import type { SeedFaculty } from '../types.js';
import { frm100Courses } from './frnr/frm100.js';
import { frm200Courses } from './frnr/frm200.js';
import { frm300Courses } from './frnr/frm300.js';
import { frm400Courses } from './frnr/frm400.js';
import { frm500Courses } from './frnr/frm500.js';
import { wem100Courses } from './frnr/wem100.js';
import { wem200Courses } from './frnr/wem200.js';
import { wem300Courses } from './frnr/wem300.js';
import { wem400Courses } from './frnr/wem400.js';
import { wem500Courses } from './frnr/wem500.js';
import { afm100Courses } from './frnr/afm100.js';
import { afm200Courses } from './frnr/afm200.js';
import { afm300Courses } from './frnr/afm300.js';
import { afm400Courses } from './frnr/afm400.js';
import { afm500Courses } from './frnr/afm500.js';

export const frnrFaculty: SeedFaculty = {
  facultyName: "Faculty of Renewable Natural Resources",
  code: "FRNR",
  departments: [
    {
      deptName: "Forest Resource Management",
      code: "FRM",
      courses: [
        ...frm100Courses,
        ...frm200Courses,
        ...frm300Courses,
        ...frm400Courses,
        ...frm500Courses,
      ],
    },
    {
      deptName: "Wildlife and Ecotourism Management",
      code: "WEM",
      courses: [
        ...wem100Courses,
        ...wem200Courses,
        ...wem300Courses,
        ...wem400Courses,
        ...wem500Courses,
      ],
    },
    {
      deptName: "Aquaculture and Fisheries Management",
      code: "AFM",
      courses: [
        ...afm100Courses,
        ...afm200Courses,
        ...afm300Courses,
        ...afm400Courses,
        ...afm500Courses,
      ],
    }
  ],
};
