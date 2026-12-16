import {
  ACGIHScreeningResult,
  ClothingEnsembleId,
  ClothingOption,
  ColdStressAssessment,
  ExtraPpeId,
  GeoLocationInfo,
  HumidexAssessment,
  StressRegime,
  ThermalAssessment,
  WBGTBreakdown,
  WeatherObservation,
  WorkerParameters,
  WorkloadLevel,
} from '../types/thermal';

export const EXTRA_PPE_OPTIONS: Array<{
  id: ExtraPpeId;
  label: string;
  hint: string;
  coldHint: string;
  wbgtAddC: number;
  humidexAdd: number;
  coldAddC: number;
}> = [
  {
    id: 'hard_hat',
    label: 'Hard hat or safety helmet',
    hint: 'Traps heat around your head (+0.3 °C)',
    coldHint: 'Shields head from cold wind (+0.5 °C warmth)',
    wbgtAddC: 0.3,
    humidexAdd: 0.5,
    coldAddC: 0.5,
  },
  {
    id: 'hivis_vest',
    label: 'High-vis vest or safety harness',
    hint: 'Extra torso layer blocks airflow (+0.5 °C)',
    coldHint: 'Extra torso layer cuts wind chill (+0.5 °C warmth)',
    wbgtAddC: 0.5,
    humidexAdd: 1.0,
    coldAddC: 0.5,
  },
  {
    id: 'respirator',
    label: 'Dust mask or respirator',
    hint: 'Adds breathing effort & face warmth (+0.5 °C)',
    coldHint: 'Covers lower face from cold wind (+0.5 °C warmth)',
    wbgtAddC: 0.5,
    humidexAdd: 1.0,
    coldAddC: 0.5,
  },
  {
    id: 'heavy_gloves_apron',
    label: 'Heavy gloves, leather, or welding apron',
    hint: 'Blocks sweat cooling on hands/chest (+1.0 °C)',
    coldHint: 'Protects hands & chest from cold (+1.5 °C warmth)',
    wbgtAddC: 1.0,
    humidexAdd: 1.5,
    coldAddC: 1.5,
  },
  {
    id: 'rain_gear',
    label: 'Waterproof rain jacket or bib',
    hint: 'Seals out air and traps body heat (+2.0 °C)',
    coldHint: 'Windproof & waterproof outer shell (+2.5 °C warmth)',
    wbgtAddC: 2.0,
    humidexAdd: 3.0,
    coldAddC: 2.5,
  },
];

export const CLOTHING_OPTIONS: ClothingOption[] = [
  {
    id: 'shorts_tee',
    label: 'Short sleeves & shorts',
    shortLabel: 'Light summer',
    workerLabel: 'T-shirt & shorts',
    workerHint: 'Light summer clothes that let sweat dry easily.',
    workerColdHint: 'Exposed arms and legs lose heat fast in cold weather (-5.0 °C penalty).',
    cafC: -1.0,
    humidexAdd: 0,
    coldAddC: -5.0,
    description: 'Light woven shirt and shorts allowing full evaporative cooling (-1.0 °C CAF).',
  },
  {
    id: 'standard_work',
    label: 'Standard work clothes',
    shortLabel: 'Standard shirt & pants',
    workerLabel: 'Long-sleeve shirt & work pants',
    workerHint: 'Everyday cotton or work-shirt and trousers.',
    workerColdHint: 'Baseline shirt and work pants (0.0 °C cold adjustment).',
    cafC: 0.0,
    humidexAdd: 0,
    coldAddC: 0.0,
    description: 'Long-sleeve cotton shirt and trousers; OHCOW & ACGIH baseline (0.0 °C CAF).',
  },
  {
    id: 'cloth_coveralls',
    label: 'Cloth coveralls (woven)',
    shortLabel: 'Cloth coveralls',
    workerLabel: 'Regular cloth coveralls',
    workerHint: 'Standard fabric coveralls worn over clothes.',
    workerColdHint: 'Extra outer fabric layer helps block cold air (+1.5 °C warmth).',
    cafC: 0.0,
    humidexAdd: 1.5,
    coldAddC: 1.5,
    description: 'Single-layer woven coveralls over underwear (+1.5 Humidex / 0.0 °C WBGT CAF).',
  },
  {
    id: 'sms_coveralls',
    label: 'SMS polypropylene coveralls',
    shortLabel: 'SMS coveralls',
    workerLabel: 'Disposable dust coveralls',
    workerHint: 'Breathable white disposable coveralls (e.g. Tyvek-style SMS).',
    workerColdHint: 'Thin barrier suit adds light wind protection (+1.0 °C warmth).',
    cafC: 0.5,
    humidexAdd: 2.0,
    coldAddC: 1.0,
    description: 'Spunbond-meltblown-spunbond protective coveralls (+0.5 °C CAF).',
  },
  {
    id: 'polyolefin_coveralls',
    label: 'Polyolefin coveralls',
    shortLabel: 'Polyolefin PPE',
    workerLabel: 'Water-resistant disposable suit',
    workerHint: 'Coated protective coveralls that trap extra body heat.',
    workerColdHint: 'Coated outer suit blocks cold wind and light spray (+2.0 °C warmth).',
    cafC: 1.0,
    humidexAdd: 3.0,
    coldAddC: 2.0,
    description: 'Breathable barrier coveralls restricting airflow (+1.0 °C CAF).',
  },
  {
    id: 'double_layer',
    label: 'Double-layer woven clothing',
    shortLabel: 'Double-layer',
    workerLabel: 'Two layers / insulated workwear',
    workerHint: 'Coveralls over shirt & pants, or heavy winter layers.',
    workerColdHint: 'Insulated or layered workwear retains body heat (+4.0 °C warmth).',
    cafC: 3.0,
    humidexAdd: 5.0,
    coldAddC: 4.0,
    description: 'Two layers of woven garments or coveralls over shirt/pants (+3.0 °C CAF).',
  },
  {
    id: 'vapor_barrier',
    label: 'Vapor-barrier / impermeable suit',
    shortLabel: 'Impermeable PPE',
    workerLabel: 'Sealed chemical or rain suit',
    workerHint: 'Air-tight or waterproof suit where sweat cannot evaporate.',
    workerColdHint: 'Windproof sealed suit blocks cold wind (+3.0 °C warmth; avoid sweating inside).',
    cafC: 10.0,
    humidexAdd: 10.0,
    coldAddC: 3.0,
    description: 'Encapsulated or chemical vapor-barrier suit; requires physiological monitoring.',
    requiresPhysiologicalMonitoring: true,
  },
];

export const WORKLOAD_OPTIONS: Array<{
  id: WorkloadLevel;
  label: string;
  workerLabel: string;
  watts: string;
  examples: string;
  humidexDelta: number;
}> = [
  {
    id: 'light',
    label: 'Light',
    workerLabel: 'Light work',
    watts: '~180 W',
    examples: 'Driving, checking equipment, light hand tools while standing or sitting',
    humidexDelta: -2,
  },
  {
    id: 'moderate',
    label: 'Moderate',
    workerLabel: 'Steady work',
    watts: '~300 W',
    examples: 'Walking, using hand tools continuously, lifting or pushing light items',
    humidexDelta: 0,
  },
  {
    id: 'heavy',
    label: 'Heavy',
    workerLabel: 'Hard labor',
    watts: '~415 W',
    examples: 'Shoveling, carrying heavy loads, sawing, pushing heavy carts',
    humidexDelta: 2,
  },
  {
    id: 'very_heavy',
    label: 'Very Heavy',
    workerLabel: 'All-out labor',
    watts: '~520 W',
    examples: 'Fast shoveling, climbing stairs with heavy gear, maximum pace',
    humidexDelta: 4,
  },
];

// ACGIH WBGT Screening Criteria (°C) by work-rest allocation & metabolic rate
export interface ACGIHMatrixRow {
  allocation: '75–100%' | '50–75%' | '25–50%' | '0–25%';
  scheduleLabel: string;
  tlv: Record<WorkloadLevel, number | null>;
  al: Record<WorkloadLevel, number | null>;
}

export const ACGIH_WBGT_MATRIX: ACGIHMatrixRow[] = [
  {
    allocation: '75–100%',
    scheduleLabel: 'Continuous work (45–60 min/hr)',
    tlv: { light: 31.0, moderate: 28.0, heavy: null, very_heavy: null },
    al: { light: 28.0, moderate: 25.0, heavy: null, very_heavy: null },
  },
  {
    allocation: '50–75%',
    scheduleLabel: '30–45 min work / 15–30 min rest per hr',
    tlv: { light: 31.0, moderate: 29.0, heavy: 27.5, very_heavy: null },
    al: { light: 28.5, moderate: 26.0, heavy: 24.0, very_heavy: null },
  },
  {
    allocation: '25–50%',
    scheduleLabel: '15–30 min work / 30–45 min rest per hr',
    tlv: { light: 32.0, moderate: 30.0, heavy: 29.0, very_heavy: 28.0 },
    al: { light: 29.5, moderate: 27.0, heavy: 25.5, very_heavy: 24.5 },
  },
  {
    allocation: '0–25%',
    scheduleLabel: '0–15 min work / 45–60 min rest per hr',
    tlv: { light: 32.5, moderate: 31.5, heavy: 30.5, very_heavy: 30.0 },
    al: { light: 30.0, moderate: 29.0, heavy: 28.0, very_heavy: 27.0 },
  },
];

export const OHCOW_HUMIDEX_TABLE = [
  {
    range: '< 25',
    min: -Infinity,
    max: 24.99,
    label: 'Minimal Heat Load',
    workRest: 'Normal work schedule',
    action: 'Provide potable water and baseline heat awareness.',
  },
  {
    range: '25 – 29',
    min: 25,
    max: 29.99,
    label: 'Low / Baseline',
    workRest: 'Normal work schedule',
    action: 'Supply cool water to workers on an as-needed basis.',
  },
  {
    range: '30 – 33',
    min: 30,
    max: 33.99,
    label: 'Heat Stress Alert',
    workRest: 'Normal schedule · hourly logging',
    action: 'Post Heat Stress Alert notice; encourage extra water; start hourly Temp & RH recording.',
  },
  {
    range: '34 – 37',
    min: 34,
    max: 37.99,
    label: 'Heat Stress Warning',
    workRest: 'Extra hydration breaks',
    action: 'Post Heat Stress Warning; notify workers to drink extra water; verify symptom recognition training.',
  },
  {
    range: '38 – 39',
    min: 38,
    max: 39.99,
    label: 'Moderate Control (AL)',
    workRest: '15 min relief / hr (45 min work)',
    action: 'Work with 15 min relief/hr; cool water (10–15 °C), 250 mL every 20 min; medical care for symptoms.',
  },
  {
    range: '40 – 42',
    min: 40,
    max: 42.99,
    label: 'High Control (TLV)',
    workRest: '30 min relief / hr (30 min work)',
    action: 'Work with 30 min relief/hr plus shaded cool rest area, hydration schedule, and buddy checks.',
  },
  {
    range: '43 – 44',
    min: 43,
    max: 44.99,
    label: 'Severe Control',
    workRest: '45 min relief / hr (15 min work)',
    action: 'If feasible, work with 45 min relief/hr; enforce active cooling and direct symptom supervision.',
  },
  {
    range: '45+',
    min: 45,
    max: Infinity,
    label: 'Extreme Risk',
    workRest: 'Halt unmonitored work',
    action: 'Hazardous for unmonitored work; cease non-essential tasks or apply physiological monitoring.',
  },
];

// ACGIH Cold Stress 4-Hour Work/Warm-up Schedule
export interface ColdScheduleBand {
  tempBandLabel: string;
  minTempC: number; // inclusive upper-lower bound logic
  maxTempC: number;
  bands: Array<{
    windLabel: string;
    windMinKmh: number;
    maxWorkMin: number | null; // null = cease non-emergency work
    breaks: number | null;
  }>;
}

export const ACGIH_COLD_SCHEDULE: ColdScheduleBand[] = [
  {
    tempBandLabel: '-26 to -28 °C',
    minTempC: -28.9,
    maxTempC: -26.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 240, breaks: 1 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: 240, breaks: 1 },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: 75, breaks: 2 },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: 55, breaks: 3 },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: 40, breaks: 4 },
    ],
  },
  {
    tempBandLabel: '-29 to -31 °C',
    minTempC: -31.9,
    maxTempC: -29.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 240, breaks: 1 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: 75, breaks: 2 },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: 55, breaks: 3 },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: 40, breaks: 4 },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: 30, breaks: 5 },
    ],
  },
  {
    tempBandLabel: '-32 to -34 °C',
    minTempC: -34.9,
    maxTempC: -32.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 75, breaks: 2 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: 55, breaks: 3 },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: 40, breaks: 4 },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: 30, breaks: 5 },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: null, breaks: null },
    ],
  },
  {
    tempBandLabel: '-35 to -37 °C',
    minTempC: -37.9,
    maxTempC: -35.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 55, breaks: 3 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: 40, breaks: 4 },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: 30, breaks: 5 },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: null, breaks: null },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: null, breaks: null },
    ],
  },
  {
    tempBandLabel: '-38 to -39 °C',
    minTempC: -39.9,
    maxTempC: -38.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 40, breaks: 4 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: 30, breaks: 5 },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: null, breaks: null },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: null, breaks: null },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: null, breaks: null },
    ],
  },
  {
    tempBandLabel: '-40 to -42 °C',
    minTempC: -42.9,
    maxTempC: -40.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: 30, breaks: 5 },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: null, breaks: null },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: null, breaks: null },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: null, breaks: null },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: null, breaks: null },
    ],
  },
  {
    tempBandLabel: '≤ -43 °C',
    minTempC: -Infinity,
    maxTempC: -43.0,
    bands: [
      { windLabel: 'Calm (< 8 km/h)', windMinKmh: 0, maxWorkMin: null, breaks: null },
      { windLabel: '8 km/h (5 mph)', windMinKmh: 8, maxWorkMin: null, breaks: null },
      { windLabel: '16 km/h (10 mph)', windMinKmh: 16, maxWorkMin: null, breaks: null },
      { windLabel: '24 km/h (15 mph)', windMinKmh: 24, maxWorkMin: null, breaks: null },
      { windLabel: '32+ km/h (20+ mph)', windMinKmh: 32, maxWorkMin: null, breaks: null },
    ],
  },
];

export function cToF(c: number): number {
  return (c * 9) / 5 + 32;
}

export function kmhToMph(kmh: number): number {
  return kmh * 0.621371;
}

export function computeDewPointC(tempC: number, rhPct: number): number {
  const rh = Math.max(1, Math.min(100, rhPct));
  const a = 17.625;
  const b = 243.04;
  const gamma = Math.log(rh / 100) + (a * tempC) / (b + tempC);
  return (b * gamma) / (a - gamma);
}

export function computeVaporPressureHpa(dewPointC: number): number {
  return 6.112 * Math.exp((17.67 * dewPointC) / (dewPointC + 243.5));
}

// Stull (2011) wet-bulb temperature in °C (uses radians)
export function computeStullWetBulbC(tempC: number, rhPct: number): number {
  const rh = Math.max(5, Math.min(99.5, rhPct));
  const term1 = tempC * Math.atan(0.151977 * Math.pow(rh + 8.313659, 0.5));
  const term2 = Math.atan(tempC + rh);
  const term3 = Math.atan(rh - 1.676331);
  const term4 = 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh);
  return term1 + term2 - term3 + term4 - 4.686035;
}

// Solar zenith angle (degrees) for radiation geometry
export function computeSolarZenithDeg(
  latDeg: number,
  lonDeg: number,
  isoTimestamp: string,
  utcOffsetSeconds?: number
): number {
  let date: Date;
  const wallMatch = isoTimestamp.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (typeof utcOffsetSeconds === 'number' && wallMatch) {
    const utcMs =
      Date.UTC(
        Number(wallMatch[1]),
        Number(wallMatch[2]) - 1,
        Number(wallMatch[3]),
        Number(wallMatch[4]),
        Number(wallMatch[5])
      ) -
      utcOffsetSeconds * 1000;
    date = new Date(utcMs);
  } else {
    date = new Date(isoTimestamp);
  }

  const start = new Date(Date.UTC(date.getUTCFullYear(), 0, 0));
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60;

  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);
  const decl =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  const eqTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));

  const trueSolarTimeMin = ((utcHours * 60 + eqTime + 4 * lonDeg) % 1440 + 1440) % 1440;
  const hourAngleDeg = trueSolarTimeMin / 4 - 180;
  const hourAngleRad = (hourAngleDeg * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;

  const cosZenith =
    Math.sin(latRad) * Math.sin(decl) + Math.cos(latRad) * Math.cos(decl) * Math.cos(hourAngleRad);
  const clamped = Math.max(-1, Math.min(1, cosZenith));
  return (Math.acos(clamped) * 180) / Math.PI;
}

// Liljegren-style iterative radiative-convective Black Globe Temperature (°C)
export function computeBlackGlobeC(
  tempC: number,
  dewPointC: number,
  wind10mKmh: number,
  shortwaveWm2: number,
  directWm2: number,
  diffuseWm2: number,
  cloudCoverPct: number,
  solarZenithDeg: number,
  outdoor: boolean
): { blackGlobeC: number; wind2mMs: number } {
  const wind10mMs = Math.max(0.1, wind10mKmh / 3.6);
  const wind2mMs = Math.max(0.13, wind10mMs * Math.pow(2 / 10, 0.15));

  if (!outdoor) {
    return { blackGlobeC: tempC, wind2mMs };
  }

  const sigma = 5.670374419e-8;
  const emissivityGlobe = 0.95;
  const albedoGlobe = 0.05;
  const diameterM = 0.15;
  const tAirK = tempC + 273.15;

  const vaporHpa = computeVaporPressureHpa(dewPointC);
  const clearSkyEmissivity = 0.575 * Math.pow(Math.max(vaporHpa, 1), 1 / 7);
  const cloudFrac = Math.max(0, Math.min(1, cloudCoverPct / 100));
  const effSkyEmissivity = clearSkyEmissivity * (1 - 0.84 * cloudFrac) + 0.84 * cloudFrac;

  const cosZ = Math.max(0.12, Math.cos((Math.min(88, solarZenithDeg) * Math.PI) / 180));
  const directBeamSphere = solarZenithDeg < 89 ? directWm2 / (4 * cosZ) : 0;
  const diffuseSphere = 0.5 * diffuseWm2;
  const groundReflectedSphere = 0.5 * 0.2 * shortwaveWm2;
  const absorbedShortwave =
    (1 - albedoGlobe) * (directBeamSphere + diffuseSphere + groundReflectedSphere);

  const absorbedLongwave =
    sigma * emissivityGlobe * (0.5 * effSkyEmissivity * Math.pow(tAirK, 4) + 0.5 * Math.pow(tAirK, 4));

  let tgC = tempC + (shortwaveWm2 > 10 ? 5 : 0);

  for (let i = 0; i < 16; i++) {
    const tgK = tgC + 273.15;
    const hForced = 6.3 * (Math.pow(wind2mMs, 0.6) / Math.pow(diameterM, 0.4));
    const hNatural = 1.4 * Math.pow(Math.abs(tgC - tempC) / diameterM, 0.25);
    const hc = Math.max(hForced, hNatural);

    const f =
      sigma * emissivityGlobe * Math.pow(tgK, 4) + hc * (tgC - tempC) - absorbedLongwave - absorbedShortwave;
    const df = 4 * sigma * emissivityGlobe * Math.pow(tgK, 3) + hc;
    const nextTgC = tgC - f / df;
    if (Math.abs(nextTgC - tgC) < 0.005) {
      tgC = nextTgC;
      break;
    }
    tgC = nextTgC;
  }

  return { blackGlobeC: tgC, wind2mMs };
}

export function computeEnvironmentCanadaHumidex(tempC: number, dewPointC: number): number {
  const e = 6.11 * Math.exp(5417.753 * (1 / 273.16 - 1 / (dewPointC + 273.15)));
  return tempC + 0.5555 * (e - 10.0);
}

export function computeEnvironmentCanadaWindChill(tempC: number, windKmh: number): number {
  if (tempC > 0 || windKmh <= 0) {
    return tempC;
  }
  if (windKmh >= 5) {
    const vPow = Math.pow(windKmh, 0.16);
    return 13.12 + 0.6215 * tempC - 11.37 * vPow + 0.3965 * tempC * vPow;
  }
  return tempC + ((-1.59 + 0.1345 * tempC) / 5) * windKmh;
}

export function evaluateHumidexPlan(
  obs: WeatherObservation,
  params: WorkerParameters,
  solarFactorPct: number
): HumidexAssessment {
  const baseHumidex = computeEnvironmentCanadaHumidex(obs.temperatureC, obs.dewPointC);
  const clothingOpt = CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
  const workloadOpt = WORKLOAD_OPTIONS.find((w) => w.id === params.workload) ?? WORKLOAD_OPTIONS[1];

  const extraPpeHumidexAdd = params.extraPpe.reduce((sum, id) => {
    const item = EXTRA_PPE_OPTIONS.find((p) => p.id === id);
    return sum + (item?.humidexAdd ?? 0);
  }, 0);

  const clothingAdd = clothingOpt.humidexAdd + extraPpeHumidexAdd;
  const radiantAdd =
    params.environment === 'outdoor'
      ? Number(((solarFactorPct / 100) * 4.0).toFixed(1))
      : params.indoorRadiantHumidexAdd;
  const workloadAdd = workloadOpt.humidexDelta;
  const acclimatizationAdd = params.acclimatized ? 0 : 3;

  const adjustedHumidex =
    baseHumidex + clothingAdd + radiantAdd + workloadAdd + acclimatizationAdd;

  if (adjustedHumidex < 25) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: 'minimal',
      tierLabel: 'Minimal Heat Load (< 25)',
      severity: 'minimal',
      workRestSummary: 'Normal work schedule',
      hydrationGuidance: 'Provide potable water and baseline heat awareness.',
      actions: [
        'Supply drinking water on an as-needed basis.',
        'Monitor workers returning from extended absence for acclimatization.',
      ],
    };
  }
  if (adjustedHumidex < 30) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '25-29',
      tierLabel: 'Baseline (25 – 29)',
      severity: 'minimal',
      workRestSummary: 'Normal work schedule',
      hydrationGuidance: 'Supply cool drinking water on an as-needed basis.',
      actions: [
        'Supply water to workers on an as-needed basis.',
        'Encourage self-limitation of exposure and buddy monitoring.',
      ],
    };
  }
  if (adjustedHumidex < 34) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '30-33',
      tierLabel: 'Heat Stress Alert (30 – 33)',
      severity: 'alert',
      workRestSummary: 'Normal schedule · Hourly logging',
      hydrationGuidance: 'Encourage workers to drink extra cool water regularly.',
      actions: [
        'Post Heat Stress Alert notice on site.',
        'Encourage workers to drink extra water before feeling thirsty.',
        'Begin recording hourly ambient temperature and relative humidity.',
      ],
    };
  }
  if (adjustedHumidex < 38) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '34-37',
      tierLabel: 'Heat Stress Warning (34 – 37)',
      severity: 'warning',
      workRestSummary: 'Scheduled hydration breaks',
      hydrationGuidance: 'Notify workers to drink extra water; provide cool water nearby.',
      actions: [
        'Post Heat Stress Warning notice across work zones.',
        'Notify workers directly that extra water intake is required.',
        'Verify all workers can recognize early heat exhaustion & heat stroke symptoms.',
      ],
    };
  }
  if (adjustedHumidex < 40) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '38-39',
      tierLabel: 'Moderate Control / AL (38 – 39)',
      severity: 'moderate',
      workRestSummary: '45 min work / 15 min relief per hour',
      hydrationGuidance: '1 cup (250 mL) cool water (10–15 °C) every 20 minutes.',
      actions: [
        'Enforce 15 minutes of relief/rest in shade or cooled area per hour.',
        'Provide cool (10–15 °C) water; drink at least 250 mL every 20 minutes.',
        'Any worker exhibiting symptoms must stop immediately and seek medical attention.',
      ],
    };
  }
  if (adjustedHumidex < 43) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '40-42',
      tierLabel: 'High Control / TLV (40 – 42)',
      severity: 'high',
      workRestSummary: '30 min work / 30 min relief per hour',
      hydrationGuidance: '1 cup (250 mL) cool water (10–15 °C) every 20 minutes + electrolytes.',
      actions: [
        'Enforce 30 minutes of relief/rest per hour in a cool shaded recovery area.',
        'Maintain strict 250 mL per 20-minute hydration schedule and active buddy checks.',
        'Reschedule non-urgent heavy physical tasks to cooler hours.',
      ],
    };
  }
  if (adjustedHumidex < 45) {
    return {
      baseHumidex,
      clothingAdd,
      radiantAdd,
      workloadAdd,
      adjustedHumidex,
      tierId: '43-44',
      tierLabel: 'Severe Control (43 – 44)',
      severity: 'severe',
      workRestSummary: '15 min work / 45 min relief per hour',
      hydrationGuidance: 'Continuous cool water (10–15 °C) + active cooling stations.',
      actions: [
        'If feasible, limit work to 15 minutes per hour with 45 minutes of relief.',
        'Deploy mechanical cooling (mist fans, cooled air, ice vests) and direct supervision.',
        'Never ignore mild dizziness, nausea, or confusion—evacuate to cool medical care.',
      ],
    };
  }
  return {
    baseHumidex,
    clothingAdd,
    radiantAdd,
    workloadAdd,
    adjustedHumidex,
    tierId: '45+',
    tierLabel: 'Extreme Risk (45+)',
    severity: 'extreme',
    workRestSummary: 'Stop unmonitored outdoor/heavy work',
    hydrationGuidance: 'Mandatory cooling recovery; medical/physiological monitoring required.',
    actions: [
      'Suspend non-essential work until environmental load drops below Humidex 45.',
      'Essential emergency work requires direct physiological monitoring (core temp / heart rate).',
      'Apply full engineering controls (radiant shielding, chilled air, ice-slurry cooling).',
    ],
  };
}

export function evaluateACGIHWbgt(
  effectiveWbgtC: number,
  params: WorkerParameters
): ACGIHScreeningResult {
  const clothingOpt = CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
  const impermeableWarning = Boolean(clothingOpt.requiresPhysiologicalMonitoring);
  const w = params.workload;

  const continuousRow = ACGIH_WBGT_MATRIX[0];
  const applicableTlvC = continuousRow.tlv[w];
  const applicableAlC = continuousRow.al[w];

  const thresholdKey = params.acclimatized ? 'tlv' : 'al';

  // Find the highest work allocation row whose threshold >= effectiveWbgtC
  let matchedRow = ACGIH_WBGT_MATRIX.find((row) => {
    const limit = row[thresholdKey][w];
    return limit !== null && effectiveWbgtC <= limit;
  });

  if (impermeableWarning) {
    return {
      applicableTlvC,
      applicableAlC,
      recommendedWorkAllocation: 'Exceeds Limits',
      recommendedScheduleLabel: 'Physiological monitoring required (vapor-barrier PPE)',
      status: 'extreme',
      statusLabel: 'Impermeable PPE — Physiological Monitoring',
      impermeableWarning: true,
    };
  }

  // Determine status relative to the worker's active limit (TLV if acclimatized, AL if unacclimatized)
  const refAl = applicableAlC ?? ACGIH_WBGT_MATRIX.find((r) => r.al[w] !== null)?.al[w] ?? 25;
  const refTlv = applicableTlvC ?? ACGIH_WBGT_MATRIX.find((r) => r.tlv[w] !== null)?.tlv[w] ?? 28;
  const activeContinuousLimit = params.acclimatized ? refTlv : refAl;

  let status: ACGIHScreeningResult['status'] = 'below_al';
  let statusLabel = 'Below Action Limit';

  if (!matchedRow) {
    status = 'extreme';
    statusLabel = 'Exceeds All ACGIH Screening Limits';
  } else if (effectiveWbgtC > activeContinuousLimit) {
    status = 'above_tlv';
    statusLabel = params.acclimatized
      ? 'Above TLV — Work/Rest Control Active'
      : 'Above Action Limit (Unacclimatized) — Work/Rest Control Active';
  } else if (effectiveWbgtC > refAl) {
    status = 'between_al_tlv';
    statusLabel = 'Between Action Limit & TLV';
  }

  if (!matchedRow) {
    return {
      applicableTlvC,
      applicableAlC,
      recommendedWorkAllocation: 'Exceeds Limits',
      recommendedScheduleLabel: 'Cease unmonitored work / detailed ISO 7933 analysis required',
      status,
      statusLabel,
      impermeableWarning: false,
    };
  }

  return {
    applicableTlvC,
    applicableAlC,
    recommendedWorkAllocation: matchedRow.allocation,
    recommendedScheduleLabel: matchedRow.scheduleLabel,
    status,
    statusLabel,
    impermeableWarning: false,
  };
}

export function evaluateColdStress(
  tempC: number,
  windKmh: number,
  params: WorkerParameters
): ColdStressAssessment {
  const effectiveAirTempC = params.wetSkinOrClothing ? tempC - 10 : tempC;
  const windChillC = computeEnvironmentCanadaWindChill(tempC, windKmh);
  const effectiveWindChillC = computeEnvironmentCanadaWindChill(effectiveAirTempC, windKmh);

  const applicable = tempC <= 4 || effectiveAirTempC <= 0;

  if (!applicable) {
    return {
      applicable: false,
      windChillC: tempC,
      effectiveAirTempC,
      effectiveWindChillC: tempC,
      riskLevel: 'none',
      riskLabel: 'No Cold Hazard',
      frostbiteTimeLabel: 'Not applicable above 4 °C',
      warmingShelterRequired: false,
      workWarmupSchedule: 'Standard schedule',
      maxContinuousWorkMin: null,
      warmupBreaksPer4h: null,
      ceaseNonEmergencyWork: false,
      actions: ['Standard site dress; monitor for sudden precipitation or wind shifts.'],
    };
  }

  const wc = effectiveWindChillC;
  const warmingShelterRequired = effectiveAirTempC <= -7 || wc <= -7;

  // Determine ACGIH 4-Hour Work/Warm-up Schedule lookup
  // Light work, unacclimatized status, clothing, and extra PPE shift cold lookup
  const clothingOpt = CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
  const extraPpeColdAdd = params.extraPpe.reduce((sum, id) => {
    const item = EXTRA_PPE_OPTIONS.find((p) => p.id === id);
    return sum + (item?.coldAddC ?? 0);
  }, 0);

  let lookupTemp = effectiveAirTempC + clothingOpt.coldAddC + extraPpeColdAdd;
  if (params.workload === 'light') {
    lookupTemp -= 3;
  }
  if (!params.acclimatized) {
    lookupTemp -= 3;
  }

  let bandIndex = ACGIH_COLD_SCHEDULE.findIndex(
    (b) => lookupTemp <= b.maxTempC && lookupTemp >= b.minTempC
  );
  if (lookupTemp < -43) {
    bandIndex = ACGIH_COLD_SCHEDULE.length - 1;
  }

  let maxContinuousWorkMin: number | null = 240;
  let warmupBreaksPer4h: number | null = 1;
  let ceaseNonEmergencyWork = false;
  let workWarmupSchedule = 'Normal breaks (continuous with standard meal/rest)';

  if (bandIndex !== -1) {
    const band = ACGIH_COLD_SCHEDULE[bandIndex];
    // Pick wind column (largest windMinKmh <= windKmh)
    let windCol = band.bands[0];
    for (const col of band.bands) {
      if (windKmh >= col.windMinKmh) {
        windCol = col;
      }
    }
    maxContinuousWorkMin = windCol.maxWorkMin;
    warmupBreaksPer4h = windCol.breaks;
    if (maxContinuousWorkMin === null) {
      ceaseNonEmergencyWork = true;
      workWarmupSchedule = 'Cease non-emergency outdoor work';
    } else if (maxContinuousWorkMin >= 240) {
      workWarmupSchedule = 'Normal breaks (1 break per 4-hr shift)';
    } else {
      workWarmupSchedule = `${maxContinuousWorkMin} min max work / ${warmupBreaksPer4h}× 10-min warm-up breaks per 4 hrs`;
    }
  } else if (wc <= -32) {
    // High wind chill fallback even if dry-bulb was warmer
    maxContinuousWorkMin = 55;
    warmupBreaksPer4h = 3;
    workWarmupSchedule = '55 min max work / 3× 10-min warm-up breaks per 4 hrs';
  } else if (warmingShelterRequired) {
    workWarmupSchedule = 'Regular warm-up breaks in heated shelter (≤ -7 °C)';
  }

  // Risk & Frostbite Timeline per Environment Canada / OHCOW Cold Stress Calculator 2024
  let riskLevel: ColdStressAssessment['riskLevel'] = 'low';
  let riskLabel = 'Low Cold Risk';
  let frostbiteTimeLabel = 'Low risk (> 60 min)';

  if (wc <= -55) {
    riskLevel = 'extreme';
    riskLabel = 'Extreme Cold Hazard';
    frostbiteTimeLabel = '< 2 minutes';
    ceaseNonEmergencyWork = true;
    workWarmupSchedule = 'Cease non-emergency outdoor work immediately';
  } else if (wc <= -48) {
    riskLevel = 'severe';
    riskLabel = 'Severe Cold Hazard';
    frostbiteTimeLabel = '2 to 5 minutes';
    ceaseNonEmergencyWork = true;
    workWarmupSchedule = 'Cease non-emergency outdoor work';
  } else if (wc <= -40) {
    riskLevel = 'very_high';
    riskLabel = 'Very High Cold Hazard';
    frostbiteTimeLabel = '5 to 10 minutes';
  } else if (wc <= -28) {
    riskLevel = 'high';
    riskLabel = 'High Cold Hazard';
    frostbiteTimeLabel = '10 to 30 minutes';
  } else if (wc <= -10) {
    riskLevel = 'moderate';
    riskLabel = 'Moderate Cold Risk';
    frostbiteTimeLabel = 'Hypothermia & frostnip risk on prolonged exposure';
  } else if (wc <= 0) {
    riskLevel = 'low';
    riskLabel = 'Low Cold Risk';
    frostbiteTimeLabel = 'Negligible frostbite risk; dress in dry layers';
  } else {
    riskLevel = 'low';
    riskLabel = 'Cool / Wet-Cold Watch';
    frostbiteTimeLabel = 'Protect hands/feet if wet or windy';
  }

  const actions: string[] = [];
  if (ceaseNonEmergencyWork) {
    actions.push('Suspend all non-emergency outdoor work until wind chill improves.');
    actions.push('Emergency crews require full windproof face/extremity protection & constant buddy watch.');
  } else {
    if (warmingShelterRequired) {
      actions.push('Provide heated warming shelter (tent, cabin, or heated vehicle) nearby (ACGIH ≤ -7 °C trigger).');
    }
    actions.push('Wear 3-layer dry insulated clothing (moisture-wicking base, insulating mid, windproof outer shell).');
    if (wc <= -28) {
      actions.push('Enforce mandatory buddy system to inspect cheeks, nose, and ears for blanching.');
      actions.push('Cover all exposed skin; wear insulated mitts and neck/face protection.');
    } else {
      actions.push('Pace physical exertion to avoid heavy sweating; change damp base layers promptly.');
    }
    actions.push('Supply warm sweet drinks and high-energy snacks; avoid caffeine/alcohol in extreme cold.');
  }

  if (params.clothing === 'shorts_tee') {
    actions.unshift('T-shirt & shorts (-5.0 °C cold penalty): switch to insulated 3-layer cold-weather clothing immediately.');
  }
  if (params.wetSkinOrClothing) {
    actions.unshift('Wet skin/clothing penalty (-10 °C) active: replace wet garments immediately in heated shelter.');
  }

  return {
    applicable: true,
    windChillC,
    effectiveAirTempC,
    effectiveWindChillC,
    riskLevel,
    riskLabel,
    frostbiteTimeLabel,
    warmingShelterRequired,
    workWarmupSchedule,
    maxContinuousWorkMin,
    warmupBreaksPer4h,
    ceaseNonEmergencyWork,
    actions,
  };
}

export function evaluateThermalStress(
  obs: WeatherObservation,
  location: GeoLocationInfo,
  params: WorkerParameters
): ThermalAssessment {
  const effectiveWindKmh = params.windOverrideKmh ?? obs.windSpeedKmh;
  const solarZenithDeg = computeSolarZenithDeg(
    location.latitude,
    location.longitude,
    obs.timestamp,
    location.utcOffsetSeconds
  );

  // If user overrides solar exposure %, scale live radiation or synthesize clear-sky peak
  const liveSolarFactorPct = obs.isDay
    ? Math.min(100, Math.round((obs.shortwaveRadiationWm2 / 850) * 100))
    : 0;
  const activeSolarPct = params.solarOverridePct ?? liveSolarFactorPct;

  let shortwave = obs.shortwaveRadiationWm2;
  let direct = obs.directRadiationWm2;
  let diffuse = obs.diffuseRadiationWm2;

  if (params.solarOverridePct !== null) {
    const ratio = params.solarOverridePct / 100;
    shortwave = 850 * ratio;
    direct = 680 * ratio;
    diffuse = 170 * ratio;
  }

  const psychroTw = computeStullWetBulbC(obs.temperatureC, obs.relativeHumidity);
  const { blackGlobeC, wind2mMs } = computeBlackGlobeC(
    obs.temperatureC,
    obs.dewPointC,
    effectiveWindKmh,
    shortwave,
    direct,
    diffuse,
    obs.cloudCoverPct,
    solarZenithDeg,
    params.environment === 'outdoor'
  );

  // Natural wet bulb adjusts slightly upward from psychrometric Tw in bright sun + low wind
  const radiantWetBulbOffset =
    params.environment === 'outdoor'
      ? Math.max(0, (shortwave / 1000) * 0.85 * Math.exp(-0.35 * wind2mMs))
      : 0;
  const naturalWetBulbC = psychroTw + radiantWetBulbOffset;

  const outdoorWbgtC = 0.7 * naturalWetBulbC + 0.2 * blackGlobeC + 0.1 * obs.temperatureC;
  const indoorWbgtC = 0.7 * psychroTw + 0.3 * obs.temperatureC;
  const selectedWbgtC = params.environment === 'outdoor' ? outdoorWbgtC : indoorWbgtC;

  const clothingOpt = CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
  const extraPpeAdjustmentC = params.extraPpe.reduce((sum, id) => {
    const item = EXTRA_PPE_OPTIONS.find((p) => p.id === id);
    return sum + (item?.wbgtAddC ?? 0);
  }, 0);
  const clothingAdjustmentC = clothingOpt.cafC + extraPpeAdjustmentC;
  const effectiveWbgtC = selectedWbgtC + clothingAdjustmentC;

  const wbgt: WBGTBreakdown = {
    dryBulbC: obs.temperatureC,
    naturalWetBulbC,
    psychrometricWetBulbC: psychroTw,
    blackGlobeC,
    outdoorWbgtC,
    indoorWbgtC,
    selectedWbgtC,
    clothingAdjustmentC,
    extraPpeAdjustmentC,
    effectiveWbgtC,
    solarZenithDeg,
    wind2mMs,
  };

  const humidex = evaluateHumidexPlan(obs, params, activeSolarPct);
  const acgih = evaluateACGIHWbgt(effectiveWbgtC, params);
  const cold = evaluateColdStress(obs.temperatureC, effectiveWindKmh, params);

  let regime: StressRegime = 'neutral';
  const heatWbgtTrigger = params.acclimatized ? 22 : 20;
  const heatHumidexTrigger = params.acclimatized ? 25 : 24;
  if (obs.temperatureC <= 4 || cold.effectiveAirTempC <= 0) {
    regime = 'cold';
  } else if (effectiveWbgtC >= heatWbgtTrigger || humidex.adjustedHumidex >= heatHumidexTrigger) {
    regime = 'heat';
  }

  let primaryGuidanceTitle = 'Thermoneutral Operating Band';
  let primaryGuidanceDetail =
    'Environmental heat and cold stress indices are within baseline comfort thresholds. Maintain standard hydration and PPE.';

  let workerHeadline = 'Safe Working Conditions';
  let workerSubheadline =
    'Weather is comfortable right now. Take normal breaks and keep drinking water handy.';
  let workerBreakRule = 'Normal work & breaks';
  let workerBreakDetail = 'No extra weather rest breaks are needed right now.';
  let workerCareRule = 'Drink water when thirsty';
  let workerCareDetail = 'Keep cool drinking water nearby and wear your usual work gear.';
  let workerSteps: string[] = [
    'Follow your normal work and break schedule.',
    'Keep water available and watch out for coworkers if the sun gets stronger later.',
  ];
  let workerSymptomWarning =
    'ESDC Guidance: Watch for early signs of heat or cold strain. Stop work and alert a supervisor or buddy if you feel dizzy, nauseous, overly tired, confused, or numb.';

  if (regime === 'cold') {
    primaryGuidanceTitle = `${cold.riskLabel} · ${cold.workWarmupSchedule}`;
    primaryGuidanceDetail = cold.ceaseNonEmergencyWork
      ? `Effective wind chill ${cold.effectiveWindChillC.toFixed(1)} °C — frostbite in ${cold.frostbiteTimeLabel}. Suspend non-emergency outdoor tasks.`
      : `Effective wind chill ${cold.effectiveWindChillC.toFixed(1)} °C — ${cold.warmingShelterRequired ? 'heated warming shelter mandatory. ' : ''}Frostbite risk: ${cold.frostbiteTimeLabel}.`;

    if (cold.ceaseNonEmergencyWork) {
      workerHeadline = 'Extreme Cold Danger — Stop Outdoor Work';
      workerSubheadline = `Exposed skin can freeze in ${cold.frostbiteTimeLabel}. Only emergency work should continue.`;
      workerBreakRule = 'Pause outdoor jobs';
      workerBreakDetail = 'Wait until temperatures warm up or wind drops before working outside.';
      workerCareRule = 'Cover every inch of skin';
      workerCareDetail = 'Emergency crews must wear full windproof face/hand gear and stay with a buddy.';
    } else if (cold.riskLevel === 'very_high' || cold.riskLevel === 'high') {
      workerHeadline = `Cold Hazard — Skin Freezes in ${cold.frostbiteTimeLabel}`;
      workerSubheadline = 'Take scheduled warm-up breaks inside a heated shelter and check each other for frostbite.';
      workerBreakRule =
        cold.maxContinuousWorkMin && cold.warmupBreaksPer4h
          ? `Work max ${cold.maxContinuousWorkMin} min, then warm up 10 min`
          : 'Frequent warm-up breaks';
      workerBreakDetail = cold.warmupBreaksPer4h
        ? `Take at least ${cold.warmupBreaksPer4h} warm-up breaks (10 min each) per 4-hour shift.`
        : 'Step into a heated shelter regularly to warm hands and face.';
      workerCareRule = 'Heated shelter & 3 dry layers';
      workerCareDetail = 'Keep face, ears, and fingers covered. Change out of damp socks or gloves right away.';
    } else if (cold.warmingShelterRequired) {
      workerHeadline = 'Cold Weather — Heated Shelter Required';
      workerSubheadline = 'It is cold enough that a heated cabin, tent, or vehicle must be nearby for warm-up breaks.';
      workerBreakRule =
        cold.maxContinuousWorkMin && cold.maxContinuousWorkMin < 240
          ? `Work max ${cold.maxContinuousWorkMin} min, warm up 10 min`
          : 'Normal breaks in a warm spot';
      workerBreakDetail = 'Use a heated area during breaks so your body can warm back up.';
      workerCareRule = 'Dress in 3 dry layers';
      workerCareDetail = 'Pace yourself so you do not soak your base layer with sweat.';
    } else {
      workerHeadline = 'Chilly Conditions — Dress in Dry Layers';
      workerSubheadline = 'Low frostbite risk right now, but wind or damp clothes can cool you down fast.';
      workerBreakRule = 'Normal work & breaks';
      workerBreakDetail = 'Take normal breaks and step inside if your hands or feet get numb.';
      workerCareRule = 'Stay dry & wear windproof gear';
      workerCareDetail = 'Wear warm gloves and swap out wet clothing right away.';
    }

    workerSteps = cold.actions.map((step) =>
      step
        .replace(' (ACGIH ≤ -7 °C trigger)', '')
        .replace('Wet skin/clothing penalty (-10 °C) active: ', 'You marked wet clothes or skin: ')
    );
    workerSymptomWarning =
      'ESDC Cold Emergency: Move to a heated shelter right away for numbness, white/waxy skin (frostbite), heavy shivering, clumsiness, or slurred speech (hypothermia). Warm slowly, remove wet layers, and get medical help.';
  } else if (regime === 'heat') {
    primaryGuidanceTitle = `${humidex.tierLabel} · ${acgih.statusLabel}`;
    primaryGuidanceDetail = `Effective WBGT ${effectiveWbgtC.toFixed(1)} °C (ACGIH ${acgih.recommendedWorkAllocation} work) · OHCOW: ${humidex.workRestSummary}.`;

    const isExtreme =
      humidex.severity === 'extreme' ||
      acgih.status === 'extreme' ||
      acgih.recommendedWorkAllocation === 'Exceeds Limits';
    const isSevere =
      humidex.severity === 'severe' || acgih.recommendedWorkAllocation === '0–25%';
    const isHigh =
      humidex.severity === 'high' || acgih.recommendedWorkAllocation === '25–50%';
    const isModerate =
      humidex.severity === 'moderate' || acgih.recommendedWorkAllocation === '50–75%';
    const isWarningOrAl =
      humidex.severity === 'warning' ||
      humidex.severity === 'alert' ||
      acgih.status === 'between_al_tlv';

    if (isExtreme) {
      workerHeadline = acgih.impermeableWarning
        ? 'Extreme Heat in Sealed Suit — Special Supervision Needed'
        : 'Extreme Heat Danger — Stop Heavy Outdoor Work';
      workerSubheadline = acgih.impermeableWarning
        ? 'Sealed suits trap sweat completely. Standard rest rules are not enough without cooling gear and direct health checks.'
        : 'Heat is too dangerous for normal work. Move tasks to cooler hours or stop non-essential work.';
      workerBreakRule = 'Stop unmonitored work';
      workerBreakDetail = 'Only continue urgent tasks with active body cooling and constant supervision.';
      workerCareRule = 'Active cooling & shaded recovery';
      workerCareDetail = 'Use cooling vests, ice water, shade, or air-conditioned rest rooms.';
    } else if (isSevere) {
      workerHeadline = 'Severe Heat — Short Work Bursts Only';
      workerSubheadline = 'Most of each hour should be spent resting in shade or A/C.';
      workerBreakRule = 'Work 15 min · Rest 45 min / hr';
      workerBreakDetail = 'Take 45 minutes of rest in a cool or shaded area every hour.';
      workerCareRule = '1 cup cool water every 15–20 min';
      workerCareDetail = 'Drink cool water (10–15 °C) continuously and use fans or cool towels.';
    } else if (isHigh) {
      workerHeadline = 'High Heat Risk — Half-Hour Work / Rest';
      workerSubheadline = 'Cut continuous physical effort in half and check on coworkers often.';
      workerBreakRule = 'Work 30 min · Rest 30 min / hr';
      workerBreakDetail = 'Split each hour evenly: 30 minutes working, 30 minutes cooling down in shade.';
      workerCareRule = '1 cup (250 mL) water every 20 min';
      workerCareDetail = 'Drink cool water every 20 minutes—even if you do not feel thirsty.';
    } else if (isModerate) {
      workerHeadline = 'Moderate Heat Caution — Hourly Rest Breaks';
      workerSubheadline = 'Heat and humidity are high enough to require scheduled shade breaks every hour.';
      workerBreakRule = 'Work 45 min · Rest 15 min / hr';
      workerBreakDetail = 'Take a 15-minute cooldown break in shade or a cool room every hour.';
      workerCareRule = '1 cup (250 mL) water every 20 min';
      workerCareDetail = 'Keep cool drinking water right next to your work area.';
    } else if (isWarningOrAl) {
      workerHeadline = 'Warm Weather Watch — Drink Extra Water';
      workerSubheadline = 'Full work can continue, but drink more water than usual and pace yourself.';
      workerBreakRule = 'Normal schedule + water breaks';
      workerBreakDetail = 'Slow down or step into shade if you start feeling overheated.';
      workerCareRule = 'Drink extra cool water';
      workerCareDetail = 'Drink before you feel thirsty, especially if you are new to hot weather.';
    } else {
      workerHeadline = 'Mild Warmth — Low Heat Risk';
      workerSubheadline = 'Safe for normal work. Keep water nearby in case temperatures climb.';
      workerBreakRule = 'Normal work & breaks';
      workerBreakDetail = 'No special heat rest schedule is required right now.';
      workerCareRule = 'Drink water as needed';
      workerCareDetail = 'Keep cool water available on site.';
    }

    workerSteps = [
      ...(!params.acclimatized
        ? [
            'ESDC 7–14 Day Acclimatization: You marked you are not yet used to this heat (new to job, returning after 7+ days off, or heat wave). Start with shorter heat exposure (~20%–50% workload on Day 1) and ramp up gradually over 7–14 days.',
          ]
        : []),
      ...humidex.actions,
      'Drink cool water frequently before feeling thirsty and avoid caffeine or alcohol, which worsen dehydration.',
      ...(params.extraPpe.length > 0
        ? [
            'Take off extra PPE (hard hat, vest, gloves, or respirator) during shaded rest breaks whenever it is safe so your body cools down faster.',
          ]
        : []),
      'Use the buddy system—check on coworkers, especially anyone new or returning after time away.',
    ];
    workerSymptomWarning =
      'ESDC Heat Emergency: For heat exhaustion (dizziness, nausea, heavy sweating, weakness), move to shade/A/C, remove outer gear, cool with water, and sip water. For heat stroke (confusion, slurred speech, fainting, hot dry skin, or seizures), CALL 911 IMMEDIATELY, cool rapidly, and never leave the worker alone.';
  }

  return {
    regime,
    wbgt,
    humidex,
    acgih,
    cold,
    primaryGuidanceTitle,
    primaryGuidanceDetail,
    workerHeadline,
    workerSubheadline,
    workerBreakRule,
    workerBreakDetail,
    workerCareRule,
    workerCareDetail,
    workerSteps,
    workerSymptomWarning,
  };
}
