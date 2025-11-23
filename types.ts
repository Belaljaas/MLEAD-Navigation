export enum StationStatus {
  OPERATIONAL = 'OPERATIONAL',
  UNDER_CONSTRUCTION = 'UNDER_CONSTRUCTION',
  PLANNING = 'PLANNING'
}

export enum StationType {
  STATION = 'STATION',
  DEPOT = 'DEPOT',
  TERMINUS = 'TERMINUS'
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Station {
  id: string;
  code: string;
  name: string;
  type: StationType;
  status: StationStatus;
  coordinates: Coordinates;
  description?: string;
  externalLink?: string; // Custom link override
}