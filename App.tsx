import React, { useState, useCallback } from 'react';
import L from 'leaflet';
import { Edit } from 'lucide-react';
import AppMap from './components/AppMap';
import StationDetails from './components/StationDetails';
import StationList from './components/StationList';
import StationEditor from './components/StationEditor';
import Controls from './components/Controls';
import { STATIONS, MAP_CENTER, MAP_ZOOM } from './constants';
import { Station, Coordinates } from './types';

function App() {
  // Move STATIONS to state to allow editing
  const [stations, setStations] = useState<Station[]>(STATIONS);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [isListView, setIsListView] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  
  // Hack to access map instance for zoom controls outside map container
  const [mapInstance, setMapInstance] = useState<L.Map | null>(null);

  const handleStationSelect = useCallback((station: Station) => {
    // We need to find the latest version of the station from state
    const currentStationData = stations.find(s => s.id === station.id) || station;
    setSelectedStation(currentStationData);
    setIsListView(false); 
  }, [stations]);

  const handleSaveStations = (updatedStations: Station[]) => {
    setStations(updatedStations);
    
    // If a station is currently selected, update it too
    if (selectedStation) {
        const updatedSelected = updatedStations.find(s => s.id === selectedStation.id);
        if (updatedSelected) {
            setSelectedStation(updatedSelected);
        }
    }
  };

  const handleLocateMe = useCallback(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLoc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(newLoc);
          mapInstance?.flyTo([newLoc.lat, newLoc.lng], 15);
        },
        (error) => {
          console.error("Error getting location", error);
          alert("Could not access your location. Please ensure permissions are granted.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
    }
  }, [mapInstance]);

  const handleZoomIn = () => mapInstance?.zoomIn();
  const handleZoomOut = () => mapInstance?.zoomOut();

  return (
    <div className="relative w-full h-full font-sans text-gray-900 bg-gray-100 overflow-hidden">
      
      {/* Map Layer */}
      <div className="absolute inset-0 z-0">
        <AppMap 
          stations={stations}
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          selectedStationId={selectedStation?.id}
          onSelectStation={handleStationSelect}
          userLocation={userLocation}
          setMapInstance={setMapInstance}
        />
      </div>

      {/* UI Overlays */}
      <div className="pointer-events-none absolute inset-0 z-[1000] flex flex-col justify-between">
        {/* Top Bar */}
        <header className="pointer-events-auto bg-white/90 backdrop-blur-md p-4 shadow-sm border-b border-gray-200 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-metro-blue rounded text-white flex items-center justify-center font-bold text-lg">M3</div>
             <div>
               <h1 className="font-bold text-lg leading-none text-metro-dark">Metro Navigator</h1>
               <p className="text-xs text-gray-500 uppercase tracking-widest">Metro Line 3</p>
             </div>
          </div>
          
          {/* Edit Button */}
          <button 
            onClick={() => setIsEditorOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-metro-dark text-sm font-medium rounded-lg transition-colors border border-gray-200"
          >
            <Edit size={16} />
            <span className="hidden sm:inline">Edit Links</span>
          </button>
        </header>

        {/* Floating Controls (Bottom Right) */}
        <div className="pointer-events-auto">
             {/* Positioned via absolute in component */}
        </div>
      </div>

      {/* Interactive Floating Elements */}
      <Controls 
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onLocateMe={handleLocateMe}
        onToggleList={() => setIsListView(!isListView)}
        isListView={isListView}
      />

      {/* Bottom Sheet Details */}
      <StationDetails 
        station={selectedStation} 
        onClose={() => setSelectedStation(null)} 
      />

      {/* Station List Sidebar */}
      <StationList 
        stations={stations} 
        isOpen={isListView} 
        onSelect={handleStationSelect}
        onClose={() => setIsListView(false)}
      />

      {/* Editor Modal */}
      <StationEditor 
        stations={stations}
        isOpen={isEditorOpen}
        onSave={handleSaveStations}
        onClose={() => setIsEditorOpen(false)}
      />

    </div>
  );
}

export default App;