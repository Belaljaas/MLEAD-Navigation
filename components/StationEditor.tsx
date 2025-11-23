import React, { useState } from 'react';
import { X, Save, Link as LinkIcon } from 'lucide-react';
import { Station } from '../types';

interface StationEditorProps {
  stations: Station[];
  isOpen: boolean;
  onSave: (updatedStations: Station[]) => void;
  onClose: () => void;
}

const StationEditor: React.FC<StationEditorProps> = ({ stations, isOpen, onSave, onClose }) => {
  // Local state to manage edits before saving
  const [editedStations, setEditedStations] = useState<Station[]>(JSON.parse(JSON.stringify(stations)));

  if (!isOpen) return null;

  const handleChange = (id: string, field: keyof Station, value: string) => {
    setEditedStations(prev => prev.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const handleSave = () => {
    onSave(editedStations);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col border border-gray-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <div className="bg-metro-blue/10 p-2 rounded-lg text-metro-blue">
                <LinkIcon size={20} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-gray-800">Edit Station Links</h2>
                <p className="text-xs text-gray-500">Customize navigation links for stations</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {editedStations.map((station) => (
            <div key={station.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{station.code}</span>
                <span className="text-sm font-semibold text-metro-dark">{station.name}</span>
              </div>
              
              <div className="grid gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Custom Link (Waze/Google Maps/etc)</label>
                  <input 
                    type="text" 
                    value={station.externalLink || ''} 
                    onChange={(e) => handleChange(station.id, 'externalLink', e.target.value)}
                    placeholder="https://..."
                    className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-metro-blue focus:border-transparent outline-none"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Leave empty to use default Waze coordinates.</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-metro-blue hover:bg-blue-700 rounded-lg shadow transition-colors"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default StationEditor;