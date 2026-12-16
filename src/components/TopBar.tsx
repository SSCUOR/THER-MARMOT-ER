import { Compass, Crosshair } from 'lucide-react';

interface TopBarProps {
  onRequestGps: () => void;
  gpsLoading: boolean;
}

export function TopBar({ onRequestGps, gpsLoading }: TopBarProps) {
  return (
    <header className="bg-white/95 backdrop-blur-xs border-b border-slate-200/90 sticky top-0 z-30">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8">
        <a
          href="#overview"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          <span className="w-7 h-7 rounded-md bg-[#4b286d] text-white inline-flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" aria-hidden="true" />
          </span>
          <span>THER-MARMOT-ER</span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a
            href="#overview"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Right Now
          </a>
          <a
            href="#controls"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            What To Do
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRequestGps}
            disabled={gpsLoading}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#4b286d] rounded-lg hover:bg-[#3d2059] active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4b286d] shadow-xs"
          >
            <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{gpsLoading ? 'Finding location…' : 'Use My GPS'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
