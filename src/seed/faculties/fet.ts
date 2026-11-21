// src/seed/faculties/fet.ts
import type { SeedFaculty } from '../types.js';
import { cpe100Courses } from './fet/cpe100.js';
import { cpe200Courses } from './fet/cpe200.js';
import { cpe300Courses } from './fet/cpe300.js';
import { cpe400Courses } from './fet/cpe400.js';
import { cpe500Courses } from './fet/cpe500.js';
import { mee100Courses } from './fet/mee100.js';
import { mee200Courses } from './fet/mee200.js';
import { mee300Courses } from './fet/mee300.js';
import { mee400Courses } from './fet/mee400.js';
import { mee500Courses } from './fet/mee500.js';
import { cve100Courses } from './fet/cve100.js';
import { cve200Courses } from './fet/cve200.js';
import { cve300Courses } from './fet/cve300.js';
import { cve400Courses } from './fet/cve400.js';
import { cve500Courses } from './fet/cve500.js';
import { age100Courses } from './fet/age100.js';
import { age200Courses } from './fet/age200.js';
import { age300Courses } from './fet/age300.js';
import { age400Courses } from './fet/age400.js';
import { age500Courses } from './fet/age500.js';
import { che100Courses } from './fet/che100.js';
import { che200Courses } from './fet/che200.js';
import { che300Courses } from './fet/che300.js';
import { che400Courses } from './fet/che400.js';
import { che500Courses } from './fet/che500.js';
import { eee100Courses } from './fet/eee100.js';
import { eee200Courses } from './fet/eee200.js';
import { eee300Courses } from './fet/eee300.js';
import { eee400Courses } from './fet/eee400.js';
import { eee500Courses } from './fet/eee500.js';
import { fde100Courses } from './fet/fde100.js';
import { fde200Courses } from './fet/fde200.js';
import { fde300Courses } from './fet/fde300.js';
import { fde400Courses } from './fet/fde400.js';
import { fde500Courses } from './fet/fde500.js';

export const fetFaculty: SeedFaculty = {
  facultyName: "Faculty of Engineering and Technology",
  code: "FET",
  departments: [
    {
      deptName: "Computer Engineering",
      code: "CPE",
      courses: [
        ...cpe100Courses,
        ...cpe200Courses,
        ...cpe300Courses,
        ...cpe400Courses,
        ...cpe500Courses,
      ],
    },
    {
      deptName: "Mechanical Engineering",
      code: "MEE",
      courses: [
        ...mee100Courses,
        ...mee200Courses,
        ...mee300Courses,
        ...mee400Courses,
        ...mee500Courses,
      ],
    },
    {
      deptName: "Civil Engineering",
      code: "CVE",
      courses: [
        ...cve100Courses,
        ...cve200Courses,
        ...cve300Courses,
        ...cve400Courses,
        ...cve500Courses,
      ],
    },
    {
      deptName: "Agricultural Engineering",
      code: "AGE",
      courses: [
        ...age100Courses,
        ...age200Courses,
        ...age300Courses,
        ...age400Courses,
        ...age500Courses,
      ],
    },
    {
      deptName: "Chemical Engineering",
      code: "CHE",
      courses: [
        ...che100Courses,
        ...che200Courses,
        ...che300Courses,
        ...che400Courses,
        ...che500Courses,
      ],
    },
    {
      deptName: "Electronic and Electrical Engineering",
      code: "EEE",
      courses: [
        ...eee100Courses,
        ...eee200Courses,
        ...eee300Courses,
        ...eee400Courses,
        ...eee500Courses,
      ],
    },
    {
      deptName: "Food Engineering",
      code: "FDE",
      courses: [
        ...fde100Courses,
        ...fde200Courses,
        ...fde300Courses,
        ...fde400Courses,
        ...fde500Courses,
      ],
    }
  ],
};
