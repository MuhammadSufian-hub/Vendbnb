import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Unlock, Loader2, Upload, X } from "lucide-react";
import { MOCK_MACHINES, MOCK_SLOTS, Slot } from "../lib/mockData";
import { toast } from "sonner@2.0.3";

export function AdminManageProducts() {
  const { userId, machineId } = useParams();
  const machine = MOCK_MACHINES.find(m => m.id === machineId);
  
  const [slots, setSlots] = useState<Slot[]>(MOCK_SLOTS[machineId || "1"] || []);
  const [showOpenSlotModal, setShowOpenSlotModal] = useState(false);
  const [selectedSlotToOpen, setSelectedSlotToOpen] = useState<number | null>(null);
  const [openingSlot, setOpeningSlot] = useState(false);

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

  const handleConfirmOpenSlot = () => {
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

  const handleProductChange = (slotId: number, field: string, value: string) => {
    setSlots(slots.map(slot => 
      slot.id === slotId 
        ? { ...slot, [field]: value, hasProduct: field === 'product' ? value !== '' : slot.hasProduct } 
        : slot
    ));
  };

  const handleImageUpload = (slotId: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be less than 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Validate dimensions
        if (img.width > 500 || img.height > 500) {
          toast.error('Image dimensions must be 500x500 pixels or smaller');
          return;
        }

        // Update slot with image
        setSlots(slots.map(slot => 
          slot.id === slotId 
            ? { ...slot, image: event.target?.result as string } 
            : slot
        ));
        toast.success('Product image uploaded successfully');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = (slotId: number) => {
    setSlots(slots.map(slot => 
      slot.id === slotId 
        ? { ...slot, image: undefined } 
        : slot
    ));
    toast.success('Product image removed');
  };

  const handleSaveChanges = () => {
    toast.success("Product changes saved successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-8 py-4">
          <div className="flex items-center gap-4 mb-3">
            <Link to={`/admin/users/${userId}`} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Manage Products (Admin)</h1>
              <p className="text-sm text-gray-600">{machine.name} - {machine.code}</p>
            </div>
          </div>
          {/* Machine Status Badge */}
          <div className="ml-14">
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
        </div>
      </div>

      {/* Content */}
      <div className="p-8 max-w-5xl mx-auto">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Machine Slots (5 Total)</h2>
            <span className="text-sm text-gray-600">
              {slots.filter(s => s.hasProduct).length} / 5 Filled
            </span>
          </div>

          {/* Slots */}
          <div className="space-y-4">
            {slots.map((slot) => (
              <div key={slot.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-4">
                  {/* Slot Number */}
                  <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-center">
                      <div className="text-xs text-indigo-600 font-medium">Slot</div>
                      <div className="text-lg font-bold text-indigo-600">{slot.id}</div>
                    </div>
                  </div>

                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <label className="block text-sm text-gray-700 mb-2">Product Image</label>
                    {slot.image ? (
                      <div className="relative w-24 h-24 border-2 border-gray-300 rounded-lg overflow-hidden">
                        <img 
                          src={slot.image} 
                          alt={slot.product || 'Product'} 
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => handleRemoveImage(slot.id)}
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                          title="Remove image"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <label className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-colors">
                        <Upload className="w-6 h-6 text-gray-400" />
                        <span className="text-xs text-gray-500 mt-1">Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(slot.id, e)}
                          className="hidden"
                        />
                      </label>
                    )}
                    <p className="text-xs text-gray-500 mt-1">Max 500x500px</p>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Product Name</label>
                      <input
                        type="text"
                        value={slot.product}
                        onChange={(e) => handleProductChange(slot.id, 'product', e.target.value)}
                        placeholder="e.g., Coca Cola"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Price ($)</label>
                      <input
                        type="text"
                        value={slot.price}
                        onChange={(e) => handleProductChange(slot.id, 'price', e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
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

          {/* Actions */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            <button 
              onClick={handleSaveChanges}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Save Changes
            </button>
            <Link to={`/admin/users/${userId}`}>
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                Back to User Details
              </button>
            </Link>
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
                onClick={handleConfirmOpenSlot}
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
    </div>
  );
}