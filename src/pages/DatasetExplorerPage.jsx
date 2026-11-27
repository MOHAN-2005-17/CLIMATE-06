import { useState } from 'react';
import { MapPin, Calendar, TrendingUp, AlertTriangle, CheckCircle, AlertCircle, Eye, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const statusConfig = {
  new_road: { icon: AlertTriangle, color: 'text-red-400', bg: 'border-red-500/30 bg-red-900/10', label: 'New Road Detected', pill: 'status-new-road' },
  no_change: { icon: CheckCircle, color: 'text-green-400', bg: 'border-green-500/30 bg-green-900/10', label: 'No Change', pill: 'status-no-change' },
  possible_change: { icon: AlertCircle, color: 'text-yellow-400', bg: 'border-yellow-500/30 bg-yellow-900/10', label: 'Possible Change', pill: 'status-possible-change' },
};

function LocationCard({ loc, onSelect, isExpanded, onToggle }) {
  const cfg = statusConfig[loc.status] || statusConfig.no_change;
  const Icon = cfg.icon;
  const navigate = useNavigate();
  const { selectLocation } = useAppContext();

  return (
    <div className={clsx('rounded-xl border transition-all duration-300', cfg.bg)}>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <Icon size={18} className={clsx('flex-shrink-0 mt-0.5', cfg.color)} />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-100 leading-tight">{loc.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin size={10} />
                {loc.state} · {loc.lat.toFixed(4)}°N, {loc.lng.toFixed(4)}°E
              </p>
            </div>
          </div>
          <span className={cfg.pill}>{cfg.label}</span>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-4 gap-2 mb-3">
          {[
            { label: 'Existing Roads', v: loc.existingRoadSegments },
            { label: 'New Roads', v: loc.newRoadSegments },
            { label: 'Length', v: `${loc.estimatedNewRoadLength}km` },
            { label: 'Confidence', v: `${loc.confidence}%`, accent: true },
          ].map(s => (
            <div key={s.label} className="bg-navy-900/40 rounded-lg p-2 text-center">
              <div className={clsx('text-sm font-bold', s.accent ? 'text-cyan-400' : 'text-slate-200')}>{s.v}</div>
              <div className="text-xs text-slate-500 leading-tight mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Acquisition dates */}
        <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
          <Calendar size={11} />
          <span>T1: {loc.t1Label}</span>
          <span className="text-slate-700">→</span>
          <span>T2: {loc.t2Label}</span>
        </div>

        {/* Change message */}
        <p className="text-xs text-slate-400 italic mb-3">{loc.changeMessage}</p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => { selectLocation(loc); navigate('/map'); }}
            className="flex-1 btn-secondary text-xs py-1.5 justify-center"
          >
            <MapPin size={12} /> View on Map
          </button>
          <button
            onClick={() => { selectLocation(loc); navigate('/comparison'); }}
            className="flex-1 btn-secondary text-xs py-1.5 justify-center"
          >
            <Eye size={12} /> T1/T2 Compare
          </button>
          <button onClick={onToggle} className="btn-secondary text-xs py-1.5 px-2">
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {isExpanded && (
        <div className="border-t border-cyan-500/10 px-4 py-3 space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Detailed Information</div>
          {[
            ['Region', loc.region],
            ['Population', loc.population?.toLocaleString()],
            ['Area', `${loc.area} km²`],
            ['Disappeared Segments', loc.disappearedSegments],
            ['Total Road Length', `${loc.totalRoadLength} km`],
            ['Alert Level', loc.alertLevel],
            ['T1 Date', loc.t1Date],
            ['T2 Date', loc.t2Date],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-xs">
              <span className="text-slate-500">{k}</span>
              <span className="text-slate-300 font-medium">{v}</span>
            </div>
          ))}
          <p className="text-xs text-slate-600 italic mt-2">⚠ Illustrative demonstration data</p>
        </div>
      )}
    </div>
  );
}

export default function DatasetExplorerPage() {
  const { locations } = useAppContext();
  const [expanded, setExpanded] = useState(null);
  const [filterRegion, setFilterRegion] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const regions = ['all', 'guntur', 'vijayawada', 'hyderabad', 'bengaluru'];
  const statuses = ['all', 'new_road', 'possible_change', 'no_change'];

  const filtered = locations.filter(l => {
    const regionOk = filterRegion === 'all' || l.region === filterRegion;
    const statusOk = filterStatus === 'all' || l.status === filterStatus;
    return regionOk && statusOk;
  });

  return (
    <div className="page-container p-6 h-full overflow-y-auto page-enter">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-100 mb-1">Dataset Explorer</h1>
        <p className="text-sm text-slate-500">
          Browse all {locations.length} predefined demonstration study areas with road-change analysis.
          <span className="ml-1 text-amber-400 italic">All data is illustrative.</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div>
          <div className="text-xs text-slate-500 mb-1 uppercase tracking-wide">Region</div>
          <div className="flex gap-1 flex-wrap">
            {regions.map(r => (
              <button
                key={r}
                onClick={() => setFilterRegion(r)}
                className={clsx('px-2.5 py-1 rounded-lg text-xs font-medium transition-all capitalize',
                  filterRegion === r
                    ? 'bg-cyan-500 text-navy-900'
                    : 'bg-navy-800 text-slate-400 hover:text-cyan-400 border border-cyan-500/10'
                )}
              >
                {r === 'all' ? 'All Regions' : r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-1 uppercase tracking-wide">Status</div>
          <div className="flex gap-1 flex-wrap">
            {statuses.map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={clsx('px-2.5 py-1 rounded-lg text-xs font-medium transition-all',
                  filterStatus === s
                    ? 'bg-cyan-500 text-navy-900'
                    : 'bg-navy-800 text-slate-400 hover:text-cyan-400 border border-cyan-500/10'
                )}
              >
                {s === 'all' ? 'All Status' :
                 s === 'new_road' ? '🔴 New Road' :
                 s === 'no_change' ? '🟢 No Change' : '🟡 Possible'}
              </button>
            ))}
          </div>
        </div>
        <div className="ml-auto flex items-end">
          <span className="text-xs text-slate-500">
            Showing {filtered.length} of {locations.length} areas
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(loc => (
          <LocationCard
            key={loc.id}
            loc={loc}
            isExpanded={expanded === loc.id}
            onToggle={() => setExpanded(expanded === loc.id ? null : loc.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-500">
          <p>No study areas match the selected filters.</p>
        </div>
      )}
    </div>
  );
}
