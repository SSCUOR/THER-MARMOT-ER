import { useEffect, useRef, useState } from 'react';
import { MapPin, RefreshCw, Search, Sun } from 'lucide-react';
import { GeoLocationInfo } from '../types/thermal';
import { GeocodingMatch, PRESET_STATIONS, searchLocations } from '../lib/weatherService';

interface LocationTelemetryBarProps {
  location: GeoLocationInfo;
  lastUpdated: string | null;
  loading: boolean;
  gpsError: string | null;
  onSelectLocation: (loc: GeoLocationInfo) => void;
  onRefresh: () => void;
}

export function LocationTelemetryBar({
  location,
  lastUpdated,
  loading,
  gpsError,
  onSelectLocation,
  onRefresh,
}: LocationTelemetryBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingMatch[]>([]);
  const [searching, setSearching] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }

    const coordMatch = trimmed.match(/^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);
    if (coordMatch) {
      setResults([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const matches = await searchLocations(trimmed);
        setResults(matches);
        setOpenDropdown(true);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 260);

    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    const coordMatch = trimmed.match(/^(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);
    if (coordMatch) {
      const lat = parseFloat(coordMatch[1]);
      const lon = parseFloat(coordMatch[2]);
      if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
        onSelectLocation({
          latitude: lat,
          longitude: lon,
          elevation: 0,
          name: `GPS ${lat.toFixed(3)}°, ${lon.toFixed(3)}°`,
          source: 'search',
        });
        setOpenDropdown(false);
        return;
      }
    }
    if (results.length > 0) {
      const first = results[0];
      onSelectLocation({
        latitude: first.latitude,
        longitude: first.longitude,
        elevation: first.elevation ?? 0,
        name: first.name,
        region: first.admin1,
        country: first.country,
        source: 'search',
      });
      setQuery('');
      setOpenDropdown(false);
    }
  };

  const latLabel = `${Math.abs(location.latitude).toFixed(2)}°${location.latitude >= 0 ? 'N' : 'S'}`;
  const lonLabel = `${Math.abs(location.longitude).toFixed(2)}°${location.longitude >= 0 ? 'E' : 'W'}`;

  return (
    <section
      id="overview"
      className="bg-white border-b border-slate-200/90"
      aria-label="Job Site Location and Settings"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
              <MapPin className="w-4 h-4 text-cyan-700 shrink-0" aria-hidden="true" />
              <span>
                {location.name}
                {location.region ? `, ${location.region}` : ''}
                {location.country ? `, ${location.country}` : ''}
              </span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono text-slate-500">
              {latLabel}, {lonLabel}
            </span>
            {lastUpdated && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">
                  Updated {lastUpdated.slice(11, 16)}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Sun className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span>Working Outside · °C · km/h</span>
            </span>
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              aria-label="Refresh weather"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
          <div ref={containerRef} className="relative w-full lg:max-w-sm">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => results.length > 0 && setOpenDropdown(true)}
                placeholder="Search a town or city..."
                aria-label="Search job site city or town"
                className="w-full pl-9 pr-16 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600 focus:bg-white transition-colors"
              />
              {searching && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">
                  Searching…
                </span>
              )}
            </form>

            {openDropdown && results.length > 0 && (
              <ul className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-lg shadow-lg z-40 max-h-64 overflow-y-auto divide-y divide-slate-100">
                {results.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLocation({
                          latitude: item.latitude,
                          longitude: item.longitude,
                          elevation: item.elevation ?? 0,
                          name: item.name,
                          region: item.admin1,
                          country: item.country,
                          source: 'search',
                        });
                        setQuery('');
                        setOpenDropdown(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 text-xs hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="font-medium text-slate-900 truncate">
                        {item.name}
                        {item.admin1 ? `, ${item.admin1}` : ''}
                        {item.country ? `, ${item.country}` : ''}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 shrink-0">
                        {item.latitude.toFixed(2)}, {item.longitude.toFixed(2)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500 mr-1">Cities:</span>
            {PRESET_STATIONS.map((station) => {
              const isActive =
                Math.abs(station.latitude - location.latitude) < 0.02 &&
                Math.abs(station.longitude - location.longitude) < 0.02;
              return (
                <button
                  key={station.name}
                  type="button"
                  onClick={() => onSelectLocation(station)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#4b286d] text-white border-[#4b286d] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {station.name}
                </button>
              );
            })}
          </div>
        </div>

        {gpsError && (
          <div
            role="status"
            className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5"
          >
            {gpsError}
          </div>
        )}
      </div>
    </section>
  );
}
