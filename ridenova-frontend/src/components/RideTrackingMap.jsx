import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Navigation, MapPin } from 'lucide-react';

const driverPath = [
  { x: 15, y: 30 }, { x: 30, y: 30 }, { x: 45, y: 45 },
  { x: 45, y: 65 }, { x: 60, y: 75 }, { x: 75, y: 75 },
];

const RideTrackingMap = ({ progress = 0 }) => {
  const [zoom, setZoom] = useState(1);

  const driverPos = driverPath[Math.min(
    Math.floor((progress / 100) * (driverPath.length - 1)),
    driverPath.length - 1
  )];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-dark-200 bg-dark-50" style={{ height: 400 }}>
      <div
        className="absolute inset-0 transition-transform duration-300"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(148,163,184,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(148,163,184,0.15) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="absolute left-0 right-0" style={{ top: '25%', height: '3px' }}>
          <div className="w-full h-full bg-dark-300" />
        </div>
        <div className="absolute left-[30%]" style={{ top: '20%', bottom: '30%', width: '3px' }}>
          <div className="h-full w-full bg-dark-300" />
        </div>
        <div className="absolute left-[60%]" style={{ top: '40%', bottom: '10%', width: '3px' }}>
          <div className="h-full w-full bg-dark-300" />
        </div>

        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <polyline
            points={driverPath.map(p => `${p.x * 1.2}%,${p.y * 1.2}%`).join(' ')}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeDasharray="8 6"
            strokeLinecap="round"
            opacity={0.6}
          />
        </svg>

        <div className="absolute flex flex-col items-center" style={{ left: '18%', top: '36%' }}>
          <div className="w-4 h-4 rounded-full bg-accent-500 border-2 border-white shadow-lg" />
          <span className="text-xs font-medium text-dark-700 mt-1 bg-white px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
            Pickup
          </span>
        </div>

        <div className="absolute flex flex-col items-center" style={{ left: '75%', top: '75%' }}>
          <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-lg" />
          <span className="text-xs font-medium text-dark-700 mt-1 bg-white px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
            Drop
          </span>
        </div>

        <motion.div
          className="absolute z-10 flex flex-col items-center"
          style={{ left: `${driverPos.x * 1.2}%`, top: `${driverPos.y * 1.2}%` }}
          animate={{ left: `${driverPos.x * 1.2}%`, top: `${driverPos.y * 1.2}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-primary-400/20 animate-ping" />
            <div className="relative w-8 h-8 rounded-full bg-primary-600 border-2 border-white shadow-lg flex items-center justify-center">
              <Navigation className="w-4 h-4 text-white" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          onClick={() => setZoom(z => Math.min(2, z + 0.25))}
          className="w-9 h-9 rounded-xl bg-white shadow-md border border-dark-200 flex items-center justify-center hover:bg-dark-50 transition-colors group relative"
          title="Zoom in"
        >
          <Plus className="w-4 h-4 text-dark-600" />
        </button>
        <button
          onClick={() => setZoom(z => Math.max(0.5, z - 0.25))}
          className="w-9 h-9 rounded-xl bg-white shadow-md border border-dark-200 flex items-center justify-center hover:bg-dark-50 transition-colors group relative"
          title="Zoom out"
        >
          <Minus className="w-4 h-4 text-dark-600" />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm border border-dark-100 text-xs text-dark-500 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
        Live • Updated just now
      </div>
    </div>
  );
};

export default RideTrackingMap;
