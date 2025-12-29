'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  LayoutDashboard,
  Target,
  TrendingUp,
  Calendar,
  Heart,
  Dumbbell,
  BookOpen,
  DollarSign,
  Plus,
  ChevronRight,
  ArrowLeft,
  Settings,
  Bell,
  CheckCircle2,
  Circle,
  Flame,
  Droplets,
  Moon,
  Activity,
  Brain,
  Trophy,
  Zap,
} from 'lucide-react';

// Mock data for dashboard
const todayStats = {
  streak: 12,
  water: 6,
  waterGoal: 8,
  sleep: 7.5,
  sleepGoal: 8,
  steps: 8432,
  stepsGoal: 10000,
  calories: 1850,
  caloriesGoal: 2200,
  mood: 'Great',
};

const goals = [
  { id: 1, title: 'Read 24 books this year', progress: 8, target: 24, icon: BookOpen, color: 'text-primary-400' },
  { id: 2, title: 'Run 500 miles', progress: 156, target: 500, icon: Activity, color: 'text-accent-coral' },
  { id: 3, title: 'Save $15,000', progress: 6200, target: 15000, icon: DollarSign, color: 'text-accent-gold' },
  { id: 4, title: 'Meditate 100 days', progress: 45, target: 100, icon: Brain, color: 'text-accent-lavender' },
];

const habits = [
  { id: 1, name: 'Morning Workout', completed: true, streak: 12, icon: Dumbbell },
  { id: 2, name: 'Read 30 mins', completed: true, streak: 8, icon: BookOpen },
  { id: 3, name: 'Meditation', completed: false, streak: 5, icon: Brain },
  { id: 4, name: 'No Social Media', completed: true, streak: 3, icon: Zap },
  { id: 5, name: 'Journal Entry', completed: false, streak: 15, icon: BookOpen },
];

const upcomingEvents = [
  { id: 1, title: 'Team Meeting', time: '10:00 AM', date: 'Today' },
  { id: 2, title: 'Dentist Appointment', time: '2:30 PM', date: 'Tomorrow' },
  { id: 3, title: 'Gym Session', time: '6:00 PM', date: 'Today' },
];

const weekData = [
  { day: 'Mon', value: 85 },
  { day: 'Tue', value: 72 },
  { day: 'Wed', value: 90 },
  { day: 'Thu', value: 65 },
  { day: 'Fri', value: 88 },
  { day: 'Sat', value: 95 },
  { day: 'Sun', value: 78 },
];

export default function Dashboard() {
  const [selectedTab, setSelectedTab] = useState('overview');

  return (
    <div className="min-h-screen bg-surface-darker">
      {/* Dashboard Header */}
      <header className="glass-strong border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ArrowLeft size={20} className="text-white/60" />
            </Link>
            <div>
              <h1 className="text-xl font-display font-bold text-white">Life Dashboard</h1>
              <p className="text-sm text-white/40">Track your progress, achieve your goals</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-white/5 transition-colors relative">
              <Bell size={20} className="text-white/60" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent-coral rounded-full" />
            </button>
            <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <Settings size={20} className="text-white/60" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <Flame size={24} className="text-accent-coral" />
              <span className="text-xs text-white/40 font-mono">{todayStats.streak} days</span>
            </div>
            <p className="text-3xl font-bold text-white">{todayStats.streak}</p>
            <p className="text-sm text-white/50">Day Streak</p>
          </div>

          <div className="glass rounded-2xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <Droplets size={24} className="text-primary-400" />
              <span className="text-xs text-white/40 font-mono">{todayStats.water}/{todayStats.waterGoal}</span>
            </div>
            <p className="text-3xl font-bold text-white">{todayStats.water}</p>
            <p className="text-sm text-white/50">Glasses of Water</p>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-400 rounded-full transition-all"
                style={{ width: `${(todayStats.water / todayStats.waterGoal) * 100}%` }}
              />
            </div>
          </div>

          <div className="glass rounded-2xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <Moon size={24} className="text-accent-lavender" />
              <span className="text-xs text-white/40 font-mono">{todayStats.sleep}h</span>
            </div>
            <p className="text-3xl font-bold text-white">{todayStats.sleep}h</p>
            <p className="text-sm text-white/50">Sleep Last Night</p>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent-lavender rounded-full transition-all"
                style={{ width: `${(todayStats.sleep / todayStats.sleepGoal) * 100}%` }}
              />
            </div>
          </div>

          <div className="glass rounded-2xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <Activity size={24} className="text-accent-mint" />
              <span className="text-xs text-white/40 font-mono">{todayStats.steps.toLocaleString()}</span>
            </div>
            <p className="text-3xl font-bold text-white">{todayStats.steps.toLocaleString()}</p>
            <p className="text-sm text-white/50">Steps Today</p>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent-mint rounded-full transition-all"
                style={{ width: `${(todayStats.steps / todayStats.stepsGoal) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Daily Habits */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Daily Habits</h2>
                  <p className="text-sm text-white/40">3 of 5 completed today</p>
                </div>
                <button className="p-2 rounded-lg bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-colors">
                  <Plus size={20} />
                </button>
              </div>

              <div className="space-y-3">
                {habits.map((habit, index) => (
                  <motion.div
                    key={habit.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                      habit.completed 
                        ? 'bg-accent-mint/10 border border-accent-mint/20' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <button className="flex-shrink-0">
                      {habit.completed ? (
                        <CheckCircle2 size={24} className="text-accent-mint" />
                      ) : (
                        <Circle size={24} className="text-white/30" />
                      )}
                    </button>
                    <habit.icon size={20} className={habit.completed ? 'text-accent-mint' : 'text-white/40'} />
                    <span className={`flex-1 ${habit.completed ? 'text-white line-through opacity-60' : 'text-white'}`}>
                      {habit.name}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-white/40">
                      <Flame size={14} className="text-accent-coral" />
                      {habit.streak}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Goals Progress */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Goals Progress</h2>
                  <p className="text-sm text-white/40">Track your yearly goals</p>
                </div>
                <button className="p-2 rounded-lg bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 transition-colors">
                  <Plus size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {goals.map((goal, index) => {
                  const percentage = Math.round((goal.progress / goal.target) * 100);
                  return (
                    <motion.div
                      key={goal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <goal.icon size={20} className={goal.color} />
                        <span className="text-white flex-1">{goal.title}</span>
                        <span className="text-sm text-white/60 font-mono">
                          {goal.progress.toLocaleString()} / {goal.target.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-full ${
                            goal.color.includes('primary') ? 'bg-primary-400' :
                            goal.color.includes('coral') ? 'bg-accent-coral' :
                            goal.color.includes('gold') ? 'bg-accent-gold' :
                            'bg-accent-lavender'
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                        />
                      </div>
                      <p className="text-xs text-white/40 mt-1">{percentage}% complete</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Weekly Progress Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Weekly Progress</h2>
                  <p className="text-sm text-white/40">Your productivity score</p>
                </div>
                <div className="flex items-center gap-2 text-accent-mint">
                  <TrendingUp size={18} />
                  <span className="text-sm font-medium">+12%</span>
                </div>
              </div>

              <div className="flex items-end justify-between gap-2 h-40">
                {weekData.map((day, index) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      className="w-full bg-primary-500/20 rounded-t-lg relative overflow-hidden"
                      style={{ height: `${day.value}%` }}
                      initial={{ height: 0 }}
                      animate={{ height: `${day.value}%` }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      <div 
                        className="absolute inset-0 bg-gradient-to-t from-primary-500 to-primary-400/50"
                        style={{ opacity: day.value / 100 }}
                      />
                    </motion.div>
                    <span className="text-xs text-white/40">{day.day}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Mood Check */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-white mb-4">How are you feeling?</h2>
              <div className="grid grid-cols-5 gap-2">
                {['😫', '😔', '😐', '🙂', '😄'].map((emoji, index) => (
                  <button
                    key={index}
                    className={`p-3 rounded-xl text-2xl transition-all ${
                      index === 4 
                        ? 'bg-primary-500/20 ring-2 ring-primary-500' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-white/40 mt-3">Current mood: Great!</p>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">Upcoming</h2>
                <Calendar size={20} className="text-white/40" />
              </div>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className="w-1 h-10 rounded-full bg-primary-400" />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{event.title}</p>
                      <p className="text-xs text-white/40">{event.date} • {event.time}</p>
                    </div>
                    <ChevronRight size={16} className="text-white/30" />
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 p-3 rounded-xl bg-primary-500/10 text-primary-400 text-sm font-medium hover:bg-primary-500/20 transition-colors">
                View Calendar
              </button>
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Dumbbell, label: 'Fitness', color: 'bg-accent-coral/10 text-accent-coral', href: '/dashboard/fitness' },
                  { icon: Target, label: 'Goals', color: 'bg-primary-400/10 text-primary-400', href: '/dashboard/goals' },
                  { icon: DollarSign, label: 'Finance', color: 'bg-accent-gold/10 text-accent-gold', href: '/dashboard/finance' },
                  { icon: Heart, label: 'Habits', color: 'bg-accent-mint/10 text-accent-mint', href: '/dashboard/habits' },
                ].map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className={`p-4 rounded-xl ${action.color} flex flex-col items-center gap-2 hover:opacity-80 transition-opacity`}
                  >
                    <action.icon size={24} />
                    <span className="text-xs font-medium">{action.label}</span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Achievement Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="border-gradient rounded-2xl p-6 text-center"
            >
              <Trophy size={40} className="text-accent-gold mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white">12-Day Streak!</h3>
              <p className="text-sm text-white/50 mt-1">Keep it up! You&apos;re on fire.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

