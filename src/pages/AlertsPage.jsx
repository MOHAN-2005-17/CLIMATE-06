import AlertsPanel from '../components/Alerts/AlertsPanel';
import { Bell, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

export default function AlertsPage() {
  const { locations } = useAppContext();
  const newRoads = locations.filter(l => l.status === 'new_road').length;
  const possible = locations.filter(l => l.status === 'possible_change').length;
  const noChange = locations.filter(l => l.status === 'no_change').length;

  return (
    <div className="page-container p-6 h-full overflow-y-auto page-enter">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-slate-100 mb-1 flex items-center gap-2">
          <Bell size={20} className="text-cyan-400" />
          Road Change Alerts
        </h1>
        <p className="text-sm text-slate-500">
          Detected road changes across all study areas. Click "View on Map" to navigate to any alert.
          <span className="ml-1 text-amber-400 italic">Illustrative demonstration data.</span>
        </p>
      </div>

      {/* Summary badges */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="metric-card flex items-center gap-3">
          <AlertTriangle size={18} className="text-red-400" />
          <div>
            <div className="text-xl font-bold text-red-400">{newRoads}</div>
            <div className="text-xs text-slate-500">New Road Alerts</div>
          </div>
        </div>
        <div className="metric-card flex items-center gap-3">
          <AlertCircle size={18} className="text-yellow-400" />
          <div>
            <div className="text-xl font-bold text-yellow-400">{possible}</div>
            <div className="text-xs text-slate-500">Possible Changes</div>
          </div>
        </div>
        <div className="metric-card flex items-center gap-3">
          <CheckCircle size={18} className="text-green-400" />
          <div>
            <div className="text-xl font-bold text-green-400">{noChange}</div>
            <div className="text-xs text-slate-500">No Change Areas</div>
          </div>
        </div>
      </div>

      <AlertsPanel />
    </div>
  );
}
