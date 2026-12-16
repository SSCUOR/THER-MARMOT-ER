import { useCallback, useEffect, useMemo, useState } from 'react';
import { LocationTelemetryBar } from './components/LocationTelemetryBar';
import { ParameterSidebar } from './components/ParameterSidebar';
import { ThermalFieldStage } from './components/ThermalFieldStage';
import { TopBar } from './components/TopBar';
import { evaluateThermalStress } from './lib/thermalPhysics';
import {
  PRESET_STATIONS,
  fetchLiveWeatherAndForecast,
  reverseGeocodeName,
} from './lib/weatherService';
import {
  GeoLocationInfo,
  WeatherObservation,
  WorkerParameters,
} from './types/thermal';

const DEFAULT_PARAMS: WorkerParameters = {
  workload: 'moderate',
  acclimatized: true,
  clothing: 'standard_work',
  extraPpe: [],
  environment: 'outdoor',
  solarOverridePct: null,
  windOverrideKmh: null,
  wetSkinOrClothing: false,
  indoorRadiantHumidexAdd: 0,
};

export default function App() {
  const [location, setLocation] = useState<GeoLocationInfo>(PRESET_STATIONS[0]);
  const [params, setParams] = useState<WorkerParameters>(DEFAULT_PARAMS);

  const [currentObs, setCurrentObs] = useState<WeatherObservation | null>(null);
  const [loadingWeather, setLoadingWeather] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  const loadWeatherForLocation = useCallback(
    async (targetLoc: GeoLocationInfo) => {
      setLoadingWeather(true);
      setWeatherError(null);
      try {
        const result = await fetchLiveWeatherAndForecast(targetLoc, DEFAULT_PARAMS);
        setLocation((prev) => ({
          ...targetLoc,
          elevation: result.elevation,
          timezone: result.timezone,
          name: prev.latitude === targetLoc.latitude && prev.longitude === targetLoc.longitude
            ? prev.name
            : targetLoc.name,
        }));
        setCurrentObs(result.current);
      } catch (err) {
        setWeatherError(
          err instanceof Error ? err.message : 'Unable to fetch live meteorological data.'
        );
      } finally {
        setLoadingWeather(false);
      }
    },
    []
  );

  const requestGpsFix = useCallback(
    (silentOnError = false) => {
      if (!('geolocation' in navigator)) {
        if (!silentOnError) {
          setGpsError('Browser geolocation is unavailable. Use city search or field presets.');
        }
        return;
      }

      setGpsLoading(true);
      if (!silentOnError) setGpsError(null);

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const accuracyMeters = pos.coords.accuracy;
          const place = await reverseGeocodeName(lat, lon);
          const gpsLoc: GeoLocationInfo = {
            latitude: lat,
            longitude: lon,
            elevation: pos.coords.altitude ?? 0,
            name: place.name,
            region: place.region,
            country: place.country,
            source: 'gps',
            accuracyMeters,
          };
          setGpsLoading(false);
          setGpsError(null);
          setLocation(gpsLoc);
          loadWeatherForLocation(gpsLoc);
        },
        (err) => {
          setGpsLoading(false);
          if (!silentOnError) {
            if (err.code === err.PERMISSION_DENIED) {
              setGpsError(
                'Location access was denied. Enable browser GPS permissions or select a station below.'
              );
            } else {
              setGpsError(
                'Could not lock GPS coordinates. Showing live telemetry for the selected station.'
              );
            }
          }
        },
        { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
      );
    },
    [loadWeatherForLocation]
  );

  useEffect(() => {
    loadWeatherForLocation(PRESET_STATIONS[0]);
    requestGpsFix(true);
  }, [loadWeatherForLocation, requestGpsFix]);

  const handleSelectLocation = (nextLoc: GeoLocationInfo) => {
    setGpsError(null);
    setLocation(nextLoc);
    loadWeatherForLocation(nextLoc);
  };

  // Recompute assessments immediately whenever worker parameters change
  const currentAssessment = useMemo(() => {
    if (!currentObs) return null;
    return evaluateThermalStress(currentObs, location, params);
  }, [currentObs, location, params]);

  return (
    <div className="min-h-screen bg-[#f3f6fa] text-slate-900 flex flex-col">
      <div className="w-full bg-[#4b286d]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-1.5 flex justify-center">
          <img
            src="/assets/aistudio/image_67163f59.png"
            alt="TELUS Safety — Think Work Home Safe"
            referrerPolicy="no-referrer"
            className="w-full max-w-[760px] h-auto object-contain block"
          />
        </div>
      </div>

      <TopBar onRequestGps={() => requestGpsFix(false)} gpsLoading={gpsLoading} />

      <LocationTelemetryBar
        location={location}
        lastUpdated={currentObs?.timestamp ?? null}
        loading={loadingWeather}
        gpsError={gpsError}
        onSelectLocation={handleSelectLocation}
        onRefresh={() => loadWeatherForLocation(location)}
      />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-7 space-y-6">
        {weatherError && (
          <div
            role="alert"
            className="bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 text-xs text-rose-800 flex items-center justify-between gap-4"
          >
            <span>Weather update error: {weatherError}</span>
            <button
              type="button"
              onClick={() => loadWeatherForLocation(location)}
              className="px-3 py-1 bg-white border border-rose-300 rounded-lg font-medium hover:bg-rose-50 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <ParameterSidebar
            params={params}
            observation={currentObs}
            onChange={setParams}
            onReset={() => setParams(DEFAULT_PARAMS)}
          />

          {currentObs && currentAssessment ? (
            <ThermalFieldStage
              location={location}
              observation={currentObs}
              assessment={currentAssessment}
              params={params}
            />
          ) : (
            <div className="flex-1 w-full bg-white border border-slate-200/90 rounded-xl shadow-[0_1px_3px_rgba(15,23,42,0.04)] p-12 text-center">
              <div className="text-sm font-semibold text-slate-800">
                {loadingWeather
                  ? 'Fetching live weather & sun conditions…'
                  : 'Waiting for weather data'}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Checking temperature, humidity, wind, and sunlight for your job site.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200/90 mt-8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            Guidance aligned with ESDC Thermal Stress in the Work Place (Canada Labour Code Part II), OHCOW, and ACGIH WBGT guidelines. Always stop work if you feel unwell.
          </div>
          <div className="font-mono shrink-0">Live Weather: Open-Meteo</div>
        </div>
      </footer>
    </div>
  );
}
