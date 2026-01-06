import { useState, useEffect } from 'react';
import { Eye, EyeOff, Check, X } from 'lucide-react';

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState(0);
  const [strengthLabel, setStrengthLabel] = useState('');

  const criteria = [
    { label: 'At least 8 characters', test: (p) => p.length >= 8 },
    { label: 'Contains uppercase letter', test: (p) => /[A-Z]/.test(p) },
    { label: 'Contains lowercase letter', test: (p) => /[a-z]/.test(p) },
    { label: 'Contains number', test: (p) => /[0-9]/.test(p) },
    { label: 'Contains special character', test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
  ];

  useEffect(() => {
    const passedCriteria = criteria.filter(c => c.test(password)).length;
    setStrength(passedCriteria);

    if (password.length === 0) {
      setStrengthLabel('');
    } else if (passedCriteria <= 2) {
      setStrengthLabel('Weak');
    } else if (passedCriteria <= 3) {
      setStrengthLabel('Fair');
    } else if (passedCriteria <= 4) {
      setStrengthLabel('Good');
    } else {
      setStrengthLabel('Strong');
    }
  }, [password]);

  const getStrengthColor = () => {
    if (strength <= 2) return 'bg-red-500';
    if (strength <= 3) return 'bg-yellow-500';
    if (strength <= 4) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getStrengthTextColor = () => {
    if (strength <= 2) return 'text-red-500';
    if (strength <= 3) return 'text-yellow-500';
    if (strength <= 4) return 'text-blue-500';
    return 'text-green-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Password Checker
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Create a strong and secure password
        </p>

        <div className="relative mb-6">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {password && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Password Strength:
              </span>
              <span className={`text-sm font-bold ${getStrengthTextColor()}`}>
                {strengthLabel}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
                style={{ width: `${(strength / criteria.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Password Requirements:
          </h3>
          {criteria.map((criterion, index) => {
            const passed = criterion.test(password);
            return (
              <div
                key={index}
                className="flex items-center gap-3 text-sm transition-colors"
              >
                <div
                  className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                    passed ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  {passed ? (
                    <Check size={14} className="text-white" />
                  ) : (
                    <X size={14} className="text-gray-500" />
                  )}
                </div>
                <span
                  className={passed ? 'text-green-600' : 'text-gray-600'}
                >
                  {criterion.label}
                </span>
              </div>
            );
          })}
        </div>

        {strength === criteria.length && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-center font-medium">
              🎉 Excellent! Your password is strong and secure.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}