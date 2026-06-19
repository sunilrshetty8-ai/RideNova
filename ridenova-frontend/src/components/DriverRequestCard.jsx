import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Check, X, IndianRupee, Move, Shield } from 'lucide-react';

const rideTypeColors = {
  Bike: 'bg-orange-50 text-orange-700 border-orange-200',
  Auto: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  Cab: 'bg-blue-50 text-blue-700 border-blue-200',
  SUV: 'bg-purple-50 text-purple-700 border-purple-200',
  Eco: 'bg-accent-50 text-accent-700 border-accent-200',
};

const DriverRequestCard = ({ request, onAccept, onReject }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      layout
      className="card border-primary-100 hover:border-primary-200"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary-50">
            <Navigation className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-dark-900">Ride Request</h3>
            <p className="text-xs text-dark-400">by {request.userName}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${rideTypeColors[request.rideType] || rideTypeColors.Cab}`}>
          {request.rideType}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center gap-0.5 pt-0.5">
            <div className="w-2.5 h-2.5 rounded-full bg-accent-500" />
            <div className="w-0.5 h-8 bg-dark-200" />
            <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />
          </div>
          <div className="flex-1 min-w-0 space-y-3">
            <div>
              <p className="text-sm font-medium text-dark-800 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent-500 flex-shrink-0" />
                {request.pickupLocation}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-dark-800 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" />
                {request.dropLocation}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-dark-900">&#x20B9;{request.fare}</p>
            <p className="text-xs text-dark-400">Est. fare</p>
          </div>
          <div className="w-px h-10 bg-dark-200" />
          <div className="flex items-center gap-1.5">
            <Move className="w-4 h-4 text-dark-400" />
            <span className="text-sm font-medium text-dark-600">{request.distance} km</span>
          </div>
        </div>
        {request.safetyScore && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-50">
            <Shield className="w-4 h-4 text-accent-600" />
            <span className="text-xs font-semibold text-accent-700">{request.safetyScore}/5</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAccept(request.id)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold transition-colors"
        >
          <Check className="w-4 h-4" />
          Accept
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onReject(request.id)}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold transition-colors"
        >
          <X className="w-4 h-4" />
          Reject
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DriverRequestCard;
