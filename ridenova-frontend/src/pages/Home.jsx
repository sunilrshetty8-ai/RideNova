import React from 'react';
import { motion } from 'framer-motion';
import { Bike, Zap, Car, Truck, Leaf, Map, Shield, Lightbulb, Star, ChevronRight, ShieldCheck, PhoneCall, AlertTriangle, Share2, Navigation } from 'lucide-react';
import BookingForm from '../components/BookingForm';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, staggerChildren: 0.1 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const rideCategories = [
  { icon: Bike, name: 'Bike', desc: 'Quick & affordable for short trips', price: '₹8/km', eta: '2-4 min', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { icon: Zap, name: 'Auto', desc: 'Perfect for city commutes', price: '₹12/km', eta: '4-6 min', color: 'text-amber-500', bg: 'bg-amber-50' },
  { icon: Car, name: 'Cab', desc: 'Comfortable everyday rides', price: '₹15/km', eta: '5-8 min', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: Truck, name: 'SUV', desc: 'Spacious for groups & luggage', price: '₹22/km', eta: '8-12 min', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: Leaf, name: 'Eco', desc: 'Electric & hybrid vehicles', price: '₹10/km', eta: '5-7 min', color: 'text-green-500', bg: 'bg-green-50' },
];

const features = [
  { icon: Map, title: 'Real-time Tracking', desc: 'Track your ride in real-time with live location sharing so you always know where your ride is.' },
  { icon: Shield, title: 'Route Safety Score', desc: 'Know your route safety before you book with our AI-powered safety rating system.' },
  { icon: Lightbulb, title: 'Smart Suggestions', desc: 'AI-powered fare predictions and pickup suggestions for the fastest, cheapest ride.' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Daily Commuter', avatar: 'PS', rating: 5, text: 'The safety scores give me peace of mind when my daughter takes a ride. Absolute game-changer for women commuters.' },
  { name: 'Rahul Verma', role: 'Frequent Traveler', avatar: 'RV', rating: 5, text: 'I save at least 20% on fares thanks to the smart suggestions. The eco ride option is perfect for my short city trips.' },
  { name: 'Ananya Patel', role: 'College Student', avatar: 'AP', rating: 5, text: 'Budget-friendly bikes and autos make campus commutes so easy. The real-time tracking is super accurate.' },
];

const Home = () => {
  return (
    <div className="bg-white">
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 gradient-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 dot-grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-primary-200 text-sm font-medium mb-6 border border-white/10"
            >
              <Shield className="w-4 h-4" />
              Trusted by 10,000+ riders
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Your Ride, Your Way —{' '}
              <span className="text-primary-200">Book Smart, Ride Safe</span>
            </h1>
            <p className="text-lg sm:text-xl text-primary-100/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience the future of urban mobility with real-time safety scores, smart fare predictions, and eco-friendly ride options.
            </p>
          </motion.div>

          <div className="mb-8">
            <BookingForm />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-sm text-primary-200/60 font-medium flex items-center justify-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
            Available in Bangalore, Mumbai & Delhi
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
          </motion.p>
        </div>

        <div className="absolute -bottom-1 left-0 right-0 h-16 bg-gradient-to-t from-dark-50 to-transparent" />
      </section>

      <section className="py-20 sm:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-4">Choose Your Ride</h2>
            <p className="text-dark-500 max-w-xl mx-auto">From budget-friendly bikes to premium SUVs — pick what fits your journey.</p>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            {rideCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.name}
                  variants={itemVariants}
                  className="group bg-white rounded-2xl p-6 border border-dark-100 hover:border-dark-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-xl ${cat.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${cat.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-dark-900 mb-1">{cat.name}</h3>
                  <p className="text-sm text-dark-500 mb-3 leading-relaxed">{cat.desc}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-primary-600">{cat.price}</span>
                    <span className="text-dark-400">{cat.eta}</span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-4">Why RideNova?</h2>
            <p className="text-dark-500 max-w-xl mx-auto">Built differently to make your rides safer, smarter, and greener.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group p-8 rounded-2xl bg-white border border-dark-100 hover:border-primary-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-900 mb-3">{f.title}</h3>
                  <p className="text-dark-500 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-6 leading-tight">
                Your Safety is Our Priority
              </h2>
              <p className="text-dark-500 mb-8 leading-relaxed">
                Every RideNova journey is backed by comprehensive safety measures designed to protect you from pickup to drop-off.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: ShieldCheck, text: 'Verified Drivers with background checks' },
                  { icon: Map, text: 'Real-time trip tracking for every ride' },
                  { icon: PhoneCall, text: '24/7 customer support team' },
                  { icon: AlertTriangle, text: 'Emergency SOS button in-app' },
                  { icon: Share2, text: 'Share trip details with family & friends' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.text} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="text-dark-700">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary-600 to-dark-900 rounded-3xl p-8 sm:p-12 text-white overflow-hidden">
                <div className="absolute inset-0 dot-grid-bg opacity-20" />
                <div className="relative">
                  <ShieldCheck className="w-16 h-16 text-primary-200 mb-6" />
                  <h3 className="text-2xl font-bold mb-3">Safety First, Always</h3>
                  <p className="text-primary-100/80 leading-relaxed mb-6">
                    Every driver is verified, every ride is tracked, and help is always one tap away.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                      <p className="text-2xl font-bold">10K+</p>
                      <p className="text-xs text-primary-200">Verified Drivers</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                      <p className="text-2xl font-bold">100%</p>
                      <p className="text-xs text-primary-200">Tracked Rides</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 dot-grid-bg opacity-[0.02]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 mb-4">What Our Riders Say</h2>
            <p className="text-dark-500 max-w-xl mx-auto">Real feedback from real riders who use RideNova every day.</p>
          </motion.div>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="snap-start shrink-0 w-[340px] sm:w-[380px] bg-white rounded-2xl p-7 border border-dark-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
              >
                <div className="absolute -top-3 -left-2 text-6xl text-primary-100 font-serif leading-none">"</div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-dark-600 leading-relaxed mb-5 text-sm relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-dark-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-sm font-semibold text-white shadow-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark-900">{t.name}</p>
                    <p className="text-xs text-dark-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 sm:hidden">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-6 py-3.5 bg-primary-600 text-white font-semibold rounded-2xl shadow-lg shadow-primary-200"
        >
          <Navigation className="w-5 h-5" />
          Book Now
        </motion.button>
      </div>
    </div>
  );
};

export default Home;
