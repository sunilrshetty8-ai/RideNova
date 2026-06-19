import React from 'react';
import { motion } from 'framer-motion';

const RideTypeCard = ({ type, selected, onClick }) => {
  const Icon = type.icon;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`relative w-full p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
        selected
          ? 'border-primary-500 bg-primary-50 shadow-md shadow-primary-100'
          : 'border-dark-200 bg-white hover:border-dark-300 hover:shadow-sm'
      }`}
    >
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center"
        >
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${selected ? 'bg-primary-100' : 'bg-dark-50'}`}>
          <Icon className={`w-7 h-7 ${selected ? 'text-primary-600' : 'text-dark-500'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-base font-semibold ${selected ? 'text-primary-800' : 'text-dark-900'}`}>
            {type.name}
          </h3>
          <p className="text-sm text-dark-500 mt-0.5">{type.eta}</p>
          <p className={`text-lg font-bold mt-2 ${selected ? 'text-primary-700' : 'text-dark-800'}`}>
            {type.priceRange}
          </p>
        </div>
      </div>
    </motion.button>
  );
};

export default RideTypeCard;
