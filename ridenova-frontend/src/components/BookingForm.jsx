import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Flag, Bike, Zap, Car, Truck, Leaf, Search, Navigation } from 'lucide-react';

const rideTypes = [
  { id: 'bike', icon: Bike, name: 'Bike', price: '₹8/km', eta: '3 min', color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', hover: 'hover:bg-emerald-50' },
  { id: 'auto', icon: Zap, name: 'Auto', price: '₹12/km', eta: '5 min', color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200', hover: 'hover:bg-amber-50' },
  { id: 'cab', icon: Car, name: 'Cab', price: '₹15/km', eta: '7 min', color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200', hover: 'hover:bg-blue-50' },
  { id: 'suv', icon: Truck, name: 'SUV', price: '₹22/km', eta: '10 min', color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200', hover: 'hover:bg-purple-50' },
  { id: 'eco', icon: Leaf, name: 'Eco', price: '₹10/km', eta: '6 min', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-200', hover: 'hover:bg-green-50' },
];

const BookingForm = () => {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [selectedType, setSelectedType] = useState('cab');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 sm:p-8 w-full max-w-xl mx-auto"
    >
      <div className="space-y-5">
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <MapPin className="w-5 h-5 text-primary-500" />
          </div>
          <input
            type="text"
            placeholder="Enter pickup location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="input-field pl-12 pr-4"
          />
        </div>

        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            <Flag className="w-5 h-5 text-accent-500" />
          </div>
          <input
            type="text"
            placeholder="Enter drop location"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            className="input-field pl-12 pr-4"
          />
        </div>

        <div>
          <p className="text-sm font-medium text-dark-700 mb-3">Select Ride Type</p>
          <div className="grid grid-cols-5 gap-2">
            {rideTypes.map((type) => {
              const Icon = type.icon;
              const selected = selectedType === type.id;
              return (
                <motion.button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
                    selected
                      ? `${type.bg} ${type.border} shadow-sm`
                      : 'border-dark-100 hover:border-dark-300 bg-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${selected ? type.color : 'text-dark-400'}`} />
                  <span className={`text-xs font-medium ${selected ? 'text-dark-800' : 'text-dark-500'}`}>
                    {type.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          Search Ride
        </motion.button>
      </div>
    </motion.div>
  );
};

export default BookingForm;
