
import { X } from 'lucide-react';

export default function PrivacyPolicyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl my-8 relative flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 flex-shrink-0 rounded-t-xl">
          <h3 className="font-semibold text-gray-900">Privacy Policy</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 overflow-y-auto text-sm text-gray-600 space-y-4">
          <p className="font-medium text-gray-900">Last Updated: {new Date().toLocaleDateString()}</p>
          
          <p>
            This Privacy Policy describes how the "WL vs BTID Calculator" ("we", "us", or "our") collects, uses, and discloses your personal information when you use our website.
          </p>

          <h4 className="font-bold text-gray-900 mt-4">1. Information We Collect</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Authentication Data:</strong> When you sign in with Google, we collect your name, email address, and profile picture to create your user profile.</li>
            <li><strong>financial Data:</strong> We store the calculator inputs (age, premiums, returns, etc.) that you explicitly choose to save as "Scenarios".</li>
            <li><strong>Usage Data:</strong> We may collect anonymous data about how you use the calculator to improve its features.</li>
          </ul>

          <h4 className="font-bold text-gray-900 mt-4">2. How We Use Your Information</h4>
          <p>We use your information solely to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide and maintain the Service (e.g., retrieving your saved scenarios).</li>
            <li>Authenticate your identity.</li>
          </ul>
          <p><strong>We do not sell, trade, or rent your personal information to third parties.</strong></p>

          <h4 className="font-bold text-gray-900 mt-4">3. Data Storage and Security</h4>
          <p>
            Your data is stored securely on Google Firebase servers. We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information.
          </p>

          <h4 className="font-bold text-gray-900 mt-4">4. Your Rights</h4>
          <p>You have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Access the personal data we hold about you.</li>
            <li>Request deletion of your data (by deleting scenarios or contacting us).</li>
            <li>Withdraw consent at any time.</li>
          </ul>

          <h4 className="font-bold text-gray-900 mt-4">5. Contact Us</h4>
          <p>
            If you have any questions about this Privacy Policy, please contact the developer.
          </p>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-100 flex justify-end bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
