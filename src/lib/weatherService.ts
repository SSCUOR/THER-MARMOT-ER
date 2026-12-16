import { GeoLocationInfo, HourlyForecastPoint, WeatherObservation, WorkerParameters } from '../types/thermal';
import { computeDewPointC, evaluateThermalStress } from './thermalPhysics';

export const PRESET_STATIONS: GeoLocationInfo[] = [
  {
    latitude: 49.2827,
    longitude: -123.1207,
    elevation: 70,
    name: 'Vancouver',
    region: 'British Columbia',
    country: 'Canada',
    source: 'preset',
  },
  {
    latitude: 51.0447,
    longitude: -114.0719,
    elevation: 1048,
    name: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    source: 'preset',
  },
  {
    latitude: 53.5461,
    longitude: -113.4938,
    elevation: 645,
    name: 'Edmonton',
    region: 'Alberta',
    country: 'Canada',
    source: 'preset',
  },
  {
    latitude: 43.6532,
    longitude: -79.3832,
    elevation: 76,
    name: 'Toronto',
    region: 'Ontario',
    country: 'Canada',
    source: 'preset',
  },
  {
    latitude: 45.5017,
    longitude: -73.5673,
    elevation: 36,
    name: 'Montreal',
    region: 'Quebec',
    country: 'Canada',
    source: 'preset',
  },
];

export interface GeocodingMatch {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  admin1?: string;
  country?: string;
}

export async function searchLocations(query: string): Promise<GeocodingMatch[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Location search failed');
  const data = await res.json();
  return Array.isArray(data.results) ? data.results : [];
}

export async function reverseGeocodeName(lat: number, lon: number): Promise<{
  name: string;
  region?: string;
  country?: string;
}> {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
    );
    if (res.ok) {
      const data = await res.json();
      const locality = data.city || data.locality || data.principalSubdivision;
      if (locality) {
        return {
          name: locality,
          region: data.principalSubdivision || undefined,
          country: data.countryName || undefined,
        };
      }
    }
  } catch {
    // Fall back to coordinate label
  }
  return {
    name: `${Math.abs(lat).toFixed(3)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(3)}°${lon >= 0 ? 'E' : 'W'}`,
  };
}

export async function fetchLiveWeatherAndForecast(
  location: GeoLocationInfo,
  workerParams: WorkerParameters
): Promise<{
  elevation: number;
  timezone: string;
  utcOffsetSeconds: number;
  current: WeatherObservation;
  hourly: HourlyForecastPoint[];
}> {
  const params = new URLSearchParams({
    latitude: location.latitude.toFixed(5),
    longitude: location.longitude.toFixed(5),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'surface_pressure',
      'cloud_cover',
      'shortwave_radiation',
      'direct_radiation',
      'diffuse_radiation',
      'is_day',
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'surface_pressure',
      'cloud_cover',
      'shortwave_radiation',
      'direct_radiation',
      'diffuse_radiation',
      'is_day',
    ].join(','),
    forecast_days: '2',
    timezone: 'auto',
    wind_speed_unit: 'kmh',
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Meteorological feed returned status ${res.status}`);
  }
  const data = await res.json();

  const cur = data.current;
  const currentObs: WeatherObservation = {
    timestamp: cur.time,
    temperatureC: cur.temperature_2m,
    relativeHumidity: cur.relative_humidity_2m,
    dewPointC: cur.dew_point_2m ?? computeDewPointC(cur.temperature_2m, cur.relative_humidity_2m),
    windSpeedKmh: cur.wind_speed_10m,
    windDirectionDeg: cur.wind_direction_10m,
    windGustsKmh: cur.wind_gusts_10m,
    surfacePressureHpa: cur.surface_pressure,
    cloudCoverPct: cur.cloud_cover,
    shortwaveRadiationWm2: cur.shortwave_radiation ?? 0,
    directRadiationWm2: cur.direct_radiation ?? 0,
    diffuseRadiationWm2: cur.diffuse_radiation ?? 0,
    isDay: Boolean(cur.is_day),
  };

  const utcOffsetSeconds =
    typeof data.utc_offset_seconds === 'number' ? data.utc_offset_seconds : 0;

  const resolvedLocation: GeoLocationInfo = {
    ...location,
    elevation: typeof data.elevation === 'number' ? data.elevation : location.elevation,
    timezone: data.timezone || 'UTC',
    utcOffsetSeconds,
  };

  // Build next 24 hourly points starting from current local hour
  const h = data.hourly;
  const times: string[] = h.time || [];
  const currentHourPrefix = cur.time.slice(0, 13);
  let startIdx = times.findIndex((t) => t.slice(0, 13) >= currentHourPrefix);
  if (startIdx < 0) startIdx = 0;

  const hourly: HourlyForecastPoint[] = [];
  for (let i = startIdx; i < Math.min(startIdx + 24, times.length); i++) {
    const temp = h.temperature_2m[i];
    const rh = h.relative_humidity_2m[i];
    const obs: WeatherObservation = {
      timestamp: times[i],
      temperatureC: temp,
      relativeHumidity: rh,
      dewPointC: h.dew_point_2m?.[i] ?? computeDewPointC(temp, rh),
      windSpeedKmh: h.wind_speed_10m[i],
      windDirectionDeg: h.wind_direction_10m[i],
      windGustsKmh: h.wind_gusts_10m[i],
      surfacePressureHpa: h.surface_pressure[i],
      cloudCoverPct: h.cloud_cover[i],
      shortwaveRadiationWm2: h.shortwave_radiation?.[i] ?? 0,
      directRadiationWm2: h.direct_radiation?.[i] ?? 0,
      diffuseRadiationWm2: h.diffuse_radiation?.[i] ?? 0,
      isDay: Boolean(h.is_day?.[i]),
    };

    hourly.push({
      time: times[i],
      label: times[i].slice(11, 16),
      observation: obs,
      assessment: evaluateThermalStress(obs, resolvedLocation, workerParams),
    });
  }

  return {
    elevation: resolvedLocation.elevation,
    timezone: resolvedLocation.timezone || 'UTC',
    utcOffsetSeconds,
    current: currentObs,
    hourly,
  };
}
