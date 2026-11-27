import { useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useAppContext } from '../../hooks/useAppContext';
import { MapControlsInner } from './MapControls';
import MapLegend from './MapLegend';
import roadNetworks from '../../data/road_networks.json';
import roadChanges from '../../data/road_changes.json';
import clsx from 'clsx';

const statusColors = {
  new_road: { fill: '#ef4444', border: '#dc2626', glow: 'rgba(239,68,68,0.6)' },
  no_change: { fill: '#22c55e', border: '#16a34a', glow: 'rgba(34,197,94,0.6)' },
  possible_change: { fill: '#eab308', border: '#ca8a04', glow: 'rgba(234,179,8,0.6)' },
};

function createCustomIcon(status, isSelected) {
  const c = statusColors[status] || statusColors.no_change;
  const size = isSelected ? 20 : 14;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size + 12}" height="${size + 12}" viewBox="0 0 ${size+12} ${size+12}">
      ${isSelected ? `<circle cx="${(size+12)/2}" cy="${(size+12)/2}" r="${size/2+4}" fill="${c.glow}" opacity="0.4"/>` : ''}
      <circle cx="${(size+12)/2}" cy="${(size+12)/2}" r="${size/2}" fill="${c.fill}" stroke="${c.border}" stroke-width="2"/>
      <circle cx="${(size+12)/2}" cy="${(size+12)/2}" r="${size/4}" fill="white" opacity="0.6"/>
    </svg>
  `;
  return L.divIcon({
    className: '',
    html: svg,
    iconSize: [size + 12, size + 12],
    iconAnchor: [(size + 12) / 2, (size + 12) / 2],
    popupAnchor: [0, -(size + 12) / 2 - 4],
  });
}

function MapController() {
  const { mapCenter, mapZoom } = useAppContext();
  const map = useMap();

  useEffect(() => {
    map.flyTo(mapCenter, mapZoom, { duration: 1.2 });
  }, [mapCenter, mapZoom]);

  return null;
}

function RoadLayer({ features, showExisting, showNew }) {
  const existingStyle = {
    color: '#22c55e',
    weight: 3,
    opacity: 0.85,
    dashArray: null,
  };
  const newStyle = {
    color: '#ef4444',
    weight: 4,
    opacity: 0.95,
    dashArray: '8, 4',
  };
  const possibleStyle = {
    color: '#eab308',
    weight: 4,
    opacity: 0.95,
    dashArray: '3, 5',
  };

  const filtered = features.filter(f => {
    if (f.properties.roadType === 'existing') return showExisting;
    if (f.properties.roadType === 'new') return showNew;
    return true;
  });

  if (filtered.length === 0) return null;

  return (
    <GeoJSON
      key={`${filtered.map((feature) => feature.id).join('-')}:${showExisting}:${showNew}`}
      data={{ type: 'FeatureCollection', features: filtered }}
      style={(feature) => {
        if (feature.properties.roadType !== 'new') return existingStyle;
        return feature.properties.alertStatus === 'possible_change' ? possibleStyle : newStyle;
      }}
      onEachFeature={(feature, layer) => {
        const p = feature.properties;
        layer.bindTooltip(`
          <div style="color:#e2e8f0;font-size:12px;font-weight:600">${p.name}</div>
          <div style="color:#94a3b8;font-size:11px">${p.category} · ${p.length_km} km</div>
          ${p.roadType === 'new' ? `<div style="color:#ef4444;font-size:10px;margin-top:2px">⚠ ${p.note || 'NEW — DEMO'}</div>` : ''}
        `, { 
          className: 'leaflet-tooltip-custom',
          sticky: true 
        });
      }}
    />
  );
}

export default function InteractiveMap() {
  const {
    locations,
    selectedLocation,
    selectLocation,
    activeLayer,
    showExistingRoads,
    showNewRoads,
  } = useAppContext();

  const osmUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  const satUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  const visibleRoads = selectedLocation
    ? roadNetworks.features.filter((feature) => feature.properties.locationId === selectedLocation.id)
    : roadNetworks.features;
  const selectedBoundary = selectedLocation
    ? roadChanges.features.filter((feature) => feature.properties.locationId === selectedLocation.id)
    : [];

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[16.5, 80.6]}
        zoom={7}
        className="w-full h-full"
        zoomControl={false}
        attributionControl={true}
      >
        <MapController />

        {/* Base layers */}
        {activeLayer === 'street' ? (
          <TileLayer
            url={osmUrl}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            maxZoom={19}
          />
        ) : (
          <>
            <TileLayer
              url={satUrl}
              attribution='&copy; <a href="https://www.esri.com">Esri</a>, Maxar, Earthstar Geographics'
              maxZoom={19}
            />
          </>
        )}

        {selectedBoundary.length > 0 && (
        <GeoJSON
          key={selectedLocation.id}
          data={{ type: 'FeatureCollection', features: selectedBoundary }}
          style={() => ({
            color: '#22d3ee',
            weight: 2,
            opacity: 0.9,
            fillColor: '#22d3ee',
            fillOpacity: 0.06,
            dashArray: '5, 6',
          })}
          />
        )}

        {/* Road Networks */}
        <RoadLayer
          features={visibleRoads}
          showExisting={showExistingRoads}
          showNew={showNewRoads}
        />

        {/* Location Markers */}
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={createCustomIcon(loc.status, selectedLocation?.id === loc.id)}
            eventHandlers={{ click: () => selectLocation(loc) }}
          >
            <Popup className="climate06-popup">
              <div className="p-1">
                <div className="text-sm font-bold text-slate-100 mb-1">{loc.name}</div>
                <div className="text-xs text-slate-400 mb-2">{loc.state} · {loc.lat.toFixed(3)}°N, {loc.lng.toFixed(3)}°E</div>
                <div className={clsx(
                  'text-xs font-semibold px-2 py-1 rounded-full inline-block',
                  loc.status === 'new_road' ? 'status-new-road' :
                  loc.status === 'no_change' ? 'status-no-change' : 'status-possible-change'
                )}>
                  {loc.status === 'new_road' ? '🔴 New Road Detected' :
                   loc.status === 'no_change' ? '🟢 No Significant Changes' : '🟡 Possible Change'}
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  Confidence: <span className="text-cyan-400 font-semibold">{loc.confidence}%</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        <MapControlsInner />
        <MapLegend />
      </MapContainer>
    </div>
  );
}

