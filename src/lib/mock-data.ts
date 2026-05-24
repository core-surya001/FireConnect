export interface Incident {
  id: string;
  severity: "Small" | "Medium" | "Severe" | "Life Threatening";
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: "Reported" | "Dispatched" | "En Route" | "On Scene" | "Resolved";
  timestamp: string;
  mediaUrl?: string;
  peopleTrapped: number;
  notes: string;
  assignedTruckId?: string;
  assignedStationId?: string;
  etaMinutes?: number;
  reporterPhone?: string;
  reporterName?: string;
}

export interface FireStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  availableTrucks: number;
  totalTrucks: number;
  activeCrews: number;
  avgResponseTime: number; // in minutes
  contactNumber: string;
}

export interface Truck {
  id: string;
  name: string;
  stationId: string;
  status: "Available" | "Dispatched" | "Staging" | "Maintenance";
  type: "Hazmat Pumper" | "Ladder Tower" | "Rescue Engine" | "Water Tender";
  crewNames: string[];
  lat: number;
  lng: number;
}

export interface WeatherCondition {
  temp: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  riskFactor: "Low" | "Medium" | "High" | "Extreme";
}

export interface SavedContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  broadcastSelected: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "Operator" | "Citizen";
  text: string;
  timestamp: string;
}

// Initial Mock Database
export const initialIncidents: Incident[] = [
  {
    id: "INC-9821",
    severity: "Severe",
    location: {
      lat: 40.730610,
      lng: -73.935242,
      address: "128 East Broadway, Manhattan, NY"
    },
    status: "En Route",
    timestamp: "2026-05-24T15:30:00+05:30",
    mediaUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=400&auto=format&fit=crop",
    peopleTrapped: 2,
    notes: "Heavy black smoke from 3rd-floor window. Occupants evacuating. Fire spreading to adjacent unit.",
    assignedTruckId: "TRK-04",
    assignedStationId: "STA-01",
    etaMinutes: 3,
    reporterPhone: "+1 (555) 019-2834",
    reporterName: "Surya Shekhar"
  },
  {
    id: "INC-9819",
    severity: "Medium",
    location: {
      lat: 40.712776,
      lng: -74.005974,
      address: "42 Chambers St, Manhattan, NY"
    },
    status: "Dispatched",
    timestamp: "2026-05-24T15:25:00+05:30",
    mediaUrl: "https://images.unsplash.com/photo-1606244864456-8bee63fdb47e?q=80&w=400&auto=format&fit=crop",
    peopleTrapped: 0,
    notes: "Electrical fire in commercial basement. Smoke filling the main lobby. Alarm triggered.",
    assignedTruckId: "TRK-01",
    assignedStationId: "STA-02",
    etaMinutes: 6,
    reporterPhone: "+1 (555) 012-3456",
    reporterName: "Elena Rostova"
  },
  {
    id: "INC-9818",
    severity: "Small",
    location: {
      lat: 40.758896,
      lng: -73.985130,
      address: "812 7th Ave, Times Square, NY"
    },
    status: "Resolved",
    timestamp: "2026-05-24T14:45:00+05:30",
    peopleTrapped: 0,
    notes: "Trash compactor fire, extinguished by building sprinkler system. Awaiting overhaul inspection.",
    assignedTruckId: "TRK-07",
    assignedStationId: "STA-01",
    reporterPhone: "+1 (555) 017-4839",
    reporterName: "Marcus Vance"
  },
  {
    id: "INC-9822",
    severity: "Life Threatening",
    location: {
      lat: 40.748440,
      lng: -73.985664,
      address: "Empire State Building, 350 5th Ave, NY"
    },
    status: "Reported",
    timestamp: "2026-05-24T15:34:00+05:30",
    peopleTrapped: 5,
    notes: "Active fire inside utility room on 82nd floor. High voltage sparks reported. Multiple alarms tripped.",
    reporterPhone: "+1 (555) 014-9988",
    reporterName: "Admin Dispatcher"
  }
];

export const fireStations: FireStation[] = [
  {
    id: "STA-01",
    name: "Station 4 - Engine Co. 12",
    address: "227 Park Row, Manhattan, NY",
    lat: 40.713500,
    lng: -74.002100,
    availableTrucks: 2,
    totalTrucks: 4,
    activeCrews: 3,
    avgResponseTime: 4.2,
    contactNumber: "+1 (555) 477-9004"
  },
  {
    id: "STA-02",
    name: "Station 10 - Lower Manhattan Squad",
    address: "124 Liberty St, Manhattan, NY",
    lat: 40.709900,
    lng: -74.013100,
    availableTrucks: 3,
    totalTrucks: 5,
    activeCrews: 2,
    avgResponseTime: 4.8,
    contactNumber: "+1 (555) 477-9010"
  },
  {
    id: "STA-03",
    name: "Station 18 - Midtown Rescue",
    address: "132 W 10th St, Greenwich Village, NY",
    lat: 40.734500,
    lng: -74.001200,
    availableTrucks: 1,
    totalTrucks: 3,
    activeCrews: 3,
    avgResponseTime: 5.1,
    contactNumber: "+1 (555) 477-9018"
  }
];

export const trucks: Truck[] = [
  {
    id: "TRK-01",
    name: "Engine 12-A",
    stationId: "STA-01",
    status: "Dispatched",
    type: "Rescue Engine",
    crewNames: ["Capt. J. Miller", "Eng. R. Davis", "FF. S. Patel"],
    lat: 40.713000,
    lng: -74.005000
  },
  {
    id: "TRK-02",
    name: "Ladder Tower 4",
    stationId: "STA-01",
    status: "Available",
    type: "Ladder Tower",
    crewNames: ["Lt. A. Wong", "FF. T. Jenkins", "FF. K. Alvarez"],
    lat: 40.713500,
    lng: -74.002100
  },
  {
    id: "TRK-04",
    name: "Hazmat Pumper 12",
    stationId: "STA-01",
    status: "Dispatched",
    type: "Hazmat Pumper",
    crewNames: ["Lt. M. Ross", "Eng. P. Sullivan", "FF. D. Kim", "FF. L. Carter"],
    lat: 40.728000,
    lng: -73.945000
  },
  {
    id: "TRK-05",
    name: "Squad 10 Heavy",
    stationId: "STA-02",
    status: "Available",
    type: "Rescue Engine",
    crewNames: ["Capt. D. Murphy", "FF. G. Hall", "FF. V. Rossi"],
    lat: 40.709900,
    lng: -74.013100
  },
  {
    id: "TRK-06",
    name: "Water Tender 18",
    stationId: "STA-03",
    status: "Available",
    type: "Water Tender",
    crewNames: ["Lt. E. Brooks", "FF. N. Ali"],
    lat: 40.734500,
    lng: -74.001200
  }
];

export const weatherCondition: WeatherCondition = {
  temp: 84, // Fahrenheit
  humidity: 32, // Percent (Low humidity increases fire hazard!)
  windSpeed: 14, // mph
  windDirection: "NW",
  riskFactor: "High"
};

export const savedContacts: SavedContact[] = [
  {
    id: "c-1",
    name: "Sarah Verma (Spouse)",
    relation: "Spouse",
    phone: "+1 (555) 789-2244",
    broadcastSelected: true
  },
  {
    id: "c-2",
    name: "Ramesh Verma (Father)",
    relation: "Father",
    phone: "+1 (555) 789-5500",
    broadcastSelected: true
  },
  {
    id: "c-3",
    name: "Meera Sen (Neighbor)",
    relation: "Neighbor",
    phone: "+1 (555) 123-9090",
    broadcastSelected: false
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: "m-1",
    sender: "Operator",
    text: "FireConnect Command Center. Operator 401 online. We see your emergency report for incident #INC-9821.",
    timestamp: "15:31"
  },
  {
    id: "m-2",
    sender: "Citizen",
    text: "Yes, please hurry! Smoke is filling the hallways. I've evacuated, but I think someone is still on the 3rd floor.",
    timestamp: "15:31"
  },
  {
    id: "m-3",
    sender: "Operator",
    text: "Understood. Hazmat Pumper 12 from Station 4 has been dispatched. Their ETA is 3 minutes. Please stay clear of the building entrance.",
    timestamp: "15:32"
  },
  {
    id: "m-4",
    sender: "Citizen",
    text: "Thank you. I am waiting across the street near the grocery store.",
    timestamp: "15:33"
  }
];

// Helper functions for state simulation in localStorage
export function getSavedIncidents(): Incident[] {
  if (typeof window === "undefined") return initialIncidents;
  const stored = localStorage.getItem("fireconnect_incidents");
  if (!stored) {
    localStorage.setItem("fireconnect_incidents", JSON.stringify(initialIncidents));
    return initialIncidents;
  }
  return JSON.parse(stored);
}

export function saveIncidents(incidents: Incident[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("fireconnect_incidents", JSON.stringify(incidents));
}

export function getSavedContacts(): SavedContact[] {
  if (typeof window === "undefined") return savedContacts;
  const stored = localStorage.getItem("fireconnect_contacts");
  if (!stored) {
    localStorage.setItem("fireconnect_contacts", JSON.stringify(savedContacts));
    return savedContacts;
  }
  return JSON.parse(stored);
}

export function saveContacts(contacts: SavedContact[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("fireconnect_contacts", JSON.stringify(contacts));
}
