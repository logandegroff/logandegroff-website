'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft,
  Target,
  Plus,
  ChevronRight,
  CheckCircle2,
  Circle,
  Flame,
  BookOpen,
  DollarSign,
  Brain,
  Activity,
  Trophy,
  Calendar,
  Edit2,
  Trash2,
} from 'lucide-react';

const goals = [
  { 
    id: 1, 
    title: 'Read 24 books this year', 
    description: 'One book every two weeks',
    progress: 8, 
    target: 24, 
    icon: BookOpen, 
    color: 'primary',
    category: 'Learning',
    deadline: 'Dec 31, 2025',
    milestones: [
      { title: '6 books', completed: true },
      { title: '12 books', completed: false },
      { title: '18 books', completed: false },
      { title: '24 books', completed: false },
    ]
  },
  { 
    id: 2, 
    title: 'Run 500 miles', 
    description: 'Build endurance and stamina',
    progress: 156, 
    target: 500, 
    icon: Activity, 
    color: 'coral',
    category: 'Fitness',
    deadline: 'Dec 31, 2025',
    milestones: [
      { title: '100 miles', completed: true },
      { title: '250 miles', completed: false },
      { title: '400 miles', completed: false },
      { title: '500 miles', completed: false },
    ]
  },
  { 
    id: 3, 
    title: 'Save $15,000', 
    description: 'Emergency fund + investments',
    progress: 6200, 
    target: 15000, 
    icon: DollarSign, 
    color: 'gold',
    category: 'Finance',
    deadline: 'Dec 31, 2025',
    milestones: [
      { title: '$5,000', completed: true },
      { title: '$10,000', completed: false },
      { title: '$12,500', completed: false },
      { title: '$15,000', completed: false },
    ]
  },
  { 
    id: 4, 
    title: 'Meditate 100 days', 
    description: 'Build a consistent practice',
    progress: 45, 
    target: 100, 
    icon: Brain, 
    color: 'lavender',
    category: 'Wellness',
    deadline: 'Jun 30, 2025',
    milestones: [
      { title: '25 days', completed: true },
      { title: '50 days', completed: false },
      { title: '75 days', completed: false },
      { title: '100 days', completed: false },
    ]
  },
];

const colorMap: Record<string, { bg: string; text: string; bar: string }> = {
  primary: { bg: 'bg-primary-400/10', text: 'text-primary-400', bar: 'bg-primary-400' },
  coral: { bg: 'bg-accent-coral/10', text: 'text-accent-coral', bar: 'bg-accent-coral' },
  gold: { bg: 'bg-accent-gold/10', text: 'text-accent-gold', bar: 'bg-accent-gold' },
  lavender: { bg: 'bg-accent-lavender/10', text: 'text-accent-lavender', bar: 'bg-accent-lavender' },
  mint: { bg: 'bg-accent-mint/10', text: 'text-accent-mint', bar: 'bg-accent-mint' },
};

export default function GoalsPage() {
  const [selectedGoal, setSelectedGoal] = useState<number | null>(null);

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
              <h1 className="text-xl font-display font-bold text-white">Goals</h1>
              <p className="text-sm text-white/40">Track your yearly objectives</p>
            </div>
          </div>
          <button className="btn-primary text-sm py-2">
            <Plus size={18} className="inline mr-2" />
            New Goal
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Summary Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-5 card-hover">
            <Target size={24} className="text-primary-400 mb-3" />
            <p className="text-3xl font-bold text-white">{goals.length}</p>
            <p className="text-sm text-white/50">Active Goals</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <CheckCircle2 size={24} className="text-accent-mint mb-3" />
            <p className="text-3xl font-bold text-white">4</p>
            <p className="text-sm text-white/50">Milestones Hit</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <Flame size={24} className="text-accent-coral mb-3" />
            <p className="text-3xl font-bold text-white">38%</p>
            <p className="text-sm text-white/50">Avg Progress</p>
          </div>
          <div className="glass rounded-2xl p-5 card-hover">
            <Trophy size={24} className="text-accent-gold mb-3" />
            <p className="text-3xl font-bold text-white">2</p>
            <p className="text-sm text-white/50">On Track</p>
          </div>
        </motion.div>

        {/* Goals Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {goals.map((goal, index) => {
            const percentage = Math.round((goal.progress / goal.target) * 100);
            const colors = colorMap[goal.color];
            
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="glass rounded-2xl p-6 card-hover cursor-pointer"
                onClick={() => setSelectedGoal(selectedGoal === goal.id ? null : goal.id)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl ${colors.bg}`}>
                    <goal.icon size={24} className={colors.text} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                        {goal.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{goal.title}</h3>
                    <p className="text-sm text-white/50">{goal.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                      <Edit2 size={16} className="text-white/40" />
                    </button>
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Progress</span>
                    <span className="font-mono text-white">
                      {goal.progress.toLocaleString()} / {goal.target.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full rounded-full ${colors.bar}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className={`text-sm font-medium ${colors.text}`}>{percentage}%</span>
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Calendar size={12} />
                      {goal.deadline}
                    </span>
                  </div>
                </div>

                {/* Milestones (expandable) */}
                {selectedGoal === goal.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-4 border-t border-white/10"
                  >
                    <p className="text-sm text-white/60 mb-3">Milestones</p>
                    <div className="space-y-2">
                      {goal.milestones.map((milestone, i) => (
                        <div key={i} className="flex items-center gap-3">
                          {milestone.completed ? (
                            <CheckCircle2 size={18} className={colors.text} />
                          ) : (
                            <Circle size={18} className="text-white/30" />
                          )}
                          <span className={milestone.completed ? 'text-white/60 line-through' : 'text-white'}>
                            {milestone.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

