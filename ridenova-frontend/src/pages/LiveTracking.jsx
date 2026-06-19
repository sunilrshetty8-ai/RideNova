import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Circle, CheckCircle, User, Phone, Star, ShieldAlert,
  Share2, Clock, MapPin, ChevronLeft, Navigation, Car,
} from 'lucide-react';
import RideTrackingMap from '../components/RideTrackingMap';
import TripTimeline from '../components/TripTimeline';
import SOSModal from '../components/SOSModal';
import Toast from '../components/Toast';

const STATUS_FLOW = ['REQUESTED', 'DRIVER_ASSIGNED', 'ARRIVED', 'PICKED_UP', 'DROPPED'];

const STATUS_LABELS = {
  REQUESTED: 'Requested', DRIVER_ASSIGNED: 'Driver Assigned',
  ARRIVED: 'Arrived', PICKED_UP: 'Picked Up', DROPPED: 'Dropped',
};

const STATUS_TEXT = {
  REQUESTED: 'Finding a driver near you...',
  DRIVER_ASSIGNED: 'Your driver is on the way',
  ARRIVED: 'Your driver has arrived at pickup',
  PICKED_UP: "You've been picked up. Heading to destination.",
  DROPPED: "You've arrived at your destination",
};

const tripEvents = [
  { label: 'Ride Booked', time: '10:05 AM', completed: true },
  { label: 'Driver Assigned', time: '10:07 AM', completed: true },
  { label: 'Driver Arrived', time: '10:12 AM', completed: true },
  { label: 'Picked Up', time: '10:15 AM', completed: false },
  { label: 'Dropped', time: '10:30 AM (estimated)', completed: false },
];

const LiveTracking = () => {
  const { rideId } = useParams();
  const navigate = useNavigate();
  const [currentStatusIndex, setCurrentStatusIndex] = useState(1);
  const [sosOpen, setSosOpen] = useState(false);
  const [showToast, setShowToast] = useState(null);
  const [elapsed, setElapsed] = useState(0);

  const currentStatus = STATUS_FLOW[currentStatusIndex];
  const isComplete = currentStatus === 'DROPPED';
  const mapProgress = (currentStatusIndex / (STATUS_FLOW.length - 1)) * 100;

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(e => e + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentStatusIndex >= STATUS_FLOW.length - 1) return;
    const delay = 15000;
    const timer = setTimeout(() => {
      const nextIndex = currentStatusIndex + 1;
      setCurrentStatusIndex(nextIndex);
      const nextLabel = STATUS_LABELS[STATUS_FLOW[nextIndex]];
      setShowToast({ message: `Status updated: ${nextLabel}`, type: 'info' });
    }, delay);
    return () => clearTimeout(timer);
  }, [currentStatusIndex]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-dark-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 text-dark-500 hover:text-dark-700 mb-4 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </motion.button>

        {!isComplete && (
          <div className="w-full bg-dark-200 rounded-full h-1.5 mb-6 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-primary-500"
              initial={{ width: 0 }}
              animate={{ width: `${mapProgress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-dark-900">
                {isComplete ? 'Ride Complete' : 'Ride in Progress'}
              </h1>
              <p className="text-sm text-dark-500 mt-0.5">Ride #{rideId?.slice(0, 8) || 'N/A'}</p>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm border border-dark-100">
              <Clock className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold text-dark-800">{formatTime(elapsed)}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-dark-100">
            <div className="flex items-center justify-between mb-4">
              {STATUS_FLOW.map((status, i) => (
                <React.Fragment key={status}>
                  <div className="flex flex-col items-center">
                    {i <= currentStatusIndex ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center"
                      >
                        <CheckCircle className="w-5 h-5 text-accent-600" />
                      </motion.div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-dark-100 flex items-center justify-center">
                        <Circle className="w-4 h-4 text-dark-400" />
                      </div>
                    )}
                    <span className={`text-xs font-medium mt-1.5 whitespace-nowrap ${
                      i <= currentStatusIndex ? 'text-dark-700' : 'text-dark-400'
                    }`}>
                      {STATUS_LABELS[status]}
                    </span>
                  </div>
                  {i < STATUS_FLOW.length - 1 && (
                    <motion.div
                      className={`flex-1 h-0.5 mx-2 rounded-full ${
                        i < currentStatusIndex ? 'bg-accent-400' : 'bg-dark-200'
                      }`}
                      initial={false}
                      animate={i < currentStatusIndex ? { backgroundColor: '#22c55e' } : {}}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-sm text-center font-medium text-primary-700 bg-primary-50 rounded-xl py-2.5 px-4">
              {STATUS_TEXT[currentStatus]}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <RideTrackingMap progress={mapProgress} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-md">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-accent-500 border-2 border-white flex items-center justify-center">
                    <Car className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-dark-900">Raj Kumar</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${
                        i < 4 ? 'fill-amber-400 text-amber-400' : 'text-dark-300'
                      }`} />
                    ))}
                    <span className="text-xs text-dark-500 ml-1">4.5</span>
                  </div>
                  <p className="text-sm text-dark-500 mt-1">Sedan - UP32AB1234</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-100 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="mt-4 pt-4 border-t border-dark-100">
                <p className="text-xs text-dark-400 mb-1">Share OTP</p>
                <p className="text-3xl font-bold tracking-[0.3em] text-dark-900">4521</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="card"
          >
            <h3 className="text-base font-semibold text-dark-900 mb-4">Trip Timeline</h3>
            <TripTimeline events={tripEvents.map((e, i) => ({
              ...e,
              completed: i < currentStatusIndex + 1,
            }))} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card mb-6"
        >
          <div className="flex items-center gap-4 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSosOpen(true)}
              className="relative flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors shadow-md shadow-red-200"
            >
              <span className="absolute -inset-1 rounded-xl bg-red-400/20 animate-ping" />
              <ShieldAlert className="w-5 h-5 relative" />
              <span className="relative">SOS</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-dark-100 hover:bg-dark-200 text-dark-700 font-medium text-sm transition-colors"
            >
              <Share2 className="w-5 h-5" />
              Share Trip
            </motion.button>
            <div className="text-xs text-dark-400 ml-auto hidden sm:block">
              <p className="font-medium text-dark-500">Emergency Contact</p>
              <p>Priya Sharma - +91-9876543210</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex items-center gap-3"
        >
          {!isComplete ? (
            <button className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5">
              <Navigation className="w-5 h-5" />
              Track on Map
            </button>
          ) : (
            <>
              <button className="btn-primary flex-1 flex items-center justify-center gap-2 py-3.5">
                Rate Ride
              </button>
              <button
                onClick={() => navigate('/')}
                className="btn-secondary flex-1 flex items-center justify-center gap-2 py-3.5"
              >
                Done
              </button>
            </>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-xl bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center shadow-md transition-colors"
          >
            <Phone className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>

      <SOSModal isOpen={sosOpen} onClose={() => setSosOpen(false)} />

      <AnimatePresence>
        {showToast && (
          <Toast
            message={showToast.message}
            type={showToast.type}
            onClose={() => setShowToast(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveTracking;
