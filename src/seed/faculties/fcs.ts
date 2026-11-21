// src/seed/faculties/fcs.ts
import type { SeedFaculty } from '../types.js';
import { ane100Courses } from './fcs/ane100.js';
import { ane200Courses } from './fcs/ane200.js';
import { ane300Courses } from './fcs/ane300.js';
import { ane400Courses } from './fcs/ane400.js';
import { ane500Courses } from './fcs/ane500.js';
import { ane600Courses } from './fcs/ane600.js';
import { cmm100Courses } from './fcs/cmm100.js';
import { cmm200Courses } from './fcs/cmm200.js';
import { cmm300Courses } from './fcs/cmm300.js';
import { cmm400Courses } from './fcs/cmm400.js';
import { cmm500Courses } from './fcs/cmm500.js';
import { cmm600Courses } from './fcs/cmm600.js';
import { ent100Courses } from './fcs/ent100.js';
import { ent200Courses } from './fcs/ent200.js';
import { ent300Courses } from './fcs/ent300.js';
import { ent400Courses } from './fcs/ent400.js';
import { ent500Courses } from './fcs/ent500.js';
import { ent600Courses } from './fcs/ent600.js';
import { med100Courses } from './fcs/med100.js';
import { med200Courses } from './fcs/med200.js';
import { med300Courses } from './fcs/med300.js';
import { med400Courses } from './fcs/med400.js';
import { med500Courses } from './fcs/med500.js';
import { med600Courses } from './fcs/med600.js';
import { obg100Courses } from './fcs/obg100.js';
import { obg200Courses } from './fcs/obg200.js';
import { obg300Courses } from './fcs/obg300.js';
import { obg400Courses } from './fcs/obg400.js';
import { obg500Courses } from './fcs/obg500.js';
import { obg600Courses } from './fcs/obg600.js';
import { oph100Courses } from './fcs/oph100.js';
import { oph200Courses } from './fcs/oph200.js';
import { oph300Courses } from './fcs/oph300.js';
import { oph400Courses } from './fcs/oph400.js';
import { oph500Courses } from './fcs/oph500.js';
import { oph600Courses } from './fcs/oph600.js';
import { pch100Courses } from './fcs/pch100.js';
import { pch200Courses } from './fcs/pch200.js';
import { pch300Courses } from './fcs/pch300.js';
import { pch400Courses } from './fcs/pch400.js';
import { pch500Courses } from './fcs/pch500.js';
import { pch600Courses } from './fcs/pch600.js';
import { pcy100Courses } from './fcs/pcy100.js';
import { pcy200Courses } from './fcs/pcy200.js';
import { pcy300Courses } from './fcs/pcy300.js';
import { pcy400Courses } from './fcs/pcy400.js';
import { pcy500Courses } from './fcs/pcy500.js';
import { pcy600Courses } from './fcs/pcy600.js';
import { rad100Courses } from './fcs/rad100.js';
import { rad200Courses } from './fcs/rad200.js';
import { rad300Courses } from './fcs/rad300.js';
import { rad400Courses } from './fcs/rad400.js';
import { rad500Courses } from './fcs/rad500.js';
import { rad600Courses } from './fcs/rad600.js';
import { sur100Courses } from './fcs/sur100.js';
import { sur200Courses } from './fcs/sur200.js';
import { sur300Courses } from './fcs/sur300.js';
import { sur400Courses } from './fcs/sur400.js';
import { sur500Courses } from './fcs/sur500.js';
import { sur600Courses } from './fcs/sur600.js';

export const fcsFaculty: SeedFaculty = {
  facultyName: "Faculty of Clinical Sciences",
  code: "FCS",
  departments: [
    {
      deptName: "Anaesthesia",
      code: "ANE",
      courses: [
        ...ane100Courses,
        ...ane200Courses,
        ...ane300Courses,
        ...ane400Courses,
        ...ane500Courses,
        ...ane600Courses,
      ],
    },
    {
      deptName: "Community Medicine",
      code: "CMM",
      courses: [
        ...cmm100Courses,
        ...cmm200Courses,
        ...cmm300Courses,
        ...cmm400Courses,
        ...cmm500Courses,
        ...cmm600Courses,
      ],
    },
    {
      deptName: "Ear, Nose and Throat",
      code: "ENT",
      courses: [
        ...ent100Courses,
        ...ent200Courses,
        ...ent300Courses,
        ...ent400Courses,
        ...ent500Courses,
        ...ent600Courses,
      ],
    },
    {
      deptName: "Medicine",
      code: "MED",
      courses: [
        ...med100Courses,
        ...med200Courses,
        ...med300Courses,
        ...med400Courses,
        ...med500Courses,
        ...med600Courses,
      ],
    },
    {
      deptName: "Obstetrics and Gynaecology",
      code: "OBG",
      courses: [
        ...obg100Courses,
        ...obg200Courses,
        ...obg300Courses,
        ...obg400Courses,
        ...obg500Courses,
        ...obg600Courses,
      ],
    },
    {
      deptName: "Ophthalmology",
      code: "OPH",
      courses: [
        ...oph100Courses,
        ...oph200Courses,
        ...oph300Courses,
        ...oph400Courses,
        ...oph500Courses,
        ...oph600Courses,
      ],
    },
    {
      deptName: "Pediatrics and Child Health",
      code: "PCH",
      courses: [
        ...pch100Courses,
        ...pch200Courses,
        ...pch300Courses,
        ...pch400Courses,
        ...pch500Courses,
        ...pch600Courses,
      ],
    },
    {
      deptName: "Psychiatry",
      code: "PCY",
      courses: [
        ...pcy100Courses,
        ...pcy200Courses,
        ...pcy300Courses,
        ...pcy400Courses,
        ...pcy500Courses,
        ...pcy600Courses,
      ],
    },
    {
      deptName: "Radiology",
      code: "RAD",
      courses: [
        ...rad100Courses,
        ...rad200Courses,
        ...rad300Courses,
        ...rad400Courses,
        ...rad500Courses,
        ...rad600Courses,
      ],
    },
    {
      deptName: "Surgery",
      code: "SUR",
      courses: [
        ...sur100Courses,
        ...sur200Courses,
        ...sur300Courses,
        ...sur400Courses,
        ...sur500Courses,
        ...sur600Courses,
      ],
    }
  ],
};
