import { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, Check, Droplets, Pause, Play, RotateCcw } from 'lucide-react';
import { StressRegime, WorkloadLevel } from '../types/thermal';

interface HydrationReminderProps {
  temperatureC: number;
  effectiveWbgtC: number;
  adjustedHumidex: number;
  workload: WorkloadLevel;
  regime: StressRegime;
}

interface HydrationPlan {
  intervalMinutes: number;
  cupMl: number;
  cupsPerHour: number;
  hourlyMl: number;
  drinkTempLabel: string;
  reason: string;
  electrolyteNote: string | null;
}

function computeHydrationPlan(
  temperatureC: number,
  effectiveWbgtC: number,
  adjustedHumidex: number,
  workload: WorkloadLevel,
  regime: StressRegime
): HydrationPlan {
  const cupMl = 250;

  if (regime === 'cold' || temperatureC < 15) {
    const intervalMinutes =
      workload === 'heavy' || workload === 'very_heavy' ? 30 : 45;
    const cupsPerHour = Number((60 / intervalMinutes).toFixed(1));
    return {
      intervalMinutes,
      cupMl,
      cupsPerHour,
      hourlyMl: Math.round(cupsPerHour * cupMl),
      drinkTempLabel: 'Warm or room-temp water',
      reason: `Cool air (${temperatureC.toFixed(1)} °C) with ${
        workload === 'very_heavy'
          ? 'all-out'
          : workload === 'heavy'
            ? 'hard'
            : workload === 'moderate'
              ? 'steady'
              : 'light'
      } work still causes fluid loss through breathing and sweat.`,
      electrolyteNote: null,
    };
  }

  // Heat / Warmth logic aligned with Canadian standard cup (250 mL every 20 min) & NIOSH (up to every 15 min)
  const isHighHeat =
    effectiveWbgtC >= 28 || adjustedHumidex >= 38 || temperatureC >= 32;
  const isModerateHeat =
    effectiveWbgtC >= 25 || adjustedHumidex >= 34 || temperatureC >= 26;
  const isHeavyLabor = workload === 'heavy' || workload === 'very_heavy';

  let intervalMinutes = 30;
  if (isHighHeat || (isModerateHeat && isHeavyLabor) || (temperatureC >= 22 && workload === 'very_heavy')) {
    intervalMinutes = 15;
  } else if (isModerateHeat || isHeavyLabor || temperatureC >= 23) {
    intervalMinutes = 20;
  }

  const cupsPerHour = Number((60 / intervalMinutes).toFixed(1));
  const hourlyMl = Math.round(cupsPerHour * cupMl);

  const workloadLabel =
    workload === 'very_heavy'
      ? 'all-out labor'
      : workload === 'heavy'
        ? 'hard labor'
        : workload === 'moderate'
          ? 'steady work'
          : 'light work';

  return {
    intervalMinutes,
    cupMl,
    cupsPerHour,
    hourlyMl,
    drinkTempLabel: 'Cool water (10–15 °C)',
    reason: `Calculated for ${temperatureC.toFixed(1)} °C air temp (WBGT ${effectiveWbgtC.toFixed(1)} °C) and ${workloadLabel}.`,
    electrolyteNote:
      intervalMinutes <= 20
        ? 'If working more than 2 hours in heavy sweat, mix in sports drinks or electrolytes and avoid exceeding 1.4 L/hr.'
        : null,
  };
}

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Ignore audio context restrictions
  }
}

export function HydrationReminder({
  temperatureC,
  effectiveWbgtC,
  adjustedHumidex,
  workload,
  regime,
}: HydrationReminderProps) {
  const plan = useMemo(
    () =>
      computeHydrationPlan(
        temperatureC,
        effectiveWbgtC,
        adjustedHumidex,
        workload,
        regime
      ),
    [temperatureC, effectiveWbgtC, adjustedHumidex, workload, regime]
  );

  const [secondsLeft, setSecondsLeft] = useState(plan.intervalMinutes * 60);
  const [running, setRunning] = useState(false);
  const [dueAlert, setDueAlert] = useState(false);
  const [cupsLogged, setCupsLogged] = useState(0);
  const prevIntervalRef = useRef(plan.intervalMinutes);

  // Sync timer duration cleanly whenever the calculated interval changes while idle
  useEffect(() => {
    if (prevIntervalRef.current !== plan.intervalMinutes) {
      prevIntervalRef.current = plan.intervalMinutes;
      setSecondsLeft(plan.intervalMinutes * 60);
      setDueAlert(false);
    }
  }, [plan.intervalMinutes]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setDueAlert(true);
          playGentleChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const progressPct = Math.max(
    0,
    Math.min(100, ((plan.intervalMinutes * 60 - secondsLeft) / (plan.intervalMinutes * 60)) * 100)
  );

  const handleLogCup = () => {
    setCupsLogged((c) => c + 1);
    setDueAlert(false);
    setSecondsLeft(plan.intervalMinutes * 60);
    setRunning(true);
  };

  const handleResetTimer = () => {
    setRunning(false);
    setDueAlert(false);
    setSecondsLeft(plan.intervalMinutes * 60);
  };

  return (
    <section
      aria-label="Hydration Reminder"
      className="bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200/80 text-cyan-700 inline-flex items-center justify-center shrink-0">
            <Droplets className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Hydration Reminder</h2>
            <p className="text-xs text-slate-500">{plan.reason}</p>
          </div>
        </div>

        <span className="text-xs font-mono text-slate-600">
          Logged today: <strong className="text-slate-900">{cupsLogged}</strong>{' '}
          {cupsLogged === 1 ? 'cup' : 'cups'} ({cupsLogged * plan.cupMl} mL)
        </span>
      </div>

      {dueAlert && (
        <div
          role="status"
          className="px-6 py-3 bg-cyan-50 border-b border-cyan-200 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-950">
            <Bell className="w-4 h-4 text-cyan-700" aria-hidden="true" />
            <span>Time to drink 1 cup ({plan.cupMl} mL) of {plan.drinkTempLabel.toLowerCase()}.</span>
          </div>
          <button
            type="button"
            onClick={handleLogCup}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-cyan-700 rounded-lg hover:bg-cyan-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Mark Drank & Restart</span>
          </button>
        </div>
      )}

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Calculated Interval & Target */}
        <div className="lg:col-span-7 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
              <div className="text-[11px] font-medium text-slate-500">Drink Interval</div>
              <div className="text-lg font-mono font-bold text-slate-900 mt-0.5">
                Every {plan.intervalMinutes} min
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                1 cup ({plan.cupMl} mL) each time
              </div>
            </div>

            <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
              <div className="text-[11px] font-medium text-slate-500">Hourly Target</div>
              <div className="text-lg font-mono font-bold text-slate-900 mt-0.5">
                {plan.hourlyMl} mL/hr
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                {plan.cupsPerHour} cups per hour
              </div>
            </div>

            <div className="p-3.5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
              <div className="text-[11px] font-medium text-slate-500">Best Drink Temp</div>
              <div className="text-sm font-semibold text-slate-900 mt-1">
                {plan.drinkTempLabel}
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                Do not wait until thirsty
              </div>
            </div>
          </div>

          {plan.electrolyteNote && (
            <p className="text-xs text-slate-600 leading-relaxed">{plan.electrolyteNote}</p>
          )}
        </div>

        {/* Right: Countdown & Quick Log Controls */}
        <div className="lg:col-span-5 p-4 bg-slate-50 border border-slate-200/90 rounded-xl space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium text-slate-500">Next Drink In</div>
              <div className="text-2xl font-mono font-bold text-slate-900 tracking-tight">
                {formattedTime}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDueAlert(false);
                  setRunning((r) => !r);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#4b286d] rounded-lg hover:bg-[#3d2059] transition-colors cursor-pointer whitespace-nowrap"
              >
                {running ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Start Timer</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResetTimer}
                aria-label="Reset hydration timer"
                className="p-2 text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <button
            type="button"
            onClick={handleLogCup}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-cyan-900 bg-white border border-cyan-300 rounded-lg hover:bg-cyan-50 transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
            <span>I Drank 1 Cup ({plan.cupMl} mL) — Reset Timer</span>
          </button>
        </div>
      </div>
    </section>
  );
}
