import { Station, StationStatus, StationType, Coordinates } from './types';

// Mock coordinates approximating the M3 Line route (Bat Yam -> Holon -> Kiryat Ono -> Petah Tikva -> Herzliya + Airport Branch)
// NOTE: These are approximate geographical locations for the schematic stations.

export const STATIONS: Station[] = [
  // Bat Yam Section
  {
    id: '1',
    code: 'M3001-TS01',
    name: 'Terminus Bat Yam',
    type: StationType.TERMINUS,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0132, lng: 34.7480 },
    description: 'Southern terminus located in Bat Yam.'
  },
  {
    id: '2',
    code: 'M3003-ST01',
    name: 'Bat Yam Hakomemiyut',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0145, lng: 34.7550 }
  },
  {
    id: '3',
    code: 'M3005-ST01',
    name: 'Bat Yam Yoseftal',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0160, lng: 34.7650 }
  },
  // Holon Section
  {
    id: '4',
    code: 'M3007-ST01',
    name: 'Holon Yoseftal',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0175, lng: 34.7750 }
  },
  {
    id: '5',
    code: 'M3009-ST01',
    name: 'Golda Meir',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0120, lng: 34.7850 }
  },
  {
    id: '6',
    code: 'M3011-ST01',
    name: 'Holon Center',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0180, lng: 34.7950 }
  },
  {
    id: '7',
    code: 'M3013-ST01',
    name: 'HaMelacha',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0220, lng: 34.8050 }
  },
  {
    id: '8',
    code: 'M3015-ST01',
    name: 'Holon I.A.',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0250, lng: 34.8150 }
  },
  // Central/East Section
  {
    id: '9',
    code: 'M3017-ST01',
    name: 'Ariel Sharon Park',
    type: StationType.STATION,
    status: StationStatus.PLANNING,
    coordinates: { lat: 32.0350, lng: 34.8250 }
  },
  {
    id: '10',
    code: 'M3019-ST01',
    name: 'Bik\'at Ono',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0450, lng: 34.8350 }
  },
  {
    id: '11',
    code: 'M3021-ST01',
    name: 'Yigal Alon',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0520, lng: 34.8450 }
  },
  {
    id: '12',
    code: 'M3023-ST01',
    name: 'Tel HaShomer Hospital',
    type: StationType.STATION,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.0490, lng: 34.8520 },
    description: 'Main access point for Sheba Medical Center.'
  },
  {
    id: '13',
    code: 'M3025-ST01',
    name: 'Shlomo Hamelech',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0650, lng: 34.8600 }
  },
  // Petah Tikva / Givat Shmuel
  {
    id: '14',
    code: 'M3027-ST01',
    name: 'Levi Eshkol',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0750, lng: 34.8650 }
  },
  {
    id: '15',
    code: 'M3029-ST01',
    name: 'Kfar Ganim',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.0820, lng: 34.8700 }
  },
  {
    id: '16',
    code: 'M3031-ST01',
    name: 'Beilinson Hospital',
    type: StationType.STATION,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.0910, lng: 34.8750 }
  },
  {
    id: '17',
    code: 'M3033-ST01',
    name: 'Kiryat Arye I.A.',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1050, lng: 34.8650 }
  },
  {
    id: '18',
    code: 'M3035-ST01',
    name: 'Kiryat Arye Train Station',
    type: StationType.STATION,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.1100, lng: 34.8620 }
  },
  // North Section
  {
    id: '19',
    code: 'M3037-ST01',
    name: 'Ramat Hachayal - Ha\'arad',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1150, lng: 34.8450 }
  },
  {
    id: '20',
    code: 'M3039-ST01',
    name: 'Pinchas Rosen',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1220, lng: 34.8350 }
  },
  {
    id: '21',
    code: 'M3041-ST01',
    name: 'Kiryat Shaul',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1300, lng: 34.8300 }
  },
  {
    id: '22',
    code: 'M3043-ST01',
    name: 'Glilot',
    type: StationType.STATION,
    status: StationStatus.PLANNING,
    coordinates: { lat: 32.1450, lng: 34.8200 }
  },
  {
    id: '23',
    code: 'M3045-ST01',
    name: 'Glilot North',
    type: StationType.STATION,
    status: StationStatus.PLANNING,
    coordinates: { lat: 32.1520, lng: 34.8220 }
  },
  {
    id: '24',
    code: 'M3047-ST01',
    name: 'Ramat HaSharon E.A.',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1580, lng: 34.8350 }
  },
  {
    id: '25',
    code: 'M3049-ST01',
    name: 'Herzliya E.A.',
    type: StationType.STATION,
    status: StationStatus.UNDER_CONSTRUCTION,
    coordinates: { lat: 32.1650, lng: 34.8400 }
  },
  {
    id: '26',
    code: 'M3051-TS01',
    name: 'Herzliya Terminus',
    type: StationType.TERMINUS,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.1700, lng: 34.8450 }
  },
  // Airport Branch
  {
    id: '27',
    code: 'M3101-CO01',
    name: 'Ben Gurion Crossover',
    type: StationType.STATION,
    status: StationStatus.PLANNING,
    coordinates: { lat: 32.0050, lng: 34.8600 }
  },
  {
    id: '28',
    code: 'M3102-ST01',
    name: 'Ben Gurion Airport',
    type: StationType.STATION,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.0004, lng: 34.8706 },
    description: 'Direct connection to Terminal 3.'
  },
  // Depots
  {
    id: '29',
    code: 'M3202-DP01',
    name: 'Mesubim Depot',
    type: StationType.DEPOT,
    status: StationStatus.OPERATIONAL,
    coordinates: { lat: 32.0300, lng: 34.8400 },
    description: 'Main maintenance and stabling facility.'
  }
];

export const MAP_CENTER: Coordinates = { lat: 32.0853, lng: 34.7818 }; // Tel Aviv Center
export const MAP_ZOOM = 12;