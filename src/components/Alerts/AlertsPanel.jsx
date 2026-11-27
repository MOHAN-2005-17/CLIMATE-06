import { AlertTriangle, CheckCircle, AlertCircle, MapPin, Calendar, TrendingUp } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const statusConfig = {
  new_road: { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-900/20', border: 'border-red-500/30', label: 'New Road Detected', pill: 'status-new-road' },
  no_change: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-500/30', label: 'No Significant Changes', pill: 'status-no-change' },
  possible_change: { icon: AlertCircle, color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-500/30', label: 'Possible Change', pill: 'status-possible-change' },
};

export function AlertCard({ location, onViewMap }) {
  const cfg = statusConfig[location.status] || statusConfig.no_change;
  const Icon = cfg.icon;

  return (
    <div className={clsx(
      'rounded-xl border p-4 transition-all duration-200 hover:scale-[1.01] hover:shadow-lg',
      cfg.bg, cfg.border
    )}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <Icon size={16} className={clsx('flex-shrink-0 mt-0.5', cfg.color)} />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-100 leading-tight truncate">{location.name}</div>
            <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
              <MapPin size={10} />
              {location.state}, India
            </div>
          </div>
        </div>
        <span className={cfg.pill}>{location.alertLevel}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="bg-navy-900/40 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">Segments</div>
          <div className={clsx('text-sm font-bold', cfg.color)}>{location.newRoadSegments}</div>
        </div>
        <div className="bg-navy-900/40 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">Length</div>
          <div className="text-sm font-bold text-slate-200">{location.estimatedNewRoadLength}km</div>
        </div>
        <div className="bg-navy-900/40 rounded-lg p-2 text-center">
          <div className="text-xs text-slate-500">Confidence</div>
          <div className="text-sm font-bold text-cyan-400">{location.confidence}%</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500 flex items-center gap-1">
          <Calendar size={10} />
          T2: {location.t2Date}
        </div>
        <button
          onClick={() => onViewMap(location)}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1 transition-colors"
        >
          <MapPin size={12} />
          View on Map
        </button>
      </div>
    </div>
  );
}

export default function AlertsPanel({ compact }) {
  const { locations, alertFilter, setAlertFilter, selectLocation } = useAppContext();
  const navigate = useNavigate();

  const filtered = alertFilter === 'all' ? locations :
    locations.filter(l => l.status === alertFilter);

  const handleViewMap = (loc) => {
    selectLocation(loc);
    navigate('/map');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 flex-wrap">
        {[
          { key: 'all', label: 'All' },
          { key: 'new_road', label: 'New Roads' },
          { key: 'possible_change', label: 'Possible' },
          { key: 'no_change', label: 'No Change' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setAlertFilter(tab.key)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              alertFilter === tab.key
                ? 'bg-cyan-500 text-navy-900'
                : 'bg-navy-800 text-slate-400 hover:text-cyan-400 border border-cyan-500/10'
            )}
          >
            {tab.label}
            <span className="ml-1 opacity-60">
              ({tab.key === 'all' ? locations.length :
                locations.filter(l => l.status === tab.key).length})
            </span>
          </button>
        ))}
      </div>

      <div className={clsx('flex-1 overflow-y-auto space-y-3', compact ? 'max-h-64' : '')}>
        {filtered.map(loc => (
          <AlertCard key={loc.id} location={loc} onViewMap={handleViewMap} />
        ))}
      </div>
    </div>
  );
}
