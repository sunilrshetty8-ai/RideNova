import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Car, Mail, Lock, Phone, UserCircle, AlertCircle, Eye, EyeOff, ChevronDown, ArrowRight, Shield, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const vehicleTypes = [
  { value: 'SEDAN', label: 'Sedan' },
  { value: 'HATCHBACK', label: 'Hatchback' },
  { value: 'SUV', label: 'SUV' },
  { value: 'AUTO', label: 'Auto' },
  { value: 'BIKE', label: 'Bike' },
  { value: 'ECO', label: 'Electric / Hybrid' },
];

const getPasswordStrength = (pw) => {
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score;
};

const strengthConfig = {
  0: { label: 'Weak', color: 'bg-red-500', textColor: 'text-red-600', width: '0%' },
  1: { label: 'Weak', color: 'bg-red-500', textColor: 'text-red-600', width: '20%' },
  2: { label: 'Fair', color: 'bg-orange-500', textColor: 'text-orange-600', width: '40%' },
  3: { label: 'Good', color: 'bg-yellow-500', textColor: 'text-yellow-600', width: '60%' },
  4: { label: 'Strong', color: 'bg-accent-500', textColor: 'text-accent-600', width: '80%' },
  5: { label: 'Very Strong', color: 'bg-accent-600', textColor: 'text-accent-700', width: '100%' },
};

const Signup = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('USER');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', licenseNumber: '', vehicleType: 'SEDAN', vehicleNumber: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [shakeKey, setShakeKey] = useState(0);

  const passwordStrength = useMemo(() => getPasswordStrength(form.password), [form.password]);
  const strength = strengthConfig[passwordStrength];

  const updateField = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email format';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.replace(/[^0-9]/g, ''))) errs.phone = 'Phone must be 10 digits';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (role === 'DRIVER') {
      if (!form.licenseNumber.trim()) errs.licenseNumber = 'License number is required';
      if (!form.vehicleNumber.trim()) errs.vehicleNumber = 'Vehicle number is required';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) setShakeKey(k => k + 1);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.name, form.email, form.phone, form.password, role);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      if (msg.includes('Network Error')) setError('Unable to connect. Please check your internet connection.');
      else if (msg.includes('already')) setError('An account with this email already exists.');
      else setError(msg);
      setShakeKey(k => k + 1);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `input-field pl-12 ${errors[field] ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`;

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4 py-24 sm:py-12 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-20" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent-400/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center transition-transform group-hover:scale-105">
                <Car className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-900">Ride<span className="text-primary-600">Nova</span></span>
            </Link>
            <h1 className="text-2xl font-bold text-dark-900">Create your account</h1>
            <p className="text-dark-500 mt-1">Join thousands of riders and drivers</p>
          </div>

          <div className="relative flex bg-dark-50 rounded-xl p-1 mb-6">
            <div
              className="absolute top-1 bottom-1 rounded-lg bg-white shadow-sm transition-all duration-300 ease-out"
              style={{
                left: role === 'USER' ? '4px' : '50%',
                width: 'calc(50% - 8px)',
              }}
            />
            {[
              { id: 'USER', label: 'User', icon: User },
              { id: 'DRIVER', label: 'Driver', icon: Car },
            ].map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => { setRole(r.id); setError(''); }}
                  className={`relative flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 z-10 ${
                    active ? 'text-primary-600' : 'text-dark-500 hover:text-dark-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {r.label}
                </button>
              );
            })}
          </div>

          {error && (
            <motion.div
              key={shakeKey}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 p-4 mb-6 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 ${shakeKey > 0 ? 'animate-shake' : ''}`}
            >
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">Full Name</label>
              <div className="relative">
                <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="John Doe"
                  className={inputClass('name')}
                />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1.5">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass('email')}
                />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">Phone</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass('phone')}
                />
              </div>
              {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="At least 6 characters"
                  className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          i <= passwordStrength ? strength.color : 'bg-dark-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs font-medium ${strength.textColor}`}>
                    {strength.label}
                  </p>
                </div>
              )}
              {errors.password && <p className="text-xs text-red-500 mt-1.5">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Re-enter your password"
                  className={inputClass('confirmPassword')}
                />
              </div>
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1.5">{errors.confirmPassword}</p>}
            </div>

            {role === 'DRIVER' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 pt-2 border-t border-dark-100"
              >
                <p className="text-sm font-semibold text-dark-800 flex items-center gap-2">
                  <Car className="w-4 h-4 text-primary-600" />
                  Driver Information
                </p>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">License Number</label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                    <input
                      type="text"
                      value={form.licenseNumber}
                      onChange={(e) => updateField('licenseNumber', e.target.value)}
                      placeholder="DL-042011XXXXXXXX"
                      className={inputClass('licenseNumber')}
                    />
                  </div>
                  {errors.licenseNumber && <p className="text-xs text-red-500 mt-1.5">{errors.licenseNumber}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Vehicle Type</label>
                  <div className="relative">
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400 pointer-events-none" />
                    <select
                      value={form.vehicleType}
                      onChange={(e) => updateField('vehicleType', e.target.value)}
                      className="input-field appearance-none cursor-pointer"
                    >
                      {vehicleTypes.map((v) => (
                        <option key={v.value} value={v.value}>{v.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1.5">Vehicle Number</label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                    <input
                      type="text"
                      value={form.vehicleNumber}
                      onChange={(e) => updateField('vehicleNumber', e.target.value)}
                      placeholder="MH-01-AB-1234"
                      className={inputClass('vehicleNumber')}
                    />
                  </div>
                  {errors.vehicleNumber && <p className="text-xs text-red-500 mt-1.5">{errors.vehicleNumber}</p>}
                </div>
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.01 }}
              whileTap={loading ? {} : { scale: 0.99 }}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 shadow-md flex items-center justify-center gap-2 mt-2 ${
                loading ? 'bg-primary-400 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700 hover:shadow-lg'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-sm text-dark-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
