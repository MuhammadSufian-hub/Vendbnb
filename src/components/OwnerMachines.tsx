import { Link } from "react-router";
import { MOCK_MACHINES, getPlacementTypeLabel, getPlacementTypeBadgeColor } from "../lib/mockData";
import { Settings, Plus } from "lucide-react";

export function OwnerMachines() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">My Machines</h1>
          <p className="text-gray-600">Manage your vending machines and products</p>
        </div>
        <Link to="/owner/machines/add">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium">
            <Plus className="w-4 h-4" />
            Add Machine
          </button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Machine Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Placement Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {MOCK_MACHINES.map((machine) => (
              <tr key={machine.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-gray-900">{machine.name}</div>
                    <div className="text-sm text-gray-500">{machine.location}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-mono text-sm text-gray-600">{machine.code}</span>
                </td>
                <td className="px-6 py-4">
                  {machine.status === "online" && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Online
                    </span>
                  )}
                  {machine.status === "offline" && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      Offline
                    </span>
                  )}
                  {machine.status === "reconnecting" && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                      Reconnecting
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${getPlacementTypeBadgeColor(machine.placementType)}`}>
                    {getPlacementTypeLabel(machine.placementType)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link
                    to={`/owner/machines/${machine.id}/manage-products`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                  >
                    <Settings className="w-4 h-4" />
                    Manage Products
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}