import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle } from 'lucide-react';

const TripTimeline = ({ events }) => {
  return (
    <div className="space-y-0">
      {events.map((event, index) => {
        const isCompleted = event.completed;
        const isLast = index === events.length - 1;

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="relative flex items-start gap-3"
          >
            <div className="flex flex-col items-center">
              {isCompleted ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                </motion.div>
              ) : (
                <Circle className="w-5 h-5 text-dark-300" />
              )}
              {!isLast && (
                <motion.div
                  className={`w-0.5 h-8 origin-top`}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                  style={{ backgroundColor: isCompleted ? '#22c55e' : '#e2e8f0' }}
                />
              )}
            </div>
            <div className={`pb-4 ${isLast ? 'pb-0' : ''}`}>
              <p className={`text-sm font-medium ${isCompleted ? 'text-dark-800' : 'text-dark-400'}`}>
                {event.label}
              </p>
              <p className={`text-xs mt-0.5 ${isCompleted ? 'text-dark-400' : 'text-dark-300'}`}>
                {event.time}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TripTimeline;
