import { X, MapPin, Calendar, TrendingUp, AlertTriangle, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const statusConfig = {
  new_road: {
    icon: AlertTriangle,
    color: 'text-red-400',
    bg: 'bg-red-900/30',
    border: 'border-red-500/30',
    label: 'New Road Detected',
    dot: 'bg-red-400',
  },
  no_change: {
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-900/30',
    border: 'border-green-500/30',
    label: 'No Significant Changes',
    dot: 'bg-green-400',
  },
  possible_change: {
    icon: AlertCircle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-900/30',
    border: 'border-yellow-500/30',
    label: 'Possible Change',
    dot: 'bg-yellow-400',
  },
};

function MetricRow({ label, value, sub }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-cyan-500/5 last:border-0">
      <span className="text-xs text-slate-500">{label}</span>
      <div className="text-right">
        <span className="text-sm text-slate-200 font-medium">{value}</span>
        {sub && <span className="text-xs text-slate-500 ml-1">{sub}</span>}
      </div>
    </div>
  );
}

export default function InfoPanel() {
  const { selectedLocation, infoPanelOpen, clearSelection } = useAppContext();
  const navigate = useNavigate();

  if (!infoPanelOpen || !selectedLocation) return null;
  const loc = selectedLocation;
  const cfg = statusConfig[loc.status] || statusConfig.no_change;
  const StatusIcon = cfg.icon;

  return (
    <div className="absolute top-0 right-0 h-full w-80 glass-panel-dark border-l border-cyan-500/10 z-20 flex flex-col animate-slide-in overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-cyan-500/10 bg-navy-900/50">
        <div className="flex-1 min-w-0 mr-2">
          <div className="text-xs text-cyan-500 font-semibold uppercase tracking-widest mb-1">Study Area</div>
          <div className="text-sm font-bold text-slate-100 leading-tight">{loc.name}</div>
          <div className="text-xs text-slate-500 mt-0.5">{loc.state}, India</div>
        </div>
        <button
          onClick={clearSelection}
          className="flex-shrink-0 text-slate-500 hover:text-slate-300 p-1 rounded-lg hover:bg-navy-700 transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Status Badge */}
        <div className="px-4 pt-4">
          <div className={clsx('flex items-center gap-2 px-3 py-2.5 rounded-lg border', cfg.bg, cfg.border)}>
            <span className={clsx('w-2 h-2 rounded-full flex-shrink-0', cfg.dot)} />
            <StatusIcon size={14} className={cfg.color} />
            <span className={clsx('text-sm font-semibold', cfg.color)}>{cfg.label}</span>
          </div>
        </div>

        {/* Change message */}
        <div className="px-4 pt-3">
          <p className="text-xs text-slate-400 leading-relaxed bg-navy-800/60 rounded-lg px-3 py-2 border border-cyan-500/5">
            {loc.changeMessage}
          </p>
        </div>

        {/* Coordinates */}
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <MapPin size={12} className="text-cyan-500" />
            <span>Coordinates</span>
          </div>
          <div className="text-xs text-slate-300 font-mono bg-navy-800/60 rounded-lg px-3 py-2 border border-cyan-500/5">
            {loc.lat.toFixed(4)}°N, {loc.lng.toFixed(4)}°E
          </div>
        </div>

        {/* Acquisition dates */}
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Calendar size={12} className="text-cyan-500" />
            <span>Acquisition Dates</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-navy-800/60 rounded-lg p-2 border border-cyan-500/5">
              <div className="text-xs text-slate-500 mb-1">T1 (Historical)</div>
              <div className="text-xs text-slate-200 font-medium">{loc.t1Label}</div>
            </div>
            <div className="bg-navy-800/60 rounded-lg p-2 border border-cyan-500/5">
              <div className="text-xs text-slate-500 mb-1">T2 (Recent)</div>
              <div className="text-xs text-slate-200 font-medium">{loc.t2Label}</div>
            </div>
          </div>
        </div>

        {/* Road Analysis */}
        <div className="px-4 pt-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <TrendingUp size={12} className="text-cyan-500" />
            <span>Road Change Analysis</span>
          </div>
          <div className="bg-navy-800/40 rounded-lg border border-cyan-500/5 px-3 py-1">
            <MetricRow label="Existing Segments" value={loc.existingRoadSegments} />
            <MetricRow label="New Segments" value={loc.newRoadSegments} sub={loc.newRoadSegments > 0 ? '(detected)' : ''} />
            <MetricRow label="Disappeared" value={loc.disappearedSegments} />
            <MetricRow label="New Road Length" value={`${loc.estimatedNewRoadLength} km`} />
            <MetricRow label="Total Road Length" value={`${loc.totalRoadLength} km`} />
          </div>
        </div>

        {/* Confidence */}
        <div className="px-4 pt-3 pb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500">Detection Confidence</span>
            <span className="text-sm font-bold text-cyan-400">{loc.confidence}%</span>
          </div>
          <div className="h-2 bg-navy-800 rounded-full overflow-hidden border border-cyan-500/10">
            <div
              className={clsx(
                'h-full rounded-full transition-all duration-700',
                loc.confidence >= 85 ? 'bg-gradient-to-r from-cyan-500 to-blue-500' :
                loc.confidence >= 70 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                'bg-gradient-to-r from-red-500 to-red-600'
              )}
              style={{ width: `${loc.confidence}%` }}
            />
          </div>
          <p className="text-xs text-slate-600 mt-1 italic">
            * Illustrative demonstration value
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-cyan-500/10 space-y-2">
        <button
          onClick={() => navigate('/analysis')}
          className="w-full btn-primary justify-center text-sm"
        >
          <TrendingUp size={14} />
          View Detailed Analysis
        </button>
        <button
          onClick={() => navigate('/comparison')}
          className="w-full btn-secondary justify-center text-sm"
        >
          <ExternalLink size={14} />
          T1 / T2 Comparison
        </button>
      </div>

      <div className="px-4 pb-3">
        <p className="text-xs text-slate-600 italic text-center">
          ⓘ Illustrative demonstration data
        </p>
      </div>
    </div>
  );
}
