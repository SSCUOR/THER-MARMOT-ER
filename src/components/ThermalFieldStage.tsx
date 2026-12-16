import { useState } from 'react';
import {
  AlertTriangle,
  Clock,
  CloudSun,
  Download,
  Droplets,
  Flame,
  Moon,
  ShieldCheck,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { downloadThermalSummaryPdf } from '../lib/pdfSummary';
import {
  getAdjustedRecommendations,
  getDualRiskAssessment,
  RiskCardSummary,
  SCALE_SEGMENTS,
} from '../lib/riskScale';
import { HydrationReminder } from './HydrationReminder';
import {
  GeoLocationInfo,
  ThermalAssessment,
  WeatherObservation,
  WorkerParameters,
} from '../types/thermal';

interface ThermalFieldStageProps {
  location: GeoLocationInfo;
  observation: WeatherObservation;
  assessment: ThermalAssessment;
  params: WorkerParameters;
}

function getCompassDirection(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return dirs[idx];
}

function RiskScaleGaugeCard({ card }: { card: RiskCardSummary }) {
  const arcRadius = 52;
  const arcCircumference = Math.PI * arcRadius;
  const arcDashOffset = arcCircumference * (1 - card.gaugeNorm);
  const { tier } = card;

  return (
    <div
      className={`border rounded-xl p-4 flex flex-col justify-between transition-colors duration-300 ${tier.cardClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className={`text-xs font-bold uppercase tracking-wide ${tier.titleClass}`}>
            {card.title}
          </div>
          <div className={`text-[11px] font-medium mt-0.5 ${tier.subTextClass}`}>
            {card.subtitle}
          </div>
        </div>
        <span className={`text-xs font-bold uppercase tracking-wide shrink-0 ${tier.titleClass}`}>
          {tier.levelLabel}
        </span>
      </div>

      <div className="flex flex-col items-center my-2">
        <svg
          viewBox="0 0 132 76"
          className="w-36 h-20 overflow-visible"
          role="img"
          aria-label={`${card.title} ${tier.levelLabel}, ${card.metricValue.toFixed(1)} degrees Celsius`}
        >
          <path
            d="M 14 64 A 52 52 0 0 1 118 64"
            fill="none"
            stroke={tier.gaugeTrack}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 14 64 A 52 52 0 0 1 118 64"
            fill="none"
            stroke={tier.gaugeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={arcCircumference}
            strokeDashoffset={arcDashOffset}
            className="transition-all duration-300 ease-out"
          />
          <text
            x="66"
            y="57"
            textAnchor="middle"
            className={`font-mono text-[22px] font-bold ${tier.valueClass}`}
          >
            {card.metricValue.toFixed(1)}°
          </text>
        </svg>
        <div className={`text-[11px] font-semibold text-center -mt-1 ${tier.subTextClass}`}>
          {card.metricLabel}
        </div>
      </div>

      {/* 7-Step Green-to-Red Severity Scale Bar */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-7 gap-1" aria-hidden="true">
          {SCALE_SEGMENTS.map((segColor, idx) => (
            <span
              key={segColor}
              className={`h-1.5 rounded-full transition-all ${segColor} ${
                idx === tier.stepIndex
                  ? `${tier.scaleRingClass} opacity-100`
                  : 'opacity-45'
              }`}
            />
          ))}
        </div>
        <div className={`flex items-center justify-between text-[10px] font-medium ${tier.subTextClass}`}>
          <span>Low</span>
          <span>Extreme</span>
        </div>
        <p className={`text-[11px] leading-snug pt-1 border-t border-current/15 ${tier.subTextClass}`}>
          {card.factorsSummary}
        </p>
      </div>
    </div>
  );
}

export function ThermalFieldStage({
  location,
  observation,
  assessment,
  params,
}: ThermalFieldStageProps) {
  const [probeOffset, setProbeOffset] = useState<{ dx: number; dy: number } | null>(null);

  const fmtTemp = (c: number, decimals = 1) => c.toFixed(decimals);
  const fmtWind = (kmh: number) => kmh.toFixed(0);

  const effectiveWindKmh = params.windOverrideKmh ?? observation.windSpeedKmh;
  const { wbgt, humidex, acgih, cold, regime } = assessment;

  const dualRisk = getDualRiskAssessment(observation, assessment, params);
  const { weatherRisk, adjustedRisk } = dualRisk;
  const adjustedRecs = getAdjustedRecommendations(assessment, params, dualRisk);
  const riskScale = adjustedRisk.tier;

  const statusGlyph =
    riskScale.stepIndex >= 6
      ? '✖'
      : riskScale.stepIndex >= 2
        ? '▲'
        : '●';

  const theme = {
    glyph: statusGlyph,
    label: adjustedRecs.statusLabel,
    textClass: riskScale.textClass,
    headerBg: riskScale.headerBg,
    statusBg: riskScale.statusBg,
    fieldCore: riskScale.fieldCore,
    fieldMid: riskScale.fieldMid,
    fieldEdge: riskScale.fieldEdge,
  };

  const sunDescription = !observation.isDay
    ? 'Nighttime'
    : observation.shortwaveRadiationWm2 >= 550
      ? 'Strong direct sun'
      : observation.shortwaveRadiationWm2 >= 200
        ? 'Partly sunny'
        : 'Cloudy / low sun';

  const SunIcon = !observation.isDay
    ? Moon
    : observation.shortwaveRadiationWm2 >= 550
      ? Sun
      : CloudSun;

  const windFromCardinal = getCompassDirection(observation.windDirectionDeg);

  return (
    <div className="flex-1 min-w-0 space-y-6">
      {/* Main Hero Verdict & Atmospheric Gauge Card */}
      <div className="bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
        <div
          className={`px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${theme.statusBg}`}
        >
          <div className={`text-sm font-semibold flex items-center gap-2 ${theme.textClass}`}>
            <span aria-hidden="true">{theme.glyph}</span>
            <span>{theme.label}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 hidden sm:inline">
              Working Outside · {location.name}
            </span>
            <button
              type="button"
              onClick={() =>
                downloadThermalSummaryPdf(location, observation, assessment, params)
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-700" aria-hidden="true" />
              <span>Download Summary</span>
            </button>
          </div>
        </div>

        {/* Hero Split: Headline + Dual Weather vs Adjusted Risk Cards */}
        <div className={`p-6 border-b border-slate-200/80 space-y-5 ${theme.headerBg}`}>
          <div className="space-y-2 max-w-3xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance leading-tight">
              {adjustedRecs.headline}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {adjustedRecs.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RiskScaleGaugeCard card={weatherRisk} />
            <RiskScaleGaugeCard card={adjustedRisk} />
          </div>

          {/* 3 Clear Worker Action Tiles Aligned with Adjusted Risk */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white/95 border border-slate-200/90 rounded-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Clock className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                <span>Break Schedule</span>
              </div>
              <div className="text-base font-bold text-slate-900 mt-2">
                {adjustedRecs.breakRule}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {adjustedRecs.breakDetail}
              </p>
            </div>

            <div className="p-4 bg-white/95 border border-slate-200/90 rounded-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                {regime === 'cold' ? (
                  <Flame className="w-4 h-4 text-sky-600" aria-hidden="true" />
                ) : (
                  <Droplets className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                )}
                <span>{regime === 'cold' ? 'Warmth & Gear' : 'Water & Cooling'}</span>
              </div>
              <div className="text-base font-bold text-slate-900 mt-2">
                {adjustedRecs.careRule}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {adjustedRecs.careDetail}
              </p>
            </div>

            <div className="p-4 bg-white/95 border border-slate-200/90 rounded-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>{adjustedRecs.checkTitle}</span>
              </div>
              <div className="text-base font-bold text-slate-900 mt-2">
                {adjustedRecs.checkValue}
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {adjustedRecs.checkDetail}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Live Weather Strip with Icons */}
        <div className="px-6 py-4 bg-slate-50/70 grid grid-cols-2 sm:grid-cols-4 gap-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <Thermometer className="w-4 h-4 text-slate-700" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-slate-500">Air Temp</div>
              <div className="text-sm font-mono font-semibold text-slate-900">
                {fmtTemp(observation.temperatureC)} °C
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <Droplets className="w-4 h-4 text-cyan-700" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-slate-500">Humidity</div>
              <div className="text-sm font-mono font-semibold text-slate-900">
                {Math.round(observation.relativeHumidity)}%
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <Wind className="w-4 h-4 text-slate-700" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-slate-500">Wind ({windFromCardinal})</div>
              <div className="text-sm font-mono font-semibold text-slate-900">
                {fmtWind(effectiveWindKmh)} km/h
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <SunIcon className="w-4 h-4 text-amber-500" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[11px] text-slate-500">Sunlight</div>
              <div className="text-sm font-semibold text-slate-900">{sunDescription}</div>
            </div>
          </div>
        </div>
      </div>

      {/* What To Do + Compass Wind & Thermal Sector */}
      <div id="controls" className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-stretch">
        <div className="xl:col-span-3 bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">
              What to do on the job right now
            </h2>
            <ol className="space-y-3 text-sm text-slate-700">
              {assessment.workerSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[11px] font-semibold inline-flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="p-4 bg-amber-50/75 border border-amber-200 rounded-xl flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-amber-950">
                Warning signs — never ignore how you feel
              </div>
              <p className="text-xs text-amber-900/90 mt-1 leading-relaxed">
                {assessment.workerSymptomWarning}
              </p>
            </div>
          </div>
        </div>

        {/* Local Wind Compass & Thermal Halo Map */}
        <div className="xl:col-span-2 bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Job Site Wind & Comfort</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Wind blowing from {windFromCardinal} at {fmtWind(effectiveWindKmh)} km/h
              </p>
            </div>
          </div>

          <div className="relative border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
            <svg
              viewBox="0 0 360 220"
              className="w-full h-auto block cursor-crosshair select-none"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
                setProbeOffset({ dx: nx, dy: ny });
              }}
              onMouseLeave={() => setProbeOffset(null)}
              role="img"
              aria-label="Job site compass and wind direction map"
            >
              <defs>
                <radialGradient id="workerFieldGrad" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor={theme.fieldCore} stopOpacity="0.28" />
                  <stop offset="55%" stopColor={theme.fieldMid} stopOpacity="0.16" />
                  <stop offset="100%" stopColor={theme.fieldEdge} stopOpacity="0.04" />
                </radialGradient>
              </defs>

              <rect width="360" height="220" fill="#f8fafc" />
              <rect width="360" height="220" fill="url(#workerFieldGrad)" />

              {/* Subtle grid */}
              {[90, 180, 270].map((x) => (
                <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={220} stroke="#cbd5e1" strokeWidth="0.6" strokeDasharray="3 3" />
              ))}
              {[55, 110, 165].map((y) => (
                <line key={`hy-${y}`} x1={0} y1={y} x2={360} y2={y} stroke="#cbd5e1" strokeWidth="0.6" strokeDasharray="3 3" />
              ))}

              {/* Compass Rings */}
              <circle cx="180" cy="110" r="42" fill="none" stroke={theme.fieldCore} strokeOpacity="0.28" strokeWidth="1" />
              <circle cx="180" cy="110" r="78" fill="none" stroke={theme.fieldCore} strokeOpacity="0.18" strokeWidth="1" />

              {/* Cardinal Labels */}
              <text x="180" y="22" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">N</text>
              <text x="180" y="206" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">S</text>
              <text x="86" y="113" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">W</text>
              <text x="274" y="113" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">E</text>

              {/* Wind Flow Arrows */}
              {[58, 118, 180, 242, 302].map((gx) =>
                [48, 110, 172].map((gy) => {
                  const flowAngle = observation.windDirectionDeg + 180;
                  return (
                    <g
                      key={`w-${gx}-${gy}`}
                      transform={`translate(${gx} ${gy}) rotate(${flowAngle})`}
                      opacity={0.48}
                    >
                      <line x1="0" y1="8" x2="0" y2="-8" stroke="#334155" strokeWidth="1.3" strokeLinecap="round" />
                      <polyline points="-3,-3 0,-8 3,-3" fill="none" stroke="#334155" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  );
                })
              )}

              {/* Center Pin */}
              <circle cx="180" cy="110" r="10" fill={theme.fieldCore} fillOpacity="0.16" />
              <circle cx="180" cy="110" r="5" fill={theme.fieldCore} stroke="#ffffff" strokeWidth="2" />

              <text x="12" y="18" className="fill-slate-700 text-[10px] font-medium">
                {location.name}
              </text>
              <text x="348" y="208" textAnchor="end" className="fill-slate-600 text-[10px] font-mono">
                {regime === 'cold'
                  ? `Adjusted ${fmtTemp(adjustedRisk.metricValue)} °C`
                  : `WBGT ${fmtTemp(wbgt.effectiveWbgtC)} °C`}
              </text>

              {probeOffset && (
                <circle
                  cx={((probeOffset.dx + 1) / 2) * 360}
                  cy={((probeOffset.dy + 1) / 2) * 220}
                  r="4"
                  fill="none"
                  stroke="#0e7490"
                  strokeWidth="1.3"
                />
              )}
            </svg>
          </div>
        </div>
      </div>

      <HydrationReminder
        temperatureC={observation.temperatureC}
        effectiveWbgtC={regime === 'cold' ? wbgt.effectiveWbgtC : adjustedRisk.metricValue}
        adjustedHumidex={humidex.adjustedHumidex}
        workload={params.workload}
        regime={regime}
      />
    </div>
  );
}
