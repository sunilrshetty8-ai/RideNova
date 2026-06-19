import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Footprints, IndianRupee, X, Check } from 'lucide-react';

const PickupSuggestionCard = ({ walkDistance, suggestedLocation, savings, onAccept, onSkip }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card border-accent-200 bg-accent-50/50"
    >
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-accent-100">
          <MapPin className="w-5 h-5 text-accent-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-dark-900">Pickup Suggestion</h4>
          <p className="text-sm text-dark-600 mt-1">
            Walk <span className="font-medium">{walkDistance}m</span> to{' '}
            <span className="font-medium">{suggestedLocation}</span> and save{' '}
            <span className="font-semibold text-accent-600">&#x20B9;{savings}</span>
          </p>
          <div className="flex items-center gap-2 mt-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onAccept}
              className="flex items-center gap-1.5 px-4 py-2 bg-accent-600 hover:bg-accent-700 text-white text-sm font-medium rounded-xl transition-colors"
            >
              <Check className="w-4 h-4" />
              Accept
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onSkip}
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-dark-200 hover:bg-dark-50 text-dark-700 text-sm font-medium rounded-xl transition-colors"
            >
              <X className="w-4 h-4" />
              Skip
            </motion.button>
          </div>
        </div>
        <div className="flex-shrink-0 flex items-center gap-1 bg-accent-100 text-accent-700 font-bold text-sm px-3 py-1.5 rounded-lg">
          <IndianRupee className="w-3.5 h-3.5" />
          {savings}
        </div>
      </div>
    </motion.div>
  );
};

export default PickupSuggestionCard;
