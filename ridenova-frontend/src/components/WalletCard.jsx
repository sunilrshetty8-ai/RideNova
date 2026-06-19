import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, IndianRupee, Plus, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const WalletCard = ({ balance, onAddMoney }) => {
  const transactions = [
    { id: 1, type: 'credit', desc: 'Added to wallet', amount: 500, date: 'Today, 10:30 AM' },
    { id: 2, type: 'debit', desc: 'Ride to BTM Layout', amount: 185, date: 'Yesterday, 6:45 PM' },
    { id: 3, type: 'credit', desc: 'Refund - cancelled ride', amount: 120, date: '2 days ago' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-dark-500" />
          <h3 className="text-base font-semibold text-dark-900">Wallet</h3>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onAddMoney}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Money
        </motion.button>
      </div>

      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-2xl p-5 mb-5 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.1)_0%,_transparent_60%)]" />
        <div className="relative">
          <p className="text-primary-100 text-xs font-medium mb-2">Available Balance</p>
          <motion.div
            className="flex items-center gap-1 text-3xl font-bold"
            key={balance}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <IndianRupee className="w-6 h-6" />
            {balance?.toLocaleString() ?? '0'}
          </motion.div>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-semibold text-dark-500 uppercase tracking-wider mb-3">Recent Transactions</h4>
        <div className="space-y-2">
          {transactions.map((tx) => (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: tx.id * 0.05 }}
              className="flex items-center justify-between py-2.5 border-b border-dark-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${tx.type === 'credit' ? 'bg-accent-50' : 'bg-red-50'}`}>
                  {tx.type === 'credit'
                    ? <ArrowDownLeft className="w-4 h-4 text-accent-600" />
                    : <ArrowUpRight className="w-4 h-4 text-red-500" />
                  }
                </div>
                <div>
                  <p className="text-sm font-medium text-dark-800">{tx.desc}</p>
                  <p className="text-xs text-dark-400">{tx.date}</p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${tx.type === 'credit' ? 'text-accent-600' : 'text-dark-700'}`}>
                {tx.type === 'credit' ? '+' : '-'}&#x20B9;{tx.amount}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WalletCard;
