'use client';

import { motion } from 'framer-motion';
import { Bot, Palette, Code, Zap, Shield, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'AI Agents',
    description: 'Architect, Copywriter, Visual, and Integration agents work together',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'Smart Design',
    description: 'Auto-generated themes with glassmorphism and neumorphism effects',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Production-ready Next.js, TypeScript, and Tailwind CSS',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Build complete websites in under 30 seconds',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'SEO Optimized',
    description: 'Meta tags, JSON-LD, and semantic HTML built-in',
    color: 'from-red-500 to-pink-500',
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive',
    description: 'Perfect on all devices from mobile to desktop',
    color: 'from-indigo-500 to-purple-500',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered by AI Agents
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Multiple specialized agents collaborate to create your perfect website
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glassmorphism rounded-2xl p-8 hover:shadow-2xl hover:shadow-purple-500/20 transition-all"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
