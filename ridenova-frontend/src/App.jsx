import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import RideBooking from './pages/RideBooking';
import LiveTracking from './pages/LiveTracking';
import UserDashboard from './pages/UserDashboard';
import DriverDashboard from './pages/DriverDashboard';
import AdminDashboard from './pages/AdminDashboard';

const authPaths = ['/login', '/signup'];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const PageTransition = ({ children }) => (
  <motion.div
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const App = () => {
  const location = useLocation();
  const isAuthPage = authPaths.includes(location.pathname);

  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
              <Route path="/signup" element={<PageTransition><Signup /></PageTransition>} />
              <Route
                path="/booking"
                element={<PageTransition><ProtectedRoute><RideBooking /></ProtectedRoute></PageTransition>}
              />
              <Route
                path="/tracking/:rideId"
                element={<PageTransition><ProtectedRoute><LiveTracking /></ProtectedRoute></PageTransition>}
              />
              <Route
                path="/dashboard"
                element={<PageTransition><ProtectedRoute><UserDashboard /></ProtectedRoute></PageTransition>}
              />
              <Route
                path="/driver-dashboard"
                element={<PageTransition><ProtectedRoute role="DRIVER"><DriverDashboard /></ProtectedRoute></PageTransition>}
              />
              <Route
                path="/admin-dashboard"
                element={<PageTransition><ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute></PageTransition>}
              />
            </Routes>
          </AnimatePresence>
        </main>
        {!isAuthPage && <Footer />}
      </div>
    </AuthProvider>
  );
};

export default App;
