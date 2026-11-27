import { createContext, useContext, useState, useCallback } from 'react';
import locations from '../data/locations.json';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [infoPanelOpen, setInfoPanelOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState('street');
  const [showExistingRoads, setShowExistingRoads] = useState(true);
  const [showNewRoads, setShowNewRoads] = useState(true);
  const [mapCenter, setMapCenter] = useState([17.3850, 78.4867]);
  const [mapZoom, setMapZoom] = useState(6);
  const [alertFilter, setAlertFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState('home');

  const selectLocation = useCallback((location) => {
    setSelectedLocation(location);
    setInfoPanelOpen(true);
    if (location) {
      setMapCenter([location.lat, location.lng]);
      setMapZoom(location.zoom || 13);
    }
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedLocation(null);
    setInfoPanelOpen(false);
  }, []);

  const getFilteredAlerts = useCallback(() => {
    if (alertFilter === 'all') return locations;
    if (alertFilter === 'new_road') return locations.filter(l => l.status === 'new_road');
    if (alertFilter === 'no_change') return locations.filter(l => l.status === 'no_change');
    if (alertFilter === 'possible_change') return locations.filter(l => l.status === 'possible_change');
    return locations;
  }, [alertFilter]);

  const value = {
    locations,
    selectedLocation,
    sidebarOpen,
    infoPanelOpen,
    activeLayer,
    showExistingRoads,
    showNewRoads,
    mapCenter,
    mapZoom,
    alertFilter,
    searchQuery,
    currentPage,
    selectLocation,
    clearSelection,
    setSidebarOpen,
    setInfoPanelOpen,
    setActiveLayer,
    setShowExistingRoads,
    setShowNewRoads,
    setMapCenter,
    setMapZoom,
    setAlertFilter,
    setSearchQuery,
    setCurrentPage,
    getFilteredAlerts,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
