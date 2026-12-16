export type WorkloadLevel = 'light' | 'moderate' | 'heavy' | 'very_heavy';

export type ClothingEnsembleId =
  | 'shorts_tee'
  | 'standard_work'
  | 'cloth_coveralls'
  | 'sms_coveralls'
  | 'polyolefin_coveralls'
  | 'double_layer'
  | 'vapor_barrier';

export type ExtraPpeId =
  | 'hard_hat'
  | 'hivis_vest'
  | 'respirator'
  | 'heavy_gloves_apron'
  | 'rain_gear';

export type ExposureEnvironment = 'outdoor' | 'indoor_shade';

export type UnitSystem = 'metric' | 'imperial';

export type StressRegime = 'heat' | 'neutral' | 'cold';

export interface GeoLocationInfo {
  latitude: number;
  longitude: number;
  elevation: number;
  name: string;
  region?: string;
  country?: string;
  source: 'gps' | 'search' | 'preset';
  accuracyMeters?: number;
  timezone?: string;
  utcOffsetSeconds?: number;
}

export interface WeatherObservation {
  timestamp: string;
  temperatureC: number;
  relativeHumidity: number;
  dewPointC: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  windGustsKmh: number;
  surfacePressureHpa: number;
  cloudCoverPct: number;
  shortwaveRadiationWm2: number;
  directRadiationWm2: number;
  diffuseRadiationWm2: number;
  isDay: boolean;
}

export interface HourlyForecastPoint {
  time: string;
  label: string;
  observation: WeatherObservation;
  assessment: ThermalAssessment;
}

export interface WorkerParameters {
  workload: WorkloadLevel;
  acclimatized: boolean;
  clothing: ClothingEnsembleId;
  extraPpe: ExtraPpeId[];
  environment: ExposureEnvironment;
  solarOverridePct: number | null; // null = use live satellite irradiance
  windOverrideKmh: number | null; // null = use live wind speed
  wetSkinOrClothing: boolean; // OHCOW cold stress -10°C penalty
  indoorRadiantHumidexAdd: number; // 0..4 for indoor radiant sources
}

export interface WBGTBreakdown {
  dryBulbC: number;
  naturalWetBulbC: number;
  psychrometricWetBulbC: number;
  blackGlobeC: number;
  outdoorWbgtC: number;
  indoorWbgtC: number;
  selectedWbgtC: number;
  clothingAdjustmentC: number;
  extraPpeAdjustmentC: number;
  effectiveWbgtC: number;
  solarZenithDeg: number;
  wind2mMs: number;
}

export interface HumidexAssessment {
  baseHumidex: number;
  clothingAdd: number;
  radiantAdd: number;
  workloadAdd: number;
  adjustedHumidex: number;
  tierId: string;
  tierLabel: string;
  severity: 'minimal' | 'alert' | 'warning' | 'moderate' | 'high' | 'severe' | 'extreme';
  workRestSummary: string;
  hydrationGuidance: string;
  actions: string[];
}

export interface ACGIHScreeningResult {
  applicableTlvC: number | null; // for 75-100% continuous work
  applicableAlC: number | null;
  recommendedWorkAllocation: '75–100%' | '50–75%' | '25–50%' | '0–25%' | 'Exceeds Limits';
  recommendedScheduleLabel: string;
  status: 'below_al' | 'between_al_tlv' | 'above_tlv' | 'extreme';
  statusLabel: string;
  impermeableWarning: boolean;
}

export interface ColdStressAssessment {
  applicable: boolean;
  windChillC: number;
  effectiveAirTempC: number; // after wet clothing -10°C adjustment
  effectiveWindChillC: number;
  riskLevel: 'none' | 'low' | 'moderate' | 'high' | 'very_high' | 'severe' | 'extreme';
  riskLabel: string;
  frostbiteTimeLabel: string;
  warmingShelterRequired: boolean; // <= -7°C ACGIH trigger
  workWarmupSchedule: string;
  maxContinuousWorkMin: number | null;
  warmupBreaksPer4h: number | null;
  ceaseNonEmergencyWork: boolean;
  actions: string[];
}

export interface ThermalAssessment {
  regime: StressRegime;
  wbgt: WBGTBreakdown;
  humidex: HumidexAssessment;
  acgih: ACGIHScreeningResult;
  cold: ColdStressAssessment;
  primaryGuidanceTitle: string;
  primaryGuidanceDetail: string;
  workerHeadline: string;
  workerSubheadline: string;
  workerBreakRule: string;
  workerBreakDetail: string;
  workerCareRule: string;
  workerCareDetail: string;
  workerSteps: string[];
  workerSymptomWarning: string;
}

export interface ClothingOption {
  id: ClothingEnsembleId;
  label: string;
  shortLabel: string;
  workerLabel: string;
  workerHint: string;
  workerColdHint: string;
  cafC: number;
  humidexAdd: number;
  coldAddC: number;
  description: string;
  requiresPhysiologicalMonitoring?: boolean;
}
