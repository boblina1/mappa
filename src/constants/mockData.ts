export const categories = [
  { id: '1', name: 'Animals', icon: 'paw', active: true },
  { id: '2', name: 'Crafts', icon: 'brush', active: false },
  { id: '3', name: 'Urbex', icon: 'compass', active: false },
  { id: '4', name: 'Dance', icon: 'musical-notes', active: false },
  { id: '5', name: 'All', icon: 'grid', active: false },
];

export const recommendedLocation = {
  id: '1',
  category: 'ANIMALS',
  name: 'Bunny Cafe',
  rating: 4.7,
  reviewCount: 210,
  distance: '2 miles away',
  description: 'Enjoy coffee and pastries in the company of rescued bunnies!',
  images: [
    'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1535241749838-299277c6fc07?w=300&h=200&fit=crop',
  ],
};

export const communityGroups = [
  {
    id: '1',
    name: 'San Diego Animal Friends',
    members: '3.2k members',
    icon: 'paw',
    color: '#8B4513',
  },
  {
    id: '2',
    name: 'City Urbex Explorers',
    members: '1.5k members',
    icon: 'compass',
    color: '#B8860B',
  },
  {
    id: '3',
    name: 'UCSD Dance Society',
    members: '890 members',
    icon: 'musical-notes',
    color: '#2F4F4F',
  },
];

export const groupFilterTabs = ['All', 'My Groups', 'Public', 'University (UCSD)'];

export const privateGroups = [
  { id: '1', name: 'Animal events' },
  { id: '2', name: 'Urbex' },
  { id: '3', name: 'Dance' },
];

export const mapMarkers = [
  { id: '1', latitude: 32.7157, longitude: -117.1611, title: 'Bunny Cafe', type: 'teal' as const },
  { id: '2', latitude: 32.7250, longitude: -117.1700, title: 'Dog Park', type: 'red' as const },
  { id: '3', latitude: 32.7100, longitude: -117.1550, title: 'Cat Lounge', type: 'teal' as const },
  { id: '4', latitude: 32.7300, longitude: -117.1450, title: 'Bird Sanctuary', type: 'red' as const },
  { id: '5', latitude: 32.7200, longitude: -117.1800, title: 'Pet Store', type: 'teal' as const },
  { id: '6', latitude: 32.7050, longitude: -117.1650, title: 'Vet Clinic', type: 'teal' as const },
  { id: '7', latitude: 32.7350, longitude: -117.1350, title: 'Horse Ranch', type: 'red' as const },
  { id: '8', latitude: 32.7180, longitude: -117.1500, title: 'Aquarium', type: 'teal' as const },
];

export const memberMarkers = [
  { id: 'm1', latitude: 32.7120, longitude: -117.1580, name: 'Member' },
  { id: 'm2', latitude: 32.7220, longitude: -117.1420, name: 'Member' },
];

export const userProfile = {
  name: 'Alex K.',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  vibePoints: 750,
  stats: [
    { label: 'Visited 5 folders', points: '+100 pts' },
    { label: 'Shared group event', points: '+50 pts' },
  ],
};

export const visitHistory = [
  { id: '1', icon: 'location', title: 'Current Location', date: 'Feb 18, 2024', checked: true },
  { id: '2', icon: 'paw', title: 'Animals Location', date: 'Jan 17, 2024', checked: false },
  { id: '3', icon: 'time', title: 'Visit History', date: 'Jan 15, 2024', checked: false },
];

export const SAN_DIEGO_REGION = {
  latitude: 32.7157,
  longitude: -117.1611,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};
