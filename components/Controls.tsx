import React from 'react';
import { Plus, Minus, List, MapPin, Map as MapIcon } from 'lucide-react';

interface ControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onLocateMe: () => void;
  onToggleList: () => void;
  isListView: boolean;
}

const ControlButton: React.FC<{ onClick: () => void; icon: React.ReactNode; label?: string }> = ({ onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className="bg-white hover:bg-gray-50 text-metro-dark p-3 rounded-full shadow-lg border border-gray-200 transition-all active:scale-95 flex items-center justify-center"
    title={label}
  >
    {icon}
  </button>
);

const Controls: React.FC<ControlsProps> = ({ onZoomIn, onZoomOut, onLocateMe, onToggleList, isListView }) => {
  return (
    <div className="absolute right-4 bottom-24 md:bottom-8 flex flex-col gap-3 z-[1000]">
      <div className="flex flex-col gap-1 bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-lg border border-gray-200">
        <button onClick={onZoomIn} className="p-3 hover:bg-gray-100 rounded-full transition-colors text-metro-dark">
            <Plus size={20} />
        </button>
        <div className="h-px w-6 bg-gray-200 mx-auto"></div>
        <button onClick={onZoomOut} className="p-3 hover:bg-gray-100 rounded-full transition-colors text-metro-dark">
            <Minus size={20} />
        </button>
      </div>

      <ControlButton onClick={onLocateMe} icon={<MapPin size={20} className="text-metro-blue" />} label="My Location" />
      
      <ControlButton 
        onClick={onToggleList} 
        icon={isListView ? <MapIcon size={20} /> : <List size={20} />} 
        label={isListView ? "Show Map" : "Show List"} 
      />
    </div>
  );
};

export default Controls;
