export const placementTypeOptions = [
  { value: "short-term-rental", label: "Short-Term Rental (Airbnb / VRBO)" },
  { value: "hotel", label: "Hotel / Motel" },
  { value: "office", label: "Office / Corporate" },
  { value: "airport", label: "Airport / Travel Hub" },
  { value: "event-venue", label: "Event Venue" },
  { value: "stadium", label: "Stadium / VIP Suite" },
  { value: "hospital", label: "Hospital / Medical" },
  { value: "university", label: "University / Campus" },
  { value: "retail", label: "Retail Store" },
  { value: "other", label: "Other (Custom)" },
];

export function getPlacementLabel(type: string): string {
  const labels: { [key: string]: string } = {
    "short-term-rental": "Short-Term Rental",
    "hotel": "Hotel / Motel",
    "office": "Office / Corporate",
    "airport": "Airport / Travel Hub",
    "event-venue": "Event Venue",
    "stadium": "Stadium / VIP Suite",
    "hospital": "Hospital / Medical",
    "university": "University / Campus",
    "retail": "Retail Store",
    "other": "Other"
  };
  return labels[type] || type;
}

export function getPlacementColor(type: string): string {
  const colors: { [key: string]: string } = {
    "short-term-rental": "bg-purple-100 text-purple-700",
    "hotel": "bg-blue-100 text-blue-700",
    "office": "bg-gray-100 text-gray-700",
    "airport": "bg-indigo-100 text-indigo-700",
    "event-venue": "bg-pink-100 text-pink-700",
    "stadium": "bg-orange-100 text-orange-700",
    "hospital": "bg-red-100 text-red-700",
    "university": "bg-green-100 text-green-700",
    "retail": "bg-cyan-100 text-cyan-700",
    "other": "bg-gray-100 text-gray-700"
  };
  return colors[type] || "bg-gray-100 text-gray-700";
}
