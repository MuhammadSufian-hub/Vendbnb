import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, Package, Loader2 } from "lucide-react";
import { PlacementType, getPlacementTypeLabel } from "../lib/mockData";
import { toast } from "sonner@2.0.3";

export function OwnerAddMachine() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    machineName: "",
    uniqueCode: "",
    secretPasscode: "",
    location: "",
    placementType: "office" as PlacementType,
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.machineName || !formData.uniqueCode || !formData.secretPasscode || !formData.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call with 85% success rate
    setTimeout(() => {
      const success = Math.random() < 0.85;

      setIsSubmitting(false);

      if (success) {
        toast.success("Machine added successfully!");
        navigate("/owner/machines");
      } else {
        toast.error("Failed to add machine. Please try again.");
      }
    }, 1500);
  };

  const placementTypes: PlacementType[] = [
    "short-term-rental",
    "hotel",
    "office",
    "airport",
    "event-venue",
    "stadium",
    "hospital",
    "university",
    "retail",
    "other",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/owner/machines" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Add New Machine</h1>
                <p className="text-sm text-gray-600">Register a new Vendôme vending machine</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-6">Machine Information</h2>

            <div className="space-y-5">
              {/* Machine Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Machine Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.machineName}
                  onChange={(e) => handleChange("machineName", e.target.value)}
                  placeholder="e.g., Office Lobby, Hotel Suite 402"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Give your machine a recognizable name</p>
              </div>

              {/* Unique Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unique Machine Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.uniqueCode}
                  onChange={(e) => handleChange("uniqueCode", e.target.value.toUpperCase())}
                  placeholder="XXXX-XXXX-XXXX-XXXX"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Enter the unique code found on your Vendôme machine</p>
              </div>

              {/* Secret Passcode */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secret Passcode <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.secretPasscode}
                  onChange={(e) => handleChange("secretPasscode", e.target.value)}
                  placeholder="Enter secret passcode"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Enter the secret passcode for your machine</p>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="e.g., 123 Main St, Building A"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Where is this machine located?</p>
              </div>

              {/* Placement Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Placement Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.placementType}
                  onChange={(e) => handleChange("placementType", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  {placementTypes.map((type) => (
                    <option key={type} value={type}>
                      {getPlacementTypeLabel(type)}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">Select the type of location where your machine is placed</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Adding Machine...
                  </>
                ) : (
                  <>
                    <Package className="w-4 h-4" />
                    Add Machine
                  </>
                )}
              </button>
              <Link to="/owner/machines">
                <button
                  type="button"
                  disabled={isSubmitting}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
                >
                  Cancel
                </button>
              </Link>
            </div>
          </div>

          {/* Info Card */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h3 className="font-medium text-blue-900 mb-2">Quick Setup Guide</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Find the unique code on the back of your Vendôme machine</li>
              <li>• Enter the code exactly as shown (format: XXXX-XXXX-XXXX-XXXX)</li>
              <li>• Once registered, you can manage products and monitor sales</li>
              <li>• Your machine will appear in "My Machines" after successful registration</li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
}