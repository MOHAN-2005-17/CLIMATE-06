export default function MapLegend() {
  return (
    <div className="absolute bottom-6 right-4 glass-panel rounded-xl p-3 z-30 shadow-xl min-w-[160px]">
      <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wide mb-2">Legend</div>
      
      <div className="space-y-2">
        <div className="text-xs text-slate-500 font-medium">Locations</div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0 shadow-sm shadow-red-500/50" />
          <span className="text-xs text-slate-300">New Road Detected</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-yellow-400 flex-shrink-0" />
          <span className="text-xs text-slate-300">Possible Change</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0" />
          <span className="text-xs text-slate-300">No Significant Change</span>
        </div>

        <div className="border-t border-cyan-500/10 pt-2 mt-2">
          <div className="text-xs text-slate-500 font-medium mb-1">Road Networks</div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-0.5 bg-green-500 flex-shrink-0" />
            <span className="text-xs text-slate-300">Existing Road</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-6 h-0.5 flex-shrink-0" style={{
              background: 'repeating-linear-gradient(90deg, #ef4444 0, #ef4444 4px, transparent 4px, transparent 8px)'
            }} />
            <span className="text-xs text-slate-300">New Road [Demo]</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-6 h-0.5 flex-shrink-0" style={{
              background: 'repeating-linear-gradient(90deg, #eab308 0, #eab308 3px, transparent 3px, transparent 7px)'
            }} />
            <span className="text-xs text-slate-300">Possible Change</span>
          </div>
        </div>

        <div className="border-t border-cyan-500/10 pt-2 mt-2">
          <div className="text-xs text-slate-600 italic">⚠ Illustrative data only</div>
        </div>
      </div>
    </div>
  );
}
