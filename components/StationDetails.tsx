import React from 'react';
import { Navigation, X, Construction, Train, Info } from 'lucide-react';
import { Station, StationStatus, StationType } from '../types';

interface StationDetailsProps {
  station: Station | null;
  onClose: () => void;
}

const StationDetails: React.FC<StationDetailsProps> = ({ station, onClose }) => {
  if (!station) return null;

  const isOperational = station.status === StationStatus.OPERATIONAL;
  const statusColor = isOperational ? 'text-metro-blue' : 'text-metro-orange';
  const statusBg = isOperational ? 'bg-blue-100' : 'bg-orange-100';
  
  // Use custom link if available, otherwise generate default Waze link
  const wazeUrl = station.externalLink && station.externalLink.length > 0
    ? station.externalLink 
    : `https://waze.com/ul?ll=${station.coordinates.lat},${station.coordinates.lng}&navigate=yes`;

  return (
    <div className="absolute bottom-0 left-0 right-0 md:left-4 md:bottom-4 md:w-96 md:right-auto z-[1000] p-4">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 animate-slide-up">
        {/* Header */}
        <div className="relative h-24 bg-gradient-to-r from-metro-blue to-blue-800 p-4 flex items-end">
            <button 
                onClick={onClose}
                className="absolute top-3 right-3 text-white/80 hover:text-white bg-black/20 hover:bg-black/30 rounded-full p-1 transition-colors"
            >
                <X size={20} />
            </button>
            <div className="text-white">
                <div className="text-xs font-mono opacity-80 mb-1">{station.code}</div>
                <h2 className="text-2xl font-bold leading-tight">{station.name}</h2>
            </div>
        </div>

        {/* Body */}
        <div className="p-5">
            <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusBg} ${statusColor} flex items-center gap-1`}>
                    {isOperational ? <Train size={12} /> : <Construction size={12} />}
                    {station.status.replace('_', ' ')}
                </span>
                <span className="text-gray-400 text-xs font-medium px-2 border-l border-gray-200">
                    {station.type}
                </span>
            </div>

            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {station.description || `Station located at coordinates ${station.coordinates.lat.toFixed(4)}, ${station.coordinates.lng.toFixed(4)}. Part of the M3 Metro Line project.`}
            </p>

            {/* Actions */}
            <div className="grid grid-cols-1 gap-3">
                <a 
                    href={wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#33ccff] hover:bg-[#2db6e6] text-white font-bold py-3 px-4 rounded-lg shadow transition-colors w-full"
                >
                    <Navigation size={18} fill="currentColor" />
                    Navigate
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StationDetails;