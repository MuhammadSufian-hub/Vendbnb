import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Unlock, Loader2, AlertTriangle, QrCode, Edit2, Package } from "lucide-react";
import { MOCK_MACHINES, MOCK_SLOTS, Slot } from "../lib/mockData";
import { toast } from "sonner@2.0.3";

export function AdminMachineDetail() {
  const { id } = useParams();
  const machine = MOCK_MACHINES.find(m => m.id === id);
  
  const [slots, setSlots] = useState<Slot[]>(MOCK_SLOTS[id || "1"] || []);
  const [showOpenSlotModal, setShowOpenSlotModal] = useState(false);
  const [selectedSlotToOpen, setSelectedSlotToOpen] = useState<number | null>(null);
  const [openingSlot, setOpeningSlot] = useState(false);
  const [showOpenAllSlotsModal, setShowOpenAllSlotsModal] = useState(false);
  const [showOpenAllConfirmation, setShowOpenAllConfirmation] = useState(false);
  const [openingAllSlots, setOpeningAllSlots] = useState(false);
  const [showEditMachineModal, setShowEditMachineModal] = useState(false);
  const [machineName, setMachineName] = useState(machine?.name || "");
  const [machineQrCode, setMachineQrCode] = useState(machine?.qrCode || "");

  if (!machine) {
    return (
      <div className="p-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
          <p className="text-gray-600">Machine not found</p>
        </div>
      </div>
    );
  }

  const handleOpenSlot = (slotId: number) => {
    setSelectedSlotToOpen(slotId);
    setShowOpenSlotModal(true);
  };

  const handleOpenSlotConfirm = () => {
    setOpeningSlot(true);
    
    // Simulate API call with 85% success rate
    setTimeout(() => {
      const success = Math.random() < 0.85;
      
      setOpeningSlot(false);
      setShowOpenSlotModal(false);
      
      if (success) {
        toast.success("Slot successfully opened.");
      } else {
        toast.error("Failed to open slot. Please try again.");
      }
    }, 1500);
  };

  const handleOpenAllSlots = () => {
    setShowOpenAllSlotsModal(true);
  };

  const handleOpenAllConfirmation = () => {
    setShowOpenAllConfirmation(true);
  };

  const handleOpenAllSlotsConfirm = () => {
    setOpeningAllSlots(true);
    
    // Simulate API call with 85% success rate
    setTimeout(() => {
      const success = Math.random() < 0.85;
      
      setOpeningAllSlots(false);
      setShowOpenAllConfirmation(false);
      setShowOpenAllSlotsModal(false);
      
      if (success) {
        toast.success("All slots successfully opened.");
      } else {
        toast.error("Failed to open all slots. Please try again.");
      }
    }, 2000);
  };

  const handleEditMachine = () => {
    if (!machineName.trim()) {
      toast.error("Machine name is required");
      return;
    }
    if (!machineQrCode.trim()) {
      toast.error("QR code is required");
      return;
    }

    // Update would happen here
    setShowEditMachineModal(false);
    toast.success("Machine information updated successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/admin/machines" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Admin Machine Setup</h1>
              <p className="text-sm text-gray-600">{machine.name} - {machine.code}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 max-w-5xl mx-auto">
        {/* Machine Information Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Machine Information</h2>
            <button
              onClick={() => setShowEditMachineModal(true)}
              className="flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-sm font-medium"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">Machine Name</div>
                <div className="font-medium text-gray-900">{machineName}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <QrCode className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="text-xs text-gray-500">QR Code</div>
                <div className="font-medium text-gray-900 font-mono">{machineQrCode}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Slot Management */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-900">Slot Management</h2>
              <p className="text-sm text-gray-600 mt-1">
                Control individual slots or enter maintenance mode
              </p>
            </div>
            <button
              onClick={handleOpenAllSlots}
              disabled={machine.status === "offline"}
              className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 transition-all font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <AlertTriangle className="w-4 h-4" />
              Open All Slots (Maintenance Mode)
            </button>
          </div>

          {/* Machine Status Badge */}
          <div className="mb-4">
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
          </div>

          <div className="space-y-4">
            {slots.map(slot => (
              <div key={slot.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Slot Number */}
                    <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-center">
                        <div className="text-xs text-indigo-600 font-medium">Slot</div>
                        <div className="text-lg font-bold text-indigo-600">{slot.id}</div>
                      </div>
                    </div>

                    {/* Slot Info */}
                    <div>
                      <div className="font-medium text-gray-900">
                        {slot.hasProduct ? slot.product : "Empty Slot"}
                      </div>
                      {slot.hasProduct && (
                        <div className="text-sm text-gray-600">${slot.price}</div>
                      )}
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center gap-3">
                    {slot.hasProduct ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Active
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        Empty
                      </span>
                    )}

                    {/* Open Slot Button */}
                    <button
                      onClick={() => handleOpenSlot(slot.id)}
                      disabled={machine.status === "offline"}
                      title={machine.status === "offline" ? "Machine is offline" : "Open this slot"}
                      className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                      <Unlock className="w-4 h-4" />
                      Open Slot
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Open Slot Modal */}
      {showOpenSlotModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Open Slot {selectedSlotToOpen}?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              This will send a command to the machine to unlock this slot.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowOpenSlotModal(false)}
                disabled={openingSlot}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleOpenSlotConfirm}
                disabled={openingSlot}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 flex items-center gap-2"
              >
                {openingSlot ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Opening...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    Confirm (Open Slot)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Open All Slots Modal */}
      {showOpenAllSlotsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Open All Slots (Maintenance Mode)
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              This will unlock all slots for maintenance. Continue?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowOpenAllSlotsModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleOpenAllConfirmation}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Open All Confirmation Modal (Second Confirmation) */}
      {showOpenAllConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Final Confirmation
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              This action will open all {slots.length} slots on this machine for maintenance access. This cannot be undone. Are you absolutely sure?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowOpenAllConfirmation(false);
                  setShowOpenAllSlotsModal(false);
                }}
                disabled={openingAllSlots}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleOpenAllSlotsConfirm}
                disabled={openingAllSlots}
                className="px-6 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 transition-all font-medium disabled:opacity-50 flex items-center gap-2"
              >
                {openingAllSlots ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Opening All Slots...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    Confirm (Open All)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Machine Modal */}
      {showEditMachineModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Edit Machine Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Machine Name</label>
                <input
                  type="text"
                  value={machineName}
                  onChange={(e) => setMachineName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">QR Code</label>
                <input
                  type="text"
                  value={machineQrCode}
                  onChange={(e) => setMachineQrCode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-4">
              <button
                onClick={() => setShowEditMachineModal(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleEditMachine}
                className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Update Machine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}