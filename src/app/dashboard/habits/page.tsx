'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  Plus,
  CheckCircle2,
  Circle,
  Flame,
  BookOpen,
  Dumbbell,
  Brain,
  Zap,
  Droplets,
  Moon,
  Sun,
  Coffee,
  Apple,
  Edit2,
  Trash2,
  Trophy,
  Calendar,
} from 'lucide-react';

const habits = [
  { 
    id: 1, 
    name: 'Morning Workout', 
    icon: Dumbbell, 
    streak: 12, 
    bestStreak: 28,
    completedToday: true,
    completionRate: 85,
    timeOfDay: 'morning',
    category: 'Fitness',
  },
  { 
    id: 2, 
    name: 'Read 30 mins', 
    icon: BookOpen, 
    streak: 8, 
    bestStreak: 45,
    completedToday: true,
    completionRate: 72,
    timeOfDay: 'evening',
    category: 'Learning',
  },
  { 
    id: 3, 
    name: 'Meditation', 
    icon: Brain, 
    streak: 5, 
    bestStreak: 21,
    completedToday: false,
    completionRate: 60,
    timeOfDay: 'morning',
    category: 'Wellness',
  },
  { 
    id: 4, 
    name: 'No Social Media', 
    icon: Zap, 
    streak: 3, 
    bestStreak: 14,
    completedToday: true,
    completionRate: 45,
    timeOfDay: 'all-day',
    category: 'Productivity',
  },
  { 
    id: 5, 
    name: 'Journal Entry', 
    icon: BookOpen, 
    streak: 15, 
    bestStreak: 52,
    completedToday: false,
    completionRate: 78,
    timeOfDay: 'evening',
    category: 'Wellness',
  },
  { 
    id: 6, 
    name: 'Drink 8 glasses water', 
    icon: Droplets, 
    streak: 7, 
    bestStreak: 30,
    completedToday: true,
    completionRate: 68,
    timeOfDay: 'all-day',
    category: 'Health',
  },
];

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Mock completion data for the week
const weeklyCompletion: Record<number, boolean[]> = {
  1: [true, true, true, true, true, false, true],
  2: [true, false, true, true, true, true, true],
  3: [true, true, false, true, true, false, false],
  4: [false, true, true, true, false, true, true],
  5: [true, true, true, true, true, true, false],
  6: [true, true, true, false, true, true, true],
};

export default function HabitsPage() {
  const [habitsState, setHabitsState] = useState(habits);

  const toggleHabit = (id: number) => {
    setHabitsState(prev => 
      prev.map(habit => 
        habit.id === id 
          ? { ...habit, completedToday: !habit.completedToday }
          : habit
      )
    );
  };

  const completedCount = habitsState.filter(h => h.completedToday).length;
  const totalHabits = habitsState.length;

  return (
    <div className="min-h-screen bg-surface-darker">
      {/* Header */}
      <header className="glass-strong border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ArrowLeft size={20} className="text-white/60" />
            </Link>
            <div>
              <h1 className="text-xl font-display font-bold text-white">Habit Tracker</h1>
              <p className="text-sm text-white/40">Build consistency, achieve greatness</p>
            </div>
          </div>
          <button className="btn-primary text-sm py-2">
            <Plus size={18} className="inline mr-2" />
            New Habit
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Today's Progress */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Today&apos;s Progress</h2>
              <p className="text-sm text-white/40">Keep pushing forward!</p>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-white/40" />
              <span className="text-white/60">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            {/* Circular Progress */}
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-white/10"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={351.86}
                  initial={{ strokeDashoffset: 351.86 }}
                  animate={{ strokeDashoffset: 351.86 - (351.86 * (completedCount / totalHabits)) }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#6bcb77" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{completedCount}/{totalHabits}</span>
                <span className="text-xs text-white/40">completed</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 grid grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-white/5">
                <Flame size={24} className="text-accent-coral mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-xs text-white/40">Best Streak</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5">
                <Trophy size={24} className="text-accent-gold mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">68%</p>
                <p className="text-xs text-white/40">This Month</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5">
                <CheckCircle2 size={24} className="text-accent-mint mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">156</p>
                <p className="text-xs text-white/40">Total Completions</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Habits List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          {habitsState.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + index * 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                {/* Toggle Button */}
                <button 
                  onClick={() => toggleHabit(habit.id)}
                  className="flex-shrink-0"
                >
                  {habit.completedToday ? (
                    <CheckCircle2 size={32} className="text-accent-mint" />
                  ) : (
                    <Circle size={32} className="text-white/30 hover:text-white/50 transition-colors" />
                  )}
                </button>

                {/* Habit Icon */}
                <div className={`p-3 rounded-xl ${habit.completedToday ? 'bg-accent-mint/10' : 'bg-white/5'}`}>
                  <habit.icon size={24} className={habit.completedToday ? 'text-accent-mint' : 'text-white/40'} />
                </div>

                {/* Habit Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-semibold ${habit.completedToday ? 'text-white/60 line-through' : 'text-white'}`}>
                      {habit.name}
                    </h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/50">
                      {habit.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-accent-coral">
                      <Flame size={14} />
                      {habit.streak} day streak
                    </span>
                    <span className="text-white/40">
                      Best: {habit.bestStreak} days
                    </span>
                  </div>
                </div>

                {/* Weekly View */}
                <div className="hidden md:flex items-center gap-1">
                  {weekDays.map((day, dayIndex) => (
                    <div key={day} className="flex flex-col items-center">
                      <span className="text-[10px] text-white/30 mb-1">{day}</span>
                      <div 
                        className={`w-6 h-6 rounded-md ${
                          weeklyCompletion[habit.id]?.[dayIndex] 
                            ? 'bg-accent-mint/20 border border-accent-mint/50' 
                            : 'bg-white/5 border border-white/10'
                        }`}
                      >
                        {weeklyCompletion[habit.id]?.[dayIndex] && (
                          <CheckCircle2 size={12} className="text-accent-mint m-[5px]" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-1">
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <Edit2 size={16} className="text-white/40" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <Trash2 size={16} className="text-white/40 hover:text-accent-coral" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

