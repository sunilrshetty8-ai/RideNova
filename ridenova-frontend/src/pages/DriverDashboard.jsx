import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Car, MapPin, Star, Clock, Navigation, CheckCircle,
  IndianRupee, TrendingUp, Shield, BadgeCheck,
  Activity, Power, XCircle, Play, Flag, Search, Wallet, ChevronRight,
} from 'lucide-react';
import DriverRequestCard from '../components/DriverRequestCard';
import Toast from '../components/Toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const dummyRequests = [
  {
    id: 1, pickupLocation: 'Koramangala, 1st Block', dropLocation: 'MG Road, Ashok Nagar',
    rideType: 'Cab', fare: 185, distance: 5.2, safetyScore: 4.8, userName: 'Priya Sharma',
  },
  {
    id: 2, pickupLocation: 'Indiranagar, 100ft Road', dropLocation: 'Whitefield Main Road',
    rideType: 'Auto', fare: 95, distance: 3.8, safetyScore: 4.5, userName: 'Rahul Verma',
  },
  {
    id: 3, pickupLocation: 'BTM Layout, 2nd Stage', dropLocation: 'Electronic City, Phase 1',
    rideType: 'Bike', fare: 65, distance: 4.1, safetyScore: 4.2, userName: 'Ananya Patel',
  },
  {
    id: 4, pickupLocation: 'JP Nagar, 6th Phase', dropLocation: 'Marathahalli Bridge',
    rideType: 'SUV', fare: 320, distance: 12.5, safetyScore: 4.9, userName: 'Vikram Singh',
  },
];

const last5Ratings = [5, 4, 5, 4, 5];
const earningChartData = [
  { label: 'Mon', amount: 1200 },
  { label: 'Tue', amount: 1800 },
  { label: 'Wed', amount: 900 },
  { label: 'Thu', amount: 2100 },
  { label: 'Fri', amount: 1600 },
  { label: 'Sat', amount: 2500 },
  { label: 'Sun', amount: 1100 },
];

const ToggleSwitch = ({ enabled, onChange }) => (
  <button
    type="button"
    onClick={onChange}
    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
      enabled ? 'bg-accent-500' : 'bg-dark-300'
    }`}
  >
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-white shadow-sm transition-transform duration-300 ${
        enabled ? 'translate-x-7' : 'translate-x-1'
      }`}
    >
      <Power className={`w-3 h-3 ${enabled ? 'text-accent-500' : 'text-dark-400'}`} />
    </span>
  </button>
);

const CircularProgress = ({ value, size = 56, strokeWidth = 5 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius} fill="none"
        stroke={value >= 80 ? '#22c55e' : value >= 60 ? '#eab308' : '#ef4444'}
        strokeWidth={strokeWidth} strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
    </svg>
  );
};

const DriverDashboard = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [activeRide, setActiveRide] = useState(null);
  const [rideStatus, setRideStatus] = useState(null);
  const [requests, setRequests] = useState(dummyRequests);
  const [toast, setToast] = useState(null);

  const driver = {
    name: 'Arjun Kumar', rating: 4.5, totalRides: 1234, completedRides: 1234,
    behaviourScore: 92, verified: true, vehicleType: 'Sedan',
    vehicleNumber: 'KA-01-AB-1234', phone: '+91-9876543210', email: 'arjun.k@ridenova.in',
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleAccept = (id) => {
    const ride = requests.find((r) => r.id === id);
    if (ride) {
      setActiveRide(ride);
      setRideStatus('ACCEPTED');
      setRequests(requests.filter((r) => r.id !== id));
      showToast(`Ride #${id} accepted! Heading to pickup.`, 'success');
    }
  };

  const handleReject = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
    showToast(`Ride #${id} rejected.`, 'info');
  };

  const handleStartRide = () => {
    setRideStatus('STARTED');
    showToast('Ride started! Safe driving.', 'success');
  };

  const handleCompleteRide = () => {
    setRideStatus('COMPLETED');
    showToast('Ride completed! Great job.', 'success');
  };

  const todayEarnings = 1850;
  const todayRides = 4;
  const onlineHours = 6.5;

  return (
    <div className="min-h-screen bg-dark-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-sm">
                <User className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-dark-900">
                  Welcome, {driver.name}
                </h1>
                <p className="text-sm text-dark-500">
                  {isOnline ? "You're online — ready to ride" : "You're offline"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-dark-400">Today's Earnings</p>
                <p className="text-xl font-bold text-accent-600">&#x20B9;{todayEarnings}</p>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-xl border border-dark-100 shadow-sm">
                <span className={`text-sm font-medium ${isOnline ? 'text-accent-600' : 'text-dark-400'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
                <ToggleSwitch enabled={isOnline} onChange={() => {
                  setIsOnline(!isOnline);
                  showToast(isOnline ? 'Going offline...' : 'Coming online!', isOnline ? 'info' : 'success');
                }} />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {activeRide && (
                <motion.div
                  variants={itemVariants}
                  className="card border-accent-200 bg-accent-50/40"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-accent-100">
                        <Car className="w-5 h-5 text-accent-600" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-dark-900">Active Ride</h3>
                        <p className="text-xs text-dark-400">with {activeRide.userName}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rideStatus === 'ACCEPTED' ? 'badge-yellow' :
                      rideStatus === 'STARTED' ? 'badge-blue' :
                      'badge-green'
                    }`}>
                      {rideStatus}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex flex-col items-center gap-0.5 pt-0.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-accent-500" />
                      <div className="w-0.5 h-8 bg-dark-200" />
                      <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-3">
                      <p className="text-sm font-medium text-dark-800 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-accent-500" />
                        {activeRide.pickupLocation}
                      </p>
                      <p className="text-sm font-medium text-dark-800 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-primary-500" />
                        {activeRide.dropLocation}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {rideStatus === 'ACCEPTED' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleStartRide}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                      >
                        <Play className="w-4 h-4" />
                        Start Ride
                      </motion.button>
                    )}
                    {rideStatus === 'STARTED' && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCompleteRide}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold transition-colors"
                      >
                        <Flag className="w-4 h-4" />
                        Complete Ride
                      </motion.button>
                    )}
                    {rideStatus === 'COMPLETED' && (
                      <div className="flex-1 text-center py-3 rounded-xl bg-accent-50 text-accent-700 text-sm font-semibold flex items-center justify-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Ride Completed
                      </div>
                    )}
                  </div>
                  {rideStatus === 'ACCEPTED' && (
                    <div className="mt-4 p-3 rounded-xl bg-dark-50 border border-dark-100 flex items-center justify-between">
                      <span className="text-sm text-dark-600">Ride OTP</span>
                      <span className="text-lg font-bold tracking-[0.3em] text-dark-900">4 8 2 7</span>
                    </div>
                  )}
                </motion.div>
              )}

              <motion.div variants={itemVariants}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-dark-500" />
                    <h3 className="text-base font-semibold text-dark-900">Available Rides</h3>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700">
                      {requests.length}
                    </span>
                  </div>
                </div>
                <AnimatePresence mode="popLayout">
                  {requests.length > 0 ? (
                    <div className="space-y-4">
                      {requests.map((req) => (
                        <DriverRequestCard
                          key={req.id}
                          request={req}
                          onAccept={handleAccept}
                          onReject={handleReject}
                        />
                      ))}
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="card text-center py-12"
                    >
                      <Search className="w-16 h-16 text-dark-200 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-dark-700 mb-1">No ride requests at the moment</h3>
                      <p className="text-sm text-dark-400">Stay online to receive new ride requests</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div variants={itemVariants} className="card">
                <div className="flex items-center gap-2 mb-5">
                  <Shield className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Driver Scorecard</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-primary-50">
                        <CheckCircle className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="text-sm text-dark-600">Completed Rides</span>
                    </div>
                    <span className="text-base font-bold text-dark-900">{driver.completedRides.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-yellow-50">
                        <Star className="w-4 h-4 text-yellow-600" />
                      </div>
                      <span className="text-sm text-dark-600">Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${
                            i < Math.floor(driver.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-dark-200 fill-dark-200'
                          }`} />
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-dark-700">{driver.rating}</span>
                    </div>
                  </div>
                  <div className="py-2">
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className="p-2 rounded-lg bg-accent-50">
                        <TrendingUp className="w-4 h-4 text-accent-600" />
                      </div>
                      <span className="text-sm text-dark-600">Rating Trend</span>
                    </div>
                    <div className="flex items-end gap-1 h-16 px-2">
                      {last5Ratings.map((rating, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${(rating / 5) * 48}px` }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="w-full rounded-t-md"
                            style={{
                              backgroundColor: rating >= 4 ? '#22c55e' : rating >= 3 ? '#eab308' : '#ef4444',
                            }}
                          />
                          <span className="text-[10px] text-dark-400">{rating}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-dark-100 space-y-2.5">
                    <p className="text-xs font-semibold text-dark-500 uppercase tracking-wider">Verified Documents</p>
                    <div className="flex items-center gap-2 text-sm text-dark-600">
                      <BadgeCheck className="w-4 h-4 text-accent-500" />
                      <span>License</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-dark-600">
                      <BadgeCheck className="w-4 h-4 text-accent-500" />
                      <span>Background Check</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-dark-600">
                      <BadgeCheck className="w-4 h-4 text-accent-500" />
                      <span>Vehicle Registration</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-dark-100 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Shield className="w-4 h-4 text-accent-500" />
                        <span className="text-sm text-dark-600">Behaviour Score</span>
                      </div>
                      <span className="text-sm font-bold text-accent-600">{driver.behaviourScore}/100</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="relative">
                        <CircularProgress value={driver.behaviourScore} size={80} strokeWidth={6} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-lg font-bold text-dark-900">{driver.behaviourScore}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-dark-400 justify-center">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Last safety check: 15 days ago</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="card">
                <div className="flex items-center gap-2 mb-5">
                  <IndianRupee className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Daily Earnings</h3>
                </div>
                <div className="text-center mb-4">
                  <p className="text-3xl font-bold text-dark-900">&#x20B9;{todayEarnings}</p>
                  <p className="text-sm text-dark-400 mt-1">{todayRides} rides today</p>
                </div>
                <div className="flex items-end gap-1.5 h-24">
                  {earningChartData.map((day, i) => {
                    const maxAmount = Math.max(...earningChartData.map((d) => d.amount));
                    const height = (day.amount / maxAmount) * 100;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[10px] text-dark-400">&#x20B9;{day.amount}</span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                          className="w-full rounded-t-md bg-gradient-to-t from-primary-500 to-primary-300 hover:from-primary-600 hover:to-primary-400 transition-all duration-300 cursor-pointer relative group"
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            &#x20B9;{day.amount}
                          </div>
                        </motion.div>
                        <span className="text-[10px] text-dark-400">{day.label}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 pt-4 border-t border-dark-100 grid grid-cols-2 gap-3 text-center">
                  <div>
                    <p className="text-lg font-bold text-dark-900">&#x20B9;{Math.round(todayEarnings / todayRides)}</p>
                    <p className="text-xs text-dark-400">Avg. per ride</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-dark-900">{onlineHours}h</p>
                    <p className="text-xs text-dark-400">Online today</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div variants={itemVariants} className="card">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center sm:border-r border-dark-100 sm:pr-4">
                <p className="text-xl font-bold text-dark-900">{driver.totalRides.toLocaleString()}</p>
                <p className="text-xs text-dark-400 mt-1">Total Rides</p>
              </div>
              <div className="text-center sm:border-r border-dark-100 sm:px-4">
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <p className="text-xl font-bold text-dark-900">{driver.rating}</p>
                </div>
                <p className="text-xs text-dark-400 mt-1">Rating</p>
              </div>
              <div className="text-center sm:border-r border-dark-100 sm:px-4">
                <p className="text-xl font-bold text-accent-600">&#x20B9;{todayEarnings.toLocaleString()}</p>
                <p className="text-xs text-dark-400 mt-1">Earnings</p>
              </div>
              <div className="text-center sm:pl-4">
                <p className="text-xl font-bold text-dark-900">{onlineHours}h</p>
                <p className="text-xs text-dark-400 mt-1">Online Hours</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default DriverDashboard;
