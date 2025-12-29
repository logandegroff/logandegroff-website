'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  DollarSign,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  CreditCard,
  Target,
  Plus,
  ChevronRight,
  Wallet,
  ShoppingBag,
  Car,
  Home,
  Utensils,
  Smartphone,
} from 'lucide-react';

const monthlyBudget = {
  income: 6500,
  spent: 4200,
  remaining: 2300,
  savings: 1500,
  savingsGoal: 2000,
};

const categories = [
  { name: 'Housing', spent: 1800, budget: 1800, icon: Home, color: 'text-primary-400' },
  { name: 'Food', spent: 620, budget: 600, icon: Utensils, color: 'text-accent-coral' },
  { name: 'Transportation', spent: 350, budget: 400, icon: Car, color: 'text-accent-gold' },
  { name: 'Shopping', spent: 280, budget: 300, icon: ShoppingBag, color: 'text-accent-lavender' },
  { name: 'Subscriptions', spent: 85, budget: 100, icon: Smartphone, color: 'text-accent-mint' },
];

const recentTransactions = [
  { id: 1, name: 'Grocery Store', amount: -85.50, category: 'Food', date: 'Today' },
  { id: 2, name: 'Salary Deposit', amount: 3250.00, category: 'Income', date: 'Dec 15' },
  { id: 3, name: 'Netflix', amount: -15.99, category: 'Subscriptions', date: 'Dec 14' },
  { id: 4, name: 'Gas Station', amount: -52.30, category: 'Transportation', date: 'Dec 13' },
  { id: 5, name: 'Amazon', amount: -127.89, category: 'Shopping', date: 'Dec 12' },
];

export default function FinancePage() {
  return (
    <div className="min-h-screen bg-surface-darker">
      {/* Header */}
      <header className="glass-strong border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <ArrowLeft size={20} className="text-white/60" />
          </Link>
          <div>
            <h1 className="text-xl font-display font-bold text-white">Finance Tracker</h1>
            <p className="text-sm text-white/40">Manage your budget and expenses</p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-5 card-hover">
            <Wallet size={24} className="text-accent-mint mb-3" />
            <p className="text-3xl font-bold text-white">${monthlyBudget.income.toLocaleString()}</p>
            <p className="text-sm text-white/50">Monthly Income</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <CreditCard size={24} className="text-accent-coral mb-3" />
            <p className="text-3xl font-bold text-white">${monthlyBudget.spent.toLocaleString()}</p>
            <p className="text-sm text-white/50">Total Spent</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <DollarSign size={24} className="text-primary-400 mb-3" />
            <p className="text-3xl font-bold text-white">${monthlyBudget.remaining.toLocaleString()}</p>
            <p className="text-sm text-white/50">Remaining</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <PiggyBank size={24} className="text-accent-gold mb-3" />
            <p className="text-3xl font-bold text-white">${monthlyBudget.savings.toLocaleString()}</p>
            <p className="text-sm text-white/50">Saved This Month</p>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent-gold rounded-full"
                style={{ width: `${(monthlyBudget.savings / monthlyBudget.savingsGoal) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Budget Categories */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Budget Categories</h2>
              <button className="p-2 rounded-lg bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-colors">
                <Plus size={20} />
              </button>
            </div>
            <div className="space-y-4">
              {categories.map((category, index) => {
                const percentage = (category.spent / category.budget) * 100;
                const isOverBudget = percentage > 100;
                return (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="p-4 rounded-xl bg-white/5"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className={`p-2 rounded-lg bg-white/10 ${category.color}`}>
                        <category.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{category.name}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-mono ${isOverBudget ? 'text-accent-coral' : 'text-white'}`}>
                          ${category.spent} <span className="text-white/40">/ ${category.budget}</span>
                        </p>
                      </div>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          isOverBudget ? 'bg-accent-coral' : 
                          percentage > 80 ? 'bg-accent-gold' : 'bg-accent-mint'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-white/40 mt-2">
                      {isOverBudget 
                        ? `$${(category.spent - category.budget).toFixed(0)} over budget` 
                        : `$${(category.budget - category.spent).toFixed(0)} remaining`}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Recent</h2>
              <Link href="/dashboard/finance/transactions" className="text-primary-400 text-sm hover:text-primary-300 transition-colors">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    tx.amount > 0 ? 'bg-accent-mint/10' : 'bg-white/10'
                  }`}>
                    {tx.amount > 0 
                      ? <TrendingUp size={18} className="text-accent-mint" />
                      : <TrendingDown size={18} className="text-white/40" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{tx.name}</p>
                    <p className="text-xs text-white/40">{tx.date}</p>
                  </div>
                  <p className={`font-mono text-sm ${tx.amount > 0 ? 'text-accent-mint' : 'text-white'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 p-3 rounded-xl bg-primary-500/10 text-primary-400 text-sm font-medium hover:bg-primary-500/20 transition-colors flex items-center justify-center gap-2">
              <Plus size={18} />
              Add Transaction
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

