export interface Destination {
  name: string;
  description: string;
  category: 'spiritual' | 'adventure' | 'beach' | 'hill-station' | 'heritage' | 'wildlife';
  bestTime: string;
}

export interface State {
  name: string;
  destinations: Destination[];
}

export const indianStates: State[] = [
  {
    name: "Himachal Pradesh",
    destinations: [
      { name: "Shimla", description: "Queen of Hills", category: "hill-station", bestTime: "March-June" },
      { name: "Manali", description: "Adventure Paradise", category: "adventure", bestTime: "October-February" },
      { name: "Dharamshala", description: "Home of Dalai Lama", category: "spiritual", bestTime: "March-June" },
      { name: "Kasol", description: "Mini Israel of India", category: "adventure", bestTime: "March-May" },
      { name: "Spiti Valley", description: "Cold Desert Mountain", category: "adventure", bestTime: "June-September" },
      { name: "Dalhousie", description: "Colonial Charm", category: "hill-station", bestTime: "April-June" },
    ]
  },
  {
    name: "Uttarakhand",
    destinations: [
      { name: "Rishikesh", description: "Yoga Capital", category: "spiritual", bestTime: "September-November" },
      { name: "Mussoorie", description: "Queen of Hills", category: "hill-station", bestTime: "April-June" },
      { name: "Nainital", description: "Lake District", category: "hill-station", bestTime: "March-June" },
      { name: "Haridwar", description: "Gateway to Gods", category: "spiritual", bestTime: "February-March" },
      { name: "Auli", description: "Skiing Destination", category: "adventure", bestTime: "November-March" },
      { name: "Jim Corbett", description: "Tiger Reserve", category: "wildlife", bestTime: "November-June" },
    ]
  },
  {
    name: "Rajasthan",
    destinations: [
      { name: "Jaipur", description: "Pink City", category: "heritage", bestTime: "November-February" },
      { name: "Udaipur", description: "City of Lakes", category: "heritage", bestTime: "October-March" },
      { name: "Jaisalmer", description: "Golden City", category: "heritage", bestTime: "November-February" },
      { name: "Jodhpur", description: "Blue City", category: "heritage", bestTime: "October-March" },
      { name: "Pushkar", description: "Sacred Lake", category: "spiritual", bestTime: "October-March" },
      { name: "Mount Abu", description: "Hill Station", category: "hill-station", bestTime: "November-February" },
    ]
  },
  {
    name: "Goa",
    destinations: [
      { name: "North Goa", description: "Beach Paradise", category: "beach", bestTime: "November-February" },
      { name: "South Goa", description: "Peaceful Beaches", category: "beach", bestTime: "November-February" },
      { name: "Old Goa", description: "Portuguese Heritage", category: "heritage", bestTime: "November-March" },
      { name: "Panjim", description: "Capital City", category: "heritage", bestTime: "November-February" },
      { name: "Dudhsagar Falls", description: "Majestic Waterfall", category: "adventure", bestTime: "July-September" },
    ]
  },
  {
    name: "Kerala",
    destinations: [
      { name: "Munnar", description: "Tea Gardens", category: "hill-station", bestTime: "September-March" },
      { name: "Alleppey", description: "Backwaters", category: "beach", bestTime: "November-February" },
      { name: "Kochi", description: "Queen of Arabian Sea", category: "heritage", bestTime: "October-February" },
      { name: "Wayanad", description: "Green Paradise", category: "adventure", bestTime: "October-May" },
      { name: "Kovalam", description: "Beach Town", category: "beach", bestTime: "September-March" },
      { name: "Thekkady", description: "Wildlife Sanctuary", category: "wildlife", bestTime: "September-March" },
    ]
  },
  {
    name: "Tamil Nadu",
    destinations: [
      { name: "Ooty", description: "Nilgiri Queen", category: "hill-station", bestTime: "April-June" },
      { name: "Mahabalipuram", description: "Shore Temple", category: "heritage", bestTime: "November-February" },
      { name: "Rameshwaram", description: "Sacred Island", category: "spiritual", bestTime: "October-April" },
      { name: "Kodaikanal", description: "Princess of Hills", category: "hill-station", bestTime: "April-June" },
      { name: "Madurai", description: "Temple City", category: "spiritual", bestTime: "October-March" },
    ]
  },
  {
    name: "Karnataka",
    destinations: [
      { name: "Coorg", description: "Scotland of India", category: "hill-station", bestTime: "October-March" },
      { name: "Hampi", description: "Ancient Ruins", category: "heritage", bestTime: "October-February" },
      { name: "Mysore", description: "City of Palaces", category: "heritage", bestTime: "October-February" },
      { name: "Bangalore", description: "Garden City", category: "heritage", bestTime: "October-February" },
      { name: "Gokarna", description: "Serene Beaches", category: "beach", bestTime: "October-March" },
    ]
  },
  {
    name: "Maharashtra",
    destinations: [
      { name: "Mumbai", description: "City of Dreams", category: "heritage", bestTime: "November-February" },
      { name: "Lonavala", description: "Monsoon Destination", category: "hill-station", bestTime: "July-September" },
      { name: "Mahabaleshwar", description: "Strawberry City", category: "hill-station", bestTime: "October-June" },
      { name: "Ajanta Caves", description: "Ancient Art", category: "heritage", bestTime: "November-March" },
      { name: "Alibaug", description: "Beach Getaway", category: "beach", bestTime: "November-February" },
    ]
  },
  {
    name: "Jammu & Kashmir",
    destinations: [
      { name: "Srinagar", description: "Paradise on Earth", category: "hill-station", bestTime: "April-October" },
      { name: "Gulmarg", description: "Meadow of Flowers", category: "adventure", bestTime: "December-February" },
      { name: "Pahalgam", description: "Valley of Shepherds", category: "adventure", bestTime: "April-October" },
      { name: "Leh", description: "Land of High Passes", category: "adventure", bestTime: "May-September" },
      { name: "Ladakh", description: "Cold Desert", category: "adventure", bestTime: "June-September" },
    ]
  },
  {
    name: "West Bengal",
    destinations: [
      { name: "Darjeeling", description: "Queen of Hills", category: "hill-station", bestTime: "April-June" },
      { name: "Kolkata", description: "City of Joy", category: "heritage", bestTime: "October-March" },
      { name: "Sundarbans", description: "Mangrove Forest", category: "wildlife", bestTime: "September-March" },
      { name: "Kalimpong", description: "Hill Station", category: "hill-station", bestTime: "March-May" },
    ]
  },
];

export const travelInterests = [
  { id: 'spiritual', label: 'Spiritual & Religious', icon: '🕉️' },
  { id: 'adventure', label: 'Adventure & Trekking', icon: '🏔️' },
  { id: 'beach', label: 'Beach & Relaxation', icon: '🏖️' },
  { id: 'heritage', label: 'Heritage & Culture', icon: '🏛️' },
  { id: 'wildlife', label: 'Wildlife & Nature', icon: '🦁' },
  { id: 'hill-station', label: 'Hill Stations', icon: '⛰️' },
];

export const transportModes = [
  { id: 'flight', label: 'Flight', icon: '✈️', speed: 'Fast', cost: 'High' },
  { id: 'train', label: 'Train', icon: '🚂', speed: 'Medium', cost: 'Low' },
  { id: 'bus', label: 'Bus', icon: '🚌', speed: 'Slow', cost: 'Very Low' },
  { id: 'car', label: 'Private Car', icon: '🚗', speed: 'Medium', cost: 'Medium' },
];