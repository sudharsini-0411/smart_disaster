// Mock data for frontend-only application
export const MOCK_USERS = {
  user: {
    id: '1',
    name: 'User',
    email: 'user',
    password: 'user',
    role: 'user',
    phone: '+91-9876543210'
  },
  admin: {
    id: '2',
    name: 'Admin',
    email: 'admin',
    password: 'admin',
    role: 'admin',
    phone: '+91-11-26701700'
  },
  ncc: {
    id: '3',
    name: 'NCC Team',
    email: 'ncc',
    password: 'ncc',
    role: 'ncc_team',
    phone: '+91-11-26195681'
  }
};

// Emergency services
export const EMERGENCY_SERVICES = [
  {
    id: 'e1',
    name: 'Delhi Fire Service',
    type: 'fire',
    phone: '101',
    alternatePhone: '+91-11-23221111',
    email: 'dfs.delhi@gov.in',
    available24x7: true
  },
  {
    id: 'e2',
    name: 'Ambulance Service (Delhi)',
    type: 'ambulance',
    phone: '102',
    alternatePhone: '+91-11-23353070',
    email: 'ambulance.delhi@gov.in',
    available24x7: true
  },
  {
    id: 'e3',
    name: 'Police Emergency',
    type: 'police',
    phone: '100',
    alternatePhone: '+91-11-23490000',
    email: 'police.delhi@gov.in',
    available24x7: true
  },
  {
    id: 'e4',
    name: 'National Emergency Number',
    type: 'emergency',
    phone: '112',
    alternatePhone: '112',
    email: 'emergency@gov.in',
    available24x7: true
  }
];

// Real rescue teams in India
export const MOCK_TEAMS = [
  {
    id: 't1',
    name: 'NDRF Delhi',
    teamLead: 'Commandant Rajesh Kumar',
    location: { lat: 28.6139, lng: 77.2090 },
    address: 'NDRF Headquarters, East Block-7, R.K. Puram, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '+91-9711077372',
    email: 'ndrf.delhi@nic.in',
    specialization: 'general',
    status: 'available',
    resources: ['medical', 'rescue', 'fire', 'flood']
  },
  {
    id: 't2',
    name: 'Indian Red Cross Delhi',
    teamLead: 'Dr. Anjali Sharma',
    location: { lat: 28.6129, lng: 77.2295 },
    address: 'Red Cross Bhawan, 1 Red Cross Road, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '+91-11-23716441',
    email: 'indredcross@vsnl.com',
    specialization: 'medical',
    status: 'available',
    resources: ['medical', 'ambulance', 'first-aid']
  },
  {
    id: 't3',
    name: 'Delhi Fire Service',
    teamLead: 'Chief Fire Officer Vikram Singh',
    location: { lat: 28.6692, lng: 77.2174 },
    address: 'Fire Station, Civil Lines, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '101',
    email: 'dfs.delhi@gov.in',
    specialization: 'fire',
    status: 'available',
    resources: ['fire', 'rescue', 'emergency']
  },
  {
    id: 't4',
    name: 'NCC Disaster Response Team',
    teamLead: 'DG NCC',
    location: { lat: 28.5583, lng: 77.1610 },
    address: 'West Block 4, RK Puram, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '+91-11-26195681',
    email: 'dg.ncc@gov.in',
    specialization: 'general',
    status: 'available',
    resources: ['volunteer', 'relief', 'logistics']
  },
  {
    id: 't5',
    name: 'NDRF Mumbai',
    teamLead: 'Inspector Suresh Nair',
    location: { lat: 19.0760, lng: 72.8777 },
    address: 'NDRF 3rd Battalion, Andheri, Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '+91-9711077372',
    email: 'ndrf.mumbai@nic.in',
    specialization: 'flood',
    status: 'available',
    resources: ['flood', 'rescue', 'medical']
  },
  {
    id: 't6',
    name: 'Indian Red Cross Mumbai',
    teamLead: 'Dr. Meera Reddy',
    location: { lat: 19.0176, lng: 72.8560 },
    address: 'Red Cross Bhavan, Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '+91-22-23634443',
    email: 'redcross.mumbai@gmail.com',
    specialization: 'medical',
    status: 'available',
    resources: ['medical', 'ambulance', 'blood-bank']
  },
  {
    id: 't7',
    name: 'NDRF Bangalore',
    teamLead: 'Commandant Kavita Desai',
    location: { lat: 12.9716, lng: 77.5946 },
    address: 'NDRF Battalion, Bangalore',
    city: 'Bangalore',
    state: 'Karnataka',
    phone: '+91-9711077372',
    email: 'ndrf.bangalore@nic.in',
    specialization: 'earthquake',
    status: 'available',
    resources: ['earthquake', 'rescue', 'medical']
  },
  {
    id: 't8',
    name: 'NDRF Chennai',
    teamLead: 'Inspector Arjun Rao',
    location: { lat: 13.0827, lng: 80.2707 },
    address: 'NDRF 4th Battalion, Arakonam, Chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    phone: '+91-9711077372',
    email: 'ndrf.chennai@nic.in',
    specialization: 'flood',
    status: 'available',
    resources: ['flood', 'cyclone', 'rescue']
  }
];

// Helper functions
export const getStorageItem = (key) => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : null;
};

export const setStorageItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const initializeStorage = () => {
  if (!getStorageItem('disasters')) {
    setStorageItem('disasters', []);
  }
  if (!getStorageItem('assignments')) {
    setStorageItem('assignments', []);
  }
};

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const findNearbyTeams = (userLat, userLng, maxDistance = 50) => {
  const teams = MOCK_TEAMS.map(team => ({
    ...team,
    distance: calculateDistance(userLat, userLng, team.location.lat, team.location.lng).toFixed(2)
  })).filter(team => parseFloat(team.distance) <= maxDistance)
    .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  
  return teams;
};

export const getEmergencyServices = () => {
  return EMERGENCY_SERVICES;
};
