import { Link, useParams } from "react-router";
import { ArrowLeft, User, Mail, Calendar, Package, DollarSign, Building2, CreditCard, CheckCircle, Clock, QrCode, Key, Trash2, Plus, ArrowRight, Edit2, Settings } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface Machine {
  id: string;
  name: string;
  machineCode: string;
  qrCode: string;
  secretCode: string;
  location: string;
  status: "online" | "offline";
  revenue: number;
}

interface Payout {
  id: string;
  amount: number;
  status: "completed" | "pending" | "processing";
  date: string;
  period: string;
}

const MOCK_USER_DATA: { [key: string]: any } = {
  "1": {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    joinDate: "2025-11-15",
    status: "active",
    bankInfo: {
      bankName: "Chase Bank",
      accountHolderName: "John Doe",
      accountType: "Checking",
      routingNumber: "021000021",
      accountNumber: "****5678",
    },
    machines: [
      { id: "1", name: "Office Lobby", machineCode: "VM-2026-001-A3F7", qrCode: "QR-VM-2026-001-A3F7", secretCode: "XKCD-W9PQ-LM2N-R5T8", location: "123 Main St", status: "online" as const, revenue: 2450.50 },
      { id: "2", name: "Hotel Suite 402", machineCode: "VM-2026-002-B8K2", qrCode: "QR-VM-2026-002-B8K2", secretCode: "HJKL-4FG7-BNMV-Q3X1", location: "456 Park Ave", status: "online" as const, revenue: 1890.25 },
      { id: "3", name: "Airport Terminal B", machineCode: "VM-2026-003-C1M9", qrCode: "QR-VM-2026-003-C1M9", secretCode: "ZXCV-8PLM-RT6Y-KJ9W", location: "789 Airport Rd", status: "offline" as const, revenue: 1602.75 },
    ],
    payouts: [
      { id: "1", amount: 1247.50, status: "completed" as const, date: "2026-02-20", period: "Feb 1-15, 2026" },
      { id: "2", amount: 1580.25, status: "completed" as const, date: "2026-02-05", period: "Jan 16-31, 2026" },
      { id: "3", amount: 1425.00, status: "processing" as const, date: "2026-01-20", period: "Jan 1-15, 2026" },
      { id: "4", amount: 1690.75, status: "completed" as const, date: "2026-01-05", period: "Dec 16-31, 2025" },
    ],
  },
  "2": {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    joinDate: "2025-10-08",
    status: "active",
    bankInfo: {
      bankName: "Bank of America",
      accountHolderName: "Sarah Johnson",
      accountType: "Checking",
      routingNumber: "026009593",
      accountNumber: "****1234",
    },
    machines: [
      { id: "4", name: "Hotel Lobby", machineCode: "VM-2026-004-D5N4", qrCode: "QR-VM-2026-004-D5N4", secretCode: "QWER-TY5U-ASDF-GH2K", location: "100 Beach Blvd", status: "online" as const, revenue: 3250.00 },
      { id: "5", name: "Office Building A", machineCode: "VM-2026-005-E7P1", qrCode: "QR-VM-2026-005-E7P1", secretCode: "MNBV-9XZ4-LKJH-P8Q3", location: "200 Corp Dr", status: "online" as const, revenue: 2100.50 },
      { id: "6", name: "Stadium Gate 3", machineCode: "VM-2026-006-F2Q6", qrCode: "QR-VM-2026-006-F2Q6", secretCode: "PLMN-BVX3-ERTY-UW9I", location: "300 Sports Way", status: "online" as const, revenue: 1800.25 },
      { id: "7", name: "University Hall", machineCode: "VM-2026-007-G8R3", qrCode: "QR-VM-2026-007-G8R3", secretCode: "DFGH-7JKL-ASDF-Q2W5", location: "400 College Ave", status: "online" as const, revenue: 950.00 },
      { id: "8", name: "Hospital Waiting Room", machineCode: "VM-2026-008-H4S1", qrCode: "QR-VM-2026-008-H4S1", secretCode: "WERT-Y3UI-ZXCV-BN6M", location: "500 Medical Dr", status: "offline" as const, revenue: 150.00 },
    ],
    payouts: [
      { id: "1", amount: 2100.00, status: "completed" as const, date: "2026-02-20", period: "Feb 1-15, 2026" },
      { id: "2", amount: 2450.50, status: "completed" as const, date: "2026-02-05", period: "Jan 16-31, 2026" },
      { id: "3", amount: 1900.25, status: "completed" as const, date: "2026-01-20", period: "Jan 1-15, 2026" },
      { id: "4", amount: 1800.00, status: "completed" as const, date: "2026-01-05", period: "Dec 16-31, 2025" },
    ],
  },
};

export function AdminUserDetail() {
  const { id } = useParams();
  const userData = MOCK_USER_DATA[id || "1"] || MOCK_USER_DATA["1"];
  
  const [showAddMachineModal, setShowAddMachineModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showEditBasicInfoModal, setShowEditBasicInfoModal] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [machines, setMachines] = useState<Machine[]>(userData.machines);
  const [newMachineCode, setNewMachineCode] = useState("");
  const [transferEmail, setTransferEmail] = useState("");
  
  // Edit form state
  const [editForm, setEditForm] = useState({
    name: "",
    machineCode: "",
    qrCode: "",
    secretCode: "",
    location: "",
    status: "online" as "online" | "offline",
  });

  // Edit basic info form state
  const [editBasicForm, setEditBasicForm] = useState({
    name: "",
    machineCode: "",
    location: "",
  });

  const totalEarnings = userData.payouts.reduce((sum: number, p: Payout) => sum + p.amount, 0);
  const completedPayouts = userData.payouts.filter((p: Payout) => p.status === "completed");
  const totalPaid = completedPayouts.reduce((sum: number, p: Payout) => sum + p.amount, 0);
  const pendingAmount = userData.payouts.filter((p: Payout) => p.status === "processing").reduce((sum: number, p: Payout) => sum + p.amount, 0);

  const handleDeleteMachine = (machine: Machine) => {
    if (confirm(`Are you sure you want to remove "${machine.name}" from ${userData.name}'s account?`)) {
      setMachines(machines.filter(m => m.id !== machine.id));
      toast.success(`Machine "${machine.name}" removed successfully`);
    }
  };

  const handleAddMachine = () => {
    if (!newMachineCode.trim()) {
      toast.error("Please enter a machine code");
      return;
    }
    
    // Simulate adding a machine
    const newMachine: Machine = {
      id: `new-${Date.now()}`,
      name: "New Machine",
      machineCode: newMachineCode,
      qrCode: `QR-${newMachineCode}`,
      secretCode: `SEC-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      location: "Pending Setup",
      status: "offline",
      revenue: 0,
    };
    
    setMachines([...machines, newMachine]);
    setShowAddMachineModal(false);
    setNewMachineCode("");
    toast.success(`Machine added to ${userData.name}'s account`);
  };

  const handleTransferMachine = () => {
    if (!selectedMachine) return;
    if (!transferEmail.trim()) {
      toast.error("Please enter a recipient email");
      return;
    }
    
    setMachines(machines.filter(m => m.id !== selectedMachine.id));
    setShowTransferModal(false);
    setSelectedMachine(null);
    setTransferEmail("");
    toast.success(`Machine "${selectedMachine.name}" transferred to ${transferEmail}`);
  };

  const handleEditMachine = (machine: Machine) => {
    setSelectedMachine(machine);
    setEditForm({
      name: machine.name,
      machineCode: machine.machineCode,
      qrCode: machine.qrCode,
      secretCode: machine.secretCode,
      location: machine.location,
      status: machine.status,
    });
    setShowEditModal(true);
  };

  const handleUpdateMachine = () => {
    if (!selectedMachine) return;
    
    if (!editForm.name.trim()) {
      toast.error("Machine name is required");
      return;
    }
    if (!editForm.machineCode.trim()) {
      toast.error("Machine code is required");
      return;
    }
    if (!editForm.qrCode.trim()) {
      toast.error("QR code is required");
      return;
    }
    if (!editForm.secretCode.trim()) {
      toast.error("Secret code is required");
      return;
    }
    if (!editForm.location.trim()) {
      toast.error("Location is required");
      return;
    }

    const updatedMachines = machines.map(m => 
      m.id === selectedMachine.id 
        ? { ...m, ...editForm }
        : m
    );
    
    setMachines(updatedMachines);
    setShowEditModal(false);
    setSelectedMachine(null);
    toast.success(`Machine "${editForm.name}" updated successfully`);
  };

  const handleEditBasicInfo = (machine: Machine) => {
    setSelectedMachine(machine);
    setEditBasicForm({
      name: machine.name,
      machineCode: machine.machineCode,
      location: machine.location,
    });
    setShowEditBasicInfoModal(true);
  };

  const handleUpdateBasicInfo = () => {
    if (!selectedMachine) return;
    
    if (!editBasicForm.name.trim()) {
      toast.error("Machine name is required");
      return;
    }
    if (!editBasicForm.machineCode.trim()) {
      toast.error("Machine code is required");
      return;
    }
    if (!editBasicForm.location.trim()) {
      toast.error("Location is required");
      return;
    }

    const updatedMachines = machines.map(m => 
      m.id === selectedMachine.id 
        ? { ...m, name: editBasicForm.name, machineCode: editBasicForm.machineCode, location: editBasicForm.location }
        : m
    );
    
    setMachines(updatedMachines);
    setShowEditBasicInfoModal(false);
    setSelectedMachine(null);
    toast.success("Machine information updated successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/admin/users" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                {userData.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{userData.name}</h1>
                <p className="text-sm text-gray-600">{userData.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 max-w-7xl mx-auto">
        {/* User Info Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Name</div>
                <div className="font-medium text-gray-900">{userData.name}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Email</div>
                <div className="font-medium text-gray-900">{userData.email}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Join Date</div>
                <div className="font-medium text-gray-900">
                  {new Date(userData.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Total Machines</div>
                <div className="font-medium text-gray-900">{userData.machines.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Payout Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Earnings</span>
              <DollarSign className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">${totalEarnings.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Paid Out</span>
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">${totalPaid.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">{completedPayouts.length} payments</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Pending Payouts</span>
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900">${pendingAmount.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">Processing</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bank Account Information */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-5 h-5 text-indigo-600" />
              <h2 className="font-semibold text-gray-900">Bank Account Information</h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Bank Name</span>
                <span className="font-medium text-gray-900">{userData.bankInfo.bankName}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Account Holder</span>
                <span className="font-medium text-gray-900">{userData.bankInfo.accountHolderName}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Account Type</span>
                <span className="font-medium text-gray-900">{userData.bankInfo.accountType}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Routing Number</span>
                <span className="font-medium text-gray-900 font-mono">{userData.bankInfo.routingNumber}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-sm text-gray-600">Account Number</span>
                <span className="font-medium text-gray-900 font-mono">{userData.bankInfo.accountNumber}</span>
              </div>
            </div>
          </div>

          {/* Payout History */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h2 className="font-semibold text-gray-900">Recent Payouts</h2>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {userData.payouts.map((payout: Payout) => (
                <div key={payout.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-200 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-medium text-gray-900">${payout.amount.toFixed(2)}</div>
                      <div className="text-xs text-gray-500">{payout.period}</div>
                    </div>
                    {payout.status === "completed" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </span>
                    )}
                    {payout.status === "processing" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                        <Clock className="w-3 h-3" />
                        Processing
                      </span>
                    )}
                    {payout.status === "pending" && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                        <Clock className="w-3 h-3" />
                        Pending
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    Paid on {new Date(payout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Machines */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">User's Machines</h2>
            <button
              onClick={() => setShowAddMachineModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Machine
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Machine Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Machine Code
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    QR Code
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Secret Code
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {machines.map((machine: Machine) => (
                  <tr key={machine.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-gray-900">{machine.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-gray-600">{machine.machineCode}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-gray-400" />
                        <span className="font-mono text-sm text-gray-600">{machine.qrCode}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-amber-500" />
                        <span className="font-mono text-sm text-amber-700">{machine.secretCode}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                      {machine.location}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      {machine.status === "online" ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                          <span className="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
                          Offline
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">
                        ${machine.revenue.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/users/${userData.id}/machines/${machine.id}/manage-products`}
                          className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                          title="Manage Products"
                        >
                          <Settings className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => {
                            setSelectedMachine(machine);
                            setShowTransferModal(true);
                          }}
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="Transfer Machine"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMachine(machine)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove Machine"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditMachine(machine)}
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                          title="Edit Machine"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Machine Modal */}
      {showAddMachineModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Machine to Account</h3>
            <p className="text-sm text-gray-600 mb-4">
              Enter the machine code to assign it to {userData.name}'s account.
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Code
              </label>
              <input
                type="text"
                value={newMachineCode}
                onChange={(e) => setNewMachineCode(e.target.value)}
                placeholder="e.g., VM-2026-001-A3F7"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAddMachineModal(false);
                  setNewMachineCode("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMachine}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Add Machine
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transfer Machine Modal */}
      {showTransferModal && selectedMachine && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Transfer Machine</h3>
            <p className="text-sm text-gray-600 mb-4">
              Transfer "{selectedMachine.name}" from {userData.name}'s account to another user.
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recipient Email Address
              </label>
              <input
                type="email"
                value={transferEmail}
                onChange={(e) => setTransferEmail(e.target.value)}
                placeholder="recipient@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowTransferModal(false);
                  setSelectedMachine(null);
                  setTransferEmail("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleTransferMachine}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Transfer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Machine Modal */}
      {showEditModal && selectedMachine && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Machine</h3>
            <p className="text-sm text-gray-600 mb-4">
              Update the details for "{selectedMachine.name}".
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Name
              </label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                placeholder="e.g., Office Lobby"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Code
              </label>
              <input
                type="text"
                value={editForm.machineCode}
                onChange={(e) => setEditForm({ ...editForm, machineCode: e.target.value })}
                placeholder="e.g., VM-2026-001-A3F7"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                QR Code
              </label>
              <input
                type="text"
                value={editForm.qrCode}
                onChange={(e) => setEditForm({ ...editForm, qrCode: e.target.value })}
                placeholder="e.g., QR-VM-2026-001-A3F7"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secret Code
              </label>
              <input
                type="text"
                value={editForm.secretCode}
                onChange={(e) => setEditForm({ ...editForm, secretCode: e.target.value })}
                placeholder="e.g., XKCD-W9PQ-LM2N-R5T8"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={editForm.location}
                onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                placeholder="e.g., 123 Main St"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value as "online" | "offline" })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedMachine(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateMachine}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Update Machine
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Basic Info Modal */}
      {showEditBasicInfoModal && selectedMachine && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Edit Machine Basic Info</h3>
            <p className="text-sm text-gray-600 mb-4">
              Update the basic information for "{selectedMachine.name}".
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Name
              </label>
              <input
                type="text"
                value={editBasicForm.name}
                onChange={(e) => setEditBasicForm({ ...editBasicForm, name: e.target.value })}
                placeholder="e.g., Office Lobby"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Machine Code
              </label>
              <input
                type="text"
                value={editBasicForm.machineCode}
                onChange={(e) => setEditBasicForm({ ...editBasicForm, machineCode: e.target.value })}
                placeholder="e.g., VM-2026-001-A3F7"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={editBasicForm.location}
                onChange={(e) => setEditBasicForm({ ...editBasicForm, location: e.target.value })}
                placeholder="e.g., 123 Main St"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowEditBasicInfoModal(false);
                  setSelectedMachine(null);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateBasicInfo}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Update Info
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}