import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Phone, User, Shield, Bell, BellOff, X, CheckCircle } from 'lucide-react';

const SOSModal = ({ isOpen, onClose, contacts = [] }) => {
  const [silentMode, setSilentMode] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [sending, setSending] = useState(false);

  const defaultContacts = contacts.length > 0 ? contacts : [
    { name: 'Priya Sharma', phone: '+91-9876543210' },
    { name: 'Rahul Verma', phone: '+91-8765432109' },
  ];

  const handleSendAlert = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setAlertSent(true);
    }, 2000);
  };

  const handleClose = () => {
    setAlertSent(false);
    setSilentMode(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-dark-900/60 backdrop-blur-md"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            {!alertSent ? (
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center"
                    >
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </motion.div>
                    <div>
                      <h2 className="text-lg font-bold text-dark-900">Emergency</h2>
                      <p className="text-xs text-dark-500">Send alert to your contacts</p>
                    </div>
                  </div>
                  <button onClick={handleClose} className="p-2 rounded-lg hover:bg-dark-100 text-dark-400 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  <p className="text-sm font-medium text-dark-700">Emergency Contacts</p>
                  {defaultContacts.map((c, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 border border-dark-100"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-dark-800">{c.name}</p>
                        <div className="flex items-center gap-1 text-xs text-dark-400">
                          <Phone className="w-3 h-3" />
                          {c.phone}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-dark-50 border border-dark-100 mb-6">
                  <div className="flex items-center gap-2">
                    {silentMode ? <BellOff className="w-5 h-5 text-dark-500" /> : <Bell className="w-5 h-5 text-dark-500" />}
                    <span className="text-sm font-medium text-dark-700">Silent Mode</span>
                  </div>
                  <button
                    onClick={() => setSilentMode(!silentMode)}
                    className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                      silentMode ? 'bg-primary-600' : 'bg-dark-300'
                    }`}
                  >
                    <motion.div
                      animate={{ x: silentMode ? 22 : 2 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSendAlert}
                  disabled={sending}
                  className="w-full py-3.5 rounded-2xl font-semibold text-white bg-red-600 hover:bg-red-700 transition-all duration-200 shadow-lg shadow-red-200 flex items-center justify-center gap-2"
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending Alert...
                    </>
                  ) : (
                    <>
                      <Shield className="w-5 h-5" />
                      Send Alert
                    </>
                  )}
                </motion.button>
              </div>
            ) : (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-20 h-20 rounded-full bg-accent-100 flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-accent-600" />
                </motion.div>
                <h2 className="text-xl font-bold text-dark-900 mb-2">Alert Sent!</h2>
                <p className="text-sm text-dark-500 mb-6">
                  Emergency alert has been sent to your emergency contacts with your current location.
                </p>
                <div className="space-y-2 mb-6">
                  {defaultContacts.map((c, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-accent-50 border border-accent-200">
                      <span className="text-sm font-medium text-dark-700">{c.name}</span>
                      <span className="text-xs text-accent-600 font-medium">Notified</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleClose}
                  className="px-8 py-3 rounded-xl font-medium text-dark-700 bg-dark-100 hover:bg-dark-200 transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SOSModal;
