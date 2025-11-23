import L from 'leaflet';
import { StationStatus, StationType } from '../types';

export const createStationIcon = (type: StationType, status: StationStatus) => {
  // Color logic
  let fillColor = '#ff671f'; // Metro Orange (Default/Construction)
  if (status === StationStatus.OPERATIONAL) {
    fillColor = '#0057b7'; // Metro Blue
  }
  
  // Depot special color
  if (type === StationType.DEPOT) {
    fillColor = '#1f2937'; // Dark Gray
  }

  // Size logic
  const isMajor = type === StationType.TERMINUS || type === StationType.DEPOT;
  const size = isMajor ? 32 : 24;
  
  // SVG Location Pin Icon
  // The path draws a pin shape. We set the fill color dynamically.
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fillColor}" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3" fill="white"></circle>
    </svg>
  `;

  return L.divIcon({
    className: 'custom-pin-icon',
    html: `<div class="drop-shadow-md hover:scale-125 transition-transform duration-200 origin-bottom">${svgIcon}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size], // Anchor at bottom tip
    popupAnchor: [0, -size] // Popup above the pin
  });
};