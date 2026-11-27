import { useState } from 'react';
import ComparisonPanel from '../components/Comparison/ComparisonPanel';
import { useAppContext } from '../hooks/useAppContext';
import { ChevronDown, Calendar, Info } from 'lucide-react';
import clsx from 'clsx';

export default function TemporalComparisonPage() {
  const { locations, selectedLocation, selectLocation } = useAppContext();
  const [activeId, setActiveId] = useState(selectedLocation?.id || locations[0]?.id);

  const activeLoc = locations.find(l => l.id === activeId) || locations[0];

  const handleSelect = (loc) => {
    setActiveId(loc.id);
    selectLocation(loc);
  };

  return (
    <div className="page-container p-6 h-full overflow-y-auto page-enter">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-bold text-slate-100 mb-1">Temporal Comparison — T1 vs T2</h1>
        <p className="text-sm text-slate-500">
          Compare locally generated T1/T2 illustrations for the same study-area extent. These are not satellite acquisitions.
        </p>
      </div>

      {/* Location selector */}
      <div className="flex flex-wrap gap-2 mb-5">
        {locations.filter(l => l.newRoadSegments > 0 || l.possibleChange).map(loc => (
          <button
            key={loc.id}
            onClick={() => handleSelect(loc)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
              activeId === loc.id
                ? 'bg-cyan-500 text-navy-900 border-cyan-500'
                : 'bg-navy-800 text-slate-400 hover:text-cyan-400 border-cyan-500/10'
            )}
          >
            {loc.shortName}
            {loc.newRoadSegments > 0 && (
              <span className="ml-1.5 text-red-400">+{loc.newRoadSegments}</span>
            )}
          </button>
        ))}
        {locations.filter(l => l.newRoadSegments === 0).map(loc => (
          <button
            key={loc.id}
            onClick={() => handleSelect(loc)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border',
              activeId === loc.id
                ? 'bg-cyan-500 text-navy-900 border-cyan-500'
                : 'bg-navy-800 text-slate-400 hover:text-cyan-400 border-cyan-500/10'
            )}
          >
            {loc.shortName}
          </button>
        ))}
      </div>

      {activeLoc && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* Main comparison */}
          <div className="xl:col-span-2 glass-panel rounded-xl p-4" style={{ height: '500px' }}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={16} className="text-cyan-400" />
              <span className="text-sm font-semibold text-slate-200">{activeLoc.name}</span>
            </div>
            <div style={{ height: 'calc(100% - 40px)' }}>
              <ComparisonPanel location={activeLoc} />
            </div>
          </div>

          {/* Timeline & info */}
          <div className="space-y-4">
            {/* Timeline */}
            <div className="glass-panel rounded-xl p-4">
              <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-3">Timeline</div>
              <div className="relative pl-5">
                <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-cyan-500/20" />
                {[
                  { date: activeLoc.t1Date, label: 'T1 — Historical', sub: 'Baseline illustrative view', color: 'bg-blue-500' },
                  { date: 'Demonstration', label: 'Road Network', sub: 'Bundled GeoJSON rendered on the view', color: 'bg-cyan-500' },
                  { date: activeLoc.t2Date, label: 'T2 — Recent', sub: 'Follow-up illustrative view', color: 'bg-cyan-400' },
                  { date: 'Illustrative', label: 'Change Display', sub: 'Predefined road-change records shown', color: activeLoc.status === 'new_road' ? 'bg-red-500' : 'bg-green-500' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-4 last:mb-0">
                    <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-0.5 ${item.color} -ml-5 relative z-10 border-2 border-navy-800`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-200">{item.label}</div>
                      <div className="text-xs text-cyan-400 font-mono">{item.date}</div>
                      <div className="text-xs text-slate-500">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Change summary */}
            <div className="glass-panel rounded-xl p-4">
              <div className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-3">Change Summary</div>
              {activeLoc.newRoadSegments > 0 ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">New Road Segments</span>
                    <span className="text-red-400 font-bold">{activeLoc.newRoadSegments}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">New Road Length</span>
                    <span className="text-red-400 font-bold">{activeLoc.estimatedNewRoadLength} km</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Existing Segments</span>
                    <span className="text-green-400 font-bold">{activeLoc.existingRoadSegments}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Confidence</span>
                    <span className="text-cyan-400 font-bold">{activeLoc.confidence}%</span>
                  </div>
                  <div className="mt-3 p-2 bg-red-900/20 border border-red-500/20 rounded-lg">
                    <p className="text-xs text-red-400 font-medium">⚠ New road construction detected</p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="p-3 bg-green-900/20 border border-green-500/20 rounded-lg text-center">
                    <p className="text-xs text-green-400 font-medium">✓ No significant road changes detected</p>
                  </div>
                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-slate-500">Existing Segments</span>
                    <span className="text-green-400 font-bold">{activeLoc.existingRoadSegments}</span>
                  </div>
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-slate-500">Confidence</span>
                    <span className="text-cyan-400 font-bold">{activeLoc.confidence}%</span>
                  </div>
                </div>
              )}
            </div>

            <div className="text-xs text-slate-600 italic p-3 glass-panel rounded-lg">
              <Info size={12} className="inline mr-1 text-amber-400" />
              Local generated illustrations visualize the same study-area extent at T1 and T2. They are not satellite imagery or actual detections.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
