import { NavLink } from 'react-router-dom';
import {
  Satellite, Map, Database, GitCompare, BarChart3,
  Bell, FileText, ChevronLeft, ChevronRight,
  Activity, Shield
} from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import clsx from 'clsx';

const navItems = [
  { path: '/', icon: Satellite, label: 'Home', exact: true },
  { path: '/map', icon: Map, label: 'Live Map' },
  { path: '/dataset', icon: Database, label: 'Dataset Explorer' },
  { path: '/comparison', icon: GitCompare, label: 'Temporal Comparison' },
  { path: '/analysis', icon: BarChart3, label: 'Road Analysis' },
  { path: '/alerts', icon: Bell, label: 'Alerts' },
  { path: '/reports', icon: FileText, label: 'Reports' },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, locations } = useAppContext();
  const alertCount = locations.filter((location) => location.status !== 'no_change').length;
  const items = navItems.map((item) => item.path === '/alerts' ? { ...item, badge: alertCount } : item);

  return (
    <aside
      className={clsx(
        'relative flex-shrink-0 h-full flex flex-col transition-all duration-300 ease-in-out',
        'bg-navy-900/95 backdrop-blur-md border-r border-cyan-500/10 z-30',
        sidebarOpen ? 'w-56 max-sm:w-16' : 'w-16'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-cyan-500/10">
        <div className="relative flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
            <Satellite size={16} className="text-navy-900" />
          </div>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-navy-900 animate-pulse" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden whitespace-nowrap max-sm:hidden">
            <div className="text-cyan-400 font-bold text-sm leading-tight text-glow-cyan">CLIMATE-06</div>
            <div className="text-slate-500 text-xs leading-tight">Road Monitor</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {items.map(({ path, icon: Icon, label, badge, exact }) => (
          <NavLink
            key={path}
            to={path}
            end={exact}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative',
                isActive
                  ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/20'
                  : 'text-slate-400 hover:text-cyan-400 hover:bg-navy-700/50'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && (
                  <span className="text-sm font-medium flex-1 truncate max-sm:hidden">{label}</span>
                )}
                {sidebarOpen && badge && (
                  <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center max-sm:hidden">
                    {badge}
                  </span>
                )}
                {!sidebarOpen && badge && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
                {!sidebarOpen && (
                  <div className="absolute left-14 bg-navy-800 border border-cyan-500/20 text-sm text-slate-200 px-3 py-2 rounded-lg invisible group-hover:visible whitespace-nowrap z-50 shadow-xl">
                    {label}
                  </div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Status */}
      {sidebarOpen && (
        <div className="px-4 py-3 border-t border-cyan-500/10 max-sm:hidden">
          <div className="flex items-center gap-2 mb-1">
            <Activity size={12} className="text-green-400" />
            <span className="text-xs text-green-400 font-medium">System Online</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={12} className="text-cyan-500" />
            <span className="text-xs text-slate-500">Demo Mode Active</span>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-navy-800 border border-cyan-500/20 rounded-full flex items-center justify-center text-cyan-400 hover:text-cyan-300 hover:bg-navy-700 transition-all z-40 shadow-lg max-sm:hidden"
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  );
}
