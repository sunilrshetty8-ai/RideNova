import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User, Car, MapPin, Wallet, Star, Clock, Shield,
  ChevronRight, Navigation, Phone, BookOpen, Search,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import WalletCard from '../components/WalletCard';
import SafetyScoreCard from '../components/SafetyScoreCard';
import SOSModal from '../components/SOSModal';
import Toast from '../components/Toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const Skeleton = ({ className }) => (
  <div className={`skeleton animate-shimmer ${className || ''}`} />
);

const UserDashboard = () => {
  const { user } = useAuth();
  const [toast, setToast] = useState(null);
  const [sosOpen, setSosOpen] = useState(false);
  const [walletBalance] = useState(1245);
  const [usingDummy, setUsingDummy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const recentRides = [
    { id: 1, from: 'Koramangala', to: 'BTM Layout', date: 'Today, 6:30 PM', fare: 185, status: 'Completed', rating: 5 },
    { id: 2, from: 'MG Road', to: 'Indiranagar', date: 'Yesterday, 9:15 AM', fare: 120, status: 'Completed', rating: 4 },
    { id: 3, from: 'Whitefield', to: 'Marathahalli', date: 'Apr 10, 8:00 PM', fare: 250, status: 'Completed', rating: 5 },
    { id: 4, from: 'Electronic City', to: 'JP Nagar', date: 'Apr 8, 7:30 AM', fare: 310, status: 'Cancelled', rating: null },
  ];

  const savedLocations = [
    { name: 'Home', address: '123, 3rd Cross, JP Nagar, Bangalore', icon: MapPin },
    { name: 'Work', address: '456, MG Road, Ashok Nagar, Bangalore', icon: Navigation },
    { name: 'Gym', address: '789, 100ft Road, Indiranagar, Bangalore', icon: MapPin },
  ];

  const activeRide = null;

  const quickActions = [
    { label: 'Book a Ride', icon: Car, color: 'bg-primary-50 text-primary-600', path: '/booking' },
    { label: 'Saved Locations', icon: MapPin, color: 'bg-accent-50 text-accent-600', path: '/locations' },
    { label: 'Wallet', icon: Wallet, color: 'bg-yellow-50 text-yellow-600', path: '/wallet' },
    { label: 'Safety', icon: Shield, color: 'bg-red-50 text-red-600', path: '/safety' },
  ];

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-50 pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="w-14 h-14 rounded-2xl" />
            <div className="space-y-2">
              <Skeleton className="w-48 h-5" />
              <Skeleton className="w-32 h-3" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <Skeleton key={i} className="h-28 rounded-2xl" />)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64 rounded-2xl" />
              <Skeleton className="h-48 rounded-2xl" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-72 rounded-2xl" />
              <Skeleton className="h-56 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  Welcome back, {user?.name || 'User'}
                </h1>
                <p className="text-sm text-dark-500">Here&apos;s your ride overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSosOpen(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all duration-200 shadow-sm"
              >
                <Shield className="w-4 h-4" />
                SOS
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => showToast('Refreshing your dashboard...', 'info')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-dark-200 hover:bg-dark-50 text-dark-700 text-sm font-medium transition-all duration-200"
              >
                <Clock className="w-4 h-4" />
                Refresh
              </motion.button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.label}
                  href={action.path}
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="card-hover flex flex-col items-center gap-3 py-5 cursor-pointer group"
                >
                  <div className={`p-3 rounded-2xl ${action.color} transition-all duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-dark-700">{action.label}</span>
                </motion.a>
              );
            })}
          </motion.div>

          {activeRide && (
            <motion.div variants={itemVariants} className="card border-primary-200 bg-primary-50/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary-100">
                    <Car className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-dark-900">Current Ride</h3>
                    <p className="text-sm text-dark-500">{activeRide.from} → {activeRide.to}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-700">
                  {activeRide.status}
                </span>
              </div>
            </motion.div>
          )}

          {usingDummy && (
            <motion.div variants={itemVariants} className="p-4 rounded-2xl bg-yellow-50 border border-yellow-200 text-sm text-yellow-700 text-center">
              Using sample data — API unavailable
            </motion.div>
          )}

          <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-dark-500" />
                    <h3 className="text-base font-semibold text-dark-900">Recent Rides</h3>
                  </div>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors">
                    View All
                  </button>
                </div>
                {recentRides.length > 0 ? (
                  <div className="space-y-1">
                    {recentRides.map((ride, i) => (
                      <div key={ride.id} className={`flex items-center justify-between py-3 px-3 rounded-xl transition-all duration-200 -mx-3 ${
                        i % 2 === 0 ? 'hover:bg-dark-50' : 'bg-dark-25 hover:bg-dark-50'
                      }`}>
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="p-2 rounded-lg bg-dark-100">
                            <Car className="w-4 h-4 text-dark-500" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-dark-800 truncate">
                              {ride.from} → {ride.to}
                            </p>
                            <p className="text-xs text-dark-400">{ride.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="text-sm font-semibold text-dark-800">&#x20B9;{ride.fare}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            ride.status === 'Completed'
                              ? 'badge-green'
                              : 'badge-red'
                          }`}>
                            {ride.status}
                          </span>
                          {ride.rating && (
                            <div className="flex items-center gap-0.5">
                              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                              <span className="text-xs text-dark-500">{ride.rating}</span>
                            </div>
                          )}
                          <ChevronRight className="w-4 h-4 text-dark-300" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-dark-100 flex items-center justify-center mx-auto mb-4">
                      <Car className="w-8 h-8 text-dark-400" />
                    </div>
                    <h3 className="text-base font-semibold text-dark-700 mb-1">No rides yet</h3>
                    <p className="text-sm text-dark-500 mb-4">Book your first ride and it&apos;ll appear here</p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary inline-flex items-center gap-2 text-sm"
                    >
                      <Navigation className="w-4 h-4" />
                      Book Your First Ride
                    </motion.button>
                  </div>
                )}
              </div>

              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-dark-500" />
                    <h3 className="text-base font-semibold text-dark-900">Saved Locations</h3>
                  </div>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors">
                    Manage
                  </button>
                </div>
                <div className="space-y-3">
                  {savedLocations.map((loc, i) => {
                    const Icon = loc.icon;
                    const colors = [
                      'bg-blue-50 text-blue-600',
                      'bg-accent-50 text-accent-600',
                      'bg-purple-50 text-purple-600',
                    ];
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 border border-dark-100 hover:border-dark-200 transition-all group cursor-pointer"
                      >
                        <div className={`p-2.5 rounded-xl ${colors[i]} transition-transform group-hover:scale-110`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-dark-800">{loc.name}</p>
                          <p className="text-xs text-dark-400 truncate">{loc.address}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-dark-300 flex-shrink-0" />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <WalletCard
                balance={walletBalance}
                onAddMoney={() => showToast('Opening wallet top-up...', 'info')}
              />
              <SafetyScoreCard score={78} />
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

      <SOSModal
        isOpen={sosOpen}
        onClose={() => setSosOpen(false)}
        contacts={[
          { name: 'Priya Sharma', phone: '+91-9876543210' },
          { name: 'Rahul Verma', phone: '+91-8765432109' },
        ]}
      />
    </div>
  );
};

export default UserDashboard;
