import { GearboxModel } from '../types';
import heroImg from '../assets/images/gearbox_hero_banner_1782693173031.jpg';
import planetaryImg from '../assets/images/planetary_gearbox_1782693185865.jpg';
import wormImg from '../assets/images/worm_gear_reducer_1782693194426.jpg';

// Import our new premium product photographs matching user's exact models
import greenRuggedImg from '../assets/images/green_rugged_gearbox_1782785961269.jpg';
import grayTrussImg from '../assets/images/gray_truss_gearbox_1782785977338.jpg';
import dualDarkImg from '../assets/images/dual_dark_gearboxes_1782785991496.jpg';
import blueMultishaftImg from '../assets/images/blue_multishaft_gearbox_1782786006597.jpg';

/**
 * TODO: COMPANY FACTS TO COMPLETE
 * - Founding year / Establishment date: [FILL IN]
 * - Total employees: [FILL IN]
 * - Factory size (sq meters): [FILL IN]
 * - Export markets (countries): [FILL IN]
 * - Annual gearbox production capacity: [FILL IN]
 * - Major customer list (with permission): [FILL IN]
 * 
 * TODO: CERTIFICATION DETAILS TO EXPAND
 * - DNV-GL Type Approval details & expiration
 * - ABS certification scope & limitations
 * - Lloyd's Register classification details
 * - ISO 14001 (Environmental Management) - do we have this?
 * - ISO 18001 (Occupational Health & Safety) - do we have this?
 * - Local Chinese certifications (CCC, etc.)?
 * - Custom gearbox warranty terms & MTBF guarantees
 * - Custom lead time SLAs for different model types
 */

export const HERO_BANNER_IMAGE = blueMultishaftImg; // Use our gorgeous blue heavy-duty unit for hero!

export const GEARBOX_CATALOG: GearboxModel[] = [
  {
    id: "SG-P400",
    name: "SG-P400 Inline Planetary Reducer",
    series: "planetary",
    nominalTorqueNm: 4500,
    maxTorqueNm: 9000,
    minRatio: 3.5,
    maxRatio: 100,
    inputPowerKwRange: "15 - 45 kW",
    shaftDiameterMm: 60,
    shaftKeywayMm: "18 × 11 × 100 mm",
    flangeDiameterMm: 250,
    totalLengthMm: 385,
    housingWidthMm: 210,
    housingHeightMm: 210,
    centerDistanceMm: 0,
    weightKg: 85,
    efficiencyPercent: 98.5,
    lubrication: "Synthetic ISO VG 320 PAO",
    mountingPositions: ["B5 Flange", "B14 Face", "Foot Mounted V1"],
    imageUrl: greenRuggedImg, // Our pale green rugged gearbox
    cadType: "inline_planetary",
    certifications: ["AGMA Class 12", "CE", "ATEX Zone 2"]
  },
  {
    id: "SG-P800",
    name: "SG-P800 Heavy Duty Planetary Unit",
    series: "planetary",
    nominalTorqueNm: 18500,
    maxTorqueNm: 37000,
    minRatio: 14,
    maxRatio: 350,
    inputPowerKwRange: "45 - 132 kW",
    shaftDiameterMm: 110,
    shaftKeywayMm: "28 × 16 × 160 mm",
    flangeDiameterMm: 450,
    totalLengthMm: 620,
    housingWidthMm: 380,
    housingHeightMm: 380,
    centerDistanceMm: 0,
    weightKg: 290,
    efficiencyPercent: 98.2,
    lubrication: "Synthetic ISO VG 460 with Force Feed",
    mountingPositions: ["Flange B5", "Shaft Mounted Shrink Disc"],
    imageUrl: grayTrussImg, // Our gray truss single-shaft unit
    cadType: "inline_planetary",
    certifications: ["DIN 3990", "DNV Marine Type Approval"]
  },
  {
    id: "SG-P1500",
    name: "SG-P1500 Ultra High Torque Planetary",
    series: "planetary",
    nominalTorqueNm: 55000,
    maxTorqueNm: 110000,
    minRatio: 25,
    maxRatio: 1200,
    inputPowerKwRange: "90 - 315 kW",
    shaftDiameterMm: 160,
    shaftKeywayMm: "40 × 22 × 240 mm",
    flangeDiameterMm: 680,
    totalLengthMm: 980,
    housingWidthMm: 590,
    housingHeightMm: 590,
    centerDistanceMm: 0,
    weightKg: 820,
    efficiencyPercent: 97.8,
    lubrication: "External Air-Oil Cooler Pump ISO VG 460",
    mountingPositions: ["Flange Mounted", "Torque Arm Suspension"],
    imageUrl: blueMultishaftImg, // Custom blue multi-shaft on wood pallet
    cadType: "inline_planetary",
    certifications: ["ABS Marine", "Lloyd's Register"]
  },
  {
    id: "SG-H350",
    name: "SG-H350 Parallel Shaft Helical",
    series: "helical",
    nominalTorqueNm: 3200,
    maxTorqueNm: 6400,
    minRatio: 6.3,
    maxRatio: 112,
    inputPowerKwRange: "11 - 37 kW",
    shaftDiameterMm: 55,
    shaftKeywayMm: "16 × 10 × 90 mm",
    flangeDiameterMm: 200,
    totalLengthMm: 440,
    housingWidthMm: 260,
    housingHeightMm: 310,
    centerDistanceMm: 160,
    weightKg: 110,
    efficiencyPercent: 98.8,
    lubrication: "Mineral ISO VG 220",
    mountingPositions: ["Horizontal Foot B3", "Vertical Shaft Down V5"],
    imageUrl: dualDarkImg, // Dual dark gray helical gearbox unit
    cadType: "parallel_shaft",
    certifications: ["CE", "DIN 747"]
  },
  {
    id: "SG-H900",
    name: "SG-H900 Steel Mill Helical Drive",
    series: "helical",
    nominalTorqueNm: 24000,
    maxTorqueNm: 48000,
    minRatio: 8,
    maxRatio: 80,
    inputPowerKwRange: "75 - 200 kW",
    shaftDiameterMm: 120,
    shaftKeywayMm: "32 × 18 × 180 mm",
    flangeDiameterMm: 500,
    totalLengthMm: 810,
    housingWidthMm: 450,
    housingHeightMm: 540,
    centerDistanceMm: 315,
    weightKg: 540,
    efficiencyPercent: 98.6,
    lubrication: "Synthetic VG 320 PAO + Oil Heater",
    mountingPositions: ["Horizontal Base Mounted B3"],
    imageUrl: blueMultishaftImg, // Custom blue heavy mill unit
    cadType: "parallel_shaft",
    certifications: ["GOST-R", "AGMA Class 12"]
  },
  {
    id: "SG-B600",
    name: "SG-B600 Right-Angle Helical Bevel",
    series: "bevel",
    nominalTorqueNm: 8500,
    maxTorqueNm: 17000,
    minRatio: 5.6,
    maxRatio: 160,
    inputPowerKwRange: "22 - 75 kW",
    shaftDiameterMm: 80,
    shaftKeywayMm: "22 × 14 × 130 mm",
    flangeDiameterMm: 350,
    totalLengthMm: 550,
    housingWidthMm: 340,
    housingHeightMm: 390,
    centerDistanceMm: 200,
    weightKg: 215,
    efficiencyPercent: 97.5,
    lubrication: "Synthetic ISO VG 320",
    mountingPositions: ["B5 Flange", "Hollow Shaft with Shrink Disc"],
    imageUrl: greenRuggedImg, // Mint green heavy robust bevel unit
    cadType: "right_angle",
    certifications: ["CE", "ATEX"]
  },
  {
    id: "SG-B1200",
    name: "SG-B1200 Mining Conveyor Bevel Unit",
    series: "bevel",
    nominalTorqueNm: 38000,
    maxTorqueNm: 76000,
    minRatio: 12.5,
    maxRatio: 200,
    inputPowerKwRange: "90 - 250 kW",
    shaftDiameterMm: 140,
    shaftKeywayMm: "36 × 20 × 200 mm",
    flangeDiameterMm: 550,
    totalLengthMm: 910,
    housingWidthMm: 520,
    housingHeightMm: 610,
    centerDistanceMm: 360,
    weightKg: 710,
    efficiencyPercent: 97.2,
    lubrication: "Synthetic VG 460 + Dual Fans",
    mountingPositions: ["Torque Arm", "Solid Base B3"],
    imageUrl: heroImg,
    cadType: "right_angle",
    certifications: ["MSHA Mining Approval"]
  },
  {
    id: "SG-W250",
    name: "SG-W250 Heavy Duty Bronze Worm",
    series: "worm",
    nominalTorqueNm: 1650,
    maxTorqueNm: 3300,
    minRatio: 10,
    maxRatio: 80,
    inputPowerKwRange: "4 - 15 kW",
    shaftDiameterMm: 45,
    shaftKeywayMm: "14 × 9 × 80 mm",
    flangeDiameterMm: 160,
    totalLengthMm: 310,
    housingWidthMm: 185,
    housingHeightMm: 240,
    centerDistanceMm: 125,
    weightKg: 62,
    efficiencyPercent: 88.0,
    lubrication: "Polyglycol Synthetic VG 460 (Sealed for Life)",
    mountingPositions: ["Universal Foot", "B14 Flange"],
    imageUrl: wormImg,
    cadType: "worm_unit",
    certifications: ["CE", "Food Grade USDA H1 Option"]
  },
  {
    id: "SG-W500",
    name: "SG-W500 High Ratio Worm Reducer",
    series: "worm",
    nominalTorqueNm: 6200,
    maxTorqueNm: 12400,
    minRatio: 20,
    maxRatio: 100,
    inputPowerKwRange: "7.5 - 30 kW",
    shaftDiameterMm: 70,
    shaftKeywayMm: "20 × 12 × 110 mm",
    flangeDiameterMm: 300,
    totalLengthMm: 480,
    housingWidthMm: 290,
    housingHeightMm: 370,
    centerDistanceMm: 250,
    weightKg: 165,
    efficiencyPercent: 89.5,
    lubrication: "Synthetic Polyglycol ISO VG 460",
    mountingPositions: ["Flange Mounted B5", "Right Angle Foot"],
    imageUrl: wormImg,
    cadType: "worm_unit",
    certifications: ["GOST"]
  },
  {
    id: "SG-C1000",
    name: "SG-C1000 Crane Drum Winch Drive",
    series: "crane",
    nominalTorqueNm: 42000,
    maxTorqueNm: 84000,
    minRatio: 31.5,
    maxRatio: 400,
    inputPowerKwRange: "55 - 160 kW",
    shaftDiameterMm: 150,
    shaftKeywayMm: "36 × 20 × 220 mm",
    flangeDiameterMm: 600,
    totalLengthMm: 860,
    housingWidthMm: 500,
    housingHeightMm: 520,
    centerDistanceMm: 0,
    weightKg: 680,
    efficiencyPercent: 98.1,
    lubrication: "High Load Additive Synthetic VG 460",
    mountingPositions: ["Winch Drum Inside Flange", "Pedestal Mounted"],
    imageUrl: planetaryImg,
    cadType: "inline_planetary",
    certifications: ["FEM 1.001 Crane Standard", "ABS"]
  }
];
