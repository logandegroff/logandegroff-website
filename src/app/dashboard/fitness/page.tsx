'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  Dumbbell,
  Flame,
  Timer,
  TrendingUp,
  Plus,
  Calendar,
  Activity,
  Heart,
  Zap,
  Target,
  ChevronRight,
} from 'lucide-react';

const workoutTypes = [
  { id: 'strength', name: 'Strength', icon: Dumbbell, color: 'text-accent-coral bg-accent-coral/10' },
  { id: 'cardio', name: 'Cardio', icon: Activity, color: 'text-primary-400 bg-primary-400/10' },
  { id: 'hiit', name: 'HIIT', icon: Zap, color: 'text-accent-gold bg-accent-gold/10' },
  { id: 'yoga', name: 'Yoga', icon: Heart, color: 'text-accent-lavender bg-accent-lavender/10' },
];

const recentWorkouts = [
  { id: 1, type: 'Strength', name: 'Upper Body Push', duration: 45, calories: 320, date: 'Today', exercises: 6 },
  { id: 2, type: 'Cardio', name: 'Morning Run', duration: 30, calories: 280, date: 'Yesterday', exercises: 1 },
  { id: 3, type: 'HIIT', name: 'Full Body Burn', duration: 25, calories: 350, date: '2 days ago', exercises: 8 },
  { id: 4, type: 'Strength', name: 'Leg Day', duration: 50, calories: 380, date: '3 days ago', exercises: 7 },
];

const weeklyStats = {
  workouts: 5,
  totalMinutes: 210,
  caloriesBurned: 1650,
  streak: 12,
};

export default function FitnessPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-surface-darker">
      {/* Header */}
      <header className="glass-strong border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <ArrowLeft size={20} className="text-white/60" />
          </Link>
          <div>
            <h1 className="text-xl font-display font-bold text-white">Fitness Tracker</h1>
            <p className="text-sm text-white/40">Track workouts and progress</p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Weekly Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-5 card-hover">
            <Dumbbell size={24} className="text-primary-400 mb-3" />
            <p className="text-3xl font-bold text-white">{weeklyStats.workouts}</p>
            <p className="text-sm text-white/50">Workouts This Week</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <Timer size={24} className="text-accent-mint mb-3" />
            <p className="text-3xl font-bold text-white">{weeklyStats.totalMinutes}</p>
            <p className="text-sm text-white/50">Total Minutes</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <Flame size={24} className="text-accent-coral mb-3" />
            <p className="text-3xl font-bold text-white">{weeklyStats.caloriesBurned.toLocaleString()}</p>
            <p className="text-sm text-white/50">Calories Burned</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <TrendingUp size={24} className="text-accent-gold mb-3" />
            <p className="text-3xl font-bold text-white">{weeklyStats.streak}</p>
            <p className="text-sm text-white/50">Day Streak</p>
          </div>
        </motion.div>

        {/* Quick Log */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Quick Log Workout</h2>
            <button className="btn-primary text-sm py-2">
              <Plus size={18} className="inline mr-2" />
              Custom Workout
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {workoutTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  selectedType === type.id
                    ? 'ring-2 ring-primary-500 ' + type.color
                    : type.color + ' hover:opacity-80'
                }`}
              >
                <type.icon size={28} />
                <span className="font-medium">{type.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Recent Workouts */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Workouts</h2>
            <Link href="/dashboard/fitness/history" className="text-primary-400 text-sm hover:text-primary-300 transition-colors flex items-center gap-1">
              View All
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentWorkouts.map((workout, index) => (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
              >
                <div className={`p-3 rounded-xl ${
                  workout.type === 'Strength' ? 'bg-accent-coral/10 text-accent-coral' :
                  workout.type === 'Cardio' ? 'bg-primary-400/10 text-primary-400' :
                  workout.type === 'HIIT' ? 'bg-accent-gold/10 text-accent-gold' :
                  'bg-accent-lavender/10 text-accent-lavender'
                }`}>
                  {workout.type === 'Strength' ? <Dumbbell size={20} /> :
                   workout.type === 'Cardio' ? <Activity size={20} /> :
                   workout.type === 'HIIT' ? <Zap size={20} /> :
                   <Heart size={20} />}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">{workout.name}</p>
                  <p className="text-sm text-white/40">{workout.exercises} exercises • {workout.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-mono">{workout.duration} min</p>
                  <p className="text-sm text-accent-coral">{workout.calories} cal</p>
                </div>
                <ChevronRight size={18} className="text-white/30" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

