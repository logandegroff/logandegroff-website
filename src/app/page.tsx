'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  Linkedin, 
  Instagram, 
  Mail, 
  MapPin,
  Award,
  ChevronDown,
  ExternalLink,
  Star,
  Heart
} from 'lucide-react';
import Navigation from '@/components/Navigation';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-surface-darker via-surface-dark to-primary-950/30" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-mint/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 dots-pattern" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white/70 mb-8">
              <MapPin size={14} className="text-accent-coral" />
              Sacramento, California
            </div>
          </motion.div>

          <motion.h1 
            className="text-6xl md:text-8xl font-display font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-white">Logan</span>{' '}
            <span className="gradient-text">De Groff</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12 font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            &ldquo;People don&apos;t buy what you do, they buy why you do it&rdquo;
            <span className="block text-sm text-white/40 mt-2">— Simon Sinek</span>
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="#about" className="btn-primary inline-flex items-center gap-2 group">
              Learn More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/dashboard" className="btn-secondary inline-flex items-center gap-2">
              Life Dashboard
              <ExternalLink size={16} />
            </Link>
          </motion.div>

          <motion.div 
            className="flex gap-6 justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a 
              href="https://www.linkedin.com/in/logandegroff/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full glass hover:bg-primary-500/20 transition-all group"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} className="text-white/60 group-hover:text-primary-400" />
            </a>
            <a 
              href="https://www.instagram.com/logandegroff/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full glass hover:bg-accent-coral/20 transition-all group"
              aria-label="Instagram"
            >
              <Instagram size={24} className="text-white/60 group-hover:text-accent-coral" />
            </a>
            <a 
              href="mailto:contact@logandegroff.com"
              className="p-3 rounded-full glass hover:bg-accent-gold/20 transition-all group"
              aria-label="Email"
            >
              <Mail size={24} className="text-white/60 group-hover:text-accent-gold" />
            </a>
          </motion.div>

          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ 
              opacity: { delay: 1 },
              y: { duration: 2, repeat: Infinity }
            }}
          >
            <ChevronDown size={32} className="text-white/30" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 relative" id="about">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="space-y-4 text-white/70 text-lg leading-relaxed">
                <p>
                  I believe in creating meaningful impact through technology and leadership. 
                  As an Eagle Scout, I learned early on that the best achievements come from 
                  dedication, perseverance, and a commitment to serving others.
                </p>
                <p>
                  Currently based in Sacramento, California, I bring a unique combination of 
                  technical expertise and people-focused leadership to every project I undertake.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, label: 'Eagle Scout', value: 'Since 2004', color: 'text-accent-gold' },
                { icon: Heart, label: 'Passion', value: 'Leadership', color: 'text-accent-coral' },
                { icon: MapPin, label: 'Location', value: 'Sacramento, CA', color: 'text-primary-400' },
                { icon: Star, label: 'Connections', value: '2K+ Followers', color: 'text-accent-mint' },
              ].map((item, index) => (
                <div key={index} className="glass rounded-2xl p-6 card-hover">
                  <item.icon size={28} className={`${item.color} mb-3`} />
                  <p className="text-white/50 text-sm">{item.label}</p>
                  <p className="text-white font-semibold text-lg">{item.value}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-32 relative" id="achievements">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Honors & <span className="gradient-text">Achievements</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-10 max-w-3xl mx-auto"
          >
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-2xl bg-accent-gold/10">
                <Award size={48} className="text-accent-gold" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Eagle Scout</h3>
                <p className="text-primary-400 mb-4">Boy Scouts of America • January 2004</p>
                <p className="text-white/70 leading-relaxed">
                  Eagle Scout is the highest rank attainable in the Boy Scouting program of the 
                  Boy Scouts of America (BSA). A Scout who attains this rank is called an Eagle Scout. 
                  Since its introduction in 1911, the Eagle Scout rank has been earned by more than 
                  two million young men, representing the dedication to service, leadership, and 
                  character development.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 relative" id="contact">
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/20 to-transparent" />
        <div className="max-w-4xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-xl mx-auto">
              I&apos;m always open to discussing new opportunities, interesting projects, 
              or just having a great conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a 
                href="https://www.linkedin.com/in/logandegroff/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-2xl p-6 flex items-center gap-4 card-hover group"
              >
                <div className="p-3 rounded-xl bg-[#0077b5]/20">
                  <Linkedin size={24} className="text-[#0077b5]" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">LinkedIn</p>
                  <p className="text-white/50 text-sm">@logandegroff</p>
                </div>
                <ExternalLink size={18} className="text-white/30 group-hover:text-white/60 ml-auto" />
              </a>

              <a 
                href="https://www.instagram.com/logandegroff/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-2xl p-6 flex items-center gap-4 card-hover group"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-[#833AB4]/20 via-[#FD1D1D]/20 to-[#F77737]/20">
                  <Instagram size={24} className="text-[#E1306C]" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">Instagram</p>
                  <p className="text-white/50 text-sm">@logandegroff</p>
                </div>
                <ExternalLink size={18} className="text-white/30 group-hover:text-white/60 ml-auto" />
              </a>
            </div>

            <div className="mt-12">
              <a 
                href="mailto:contact@logandegroff.com"
                className="btn-primary inline-flex items-center gap-2 text-lg"
              >
                <Mail size={20} />
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Logan De Groff. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/logandegroff/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/70 transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="https://www.instagram.com/logandegroff/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/70 transition-colors">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

