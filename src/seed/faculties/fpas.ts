// src/seed/faculties/fpas.ts
import type { SeedFaculty } from '../types.js';
import { pam100Courses } from './fpas/pam100.js';
import { pam200Courses } from './fpas/pam200.js';
import { pam300Courses } from './fpas/pam300.js';
import { pam400Courses } from './fpas/pam400.js';
import { pam500Courses } from './fpas/pam500.js';
import { pap100Courses } from './fpas/pap100.js';
import { pap200Courses } from './fpas/pap200.js';
import { pap300Courses } from './fpas/pap300.js';
import { pap400Courses } from './fpas/pap400.js';
import { pap500Courses } from './fpas/pap500.js';
import { bch100Courses } from './fpas/bch100.js';
import { bch200Courses } from './fpas/bch200.js';
import { bch300Courses } from './fpas/bch300.js';
import { bch400Courses } from './fpas/bch400.js';
import { bch500Courses } from './fpas/bch500.js';
import { eas100Courses } from './fpas/eas100.js';
import { eas200Courses } from './fpas/eas200.js';
import { eas300Courses } from './fpas/eas300.js';
import { eas400Courses } from './fpas/eas400.js';
import { eas500Courses } from './fpas/eas500.js';
import { gst100Courses } from './fpas/gst100.js';
import { gst200Courses } from './fpas/gst200.js';
import { pab100Courses } from './fpas/pab100.js';
import { pab200Courses } from './fpas/pab200.js';
import { pab300Courses } from './fpas/pab300.js';
import { pab400Courses } from './fpas/pab400.js';
import { pab500Courses } from './fpas/pab500.js';
import { pac100Courses } from './fpas/pac100.js';
import { pac200Courses } from './fpas/pac200.js';
import { pac300Courses } from './fpas/pac300.js';
import { pac400Courses } from './fpas/pac400.js';
import { pac500Courses } from './fpas/pac500.js';
import { slt100Courses } from './fpas/slt100.js';
import { slt200Courses } from './fpas/slt200.js';
import { slt300Courses } from './fpas/slt300.js';
import { slt400Courses } from './fpas/slt400.js';
import { slt500Courses } from './fpas/slt500.js';
import { sta100Courses } from './fpas/sta100.js';
import { sta200Courses } from './fpas/sta200.js';
import { sta300Courses } from './fpas/sta300.js';
import { sta400Courses } from './fpas/sta400.js';
import { sta500Courses } from './fpas/sta500.js';

export const fpasFaculty: SeedFaculty = {
  facultyName: "Faculty of Pure and Applied Sciences",
  code: "FPAS",
  departments: [
    {
      deptName: "Pure and Applied Mathematics",
      code: "PAM",
      courses: [
        ...pam100Courses,
        ...pam200Courses,
        ...pam300Courses,
        ...pam400Courses,
        ...pam500Courses,
      ],
    },
    {
      deptName: "Pure and Applied Physics",
      code: "PAP",
      courses: [
        ...pap100Courses,
        ...pap200Courses,
        ...pap300Courses,
        ...pap400Courses,
        ...pap500Courses,
      ],
    },
    {
      deptName: "Biochemistry",
      code: "BCH",
      courses: [
        ...bch100Courses,
        ...bch200Courses,
        ...bch300Courses,
        ...bch400Courses,
        ...bch500Courses,
      ],
    },
    {
      deptName: "Earth Sciences",
      code: "EAS",
      courses: [
        ...eas100Courses,
        ...eas200Courses,
        ...eas300Courses,
        ...eas400Courses,
        ...eas500Courses,
      ],
    },
    {
      deptName: "General Studies",
      code: "GST",
      courses: [
        ...gst100Courses,
        ...gst200Courses,
      ],
    },
    {
      deptName: "Pure and Applied Biology",
      code: "PAB",
      courses: [
        ...pab100Courses,
        ...pab200Courses,
        ...pab300Courses,
        ...pab400Courses,
        ...pab500Courses,
      ],
    },
    {
      deptName: "Pure and Applied Chemistry",
      code: "PAC",
      courses: [
        ...pac100Courses,
        ...pac200Courses,
        ...pac300Courses,
        ...pac400Courses,
        ...pac500Courses,
      ],
    },
    {
      deptName: "Science Laboratory Technology",
      code: "SLT",
      courses: [
        ...slt100Courses,
        ...slt200Courses,
        ...slt300Courses,
        ...slt400Courses,
        ...slt500Courses,
      ],
    },
    {
      deptName: "Statistics",
      code: "STA",
      courses: [
        ...sta100Courses,
        ...sta200Courses,
        ...sta300Courses,
        ...sta400Courses,
        ...sta500Courses,
      ],
    }
  ],
};
