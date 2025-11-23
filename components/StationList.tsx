import React from 'react';
import { Station, StationStatus } from '../types';
import { Train, Construction, ChevronRight } from 'lucide-react';

interface StationListProps {
  stations: Station[];
  isOpen: boolean;
  onSelect: (station: Station) => void;
  onClose: () => void;
}

const StationList: React.FC<StationListProps> = ({ stations, isOpen, onSelect, onClose }) => {
  // Filter visual trick: if not open, translate off screen
  const translateClass = isOpen ? 'translate-x-0' : 'translate-x-full';

  return (
    <div className={`absolute top-0 right-0 h-full w-full md:w-96 bg-white z-[2000] shadow-2xl transform transition-transform duration-300 ease-in-out ${translateClass} flex flex-col`}>
      <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-metro-gray">
        <h2 className="text-lg font-bold text-metro-dark">All Stations ({stations.length})</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-800 p-2">Close</button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {stations.map(station => (
          <button 
            key={station.id}
            onClick={() => onSelect(station)}
            className="w-full text-left p-4 border-b border-gray-100 hover:bg-blue-50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-start gap-3">
               <div className={`mt-1 min-w-[8px] h-2 rounded-full ${station.status === StationStatus.OPERATIONAL ? 'bg-metro-blue' : 'bg-metro-orange'}`}></div>
               <div>
                 <h3 className="font-semibold text-gray-800 group-hover:text-metro-blue transition-colors">{station.name}</h3>
                 <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                    <span className="font-mono bg-gray-100 px-1 rounded">{station.code}</span>
                    <span>•</span>
                    <span>{station.status === StationStatus.OPERATIONAL ? 'Operational' : 'In Progress'}</span>
                 </div>
               </div>
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-metro-blue" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default StationList;
