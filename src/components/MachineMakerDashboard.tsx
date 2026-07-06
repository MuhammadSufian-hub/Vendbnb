import { useState } from "react";
import { Link } from "react-router";
import { Package, Activity, Plus, QrCode, Wifi, WifiOff, CheckCircle, XCircle, Key } from "lucide-react";

interface Machine {
  id: string;
  machineCode: string;
  secretCode: string;
  qrCode: string;
  status: "online" | "offline";
  registeredDate: string;
  assignedTo?: {
    name: string;
    email: string;
  };
}

const MOCK_MACHINES: Machine[] = [
  {
    id: "1",
    machineCode: "VM-2026-001-A3F7",
    secretCode: "XKCD-W9PQ-LM2N-R5T8",
    qrCode: "QR-VM-2026-001-A3F7",
    status: "online",
    registeredDate: "2026-02-20",
  },
  {
    id: "2",
    machineCode: "VM-2026-002-B8K2",
    secretCode: "HJKL-4FG7-BNMV-Q3X1",
    qrCode: "QR-VM-2026-002-B8K2",
    status: "online",
    registeredDate: "2026-02-19",
  },
  {
    id: "3",
    machineCode: "VM-2026-003-C1M9",
    secretCode: "ZXCV-8PLM-RT6Y-KJ9W",
    qrCode: "QR-VM-2026-003-C1M9",
    status: "offline",
    registeredDate: "2026-02-18",
  },
  {
    id: "4",
    machineCode: "VM-2026-004-D5N4",
    secretCode: "QWER-TY5U-ASDF-GH2K",
    qrCode: "QR-VM-2026-004-D5N4",
    status: "online",
    registeredDate: "2026-02-15",
    assignedTo: {
      name: "John Doe",
      email: "john.doe@example.com",
    },
  },
  {
    id: "5",
    machineCode: "VM-2026-005-E7P1",
    secretCode: "MNBV-9XZ4-LKJH-P8Q3",
    qrCode: "QR-VM-2026-005-E7P1",
    status: "online",
    registeredDate: "2026-02-12",
    assignedTo: {
      name: "Sarah Johnson",
      email: "sarah.johnson@example.com",
    },
  },
];

export function MachineMakerDashboard() {
  const [machines] = useState<Machine[]>(MOCK_MACHINES);

  const totalMachines = machines.length;
  const onlineMachines = machines.filter(m => m.status === "online").length;
  const offlineMachines = machines.filter(m => m.status === "offline").length;
  const assignedMachines = machines.filter(m => m.assignedTo).length;

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Machine Maker Dashboard</h1>
            <p className="text-gray-600">Register and manage Vendôme machines</p>
          </div>
          <Link
            to="/machine-maker/register"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
          >
            <Plus className="w-4 h-4" />
            Register New Machine
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Machines</span>
              <Package className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalMachines}</div>
            <p className="text-xs text-gray-500 mt-1">All registered</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Online</span>
              <Activity className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{onlineMachines}</div>
            <p className="text-xs text-gray-500 mt-1">Active connection</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Offline</span>
              <Activity className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{offlineMachines}</div>
            <p className="text-xs text-gray-500 mt-1">Inactive connection</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Assigned</span>
              <CheckCircle className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{assignedMachines}</div>
            <p className="text-xs text-gray-500 mt-1">Machines with assigned users</p>
          </div>
        </div>

        {/* Machines Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Registered Machines</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Machine Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Secret Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    QR Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Connection Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registered Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigned
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Owner Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Owner Email
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {machines.map((machine) => (
                  <tr key={machine.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <span className="font-mono font-medium text-gray-900">{machine.machineCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-gray-400" />
                        <span className="font-mono text-sm text-gray-600">{machine.secretCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-gray-400" />
                        <span className="font-mono text-sm text-gray-600">{machine.qrCode}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {machine.status === "online" ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <Wifi className="w-3 h-3" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                          <WifiOff className="w-3 h-3" />
                          Offline
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(machine.registeredDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {machine.assignedTo ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                          <XCircle className="w-3 h-3" />
                          No
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {machine.assignedTo?.name || "—"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {machine.assignedTo?.email || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {machines.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No machines registered yet</p>
              <Link
                to="/machine-maker/register"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
              >
                <Plus className="w-4 h-4" />
                Register Your First Machine
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}