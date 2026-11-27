import { Layers, Satellite, Map, Eye, EyeOff, ZoomIn, ZoomOut, Crosshair } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { useMap } from 'react-leaflet';
import clsx from 'clsx';

function ZoomControls() {
  const map = useMap();
  return (
    <div className="flex flex-col gap-1">
      <button
        onClick={() => map.zoomIn()}
        className="w-9 h-9 glass-panel rounded-lg flex items-center justify-center text-cyan-400 hover:text-cyan-300 hover:bg-navy-700 transition-all"
        title="Zoom in"
      >
        <ZoomIn size={16} />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-9 h-9 glass-panel rounded-lg flex items-center justify-center text-cyan-400 hover:text-cyan-300 hover:bg-navy-700 transition-all"
        title="Zoom out"
      >
        <ZoomOut size={16} />
      </button>
      <button
        onClick={() => map.locate({ setView: true, maxZoom: 14 })}
        className="w-9 h-9 glass-panel rounded-lg flex items-center justify-center text-cyan-400 hover:text-cyan-300 hover:bg-navy-700 transition-all"
        title="My location"
      >
        <Crosshair size={16} />
      </button>
    </div>
  );
}

export function MapControlsInner() {
  const { activeLayer, setActiveLayer, showExistingRoads, setShowExistingRoads, showNewRoads, setShowNewRoads } = useAppContext();

  return (
    <div className="absolute bottom-6 left-4 flex flex-col gap-2 z-30">
      {/* Zoom */}
      <ZoomControls />

      {/* Layer toggle */}
      <div className="glass-panel rounded-lg p-2 space-y-2 mt-1">
        <div className="text-xs text-slate-500 font-medium px-1 uppercase tracking-wide">Layers</div>
        <button
          onClick={() => setActiveLayer(activeLayer === 'street' ? 'satellite' : 'street')}
          className={clsx(
            'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all',
            activeLayer === 'satellite'
              ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20'
              : 'text-slate-400 hover:text-cyan-400 hover:bg-navy-700/50'
          )}
        >
          {activeLayer === 'satellite' ? <Satellite size={12} /> : <Map size={12} />}
          {activeLayer === 'satellite' ? 'Satellite' : 'Street'}
        </button>

        <button
          onClick={() => setShowExistingRoads(!showExistingRoads)}
          className={clsx(
            'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all',
            showExistingRoads
              ? 'text-green-400 bg-green-500/10 border border-green-500/20'
              : 'text-slate-500 hover:bg-navy-700/50'
          )}
        >
          {showExistingRoads ? <Eye size={12} /> : <EyeOff size={12} />}
          Existing Roads
        </button>

        <button
          onClick={() => setShowNewRoads(!showNewRoads)}
          className={clsx(
            'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-all',
            showNewRoads
              ? 'text-red-400 bg-red-500/10 border border-red-500/20'
              : 'text-slate-500 hover:bg-navy-700/50'
          )}
        >
          {showNewRoads ? <Eye size={12} /> : <EyeOff size={12} />}
          New Roads
        </button>
      </div>
    </div>
  );
}

export default function MapControls() {
  return null; // Rendered as child of MapContainer via MapControlsInner
}
