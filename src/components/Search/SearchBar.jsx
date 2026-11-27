import { useState, useRef, useEffect } from 'react';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

export default function SearchBar() {
  const { locations, selectLocation, searchQuery, setSearchQuery } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const filtered = searchQuery.length > 0
    ? locations.filter(loc =>
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.state.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : locations.slice(0, 5);

  const handleSelect = (loc) => {
    selectLocation(loc);
    setSearchQuery('');
    setIsOpen(false);
    navigate('/map');
  };

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
    setIsOpen(true);
  };

  const handleClear = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  const statusColor = {
    new_road: 'text-red-400',
    no_change: 'text-green-400',
    possible_change: 'text-yellow-400',
  };

  const statusLabel = {
    new_road: '● New Road',
    no_change: '● No Change',
    possible_change: '● Possible Change',
  };

  return (
    <div className="relative w-full max-w-sm">
      <div className={clsx(
        'flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200',
        'bg-navy-800/90 backdrop-blur-md',
        isOpen && searchQuery
          ? 'border-cyan-500/50 shadow-lg shadow-cyan-500/10'
          : 'border-cyan-500/20 hover:border-cyan-500/40'
      )}>
        <Search size={16} className="text-cyan-400 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleChange}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          placeholder="Search study areas..."
          className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none min-w-0"
        />
        {searchQuery && (
          <button onClick={handleClear} className="text-slate-500 hover:text-slate-300 flex-shrink-0">
            <X size={14} />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 glass-panel rounded-xl overflow-hidden shadow-2xl z-50 max-h-72 overflow-y-auto animate-fade-in">
          {searchQuery && filtered.length === 0 ? (
            <div className="px-4 py-3 text-sm text-slate-500 text-center">
              No study areas found
            </div>
          ) : (
            <>
              {!searchQuery && (
                <div className="px-3 py-2 text-xs text-slate-500 border-b border-cyan-500/10 font-medium uppercase tracking-wide">
                  Study Areas
                </div>
              )}
              {filtered.map((loc) => (
                <button
                  key={loc.id}
                  onMouseDown={() => handleSelect(loc)}
                  className="w-full flex items-start gap-3 px-3 py-3 hover:bg-navy-700/60 transition-colors text-left border-b border-cyan-500/5 last:border-0"
                >
                  <MapPin size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-200 font-medium truncate">{loc.name}</div>
                    <div className="text-xs text-slate-500 truncate">{loc.state}, India</div>
                  </div>
                  <span className={clsx('text-xs flex-shrink-0 font-medium', statusColor[loc.status])}>
                    {statusLabel[loc.status]}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
