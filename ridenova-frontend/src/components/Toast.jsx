import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-accent-600" />,
    error: <XCircle className="w-5 h-5 text-red-500" />,
    info: <Info className="w-5 h-5 text-primary-600" />,
  };

  const bgColors = {
    success: 'bg-accent-50 border-accent-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-primary-50 border-primary-200',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, x: '-50%', scale: 0.95 }}
        animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
        exit={{ opacity: 0, y: -20, x: '-50%', scale: 0.95 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={`fixed top-4 left-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border shadow-lg ${bgColors[type]}`}
      >
        {icons[type]}
        <p className="text-sm font-medium text-dark-800">{message}</p>
        <button onClick={onClose} className="ml-2 text-dark-400 hover:text-dark-600 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default Toast;
