import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { CLOTHING_OPTIONS, EXTRA_PPE_OPTIONS, WORKLOAD_OPTIONS } from '../lib/thermalPhysics';
import { ExtraPpeId, WeatherObservation, WorkerParameters } from '../types/thermal';

interface ParameterSidebarProps {
  params: WorkerParameters;
  observation: WeatherObservation | null;
  onChange: (next: WorkerParameters) => void;
  onReset: () => void;
}

export function ParameterSidebar({
  params,
  observation,
  onChange,
  onReset,
}: ParameterSidebarProps) {
  const [showSiteOverrides, setShowSiteOverrides] = useState(false);

  const liveWindKmh = observation?.windSpeedKmh ?? 10;
  const activeWindKmh = params.windOverrideKmh ?? liveWindKmh;
  const displayWind = `${activeWindKmh.toFixed(0)} km/h`;

  const liveSolarPct = observation?.isDay
    ? Math.min(100, Math.round(((observation?.shortwaveRadiationWm2 ?? 0) / 850) * 100))
    : 0;
  const activeSolarPct = params.solarOverridePct ?? liveSolarPct;

  const selectedClothing =
    CLOTHING_OPTIONS.find((c) => c.id === params.clothing) ?? CLOTHING_OPTIONS[1];
  const selectedWorkload =
    WORKLOAD_OPTIONS.find((w) => w.id === params.workload) ?? WORKLOAD_OPTIONS[1];
  const isColdConditions =
    observation !== null &&
    (observation.temperatureC <= 4 || (params.wetSkinOrClothing && observation.temperatureC <= 10));

  return (
    <aside className="w-full lg:w-[348px] shrink-0 bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] divide-y divide-slate-100 self-start">
      <div className="p-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Your Job & Gear</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tailor break rules to what you are doing
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Workload */}
      <div className="p-5 space-y-2.5">
        <span className="text-xs font-semibold text-slate-800 block">
          What is your level of work?
        </span>
        <div className="grid grid-cols-2 gap-2">
          {WORKLOAD_OPTIONS.map((opt) => {
            const active = params.workload === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...params, workload: opt.id })}
                className={`px-3 py-2.5 text-left rounded-lg border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#4b286d] text-white border-[#4b286d] shadow-xs'
                    : 'bg-slate-50/70 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="text-xs font-semibold whitespace-nowrap">{opt.workerLabel}</div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{selectedWorkload.examples}</p>
      </div>

      {/* Acclimatization */}
      <div className="p-5 space-y-2.5">
        <span className="text-xs font-semibold text-slate-800 block">
          Are you used to this weather?
        </span>
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg">
          <button
            type="button"
            onClick={() => onChange({ ...params, acclimatized: true })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
              params.acclimatized
                ? 'bg-[#4b286d] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Yes (7–14+ days)
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...params, acclimatized: false })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
              !params.acclimatized
                ? 'bg-[#4b286d] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            No / New here
          </button>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          Full acclimatization takes 7–14 days. Choose &ldquo;No&rdquo; on your first week in this weather, after 7+ days off, or during a sudden heat wave.
        </p>
      </div>

      {/* Clothing / Gear */}
      <div className="p-5 space-y-2.5">
        <label htmlFor="clothing-select" className="text-xs font-semibold text-slate-800 block">
          What are you wearing?
        </label>
        <select
          id="clothing-select"
          value={params.clothing}
          onChange={(e) =>
            onChange({
              ...params,
              clothing: e.target.value as WorkerParameters['clothing'],
            })
          }
          className="w-full px-3 py-2.5 text-xs font-medium bg-slate-50/70 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-cyan-600 focus:bg-white transition-colors"
        >
          {CLOTHING_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.workerLabel}
            </option>
          ))}
        </select>
        <p className="text-xs text-slate-500 leading-relaxed">
          {isColdConditions ? selectedClothing.workerColdHint : selectedClothing.workerHint}
        </p>
      </div>

      {/* Specific Extra PPE (Check all that apply) */}
      <div className="p-5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-800">
            Extra PPE worn on top
          </span>
          {params.extraPpe.length > 0 && (
            <button
              type="button"
              onClick={() => onChange({ ...params, extraPpe: [] })}
              className="text-[11px] font-medium text-cyan-700 hover:underline cursor-pointer"
            >
              Clear ({params.extraPpe.length})
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {EXTRA_PPE_OPTIONS.map((item) => {
            const checked = params.extraPpe.includes(item.id);
            const toggleItem = (id: ExtraPpeId) => {
              const next = checked
                ? params.extraPpe.filter((x) => x !== id)
                : [...params.extraPpe, id];
              onChange({ ...params, extraPpe: next });
            };
            return (
              <label
                key={item.id}
                className={`flex items-start gap-2.5 px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#4b286d]/5 border-[#4b286d]/40'
                    : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-cyan-700 focus:ring-cyan-600 cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-medium text-slate-800 block leading-snug">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-slate-500 block leading-snug mt-0.5">
                    {isColdConditions ? item.coldHint : item.hint}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Wet Skin/Clothing */}
      <div className="p-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={params.wetSkinOrClothing}
            onChange={(e) => onChange({ ...params, wetSkinOrClothing: e.target.checked })}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-600 cursor-pointer"
          />
          <div>
            <span className="text-xs font-semibold text-slate-800 block">
              My clothes or skin are wet
            </span>
            <span className="text-xs text-slate-500 leading-relaxed block mt-0.5">
              In cold weather, wet clothes or sweat make frostbite and chills happen much faster.
            </span>
          </div>
        </label>
      </div>

      {/* Optional Local Sun / Wind Tweaks */}
      <div className="p-5">
        <button
          type="button"
          onClick={() => setShowSiteOverrides((v) => !v)}
          className="w-full flex items-center justify-between text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          <span>Is your exact spot cloudier or windier?</span>
          {showSiteOverrides ? (
            <ChevronUp className="w-4 h-4 text-slate-400" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
          )}
        </button>

        {showSiteOverrides && (
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-800">Sunlight right here</span>
                <span className="text-xs font-mono text-slate-600">
                  {params.solarOverridePct === null
                    ? `Auto (${liveSolarPct}%)`
                    : `${activeSolarPct}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={activeSolarPct}
                aria-label="Sunlight exposure percentage"
                onChange={(e) =>
                  onChange({ ...params, solarOverridePct: Number(e.target.value) })
                }
                className="w-full accent-cyan-600 cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Overcast / low sun</span>
                {params.solarOverridePct !== null && (
                  <button
                    type="button"
                    onClick={() => onChange({ ...params, solarOverridePct: null })}
                    className="text-cyan-700 hover:underline cursor-pointer"
                  >
                    Use live weather
                  </button>
                )}
                <span>Bright sun</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-800">Wind right here</span>
                <span className="text-xs font-mono text-slate-600">
                  {params.windOverrideKmh === null ? `Auto (${displayWind})` : displayWind}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={1}
                value={Math.round(activeWindKmh)}
                aria-label="Local wind speed"
                onChange={(e) => onChange({ ...params, windOverrideKmh: Number(e.target.value) })}
                className="w-full accent-cyan-600 cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Blocked / calm</span>
                {params.windOverrideKmh !== null && (
                  <button
                    type="button"
                    onClick={() => onChange({ ...params, windOverrideKmh: null })}
                    className="text-cyan-700 hover:underline cursor-pointer"
                  >
                    Use live wind
                  </button>
                )}
                <span>Very windy</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
