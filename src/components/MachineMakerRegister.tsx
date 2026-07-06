import { useState } from "react";
import { useNavigate } from "react-router";
import { Package, QrCode, Wifi, CheckCircle, Loader2, ArrowLeft, Download, Key, Printer } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function MachineMakerRegister() {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [machineCode, setMachineCode] = useState("");
  const [secretCode, setSecretCode] = useState("");
  const [generatedQrCode, setGeneratedQrCode] = useState("");
  const [connectionStatus, setConnectionStatus] = useState<"checking" | "online" | "offline">("checking");

  const generateSecretCode = () => {
    // Generate a secure random secret code
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 16; i++) {
      if (i > 0 && i % 4 === 0) code += '-';
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!machineCode.trim()) {
      toast.error("Please enter a machine code");
      return;
    }

    setIsRegistering(true);
    setConnectionStatus("checking");

    // Auto-generate secret code
    const generatedSecret = generateSecretCode();
    setSecretCode(generatedSecret);

    // Simulate machine registration process
    setTimeout(() => {
      const success = Math.random() < 0.85;

      if (success) {
        // Generate QR code
        const qrCode = `QR-${machineCode}`;
        setGeneratedQrCode(qrCode);

        // Simulate connection check
        setTimeout(() => {
          const isOnline = Math.random() < 0.8;
          setConnectionStatus(isOnline ? "online" : "offline");
          
          setIsRegistering(false);
          setShowSuccess(true);
          toast.success("Machine registered successfully!");
        }, 2000);
      } else {
        setIsRegistering(false);
        setConnectionStatus("offline");
        toast.error("Failed to register machine. Please try again.");
      }
    }, 1500);
  };

  const handleDownloadQR = () => {
    toast.success("QR code downloaded! (Demo)");
  };

  const handlePrintQR = () => {
    // Create a print-friendly version of the QR code
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print QR Code - ${generatedQrCode}</title>
          <style>
            body {
              margin: 0;
              padding: 40px;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
            }
            .qr-container {
              text-align: center;
              border: 4px solid #333;
              padding: 40px;
              border-radius: 12px;
              background: white;
            }
            .qr-code {
              width: 400px;
              height: 400px;
              margin: 0 auto 20px;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 2px solid #ddd;
              border-radius: 8px;
            }
            .qr-placeholder {
              font-size: 48px;
              color: #999;
            }
            .qr-text {
              font-size: 24px;
              font-weight: 600;
              margin-top: 20px;
              font-family: monospace;
              color: #333;
            }
            .machine-info {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #ddd;
            }
            .machine-info p {
              margin: 8px 0;
              font-size: 18px;
              color: #666;
            }
            .machine-info .label {
              font-weight: 600;
              color: #333;
            }
            @media print {
              body {
                padding: 20px;
              }
            }
          </style>
        </head>
        <body>
          <div class="qr-container">
            <h1>Vendôme Machine QR Code</h1>
            <div class="qr-code">
              <div class="qr-placeholder">◼</div>
            </div>
            <div class="qr-text">${generatedQrCode}</div>
            <div class="machine-info">
              <p><span class="label">Machine Code:</span> ${machineCode}</p>
              <p><span class="label">Status:</span> Ready for Sale</p>
              <p style="font-size: 14px; margin-top: 20px; color: #999;">Scan to activate and assign this machine</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.onload = () => {
        printWindow.print();
      };
      toast.success("Print dialog opened");
    } else {
      toast.error("Please allow pop-ups to print QR code");
    }
  };

  const handleRegisterAnother = () => {
    setShowSuccess(false);
    setMachineCode("");
    setSecretCode("");
    setGeneratedQrCode("");
    setConnectionStatus("checking");
  };

  if (showSuccess) {
    return (
      <div className="p-8">
        <div className="max-w-3xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Machine Registered Successfully!</h1>
            <p className="text-gray-600">Your Vendôme machine is now ready for sale</p>
          </div>

          {/* Machine Details */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="font-semibold text-gray-900 mb-4">Machine Details</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-xs text-gray-500">Machine Code</div>
                    <div className="font-mono font-medium text-gray-900">{machineCode}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-amber-600" />
                  <div>
                    <div className="text-xs text-amber-600 font-medium">Secret Code (Keep Secure)</div>
                    <div className="font-mono font-medium text-amber-900">{secretCode}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <QrCode className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-xs text-gray-500">QR Code</div>
                    <div className="font-mono font-medium text-gray-900">{generatedQrCode}</div>
                  </div>
                </div>
                <button
                  onClick={handleDownloadQR}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download QR
                </button>
                <button
                  onClick={handlePrintQR}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print QR
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Wifi className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-xs text-gray-500">Connection Status</div>
                    <div className="font-medium text-gray-900">
                      {connectionStatus === "online" ? (
                        <span className="inline-flex items-center gap-1.5 text-green-700">
                          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                          Online & Ready
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-gray-700">
                          <span className="w-2 h-2 bg-gray-600 rounded-full"></span>
                          Offline
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-600" />
                  <div>
                    <div className="text-xs text-gray-500">Assignment Status</div>
                    <div className="font-medium text-blue-700">Ready for Sale</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Visual (Mock) */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4 text-center">Machine QR Code</h3>
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-white border-4 border-gray-300 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <QrCode className="w-32 h-32 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 font-mono">{generatedQrCode}</p>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-500 mt-4 mb-4">
              Scan this QR code to activate and assign the machine
            </p>
            <div className="flex justify-center">
              <button
                onClick={handlePrintQR}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                <Printer className="w-4 h-4" />
                Print QR Code
              </button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-blue-900 mb-3">Next Steps</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Machine is registered and ready for sale</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>QR code generated and can be printed/attached to the machine</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Machine will remain unassigned until purchased by an owner</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Owner will use the machine code to activate and claim ownership</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/machine-maker/dashboard")}
              className="flex-1 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Dashboard
            </button>
            <button
              onClick={handleRegisterAnother}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
            >
              Register Another Machine
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/machine-maker/dashboard")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Register New Machine</h1>
          <p className="text-gray-600">Create a new Vendôme machine profile and generate a unique QR code</p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="space-y-6">
            {/* Machine Code Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unique Machine Code
              </label>
              <input
                type="text"
                value={machineCode}
                onChange={(e) => setMachineCode(e.target.value)}
                placeholder="Enter machine code (e.g., VM-2026-001-A3F7)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-gray-900"
              />
              <p className="text-xs text-gray-500 mt-2">
                Enter the unique machine code from the device
              </p>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
              <ul className="space-y-1.5 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Machine profile is created with a unique code</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>QR code is automatically generated and linked to this machine</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Machine attempts to connect to the internet</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Status is verified and machine is marked "Ready for Sale"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>Machine remains unassigned until purchased by an owner</span>
                </li>
              </ul>
            </div>

            {/* Registration Progress */}
            {isRegistering && (
              <div className="border border-indigo-200 rounded-lg p-4 bg-indigo-50">
                <div className="flex items-center gap-3 mb-3">
                  <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
                  <span className="font-medium text-indigo-900">Registering Machine...</span>
                </div>
                <div className="space-y-2 text-sm text-indigo-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Creating machine profile</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Generating secure secret code</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Generating QR code</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {connectionStatus === "checking" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle className="w-4 h-4" />
                    )}
                    <span>Verifying internet connection</span>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isRegistering || !machineCode.trim()}
              className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isRegistering ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Registering Machine...
                </>
              ) : (
                <>
                  <Package className="w-5 h-5" />
                  Register Machine
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}