'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BuilderInterface } from '@/components/BuilderInterface';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesSection } from '@/components/FeaturesSection';

export default function Home() {
  const [showBuilder, setShowBuilder] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {!showBuilder ? (
        <>
          <HeroSection onGetStarted={() => setShowBuilder(true)} />
          <FeaturesSection />
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BuilderInterface onBack={() => setShowBuilder(false)} />
        </motion.div>
      )}
    </main>
  );
}
