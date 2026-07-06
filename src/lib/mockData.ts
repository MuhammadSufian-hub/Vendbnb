// Mock data for MVP
export type MachineStatus = "online" | "offline" | "reconnecting";
export type PlacementType = 
  | "short-term-rental"
  | "hotel"
  | "office"
  | "airport"
  | "event-venue"
  | "stadium"
  | "hospital"
  | "university"
  | "retail"
  | "other";

export interface Machine {
  id: string;
  name: string;
  code: string;
  location: string;
  status: MachineStatus;
  placementType: PlacementType;
}

export interface Slot {
  id: number;
  product: string;
  price: string;
  hasProduct: boolean;
  image?: string;
}

export const MOCK_MACHINES: Machine[] = [
  {
    id: "1",
    name: "Office Lobby",
    code: "ABCD-1234-EFGH-5678",
    location: "123 Main St, Building A",
    status: "online",
    placementType: "office"
  },
  {
    id: "2",
    name: "Hotel Suite 402",
    code: "WXYZ-5678-IJKL-9012",
    location: "456 Park Ave, Suite 402",
    status: "reconnecting",
    placementType: "hotel"
  },
  {
    id: "3",
    name: "Airport Terminal C",
    code: "MNOP-3456-QRST-7890",
    location: "789 Airport Blvd, Terminal C",
    status: "offline",
    placementType: "airport"
  }
];

export const MOCK_SLOTS: Record<string, Slot[]> = {
  "1": [
    { id: 1, product: "Coca Cola", price: "2.50", hasProduct: true },
    { id: 2, product: "Chips", price: "1.50", hasProduct: true },
    { id: 3, product: "Water", price: "1.00", hasProduct: true },
    { id: 4, product: "", price: "", hasProduct: false },
    { id: 5, product: "", price: "", hasProduct: false },
  ],
  "2": [
    { id: 1, product: "Energy Drink", price: "3.00", hasProduct: true },
    { id: 2, product: "Granola Bar", price: "2.00", hasProduct: true },
    { id: 3, product: "", price: "", hasProduct: false },
    { id: 4, product: "", price: "", hasProduct: false },
    { id: 5, product: "", price: "", hasProduct: false },
  ],
  "3": [
    { id: 1, product: "Coffee", price: "2.75", hasProduct: true },
    { id: 2, product: "", price: "", hasProduct: false },
    { id: 3, product: "", price: "", hasProduct: false },
    { id: 4, product: "", price: "", hasProduct: false },
    { id: 5, product: "", price: "", hasProduct: false },
  ]
};

export function getPlacementTypeLabel(type: PlacementType): string {
  const labels: Record<PlacementType, string> = {
    "short-term-rental": "Short-Term Rental",
    "hotel": "Hotel/Motel",
    "office": "Office/Corporate",
    "airport": "Airport",
    "event-venue": "Event Venue",
    "stadium": "Stadium/VIP",
    "hospital": "Hospital",
    "university": "University",
    "retail": "Retail Store",
    "other": "Other"
  };
  return labels[type];
}

export function getPlacementTypeBadgeColor(type: PlacementType): string {
  const colors: Record<PlacementType, string> = {
    "short-term-rental": "bg-blue-100 text-blue-700",
    "hotel": "bg-purple-100 text-purple-700",
    "office": "bg-indigo-100 text-indigo-700",
    "airport": "bg-cyan-100 text-cyan-700",
    "event-venue": "bg-pink-100 text-pink-700",
    "stadium": "bg-orange-100 text-orange-700",
    "hospital": "bg-red-100 text-red-700",
    "university": "bg-green-100 text-green-700",
    "retail": "bg-yellow-100 text-yellow-700",
    "other": "bg-gray-100 text-gray-700"
  };
  return colors[type];
}