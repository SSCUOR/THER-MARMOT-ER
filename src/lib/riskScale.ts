import { CLOTHING_OPTIONS, EXTRA_PPE_OPTIONS } from './thermalPhysics';
import {
  ThermalAssessment,
  WeatherObservation,
  WorkerParameters,
} from '../types/thermal';

export interface RiskColorTier {
  stepIndex: number;
  levelLabel: string;
  cardClass: string;
  titleClass: string;
  valueClass: string;
  subTextClass: string;
  chipClass: string;
  gaugeColor: string;
  gaugeTrack: string;
  scaleRingClass: string;
  statusBg: string;
  headerBg: string;
  textClass: string;
  fieldCore: string;
  fieldMid: string;
  fieldEdge: string;
}

export const SCALE_SEGMENTS = [
  'bg-emerald-500',
  'bg-green-500',
  'bg-lime-400',
  'bg-yellow-400',
  'bg-amber-500',
  'bg-orange-500',
  'bg-red-600',
];

const RISK_TIERS: RiskColorTier[] = [
  {
    stepIndex: 0,
    levelLabel: 'Low',
    cardClass: 'bg-gradient-to-br from-emerald-100 via-green-100 to-green-200 border-green-400',
    titleClass: 'text-green-950',
    valueClass: 'fill-green-950',
    subTextClass: 'text-green-900',
    chipClass: 'bg-white/70 text-green-950 border-green-300',
    gaugeColor: '#15803d',
    gaugeTrack: '#bbf7d0',
    scaleRingClass: 'ring-2 ring-green-950 ring-offset-1',
    statusBg: 'bg-green-100/90 border-green-300',
    headerBg: 'bg-gradient-to-br from-emerald-50/80 via-white to-green-50/70',
    textClass: 'text-green-900',
    fieldCore: '#15803d',
    fieldMid: '#4ade80',
    fieldEdge: '#f0fdf4',
  },
  {
    stepIndex: 1,
    levelLabel: 'Mild',
    cardClass: 'bg-gradient-to-br from-green-100 via-lime-100 to-lime-200 border-lime-400',
    titleClass: 'text-lime-950',
    valueClass: 'fill-lime-950',
    subTextClass: 'text-lime-900',
    chipClass: 'bg-white/70 text-lime-950 border-lime-300',
    gaugeColor: '#4d7c0f',
    gaugeTrack: '#d9f99d',
    scaleRingClass: 'ring-2 ring-lime-950 ring-offset-1',
    statusBg: 'bg-lime-100/90 border-lime-300',
    headerBg: 'bg-gradient-to-br from-lime-50/80 via-white to-green-50/60',
    textClass: 'text-lime-900',
    fieldCore: '#4d7c0f',
    fieldMid: '#a3e635',
    fieldEdge: '#f7fee7',
  },
  {
    stepIndex: 2,
    levelLabel: 'Watch',
    cardClass: 'bg-gradient-to-br from-lime-100 via-yellow-100 to-yellow-200 border-yellow-400',
    titleClass: 'text-yellow-950',
    valueClass: 'fill-yellow-950',
    subTextClass: 'text-yellow-900',
    chipClass: 'bg-white/75 text-yellow-950 border-yellow-400',
    gaugeColor: '#a16207',
    gaugeTrack: '#fef08a',
    scaleRingClass: 'ring-2 ring-yellow-950 ring-offset-1',
    statusBg: 'bg-yellow-100/90 border-yellow-300',
    headerBg: 'bg-gradient-to-br from-yellow-50/80 via-white to-amber-50/50',
    textClass: 'text-yellow-900',
    fieldCore: '#ca8a04',
    fieldMid: '#facc15',
    fieldEdge: '#fefce8',
  },
  {
    stepIndex: 3,
    levelLabel: 'Caution',
    cardClass: 'bg-gradient-to-br from-yellow-100 via-amber-200 to-amber-300 border-amber-500',
    titleClass: 'text-amber-950',
    valueClass: 'fill-amber-950',
    subTextClass: 'text-amber-950',
    chipClass: 'bg-white/75 text-amber-950 border-amber-400',
    gaugeColor: '#b45309',
    gaugeTrack: '#fde68a',
    scaleRingClass: 'ring-2 ring-amber-950 ring-offset-1',
    statusBg: 'bg-amber-100/90 border-amber-300',
    headerBg: 'bg-gradient-to-br from-amber-50 via-white to-yellow-50/70',
    textClass: 'text-amber-900',
    fieldCore: '#d97706',
    fieldMid: '#fbbf24',
    fieldEdge: '#fffbeb',
  },
  {
    stepIndex: 4,
    levelLabel: 'High',
    cardClass: 'bg-gradient-to-br from-amber-200 via-orange-200 to-orange-300 border-orange-500',
    titleClass: 'text-orange-950',
    valueClass: 'fill-orange-950',
    subTextClass: 'text-orange-950',
    chipClass: 'bg-white/75 text-orange-950 border-orange-400',
    gaugeColor: '#c2410c',
    gaugeTrack: '#fed7aa',
    scaleRingClass: 'ring-2 ring-orange-950 ring-offset-1',
    statusBg: 'bg-orange-100/90 border-orange-300',
    headerBg: 'bg-gradient-to-br from-orange-50 via-white to-amber-50/60',
    textClass: 'text-orange-950',
    fieldCore: '#ea580c',
    fieldMid: '#fb923c',
    fieldEdge: '#fff7ed',
  },
  {
    stepIndex: 5,
    levelLabel: 'Very High',
    cardClass: 'bg-gradient-to-br from-orange-200 via-red-200 to-red-300 border-red-500',
    titleClass: 'text-red-950',
    valueClass: 'fill-red-950',
    subTextClass: 'text-red-950',
    chipClass: 'bg-white/75 text-red-950 border-red-400',
    gaugeColor: '#b91c1c',
    gaugeTrack: '#fecaca',
    scaleRingClass: 'ring-2 ring-red-950 ring-offset-1',
    statusBg: 'bg-red-100/90 border-red-300',
    headerBg: 'bg-gradient-to-br from-red-50 via-white to-orange-50/70',
    textClass: 'text-red-900',
    fieldCore: '#dc2626',
    fieldMid: '#f87171',
    fieldEdge: '#fef2f2',
  },
  {
    stepIndex: 6,
    levelLabel: 'Extreme',
    cardClass: 'bg-gradient-to-br from-red-600 to-rose-700 border-red-800',
    titleClass: 'text-white',
    valueClass: 'fill-white',
    subTextClass: 'text-red-50',
    chipClass: 'bg-white/15 text-white border-white/30',
    gaugeColor: '#ffffff',
    gaugeTrack: 'rgba(255,255,255,0.28)',
    scaleRingClass: 'ring-2 ring-white ring-offset-1 ring-offset-red-700',
    statusBg: 'bg-red-100 border-red-300',
    headerBg: 'bg-gradient-to-br from-red-50 via-white to-rose-50/80',
    textClass: 'text-red-900',
    fieldCore: '#dc2626',
    fieldMid: '#f87171',
    fieldEdge: '#fef2f2',
  },
];

function stepFromWbgt(wbgtC: number): number {
  if (wbgtC >= 32) return 6;
  if (wbgtC >= 30) return 5;
  if (wbgtC >= 28) return 4;
  if (wbgtC >= 25) return 3;
  if (wbgtC >= 22) return 2;
  if (wbgtC >= 18) return 1;
  return 0;
}

function stepFromColdWindChill(windChillC: number): number {
  if (windChillC <= -48) return 6;
  if (windChillC <= -40) return 5;
  if (windChillC <= -28) return 4;
  if (windChillC <= -15) return 3;
  if (windChillC <= -7) return 2;
  if (windChillC <= 0) return 1;
  return 0;
}

export interface RiskCardSummary {
  title: string;
  subtitle: string;
  metricValue: number;
  metricLabel: string;
  gaugeNorm: number;
  tier: RiskColorTier;
  factorsSummary: string;
}

export interface DualRiskSummary {
  weatherRisk: RiskCardSummary;
  adjustedRisk: RiskCardSummary;
}

export function getDualRiskAssessment(
  observation: WeatherObservation,
  assessment: ThermalAssessment,
  params: WorkerParameters
): DualRiskSummary {
  const { wbgt, cold, regime } = assessment;

  if (regime === 'cold') {
    const rawWindChill = cold.windChillC;
    const rawStep = stepFromColdWindChill(rawWindChill);
    const rawNorm = Math.max(0, Math.min(1, (5 - rawWindChill) / 55));

    const effectiveWindChill = cold.effectiveWindChillC;
    const clothingOpt =
      CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
    const clothingColdOffset = clothingOpt.coldAddC;
    const extraPpeColdOffset = params.extraPpe.reduce((sum, id) => {
      const item = EXTRA_PPE_OPTIONS.find((p) => p.id === id);
      return sum + (item?.coldAddC ?? 0);
    }, 0);

    const workloadColdOffset =
      params.workload === 'light'
        ? -3.0
        : params.workload === 'heavy'
          ? params.wetSkinOrClothing
            ? 0
            : 1.5
          : params.workload === 'very_heavy'
            ? params.wetSkinOrClothing
              ? 0
              : 2.5
            : 0;
    const acclimatizedColdOffset = params.acclimatized ? 0 : -3.0;
    const adjustedWindChill =
      effectiveWindChill +
      clothingColdOffset +
      extraPpeColdOffset +
      workloadColdOffset +
      acclimatizedColdOffset;

    const adjustedStep = stepFromColdWindChill(adjustedWindChill);
    const adjNorm = Math.max(0, Math.min(1, (5 - adjustedWindChill) / 55));

    const coldFactors: string[] = [];
    if (clothingColdOffset !== 0) {
      const sign = clothingColdOffset > 0 ? '+' : '';
      coldFactors.push(`${clothingOpt.shortLabel} (${sign}${clothingColdOffset.toFixed(1)} °C)`);
    }
    if (extraPpeColdOffset !== 0) {
      coldFactors.push(`Extra PPE (+${extraPpeColdOffset.toFixed(1)} °C)`);
    }
    if (params.wetSkinOrClothing) coldFactors.push('Wet clothes (-10 °C)');
    if (params.workload === 'light') {
      coldFactors.push('Light work (-3.0 °C less body heat)');
    } else if (params.workload === 'heavy') {
      coldFactors.push(
        params.wetSkinOrClothing
          ? 'Hard labor (watch sweat chill)'
          : 'Hard labor (+1.5 °C body heat)'
      );
    } else if (params.workload === 'very_heavy') {
      coldFactors.push(
        params.wetSkinOrClothing
          ? 'All-out labor (watch sweat chill)'
          : 'All-out labor (+2.5 °C body heat)'
      );
    }
    if (!params.acclimatized) coldFactors.push('Not used to cold (-3.0 °C)');

    return {
      weatherRisk: {
        title: 'Weather Risk',
        subtitle: `Air ${observation.temperatureC.toFixed(1)} °C & wind only`,
        metricValue: rawWindChill,
        metricLabel: 'Outdoor Wind Chill (°C)',
        gaugeNorm: rawNorm,
        tier: RISK_TIERS[rawStep],
        factorsSummary:
          'Baseline outdoor conditions before clothing, extra PPE, work pace, wetness, or acclimatization.',
      },
      adjustedRisk: {
        title: 'Adjusted Risk',
        subtitle: 'Weather + gear, pace, acclimatization & wetness',
        metricValue: adjustedWindChill,
        metricLabel: 'Adjusted Wind Chill Risk (°C)',
        gaugeNorm: adjNorm,
        tier: RISK_TIERS[adjustedStep],
        factorsSummary:
          coldFactors.length > 0
            ? coldFactors.join(' · ')
            : 'Matches baseline weather (standard clothes, steady pace, dry, acclimatized).',
      },
    };
  }

  // Heat / Warm / Neutral WBGT assessment
  const weatherWbgt = wbgt.selectedWbgtC;
  const weatherStep = stepFromWbgt(weatherWbgt);
  const weatherNorm = Math.max(0, Math.min(1, (weatherWbgt - 4) / 32));

  // Adjusted Risk combines Effective WBGT (weather + clothing + extra PPE)
  // plus workload pace & acclimatization strain offsets aligned with ACGIH TLV/AL
  const workloadStrainOffset =
    params.workload === 'light'
      ? -2.0
      : params.workload === 'heavy'
        ? 2.0
        : params.workload === 'very_heavy'
          ? 3.5
          : 0;
  const acclimatizationStrainOffset = params.acclimatized ? 0 : 3.0;
  const adjustedEquivalentWbgt =
    wbgt.effectiveWbgtC + workloadStrainOffset + acclimatizationStrainOffset;

  let adjustedStep = stepFromWbgt(adjustedEquivalentWbgt);
  if (assessment.acgih.impermeableWarning) {
    adjustedStep = 6;
  }

  const adjustedNorm = Math.max(
    0,
    Math.min(1, (adjustedEquivalentWbgt - 4) / 32)
  );

  const heatFactors: string[] = [];
  if (wbgt.clothingAdjustmentC !== 0) {
    const sign = wbgt.clothingAdjustmentC > 0 ? '+' : '';
    heatFactors.push(`Clothing/PPE ${sign}${wbgt.clothingAdjustmentC.toFixed(1)} °C`);
  }
  if (params.workload !== 'moderate') {
    heatFactors.push(
      params.workload === 'light'
        ? 'Light work (-2.0 °C)'
        : params.workload === 'heavy'
          ? 'Hard labor (+2.0 °C)'
          : 'All-out labor (+3.5 °C)'
    );
  }
  if (!params.acclimatized) {
    heatFactors.push('Not acclimatized (+3.0 °C)');
  }

  return {
    weatherRisk: {
      title: 'Weather Risk',
      subtitle: 'Sun, temp, humidity & wind only',
      metricValue: weatherWbgt,
      metricLabel: 'Base Weather WBGT Est. (°C)',
      gaugeNorm: weatherNorm,
      tier: RISK_TIERS[weatherStep],
      factorsSummary: 'Baseline outdoor weather with standard shirt & pants.',
    },
    adjustedRisk: {
      title: 'Adjusted Risk',
      subtitle: 'Weather + gear, pace & acclimatization',
      metricValue: adjustedEquivalentWbgt,
      metricLabel: 'Heat Stress WBGT Estimation (°C)',
      gaugeNorm: adjustedNorm,
      tier: RISK_TIERS[adjustedStep],
      factorsSummary:
        heatFactors.length > 0
          ? heatFactors.join(' · ')
          : 'Matches baseline weather (standard clothes, steady pace, acclimatized).',
    },
  };
}

export interface AdjustedRecommendations {
  statusLabel: string;
  headline: string;
  subheadline: string;
  breakRule: string;
  breakDetail: string;
  careRule: string;
  careDetail: string;
  checkTitle: string;
  checkValue: string;
  checkDetail: string;
}

export function getAdjustedRecommendations(
  assessment: ThermalAssessment,
  params: WorkerParameters,
  dualRisk: DualRiskSummary
): AdjustedRecommendations {
  const { regime, humidex, acgih, cold } = assessment;
  const { adjustedRisk } = dualRisk;
  const step = adjustedRisk.tier.stepIndex;
  const level = adjustedRisk.tier.levelLabel;
  const metricStr = adjustedRisk.metricValue.toFixed(1);

  if (regime === 'cold') {
    const checkDetail = `Adjusted wind chill ${metricStr} °C — ${adjustedRisk.factorsSummary}`;

    if (step >= 6 || cold.ceaseNonEmergencyWork) {
      return {
        statusLabel: 'Extreme Cold Danger',
        headline: 'Extreme Cold Danger — Stop Outdoor Work',
        subheadline:
          'Adjusted wind chill puts exposed skin at immediate risk. Only emergency tasks with full protection should continue.',
        breakRule: 'Pause non-emergency outdoor work',
        breakDetail: 'Wait in a heated shelter until air temperature rises or wind drops.',
        careRule: 'Cover every inch of skin + buddy watch',
        careDetail: 'Emergency crews must wear windproof face/hand gear, 3 dry layers, and warm fluids.',
        checkTitle: 'Frostbite & Cold Check',
        checkValue: 'Frostbite in < 5 min · Extreme',
        checkDetail,
      };
    }

    if (step === 5) {
      const workMin =
        cold.maxContinuousWorkMin && cold.maxContinuousWorkMin < 240
          ? Math.min(cold.maxContinuousWorkMin, 30)
          : 30;
      return {
        statusLabel: 'Very High Cold Hazard',
        headline: 'Very High Cold Risk — Short Work Periods Only',
        subheadline:
          'Adjusted risk is Very High. Take frequent 10-minute warm-up breaks inside a heated shelter and check coworkers.',
        breakRule: `Work max ${workMin} min · Warm up 10 min`,
        breakDetail: 'Take at least 5 warm-up breaks (10 min each) in a heated shelter per 4-hour shift.',
        careRule: 'Heated shelter & full face/hand cover',
        careDetail: 'Wear 3 dry layers, insulated mitts, and face protection; change damp clothes right away.',
        checkTitle: 'Frostbite & Cold Check',
        checkValue: 'Frostbite in 5–10 min · Very High',
        checkDetail,
      };
    }

    if (step === 4) {
      const workMin =
        cold.maxContinuousWorkMin && cold.maxContinuousWorkMin < 240
          ? cold.maxContinuousWorkMin
          : 45;
      return {
        statusLabel: 'High Cold Caution',
        headline: 'High Cold Risk — Scheduled Warm-Up Breaks',
        subheadline:
          'Adjusted wind chill requires timed warm-up breaks in a heated shelter and buddy checks for frostbite.',
        breakRule: `Work max ${workMin} min · Warm up 10 min`,
        breakDetail: 'Step into a heated shelter on schedule and inspect fingers, ears, and face.',
        careRule: 'Heated shelter & 3 dry layers',
        careDetail: 'Pace work to avoid heavy sweating; replace wet socks, gloves, or base layers immediately.',
        checkTitle: 'Frostbite & Cold Check',
        checkValue: 'Frostbite in 10–30 min · High',
        checkDetail,
      };
    }

    if (step === 3) {
      return {
        statusLabel: 'Cold Caution',
        headline: 'Cold Caution — Heated Shelter & Dry Layers Required',
        subheadline:
          'Adjusted risk is in the Caution band. Keep a heated shelter nearby and warm up before numbness starts.',
        breakRule:
          cold.maxContinuousWorkMin && cold.maxContinuousWorkMin < 240
            ? `Work max ${cold.maxContinuousWorkMin} min · Warm up 10 min`
            : 'Take regular warm-up breaks',
        breakDetail: 'Warm up inside a heated cabin, tent, or vehicle every hour or if chilled.',
        careRule: 'Heated shelter nearby + 3 dry layers',
        careDetail: 'Wear windproof outer gear, warm gloves, and swap damp clothing right away.',
        checkTitle: 'Frostbite & Cold Check',
        checkValue: 'Frostnip risk on long exposure · Caution',
        checkDetail,
      };
    }

    if (step === 2) {
      return {
        statusLabel: 'Cold Watch',
        headline: 'Cold Watch — Heated Shelter Standby',
        subheadline:
          'Adjusted cold stress reaches the Watch band. Keep a warm break area accessible and stay dry.',
        breakRule: 'Normal breaks in a heated spot',
        breakDetail: 'Step into a warm area on breaks and watch for cold hands or feet.',
        careRule: 'Dry layered gear & warm drinks',
        careDetail: 'Avoid sweating out your base layer; drink warm water every 30–45 minutes.',
        checkTitle: 'Frostbite & Cold Check',
        checkValue: 'Protect hands & face · Watch',
        checkDetail,
      };
    }

    return {
      statusLabel: step === 1 ? 'Chilly Weather' : 'Safe Working Weather',
      headline:
        step === 1
          ? 'Chilly Weather — Dress in Dry Layers'
          : 'Safe Working Conditions',
      subheadline:
        step === 1
          ? 'Mild cold risk based on your job & gear. Keep outer gear windproof and dry.'
          : 'Adjusted cold risk is low. Take normal breaks and keep dry spare gloves handy.',
      breakRule: 'Normal work & breaks',
      breakDetail: 'Take standard breaks and step inside if your fingers or toes start getting numb.',
      careRule: 'Dry layers & windproof outer shell',
      careDetail: 'Swap wet clothes right away and drink water every 30–45 minutes.',
      checkTitle: 'Frostbite & Cold Check',
      checkValue: `Low frostbite risk · ${level}`,
      checkDetail,
    };
  }

  // Warm / Neutral / Heat regime — align all 3 tiles directly with Adjusted Risk tier
  const checkDetail = `Humidex ${humidex.adjustedHumidex.toFixed(0)} — ${adjustedRisk.factorsSummary}`;

  if (step >= 6 || acgih.impermeableWarning) {
    return {
      statusLabel: 'Extreme Heat Danger',
      headline: acgih.impermeableWarning
        ? 'Extreme Heat in Sealed Suit — Special Supervision Needed'
        : 'Extreme Heat Danger — Stop Heavy Outdoor Work',
      subheadline: acgih.impermeableWarning
        ? 'Sealed suits block sweat cooling. Standard breaks are not enough without active cooling and health monitoring.'
        : 'Adjusted risk is Extreme. Reschedule non-essential tasks to cooler hours or stop unmonitored work.',
      breakRule: 'Stop unmonitored work',
      breakDetail: 'Only urgent tasks should continue, with active cooling, shade/A/C, and constant supervision.',
      careRule: '1 cup (250 mL) cool water every 15 min',
      careDetail: 'Use cooling vests, cold water/mist, shade or A/C recovery, and avoid caffeine or alcohol.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · Extreme`,
      checkDetail,
    };
  }

  if (step === 5) {
    return {
      statusLabel: 'Very High Heat Danger',
      headline: 'Very High Heat Risk — Short Work Bursts Only',
      subheadline:
        'Your job, gear, and weather push adjusted heat risk to Very High. Most of each hour must be spent cooling down.',
      breakRule: 'Work 15 min · Rest 45 min / hr',
      breakDetail: 'Take 45 minutes of rest in shade or A/C every hour to keep core temp safe.',
      careRule: '1 cup (250 mL) cool water every 15 min',
      careDetail: 'Drink cool water (10–15 °C) every 15 min with electrolytes; remove extra PPE on breaks.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · Very High`,
      checkDetail,
    };
  }

  if (step === 4) {
    return {
      statusLabel: 'High Heat Caution',
      headline: 'High Heat Risk — Half-Hour Work / Rest',
      subheadline:
        'Your adjusted risk is High. Cut continuous physical work in half and check on coworkers often.',
      breakRule: 'Work 30 min · Rest 30 min / hr',
      breakDetail: 'Split each hour evenly: 30 min working, 30 min cooling down in shade or A/C.',
      careRule: '1 cup (250 mL) cool water every 15–20 min',
      careDetail: 'Drink cool water before feeling thirsty, avoid caffeine, and take off extra PPE on breaks.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · High`,
      checkDetail,
    };
  }

  if (step === 3) {
    return {
      statusLabel: 'Heat Caution',
      headline: 'Heat Caution — Scheduled Hourly Shade Breaks',
      subheadline:
        'Your adjusted risk reaches Caution. Take scheduled shaded cooldown breaks every hour.',
      breakRule: 'Work 45 min · Rest 15 min / hr',
      breakDetail: 'Take a 15-minute cooldown break in shade or A/C every hour.',
      careRule: '1 cup (250 mL) cool water every 20 min',
      careDetail: 'Keep cool drinking water (10–15 °C) right beside your work area.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · Caution`,
      checkDetail,
    };
  }

  if (step === 2) {
    return {
      statusLabel: 'Heat Watch',
      headline: 'Heat Watch — Extra Water & Shade Check-Ins',
      subheadline: params.acclimatized
        ? 'Adjusted risk is in the Watch band. Drink extra cool water and pace heavy tasks.'
        : 'You are not yet acclimatized (7–14 days). Start with a lighter pace and take extra shade breaks.',
      breakRule: params.acclimatized
        ? 'Pace work + 10 min shade break / hr'
        : 'Lighter ramp-up + 10–15 min shade / hr',
      breakDetail: params.acclimatized
        ? 'Slow down heavy effort and step into shade if you feel overheated.'
        : 'ESDC 7–14 day ramp-up: limit peak exertion and take extra shaded rest.',
      careRule: '1 cup (250 mL) cool water every 20–30 min',
      careDetail: 'Drink cool water before feeling thirsty and avoid caffeine or alcohol.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · Watch`,
      checkDetail,
    };
  }

  if (step === 1) {
    return {
      statusLabel: 'Mild Warmth',
      headline: 'Mild Heat Load — Stay Hydrated',
      subheadline:
        'Adjusted risk is Mild for your pace and gear. Keep water nearby and watch if the sun strengthens.',
      breakRule: 'Normal breaks + pace heavy tasks',
      breakDetail: 'Take normal shift breaks and step into shade if working hard in direct sun.',
      careRule: '1 cup (250 mL) water every 30 min',
      careDetail: 'Keep drinking water handy, especially during steady or hard labor.',
      checkTitle: 'Adjusted Risk Check',
      checkValue: `Adjusted ${metricStr} °C · Mild`,
      checkDetail,
    };
  }

  return {
    statusLabel: 'Safe Working Weather',
    headline: 'Safe Working Conditions',
    subheadline:
      'Adjusted risk is Low for your current pace and gear. Take normal breaks and keep water handy.',
    breakRule: 'Normal work & breaks',
    breakDetail: 'No extra weather rest breaks are needed right now.',
    careRule: 'Drink water every 30–45 min',
    careDetail: 'Keep drinking water nearby even in comfortable air—physical work still causes fluid loss.',
    checkTitle: 'Adjusted Risk Check',
    checkValue: `Adjusted ${metricStr} °C · Low`,
    checkDetail,
  };
}
