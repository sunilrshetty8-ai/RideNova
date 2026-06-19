import React from 'react';
import { motion } from 'framer-motion';
import { Shield, TrafficCone, Sun, AlertTriangle, Building } from 'lucide-react';

const SafetyScoreCard = ({ score }) => {
  const clamped = Math.max(0, Math.min(100, score));

  const getColor = (s) => {
    if (s >= 80) return { text: 'text-accent-600', ring: 'stroke-accent-500', bg: 'bg-accent-50', label: 'Safe' };
    if (s >= 60) return { text: 'text-yellow-600', ring: 'stroke-yellow-500', bg: 'bg-yellow-50', label: 'Moderate' };
    return { text: 'text-red-600', ring: 'stroke-red-500', bg: 'bg-red-50', label: 'Caution' };
  };

  const colors = getColor(clamped);
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (clamped / 100) * circumference;

  const factors = [
    { icon: TrafficCone, label: 'Traffic', value: clamped >= 70 ? 'Low' : clamped >= 40 ? 'Moderate' : 'Heavy', good: clamped >= 70 },
    { icon: Sun, label: 'Lighting', value: clamped >= 60 ? 'Well-lit' : 'Dim', good: clamped >= 60 },
    { icon: AlertTriangle, label: 'Accident Zones', value: clamped >= 80 ? 'Few' : clamped >= 50 ? 'Some' : 'Several', good: clamped >= 80 },
    { icon: Building, label: 'Police Stations', value: clamped >= 60 ? 'Nearby' : 'Few nearby', good: clamped >= 60 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center gap-2 mb-5">
        <Shield className="w-5 h-5 text-dark-500" />
        <h3 className="text-base font-semibold text-dark-900">Safety Score</h3>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-28 h-28">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="42" fill="none"
              strokeWidth="8" strokeLinecap="round"
              className={colors.ring}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-2xl font-bold ${colors.text}`}>{clamped}</span>
            <span className={`text-xs font-medium ${colors.text}`}>{colors.label}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {factors.map((f) => (
          <div key={f.label} className="flex items-center justify-between py-1.5">
            <div className="flex items-center gap-2">
              <f.icon className="w-4 h-4 text-dark-400" />
              <span className="text-sm text-dark-600">{f.label}</span>
            </div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              f.good ? 'bg-accent-50 text-accent-700' : 'bg-red-50 text-red-600'
            }`}>
              {f.value}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SafetyScoreCard;
