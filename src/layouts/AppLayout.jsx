import { useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import InfoPanel from '../components/Sidebar/InfoPanel';
import SearchBar from '../components/Search/SearchBar';
import { Bell, Satellite, Wifi } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';

export default function AppLayout({ children }) {
  const location = useLocation();
  const { selectedLocation, infoPanelOpen, locations } = useAppContext();
  const navigate = useNavigate();
  const isMapPage = location.pathname === '/map';
  const alertCount = locations.filter((item) => item.status !== 'no_change').length;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-navy-950">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden">
        {/* Top header */}
        <header className="flex-shrink-0 h-14 glass-panel-dark border-b border-cyan-500/10 flex items-center px-4 gap-4 z-20">
          {/* Brand */}
          <div className="flex items-center gap-2 mr-2">
            <span className="text-cyan-400 font-bold text-sm text-glow-cyan hidden sm:block">CLIMATE-06</span>
            <span className="text-slate-600 text-xs hidden md:block">|</span>
            <span className="text-slate-500 text-xs hidden md:block">Satellite Road Network Monitor</span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Signal */}
            <div className="hidden sm:flex items-center gap-1.5">
              <Wifi size={12} className="text-cyan-400" />
              <span className="text-xs text-cyan-400">Demo data</span>
            </div>

            {/* Alerts button */}
            <button
              onClick={() => navigate('/alerts')}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-panel text-sm text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <Bell size={14} />
              <span className="hidden sm:block text-xs">Alerts</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{alertCount}</span>
            </button>

            {/* Demo badge */}
            <div className="hidden lg:flex items-center gap-1 px-2 py-1 rounded-md bg-amber-900/30 border border-amber-500/20">
              <span className="text-xs text-amber-400 font-medium">Demo Mode</span>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <div className="flex-1 relative overflow-hidden">
          {children}

          {/* Info Panel overlay (for map page) */}
          {isMapPage && infoPanelOpen && selectedLocation && (
            <div className="absolute top-0 right-0 h-full z-20">
              <InfoPanel />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
