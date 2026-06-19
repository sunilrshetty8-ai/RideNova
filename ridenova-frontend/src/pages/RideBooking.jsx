import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Flag, Crosshair, Bike, Zap, Car, Truck, Leaf,
  IndianRupee, Shield, Clock, Navigation, Leaf as LeafIcon,
  GraduationCap, ArrowRight, ZapOff, Snowflake, Music, UserCog,
  Luggage, PawPrint, CheckCircle, Loader2,
} from 'lucide-react';
import RideTypeCard from '../components/RideTypeCard';
import SafetyScoreCard from '../components/SafetyScoreCard';
import FarePredictionCard from '../components/FarePredictionCard';
import PickupSuggestionCard from '../components/PickupSuggestionCard';
import Toast from '../components/Toast';

const RIDE_TYPES = [
  { id: 'bike', icon: Bike, name: 'Bike', priceRange: '₹25-₹50', eta: '2 min away', baseFare: 25, perKm: 8 },
  { id: 'auto', icon: Zap, name: 'Auto', priceRange: '₹50-₹100', eta: '4 min away', baseFare: 50, perKm: 12 },
  { id: 'cab', icon: Car, name: 'Cab', priceRange: '₹100-₹300', eta: '6 min away', baseFare: 100, perKm: 15 },
  { id: 'suv', icon: Truck, name: 'SUV', priceRange: '₹200-₹500', eta: '8 min away', baseFare: 200, perKm: 22 },
  { id: 'eco', icon: Leaf, name: 'Eco', priceRange: '₹80-₹200', eta: '5 min away', baseFare: 80, perKm: 10 },
];

const COMFORT_OPTIONS = [
  { id: 'silent', icon: ZapOff, label: 'Silent ride' },
  { id: 'ac', icon: Snowflake, label: 'AC required' },
  { id: 'noMusic', icon: Music, label: 'No music' },
  { id: 'femaleDriver', icon: UserCog, label: 'Female driver' },
  { id: 'luggage', icon: Luggage, label: 'Help with luggage' },
  { id: 'petFriendly', icon: PawPrint, label: 'Pet-friendly' },
];

const SURCHARGE_MAP = {
  silent: 0, ac: 20, noMusic: 0, femaleDriver: 0, luggage: 30, petFriendly: 15,
};

const Toggle = ({ enabled, onChange, color = 'primary' }) => (
  <button
    type="button"
    onClick={onChange}
    className={`toggle-switch ${enabled ? (color === 'accent' ? 'bg-accent-500' : 'bg-primary-600') : 'bg-dark-300'}`}
  >
    <span
      className={`toggle-switch-thumb ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
    />
  </button>
);

const RideBooking = () => {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [selectedRide, setSelectedRide] = useState(RIDE_TYPES[2].id);
  const [comfortPrefs, setComfortPrefs] = useState([]);
  const [studentMode, setStudentMode] = useState(false);
  const [ecoMode, setEcoMode] = useState(false);
  const [showPickupSuggestion, setShowPickupSuggestion] = useState(true);
  const [toast, setToast] = useState(null);
  const [booking, setBooking] = useState(false);

  const ride = RIDE_TYPES.find(r => r.id === selectedRide);
  const distance = 8.5;

  const surcharges = comfortPrefs.reduce((sum, p) => sum + (SURCHARGE_MAP[p] || 0), 0);
  const baseFare = ride ? ride.baseFare : 0;
  const distanceFare = Math.round(distance * (ride ? ride.perKm : 0));
  const totalFare = baseFare + distanceFare + surcharges;
  const ecoDiscount = ecoMode ? Math.round(totalFare * 0.05) : 0;
  const finalTotal = studentMode ? Math.round(totalFare * 0.4) : totalFare - ecoDiscount;

  const toggleComfort = (id) => {
    setComfortPrefs(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleConfirmBooking = useCallback(() => {
    if (!pickup || !drop) {
      setToast({ message: 'Please enter pickup and drop locations', type: 'error' });
      return;
    }
    setBooking(true);
    setToast({ message: 'Booking confirmed! Redirecting to tracking...', type: 'success' });
    const rideId = `RIDE-${Date.now().toString(36).toUpperCase()}`;
    setTimeout(() => navigate(`/tracking/${rideId}`), 1500);
  }, [pickup, drop, navigate]);

  return (
    <div className="min-h-screen bg-dark-50 relative pt-20">
      {booking && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-dark-900/50 backdrop-blur-sm flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-sm"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
            </div>
            <h3 className="text-lg font-bold text-dark-900 mb-2">Confirming your ride</h3>
            <p className="text-sm text-dark-500">Finding the best driver for you...</p>
          </motion.div>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-extrabold text-dark-900">Book Your Ride</h1>
          <p className="text-dark-500 mt-1">Smart choices for every journey</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <div className="space-y-4">
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500 z-10" />
                  <input
                    type="text"
                    placeholder="Enter pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="input-field pl-12 pr-4"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                >
                  <Crosshair className="w-4 h-4" />
                  Use my location
                </motion.button>
                <div className="relative">
                  <Flag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-500 z-10" />
                  <input
                    type="text"
                    placeholder="Enter drop location"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    className="input-field pl-12 pr-4"
                  />
                </div>
              </div>
            </motion.div>

            {showPickupSuggestion && (
              <PickupSuggestionCard
                walkDistance={120}
                suggestedLocation="Main Road"
                savings={35}
                onAccept={() => {
                  setPickup('Main Road, Near Bus Stop');
                  setShowPickupSuggestion(false);
                }}
                onSkip={() => setShowPickupSuggestion(false)}
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <h3 className="text-base font-semibold text-dark-900 mb-4">Select Ride Type</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {RIDE_TYPES.map((rt) => (
                  <RideTypeCard
                    key={rt.id}
                    type={rt}
                    selected={selectedRide === rt.id}
                    onClick={() => setSelectedRide(rt.id)}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <SafetyScoreCard score={85} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="text-base font-semibold text-dark-900 mb-4">Comfort Preferences</h3>
              <div className="flex flex-wrap gap-2">
                {COMFORT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const selected = comfortPrefs.includes(opt.id);
                  return (
                    <motion.button
                      key={opt.id}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleComfort(opt.id)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                        selected
                          ? 'border-primary-400 bg-primary-50 text-primary-700 shadow-sm'
                          : 'border-dark-200 bg-white text-dark-600 hover:border-dark-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {opt.label}
                      {selected && <CheckCircle className="w-3.5 h-3.5 ml-0.5 text-primary-500" />}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <FarePredictionCard
                currentFare={totalFare}
                predictedFare={totalFare - 45}
                recommendation="wait"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50">
                    <GraduationCap className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark-900">Student Budget Mode</p>
                    <p className="text-xs text-dark-400">Save big on every ride</p>
                  </div>
                </div>
                <Toggle enabled={studentMode} onChange={() => setStudentMode(!studentMode)} />
              </div>
              {studentMode && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200"
                >
                  <p className="text-sm font-medium text-amber-800">
                    Bike (₹25) + Metro (₹15) = ₹40 — Save 60%
                  </p>
                  <div className="flex items-center justify-between mt-2 text-xs text-amber-700">
                    <span>Standard fare: ₹{totalFare}</span>
                    <ArrowRight className="w-3 h-3" />
                    <span className="font-semibold">Budget fare: ₹{finalTotal}</span>
                  </div>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-accent-50">
                    <LeafIcon className="w-5 h-5 text-accent-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark-900">Eco Ride</p>
                    <p className="text-xs text-dark-400">Offset your carbon footprint</p>
                  </div>
                </div>
                <Toggle enabled={ecoMode} onChange={() => setEcoMode(!ecoMode)} color="accent" />
              </div>
              {ecoMode && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 flex items-center gap-3 flex-wrap"
                >
                  <span className="text-xs font-medium bg-accent-50 text-accent-700 px-3 py-1.5 rounded-lg border border-accent-200">
                    2.5 kg CO₂ saved this trip
                  </span>
                  <span className="text-xs font-medium bg-primary-50 text-primary-700 px-3 py-1.5 rounded-lg border border-primary-200">
                    +50 Eco Points
                  </span>
                </motion.div>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card sticky top-28"
            >
              <h3 className="text-base font-semibold text-dark-900 mb-5">Ride Summary</h3>

              <div className="flex items-center gap-3 pb-4 border-b border-dark-100 mb-4">
                <div className="p-2.5 rounded-xl bg-primary-50">
                  {ride && <ride.icon className="w-5 h-5 text-primary-600" />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark-900">{ride?.name || 'Select a ride'}</p>
                  <p className="text-xs text-dark-400">{ride?.eta}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-dark-500">Base fare</span>
                  <span className="font-medium text-dark-800">₹{baseFare}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-500">Distance</span>
                  <span className="font-medium text-dark-800">{distance} km</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dark-500">Distance charge</span>
                  <span className="font-medium text-dark-800">₹{distanceFare}</span>
                </div>
                {surcharges > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-dark-500">Comfort surcharges</span>
                    <span className="font-medium text-dark-800">+₹{surcharges}</span>
                  </div>
                )}
                {ecoMode && (
                  <div className="flex items-center justify-between text-accent-600">
                    <span>Eco discount</span>
                    <span className="font-medium">-₹{ecoDiscount}</span>
                  </div>
                )}
                {studentMode && (
                  <div className="flex items-center justify-between text-amber-600">
                    <span>Student discount (60%)</span>
                    <span className="font-medium">-₹{totalFare - finalTotal}</span>
                  </div>
                )}
                <motion.div
                  className="flex items-center justify-between pt-3 border-t border-dark-100"
                  key={finalTotal}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="font-semibold text-dark-900">Total</span>
                  <span className="text-xl font-bold text-primary-700">₹{finalTotal}</span>
                </motion.div>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-accent-600 bg-accent-50 rounded-lg px-3 py-2">
                <Shield className="w-3.5 h-3.5" />
                Safety score: 85 - Safe Route
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirmBooking}
                disabled={booking}
                className="btn-primary w-full mt-5 py-3.5 flex items-center justify-center gap-2 text-sm disabled:opacity-70"
              >
                {booking ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
                {booking ? 'Confirming...' : 'Confirm Booking'}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default RideBooking;
