import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Clock, IndianRupee } from 'lucide-react';

const FarePredictionCard = ({ currentFare, predictedFare: propPredictedFare, recommendation }) => {
  const [predictedFare] = useState(() => {
    if (propPredictedFare !== undefined && propPredictedFare !== null) return propPredictedFare;
    const variation = Math.floor(Math.random() * 40) + 10;
    return Math.max(50, Math.round(currentFare - (currentFare * variation) / 100));
  });

  const [rec] = useState(() => {
    if (recommendation) return recommendation;
    const drop = currentFare - predictedFare;
    return drop > 20 ? 'wait' : 'book_now';
  });

  const savings = currentFare - predictedFare;
  const savingsPercent = currentFare > 0 ? Math.round((savings / currentFare) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingDown className="w-5 h-5 text-dark-500" />
        <h3 className="text-base font-semibold text-dark-900">Fare Prediction</h3>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="text-center">
          <p className="text-xs text-dark-500 mb-1">Current Fare</p>
          <div className="flex items-center gap-1 text-xl font-bold text-dark-900">
            <IndianRupee className="w-4 h-4" />
            {currentFare}
          </div>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-dark-100">
          <Clock className="w-5 h-5 text-dark-500" />
        </div>
        <div className="text-center">
          <p className="text-xs text-dark-500 mb-1">Predicted Fare</p>
          <div className="flex items-center gap-1 text-xl font-bold text-accent-600">
            <IndianRupee className="w-4 h-4" />
            {predictedFare}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`p-4 rounded-xl text-center ${
          rec === 'book_now'
            ? 'bg-accent-50 border border-accent-200'
            : 'bg-yellow-50 border border-yellow-200'
        }`}
      >
        {rec === 'book_now' ? (
          <div className="flex items-center justify-center gap-2">
            <span className="text-accent-600 font-semibold text-sm">Book now - best price</span>
          </div>
        ) : (
          <div className="space-y-1">
            <p className="text-yellow-700 font-semibold text-sm">
              Wait 5 min - fare may drop by <span className="font-bold">&#x20B9;{savings}</span>
            </p>
            <p className="text-yellow-600 text-xs">({savingsPercent}% lower than current)</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default FarePredictionCard;
