import { useState } from 'react';
import { Package, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [step, setStep] = useState<'role' | 'email' | 'otp'>('role');
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const roles = [
    { id: 'super-admin', label: 'Super Admin', description: 'Full system access' },
    { id: 'admin', label: 'Admin', description: 'Manage operations' },
    { id: 'support', label: 'Support', description: 'User assistance' },
    { id: 'finance', label: 'Finance', description: 'Financial operations' },
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleLogin = () => {
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trackwise Admin</h1>
          <p className="text-gray-600">Decentralized Logistics Platform</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          {step === 'role' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Select Your Role</h2>
              <div className="space-y-3 mb-6">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedRole === role.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-900">{role.label}</div>
                    <div className="text-sm text-gray-600">{role.description}</div>
                  </button>
                ))}
              </div>
              <Button
                onClick={() => setStep('email')}
                disabled={!selectedRole}
                fullWidth
                icon={ArrowRight}
              >
                Continue
              </Button>
            </div>
          )}

          {step === 'email' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Your Email</h2>
              <form onSubmit={handleEmailSubmit}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="admin@trackwise.com"
                    required
                  />
                </div>
                <Button type="submit" fullWidth icon={ArrowRight}>
                  Send OTP
                </Button>
              </form>
              <button
                onClick={() => setStep('role')}
                className="w-full mt-3 text-sm text-gray-600 hover:text-gray-900"
              >
                Back to role selection
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Enter OTP</h2>
              <p className="text-sm text-gray-600 mb-6">
                We sent a code to {email}
              </p>
              <div className="flex gap-2 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    className="w-full h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    maxLength={1}
                  />
                ))}
              </div>
              <Button onClick={handleLogin} fullWidth>
                Login to Dashboard
              </Button>
              <button
                onClick={() => setStep('email')}
                className="w-full mt-3 text-sm text-gray-600 hover:text-gray-900"
              >
                Back to email
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Need help? Contact support@trackwise.com
        </p>
      </div>
    </div>
  );
}
