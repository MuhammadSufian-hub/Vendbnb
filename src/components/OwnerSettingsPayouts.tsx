import { useState } from "react";
import { Building2, CreditCard, DollarSign, CheckCircle, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Payout {
  id: string;
  amount: number;
  status: "completed" | "pending" | "processing";
  date: string;
  period: string;
}

const MOCK_PAYOUTS: Payout[] = [
  {
    id: "1",
    amount: 1247.50,
    status: "completed",
    date: "2026-02-20",
    period: "Feb 1-15, 2026"
  },
  {
    id: "2",
    amount: 1580.25,
    status: "completed",
    date: "2026-02-05",
    period: "Jan 16-31, 2026"
  },
  {
    id: "3",
    amount: 1425.00,
    status: "processing",
    date: "2026-01-20",
    period: "Jan 1-15, 2026"
  },
  {
    id: "4",
    amount: 1690.75,
    status: "completed",
    date: "2026-01-05",
    period: "Dec 16-31, 2025"
  },
];

export function OwnerSettingsPayouts() {
  const [isSaving, setIsSaving] = useState(false);
  const [bankInfo, setBankInfo] = useState({
    bankName: "Chase Bank",
    accountHolderName: "John Doe",
    accountType: "checking",
    routingNumber: "021000021",
    accountNumber: "****5678",
  });

  const handleSave = () => {
    setIsSaving(true);

    // Simulate API call with 85% success rate
    setTimeout(() => {
      const success = Math.random() < 0.85;

      setIsSaving(false);

      if (success) {
        toast.success("Bank account information updated successfully!");
      } else {
        toast.error("Failed to update information. Please try again.");
      }
    }, 1500);
  };

  const handleInputChange = (field: string, value: string) => {
    setBankInfo({ ...bankInfo, [field]: value });
  };

  const totalEarnings = MOCK_PAYOUTS.reduce((sum, payout) => sum + payout.amount, 0);
  const completedPayouts = MOCK_PAYOUTS.filter(p => p.status === "completed");
  const totalPaid = completedPayouts.reduce((sum, payout) => sum + payout.amount, 0);

  return (
    <div>
      {/* Overview Stats */}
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
          <div className="text-2xl font-bold text-gray-900">
            ${MOCK_PAYOUTS.filter(p => p.status === "processing").reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
          </div>
          <p className="text-xs text-gray-500 mt-1">Processing</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bank Account Information */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-gray-900">Bank Account Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                value={bankInfo.bankName}
                onChange={(e) => handleInputChange("bankName", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Holder Name
              </label>
              <input
                type="text"
                value={bankInfo.accountHolderName}
                onChange={(e) => handleInputChange("accountHolderName", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type
              </label>
              <select
                value={bankInfo.accountType}
                onChange={(e) => handleInputChange("accountType", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="checking">Checking</option>
                <option value="savings">Savings</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Routing Number
              </label>
              <input
                type="text"
                value={bankInfo.routingNumber}
                onChange={(e) => handleInputChange("routingNumber", e.target.value)}
                placeholder="9 digits"
                maxLength={9}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number
              </label>
              <input
                type="text"
                value={bankInfo.accountNumber}
                onChange={(e) => handleInputChange("accountNumber", e.target.value)}
                placeholder="Last 4 digits shown"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full mt-6 px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>

          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              <strong>Note:</strong> Payouts are processed bi-weekly. Changes to your bank account may take 1-2 business days to verify.
            </p>
          </div>
        </div>

        {/* Payout History */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-6">
            <CreditCard className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-gray-900">Payout History</h2>
          </div>

          <div className="space-y-3">
            {MOCK_PAYOUTS.map((payout) => (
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

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Next payout date</span>
              <span className="font-medium text-gray-900">March 5, 2026</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-gray-600">Expected amount</span>
              <span className="font-medium text-gray-900">$1,350.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payout Schedule Info */}
      <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Payout Schedule</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">How It Works</h4>
            <ul className="space-y-2 text-gray-600">
              <li>• Payouts are processed bi-weekly (1st-15th, 16th-end of month)</li>
              <li>• Payments arrive 3-5 business days after processing</li>
              <li>• Minimum payout threshold: $50.00</li>
              <li>• All transactions are secured and encrypted</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Payment Methods</h4>
            <ul className="space-y-2 text-gray-600">
              <li>• Direct deposit to your bank account</li>
              <li>• No transaction fees or hidden charges</li>
              <li>• Instant notifications when payouts are processed</li>
              <li>• Detailed transaction reports available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
