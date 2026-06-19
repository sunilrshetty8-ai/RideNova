import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const AdminStatsCard = ({ title, value, icon: Icon, change, color }) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="card"
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${color || 'bg-primary-50'}`}>
          {Icon && <Icon className="w-6 h-6 text-primary-600" />}
        </div>
        {change !== undefined && change !== null && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
            isPositive ? 'bg-accent-50 text-accent-700' : isNegative ? 'bg-red-50 text-red-600' : 'bg-dark-50 text-dark-500'
          }`}>
            {isPositive ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : isNegative ? (
              <TrendingDown className="w-3.5 h-3.5" />
            ) : null}
            {change > 0 ? '+' : ''}{change}%
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-dark-900 mt-3">{value}</p>
      <p className="text-sm text-dark-500 mt-1">{title}</p>
    </motion.div>
  );
};

export default AdminStatsCard;
