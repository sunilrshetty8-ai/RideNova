import React from 'react';
import { motion } from 'framer-motion';
import { Star, Phone, Mail, Car, BadgeCheck, Clock, Activity, Shield } from 'lucide-react';

const DriverCard = ({ driver }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-500 fill-yellow-500' : 'text-dark-200 fill-dark-200'}`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center text-xl font-bold text-primary-600">
            {driver.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-dark-900">{driver.name}</h3>
              {driver.verified && (
                <BadgeCheck className="w-5 h-5 text-accent-500" />
              )}
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              {renderStars(driver.rating)}
              <span className="text-sm text-dark-400 ml-1">({driver.rating})</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            driver.available
              ? 'bg-accent-50 text-accent-700'
              : 'bg-dark-100 text-dark-500'
          }`}>
            {driver.available ? 'Available' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm text-dark-600">
          <Car className="w-4 h-4 text-dark-400" />
          <span>{driver.vehicleType} · {driver.vehicleNumber}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-dark-600">
          <Activity className="w-4 h-4 text-dark-400" />
          <span>{driver.totalRides} rides</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-dark-600">
          <Phone className="w-4 h-4 text-dark-400" />
          <span>{driver.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-dark-600">
          <Mail className="w-4 h-4 text-dark-400" />
          <span className="truncate">{driver.email}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-dark-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Shield className="w-4 h-4 text-accent-500" />
          <span className="text-dark-600">Behaviour Score:</span>
          <span className={`font-semibold ${
            driver.behaviourScore >= 80 ? 'text-accent-600' : driver.behaviourScore >= 60 ? 'text-yellow-600' : 'text-red-600'
          }`}>{driver.behaviourScore}/100</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DriverCard;
