import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { Station, Coordinates } from '../types';
import { createStationIcon } from './IconMarkers';

interface AppMapProps {
  stations: Station[];
  center: Coordinates;
  zoom: number;
  selectedStationId?: string;
  onSelectStation: (station: Station) => void;
  userLocation: Coordinates | null;
  setMapInstance?: (map: L.Map) => void;
}

// Helper to fly to selected station and capture map instance
const MapController: React.FC<{ 
  selectedStation?: Station; 
  userLocation: Coordinates | null;
  setMapInstance?: (map: L.Map) => void;
}> = ({ selectedStation, userLocation, setMapInstance }) => {
  const map = useMap();

  useEffect(() => {
    if (setMapInstance) {
      setMapInstance(map);
    }
  }, [map, setMapInstance]);

  useEffect(() => {
    if (selectedStation) {
      map.flyTo([selectedStation.coordinates.lat, selectedStation.coordinates.lng], 15, {
        animate: true,
        duration: 1.5
      });
    }
  }, [selectedStation, map]);

  return null;
};

const AppMap: React.FC<AppMapProps> = ({ 
  stations, 
  center, 
  zoom, 
  selectedStationId, 
  onSelectStation,
  userLocation,
  setMapInstance
}) => {

  // Calculate routes for drawing the lines
  const routeLines = useMemo(() => {
    // 1. Main Line: Sort by ID for simplicity as the mock IDs 1-26 follow the north-south route
    // We assume IDs 1 through 26 are the main spine
    const mainLineStations = stations
      .filter(s => parseInt(s.id) <= 26)
      .sort((a, b) => parseInt(a.id) - parseInt(b.id));

    const mainLineCoords = mainLineStations.map(s => [s.coordinates.lat, s.coordinates.lng] as [number, number]);

    // 2. Airport Branch: Connects from around Ariel Sharon Park (ID 9) to Ben Gurion (ID 27, 28)
    // Find the junction station (using ID 9 "Ariel Sharon Park" as the visual branch point)
    const junctionStation = stations.find(s => s.id === '9');
    const airportStations = stations
      .filter(s => parseInt(s.id) >= 27 && parseInt(s.id) <= 28)
      .sort((a, b) => parseInt(a.id) - parseInt(b.id));
    
    let airportLineCoords: [number, number][] = [];
    if (junctionStation) {
      airportLineCoords = [
        [junctionStation.coordinates.lat, junctionStation.coordinates.lng],
        ...airportStations.map(s => [s.coordinates.lat, s.coordinates.lng] as [number, number])
      ];
    }

    return { mainLineCoords, airportLineCoords };
  }, [stations]);

  return (
    <MapContainer 
      center={[center.lat, center.lng]} 
      zoom={zoom} 
      scrollWheelZoom={true} 
      zoomControl={false}
      style={{ height: '100%', width: '100%', background: '#e5e7eb' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      
      {/* Route Lines */}
      <Polyline 
        positions={routeLines.mainLineCoords} 
        pathOptions={{ color: '#0057b7', weight: 4, opacity: 0.7, lineCap: 'round', lineJoin: 'round' }} 
      />
      <Polyline 
        positions={routeLines.airportLineCoords} 
        pathOptions={{ color: '#0057b7', weight: 4, opacity: 0.7, dashArray: '10, 10', lineCap: 'round', lineJoin: 'round' }} 
      />

      {/* Markers */}
      {stations.map((station) => (
        <Marker
          key={station.id}
          position={[station.coordinates.lat, station.coordinates.lng]}
          icon={createStationIcon(station.type, station.status)}
          eventHandlers={{
            click: () => onSelectStation(station),
          }}
        >
        </Marker>
      ))}

      {userLocation && (
        <Marker 
          key="user-location"
          position={[userLocation.lat, userLocation.lng]}
          icon={createStationIcon(null as any, 'USER' as any)} 
        > 
           <Popup>You are here</Popup>
        </Marker>
      )}

      <MapController 
        selectedStation={stations.find(s => s.id === selectedStationId)} 
        userLocation={userLocation}
        setMapInstance={setMapInstance} 
      />
    </MapContainer>
  );
};

export default AppMap;