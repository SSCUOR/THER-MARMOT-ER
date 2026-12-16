import { jsPDF } from 'jspdf';
import { getAdjustedRecommendations, getDualRiskAssessment } from './riskScale';
import { CLOTHING_OPTIONS, EXTRA_PPE_OPTIONS, WORKLOAD_OPTIONS } from './thermalPhysics';
import {
  GeoLocationInfo,
  ThermalAssessment,
  WeatherObservation,
  WorkerParameters,
} from '../types/thermal';

function sanitizePdfText(text: string): string {
  return text
    .replace(/[—–]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/×/g, 'x')
    .replace(/·/g, '|');
}

export function downloadThermalSummaryPdf(
  location: GeoLocationInfo,
  observation: WeatherObservation,
  assessment: ThermalAssessment,
  params: WorkerParameters
): void {
  const doc = new jsPDF({ unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 262) {
      doc.addPage();
      y = 18;
    }
  };

  const addHeading = (title: string) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(title), margin, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
  };

  const addLine = (label: string, value: string) => {
    ensureSpace(7);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(sanitizePdfText(`${label}:`), margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    const wrapped = doc.splitTextToSize(sanitizePdfText(value), maxWidth - 46);
    doc.text(wrapped, margin + 46, y);
    y += wrapped.length * 4.5 + 1.5;
  };

  const addParagraph = (text: string, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const lines = doc.splitTextToSize(sanitizePdfText(text), maxWidth);
    ensureSpace(lines.length * 4.5 + 2);
    doc.text(lines, margin, y);
    y += lines.length * 4.5 + 2;
  };

  // Document Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text('Outdoor Work Weather & Safety Summary', margin, y);
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const place = [location.name, location.region, location.country].filter(Boolean).join(', ');
  const coords = `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`;
  const nowStr = new Date().toLocaleString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
  doc.text(sanitizePdfText(`Location: ${place} (${coords})`), margin, y);
  y += 4.5;
  doc.text(
    sanitizePdfText(`Report Generated: ${nowStr}   |   Weather Observation: ${observation.timestamp}`),
    margin,
    y
  );
  y += 8;

  // Section 1: Verdict & Work-Rest Cycles
  const dualRisk = getDualRiskAssessment(observation, assessment, params);
  const { weatherRisk, adjustedRisk } = dualRisk;
  const adjustedRecs = getAdjustedRecommendations(assessment, params, dualRisk);
  addHeading('1. Safety Verdict & Recommended Work-Rest Schedule');
  addParagraph(adjustedRecs.headline, true);
  addParagraph(adjustedRecs.subheadline);
  addLine(
    'Weather Risk (Baseline)',
    `${weatherRisk.tier.levelLabel} (${weatherRisk.metricValue.toFixed(1)} °C - ${weatherRisk.subtitle})`
  );
  addLine(
    'Adjusted Risk (Job & Gear)',
    `${adjustedRisk.tier.levelLabel} (${adjustedRisk.metricValue.toFixed(1)} °C - ${adjustedRisk.factorsSummary})`
  );
  addLine('Break Schedule', `${adjustedRecs.breakRule} - ${adjustedRecs.breakDetail}`);
  if (assessment.regime === 'cold') {
    addLine('OHCOW / ACGIH Cold Rule', assessment.cold.workWarmupSchedule);
    addLine('Frostbite Risk Time', assessment.cold.frostbiteTimeLabel);
    addLine(
      'Heated Shelter',
      assessment.cold.warmingShelterRequired ? 'Mandatory (<= -7 °C threshold)' : 'Recommended on standby'
    );
  } else {
    addLine(
      'ACGIH WBGT Cycle',
      `${assessment.acgih.recommendedWorkAllocation} work (${assessment.acgih.recommendedScheduleLabel})`
    );
    addLine('OHCOW Humidex Rule', assessment.humidex.workRestSummary);
  }
  addLine('Water / Care Rule', `${adjustedRecs.careRule} - ${adjustedRecs.careDetail}`);
  y += 3;

  // Section 2: Current Outdoor Conditions
  addHeading('2. Current Weather & Thermal Stress Readings');
  const effectiveWind = params.windOverrideKmh ?? observation.windSpeedKmh;
  addLine('Air Temperature', `${observation.temperatureC.toFixed(1)} °C`);
  addLine('Relative Humidity', `${Math.round(observation.relativeHumidity)}%`);
  addLine('Wind Speed', `${effectiveWind.toFixed(1)} km/h (Dir ${Math.round(observation.windDirectionDeg)}°)`);
  addLine('Solar Irradiance', `${Math.round(observation.shortwaveRadiationWm2)} W/m2`);
  addLine(
    'Estimated Outdoor WBGT',
    `${assessment.wbgt.outdoorWbgtC.toFixed(1)} °C (Effective with gear: ${assessment.wbgt.effectiveWbgtC.toFixed(1)} °C)`
  );
  addLine(
    'Adjusted Humidex',
    `${assessment.humidex.adjustedHumidex.toFixed(1)} (Base: ${assessment.humidex.baseHumidex.toFixed(1)})`
  );
  if (assessment.cold.applicable) {
    addLine('Wind Chill Index', `${assessment.cold.effectiveWindChillC.toFixed(1)} °C`);
  }
  y += 3;

  // Section 3: Worker Job & PPE Profile
  addHeading('3. Worker Activity & PPE Profile');
  const workloadLabel =
    WORKLOAD_OPTIONS.find((w) => w.id === params.workload)?.workerLabel ?? params.workload;
  const clothingLabel =
    CLOTHING_OPTIONS.find((c) => c.id === params.clothing)?.workerLabel ?? params.clothing;
  const extraPpeLabels =
    params.extraPpe.length > 0
      ? params.extraPpe
          .map((id) => EXTRA_PPE_OPTIONS.find((p) => p.id === id)?.label ?? id)
          .join(', ')
      : 'None';

  addLine('Work Pace', workloadLabel);
  addLine('Used to Weather', params.acclimatized ? 'Yes (Acclimatized, 7-14+ days)' : 'No (Unacclimatized - gradual ramp-up)');
  addLine('Base Clothing', clothingLabel);
  addLine('Extra PPE Worn', extraPpeLabels);
  addLine('Wet Skin / Clothes', params.wetSkinOrClothing ? 'Yes (-10 °C cold penalty applied)' : 'No');
  y += 3;

  // Section 4: Action Checklist & Symptoms
  addHeading('4. Required Field Controls & Warning Signs');
  assessment.workerSteps.forEach((step, idx) => {
    addParagraph(`${idx + 1}. ${step}`);
  });
  y += 1;
  addParagraph(`Warning Signs: ${assessment.workerSymptomWarning}`, true);

  // Footer
  ensureSpace(12);
  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(
    sanitizePdfText(
      'Generated by THER-MARMOT-ER using Open-Meteo weather, ESDC Thermal Stress in the Work Place (Canada Labour Code Part II), OHCOW, and ACGIH guidelines.'
    ),
    margin,
    y
  );

  const safeCity = location.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const datePart = observation.timestamp.slice(0, 10) || 'today';
  doc.save(`weather-safety-summary-${safeCity}-${datePart}.pdf`);
}
