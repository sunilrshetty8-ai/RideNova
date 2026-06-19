import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Car, IndianRupee, Shield, AlertTriangle, BadgeCheck,
  Clock, ChevronRight, UserCheck, UserX, CheckCircle, XCircle,
  Search, Activity, TrendingUp, TrendingDown, X, ChevronDown, Star,
} from 'lucide-react';
import AdminStatsCard from '../components/AdminStatsCard';
import Toast from '../components/Toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const initialComplaints = [
  { id: 1, userName: 'Priya Sharma', message: 'Driver was rude and took a longer route than necessary.', status: 'Open', date: '12 May 2026' },
  { id: 2, userName: 'Rahul Verma', message: 'Vehicle was not clean. AC was not working properly.', status: 'Open', date: '11 May 2026' },
  { id: 3, userName: 'Neha Gupta', message: 'Driver cancelled the ride after 15 min of waiting.', status: 'Resolved', date: '09 May 2026' },
  { id: 4, userName: 'Ananya Patel', message: 'Fare was higher than estimated amount shown in app.', status: 'Open', date: '08 May 2026' },
  { id: 5, userName: 'Vikram Singh', message: 'Lost item (phone) in the cab. Driver not responding.', status: 'Open', date: '07 May 2026' },
];

const Counter = ({ value, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const num = parseInt(String(value).replace(/[^0-9]/g, ''));
    if (isNaN(num)) { setCount(value); return; }
    let start = 0;
    const increment = num / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return <span ref={ref}>{count}</span>;
};

const revenueData = [
  { label: 'Mon', value: 42000 }, { label: 'Tue', value: 38000 },
  { label: 'Wed', value: 51000 }, { label: 'Thu', value: 47000 },
  { label: 'Fri', value: 59000 }, { label: 'Sat', value: 65000 },
  { label: 'Sun', value: 48000 },
];

const rideVolumeData = [
  { type: 'Bike', count: 320, color: 'bg-orange-400' },
  { type: 'Auto', count: 580, color: 'bg-yellow-400' },
  { type: 'Cab', count: 890, color: 'bg-blue-400' },
  { type: 'SUV', count: 210, color: 'bg-purple-400' },
  { type: 'Eco', count: 450, color: 'bg-accent-400' },
];

const recentUsers = [
  { id: '#U2841', name: 'Priya Sharma', email: 'priya.s@email.com', role: 'User', joined: '12 May 2026', status: 'Active' },
  { id: '#U2840', name: 'Rahul Verma', email: 'rahul.v@email.com', role: 'User', joined: '11 May 2026', status: 'Active' },
  { id: '#U2839', name: 'Ananya Patel', email: 'ananya.p@email.com', role: 'Driver', joined: '10 May 2026', status: 'Pending' },
  { id: '#U2838', name: 'Vikram Singh', email: 'vikram.s@email.com', role: 'User', joined: '09 May 2026', status: 'Active' },
  { id: '#U2837', name: 'Neha Gupta', email: 'neha.g@email.com', role: 'Driver', joined: '08 May 2026', status: 'Verified' },
];

const driverList = [
  { id: '#D1024', name: 'Arjun Kumar', vehicle: 'Sedan · KA-01-AB-1234', rating: 4.5, verified: true },
  { id: '#D1023', name: 'Suresh Reddy', vehicle: 'Auto · KA-02-CD-5678', rating: 4.2, verified: true },
  { id: '#D1022', name: 'Deepak Joshi', vehicle: 'SUV · KA-03-EF-9012', rating: 4.8, verified: true },
  { id: '#D1021', name: 'Manoj Tiwari', vehicle: 'Bike · KA-04-GH-3456', rating: 3.9, verified: false },
  { id: '#D1020', name: 'Ravi Shankar', vehicle: 'Cab · KA-05-IJ-7890', rating: 4.1, verified: false },
];

const pendingDrivers = [
  { id: '#D1021', name: 'Manoj Tiwari', license: 'DL-2024-KA-0456', vehicle: 'Bike · KA-04-GH-3456', submitted: '10 May 2026' },
  { id: '#D1020', name: 'Ravi Shankar', license: 'DL-2024-KA-0789', vehicle: 'Cab · KA-05-IJ-7890', submitted: '08 May 2026' },
];

const AdminDashboard = () => {
  const [toast, setToast] = useState(null);
  const [verifiedDrivers, setVerifiedDrivers] = useState(
    driverList.filter((d) => d.verified).map((d) => d.id)
  );
  const [pendingList, setPendingList] = useState(pendingDrivers);
  const [complaints, setComplaints] = useState(initialComplaints);
  const [expandedComplaint, setExpandedComplaint] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleApproveDriver = (id) => {
    setPendingList(pendingList.filter((d) => d.id !== id));
    setVerifiedDrivers([...verifiedDrivers, id]);
    showToast(`${id} has been approved successfully!`, 'success');
  };

  const handleRejectDriver = (id) => {
    setPendingList(pendingList.filter((d) => d.id !== id));
    showToast(`${id} has been rejected.`, 'error');
  };

  const handleResolveComplaint = (id) => {
    setComplaints(
      complaints.map((c) => c.id === id ? { ...c, status: 'Resolved' } : c)
    );
    showToast('Complaint marked as resolved.', 'success');
  };

  const handleVerifyDriver = (id) => {
    setVerifiedDrivers([...verifiedDrivers, id]);
    showToast(`Driver ${id} verified!`, 'success');
  };

  const maxRevenue = Math.max(...revenueData.map((d) => d.value));
  const maxRideVolume = Math.max(...rideVolumeData.map((d) => d.count));

  const StatCardWithCounter = ({ title, value, icon: Icon, change, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="card"
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${color || 'bg-primary-50'}`}>
          <Icon className="w-6 h-6 text-primary-600" />
        </div>
        {change !== undefined && change !== null && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
            change > 0 ? 'bg-accent-50 text-accent-700' : change < 0 ? 'bg-red-50 text-red-600' : 'bg-dark-50 text-dark-500'
          }`}>
            {change > 0 ? <TrendingUp className="w-3.5 h-3.5" /> : change < 0 ? <TrendingDown className="w-3.5 h-3.5" /> : null}
            {change > 0 ? '+' : ''}{change}%
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-dark-900 mt-3">
        <Counter value={value} />
      </p>
      <p className="text-sm text-dark-500 mt-1">{title}</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-dark-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-900">Admin Dashboard</h1>
              <p className="text-sm text-dark-500 mt-1">Last updated: Today, 2:30 PM</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => showToast('Dashboard refreshed!', 'success')}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <Clock className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCardWithCounter title="Total Users" value="2,847" icon={Users} change={12} color="bg-blue-50" />
            <StatCardWithCounter title="Total Drivers" value="584" icon={Car} change={8} color="bg-primary-50" />
            <StatCardWithCounter title="Total Rides" value="12,479" icon={Activity} change={15} color="bg-accent-50" />
            <StatCardWithCounter title="Revenue" value="₹4,82,390" icon={IndianRupee} change={11} color="bg-yellow-50" />
            <StatCardWithCounter title="Pending Verifications" value="23" icon={UserCheck} color="bg-orange-50" />
            <StatCardWithCounter title="Open Complaints" value="12" icon={AlertTriangle} color="bg-red-50" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Revenue Trend</h3>
                </div>
                <span className="text-xs text-dark-400">This week</span>
              </div>
              <div className="flex items-end gap-2 h-48">
                {revenueData.map((day, i) => {
                  const height = (day.value / maxRevenue) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] text-dark-500 font-medium">&#x20B9;{(day.value / 1000).toFixed(0)}k</span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                        className="w-full rounded-t-lg bg-gradient-to-t from-primary-600 to-primary-400 hover:from-primary-700 hover:to-primary-500 transition-all duration-300 cursor-pointer relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                          &#x20B9;{day.value.toLocaleString()}
                        </div>
                      </motion.div>
                      <span className="text-[10px] text-dark-400">{day.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Ride Volume</h3>
                </div>
                <span className="text-xs text-dark-400">By type</span>
              </div>
              <div className="space-y-4">
                {rideVolumeData.map((item, i) => (
                  <div key={item.type} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-dark-700 flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                        {item.type}
                      </span>
                      <span className="text-dark-500">{item.count} rides</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-dark-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(item.count / maxRideVolume) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                        className={`h-full rounded-full ${item.color} transition-all`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="card overflow-hidden">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-dark-500" />
                <h3 className="text-base font-semibold text-dark-900">Recent Users</h3>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dark-100">
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">ID</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Name</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Email</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Role</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Joined</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user, i) => (
                    <tr key={user.id} className={`border-b border-dark-50 transition-colors hover:bg-dark-50 ${
                      i % 2 === 0 ? 'bg-white' : 'bg-dark-50/50'
                    }`}>
                      <td className="py-3 px-3 text-dark-700 font-mono text-xs">{user.id}</td>
                      <td className="py-3 px-3 text-dark-800 font-medium">{user.name}</td>
                      <td className="py-3 px-3 text-dark-600">{user.email}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          user.role === 'User' ? 'badge-blue' : 'badge-green'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-dark-500 text-xs">{user.joined}</td>
                      <td className="py-3 px-3">
                        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium w-fit ${
                          user.status === 'Active' ? 'badge-green' :
                          user.status === 'Pending' ? 'badge-yellow' : 'badge-blue'
                        }`}>
                          {user.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                          {user.status === 'Verified' && <BadgeCheck className="w-3 h-3" />}
                          {user.status === 'Pending' && <Clock className="w-3 h-3" />}
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card overflow-hidden">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Car className="w-5 h-5 text-dark-500" />
                <h3 className="text-base font-semibold text-dark-900">Driver Management</h3>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-dark-100">
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">ID</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Name</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Vehicle</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Rating</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Verified</th>
                    <th className="text-left py-3 px-3 text-dark-500 font-medium text-xs uppercase tracking-wider sticky top-0 bg-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {driverList.map((driver, i) => (
                    <tr key={driver.id} className={`border-b border-dark-50 transition-colors hover:bg-dark-50 ${
                      i % 2 === 0 ? 'bg-white' : 'bg-dark-50/50'
                    }`}>
                      <td className="py-3 px-3 text-dark-700 font-mono text-xs">{driver.id}</td>
                      <td className="py-3 px-3 text-dark-800 font-medium">{driver.name}</td>
                      <td className="py-3 px-3 text-dark-600 text-xs">{driver.vehicle}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold text-dark-800">{driver.rating}</span>
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        {driver.verified ? (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium badge-green w-fit">
                            <BadgeCheck className="w-3 h-3" />
                            Verified
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium badge-yellow w-fit">
                            <Clock className="w-3 h-3" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        {!driver.verified && !pendingList.find((p) => p.id === driver.id) ? (
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleVerifyDriver(driver.id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-50 hover:bg-primary-100 text-primary-700 text-xs font-medium transition-colors"
                          >
                            <BadgeCheck className="w-3.5 h-3.5" />
                            Verify
                          </motion.button>
                        ) : !driver.verified ? (
                          <span className="text-xs text-dark-400">In queue</span>
                        ) : (
                          <span className="text-xs text-accent-600 font-medium flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Approved
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Driver Approval Queue</h3>
                </div>
                {pendingList.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium badge-yellow">
                    {pendingList.length} pending
                  </span>
                )}
              </div>
              <AnimatePresence mode="popLayout">
                {pendingList.length > 0 ? (
                  <div className="space-y-3">
                    {pendingList.map((driver) => (
                      <motion.div
                        key={driver.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-4 rounded-xl border border-dark-100 bg-dark-50/50 hover:bg-dark-100/50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-base font-bold text-white shadow-sm">
                              {driver.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-dark-900">{driver.name}</h4>
                              <p className="text-xs text-dark-400">{driver.id}</p>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-1.5 text-sm text-dark-600 mb-4">
                          <div className="flex items-center gap-2">
                            <BadgeCheck className="w-3.5 h-3.5 text-dark-400" />
                            <span>License: {driver.license}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Car className="w-3.5 h-3.5 text-dark-400" />
                            <span>{driver.vehicle}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-dark-400" />
                            <span>Submitted: {driver.submitted}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleApproveDriver(driver.id)}
                            className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-accent-500 hover:bg-accent-600 text-white text-xs font-semibold transition-colors shadow-sm"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleRejectDriver(driver.id)}
                            className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10"
                  >
                    <UserCheck className="w-12 h-12 text-dark-200 mx-auto mb-3" />
                    <p className="text-sm text-dark-500">No pending driver approvals.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div variants={itemVariants} className="card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-dark-500" />
                  <h3 className="text-base font-semibold text-dark-900">Complaints</h3>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium badge-red">
                  {complaints.filter((c) => c.status === 'Open').length} open
                </span>
              </div>
              <div className="space-y-3">
                <AnimatePresence>
                  {complaints.map((complaint) => (
                    <motion.div
                      key={complaint.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl border border-dark-100 hover:border-dark-200 transition-colors cursor-pointer"
                      onClick={() => setExpandedComplaint(expandedComplaint === complaint.id ? null : complaint.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-dark-100 flex items-center justify-center text-xs font-bold text-dark-600">
                            {complaint.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-dark-800">{complaint.userName}</p>
                            <p className="text-xs text-dark-400">{complaint.date}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          complaint.status === 'Open' ? 'badge-red' : 'badge-green'
                        }`}>
                          {complaint.status}
                        </span>
                      </div>
                      <div className="ml-10">
                        <p className={`text-sm text-dark-600 ${expandedComplaint === complaint.id ? '' : 'line-clamp-2'}`}>
                          {complaint.message}
                        </p>
                        {expandedComplaint === complaint.id && complaint.status === 'Open' && (
                          <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-3"
                          >
                            <button
                              onClick={(e) => { e.stopPropagation(); handleResolveComplaint(complaint.id); }}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-50 hover:bg-accent-100 text-accent-700 text-xs font-medium transition-colors"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              Mark as Resolved
                            </button>
                          </motion.div>
                        )}
                      </div>
                      <div className="flex items-center justify-end mt-2">
                        <ChevronDown className={`w-4 h-4 text-dark-300 transition-transform duration-200 ${
                          expandedComplaint === complaint.id ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
