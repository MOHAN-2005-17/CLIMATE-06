import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, Layers } from 'lucide-react';
import clsx from 'clsx';
import imagePairs from '../../data/image_pairs.json';
import IllustrativeSatelliteImage from './IllustrativeSatelliteImage';

export default function ComparisonPanel({ location }) {
  const [showRoads, setShowRoads] = useState(true);
  const [view, setView] = useState('sidebyside'); // 'sidebyside' | 'slider'
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom] = useState(1);

  if (!location) return null;

  const pair = imagePairs.find(p => p.locationId === location.id);
  const t1Label = pair?.t1.label || location.t1Label;
  const t2Label = pair?.t2.label || location.t2Label;

  const handleSliderMove = (e) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, pos)));
  };
  const adjustZoom = (change) => setZoom((current) => Math.min(1.8, Math.max(1, current + change)));

  return (
    <div className="w-full h-full flex flex-col">
      {/* Controls */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <div className="flex gap-1 glass-panel rounded-lg p-1">
          <button
            onClick={() => setView('sidebyside')}
            className={clsx('px-3 py-1 rounded-md text-xs font-medium transition-all', 
              view === 'sidebyside' ? 'bg-cyan-500 text-navy-900' : 'text-slate-400 hover:text-cyan-400')}
          >
            Side by Side
          </button>
          <button
            onClick={() => setView('slider')}
            className={clsx('px-3 py-1 rounded-md text-xs font-medium transition-all',
              view === 'slider' ? 'bg-cyan-500 text-navy-900' : 'text-slate-400 hover:text-cyan-400')}
          >
            Slider
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRoads(!showRoads)}
            className={clsx('flex items-center gap-1 px-2 py-1 rounded-lg text-xs border transition-all',
              showRoads ? 'border-cyan-500/40 text-cyan-400' : 'border-slate-600 text-slate-500')}
          >
            <Layers size={12} />
            Road Overlay
          </button>
          <button onClick={() => adjustZoom(-0.2)} disabled={zoom <= 1} className="comparison-tool" aria-label="Zoom out">
            <ZoomOut size={14} />
          </button>
          <button onClick={() => adjustZoom(0.2)} disabled={zoom >= 1.8} className="comparison-tool" aria-label="Zoom in">
            <ZoomIn size={14} />
          </button>
          <button onClick={() => setZoom(1)} className="comparison-tool" aria-label="Reset image zoom">
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Images */}
      {view === 'sidebyside' ? (
        <div className="flex-1 grid grid-cols-2 gap-3 min-h-0">
          <div className="relative rounded-xl overflow-hidden border border-cyan-500/20 min-h-0">
            <div className="absolute top-2 left-2 z-10 bg-navy-900/80 backdrop-blur-sm px-2 py-1 rounded-md">
              <span className="text-xs text-slate-300 font-medium">T1 — {t1Label}</span>
            </div>
            <div className="w-full h-full" style={{ minHeight: '200px' }}>
              <IllustrativeSatelliteImage location={location} period="t1" showRoads={showRoads} zoom={zoom} />
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-red-500/20 min-h-0">
            <div className="absolute top-2 left-2 z-10 bg-navy-900/80 backdrop-blur-sm px-2 py-1 rounded-md">
              <span className="text-xs text-slate-300 font-medium">T2 — {t2Label}</span>
            </div>
            {location.newRoadSegments > 0 && (
              <div className="absolute top-2 right-2 z-10 bg-red-900/80 backdrop-blur-sm px-2 py-1 rounded-md">
                <span className="text-xs text-red-400 font-medium">+{location.newRoadSegments} new roads</span>
              </div>
            )}
            <div className="w-full h-full" style={{ minHeight: '200px' }}>
              <IllustrativeSatelliteImage location={location} period="t2" showRoads={showRoads} zoom={zoom} />
            </div>
          </div>
        </div>
      ) : (
        <div
          className="flex-1 relative rounded-xl overflow-hidden border border-cyan-500/20 cursor-col-resize select-none min-h-0"
          style={{ minHeight: '200px' }}
          onMouseMove={handleSliderMove}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onTouchMove={(e) => {
            if (!isDragging) return;
            const rect = e.currentTarget.getBoundingClientRect();
            setSliderPos(Math.max(5, Math.min(95, ((e.touches[0].clientX - rect.left) / rect.width) * 100)));
          }}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
        >
          {/* T2 full */}
          <div className="absolute inset-0">
            <IllustrativeSatelliteImage location={location} period="t2" showRoads={showRoads} zoom={zoom} />
          </div>
          {/* T1 clipped */}
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
            <div className="h-full" style={{ width: `${(100 / sliderPos) * 100}%` }}>
              <IllustrativeSatelliteImage location={location} period="t1" showRoads={showRoads} zoom={zoom} />
            </div>
          </div>
          {/* Divider */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white/80 shadow-lg cursor-col-resize"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg">
              <ChevronLeft size={8} className="text-navy-900" />
              <ChevronRight size={8} className="text-navy-900" />
            </div>
          </div>
          {/* Labels */}
          <div className="absolute top-2 left-2 z-10 bg-navy-900/80 backdrop-blur-sm px-2 py-1 rounded-md pointer-events-none">
            <span className="text-xs text-slate-300">T1</span>
          </div>
          <div className="absolute top-2 right-2 z-10 bg-navy-900/80 backdrop-blur-sm px-2 py-1 rounded-md pointer-events-none">
            <span className="text-xs text-red-400">T2 (Recent)</span>
          </div>
        </div>
      )}

      {/* Note */}
      <p className="text-xs text-slate-600 mt-2 text-center italic flex-shrink-0">
        ⚠ Generated illustrative study-area views — not satellite imagery. T1 and T2 share the same study-area extent.
      </p>
    </div>
  );
}

