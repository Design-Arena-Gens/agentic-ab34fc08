'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BuilderForm } from '@/components/BuilderForm';
import { AgentProgress } from '@/components/AgentProgress';
import { WebsitePreview } from '@/components/WebsitePreview';
import { buildWebsite } from '@/lib/forge-engine';
import type { BuildRequest, BuildResult } from '@/lib/types';

interface BuilderInterfaceProps {
  onBack: () => void;
}

export function BuilderInterface({ onBack }: BuilderInterfaceProps) {
  const [stage, setStage] = useState<'form' | 'building' | 'preview'>('form');
  const [buildData, setBuildData] = useState<BuildResult | null>(null);
  const [agentProgress, setAgentProgress] = useState<Record<string, number>>({});

  const handleBuild = async (request: BuildRequest) => {
    setStage('building');

    try {
      const result = await buildWebsite(request, (agent, progress) => {
        setAgentProgress(prev => ({ ...prev, [agent]: progress }));
      });

      setBuildData(result);
      setStage('preview');
    } catch (error) {
      console.error('Build failed:', error);
      alert('Failed to build website. Please try again.');
      setStage('form');
    }
  };

  const handleReset = () => {
    setStage('form');
    setBuildData(null);
    setAgentProgress({});
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={stage === 'preview' ? handleReset : onBack}
          className="text-white hover:bg-white/10 mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {stage === 'preview' ? 'Build Another' : 'Back to Home'}
        </Button>

        <AnimatePresence mode="wait">
          {stage === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <BuilderForm onSubmit={handleBuild} />
            </motion.div>
          )}

          {stage === 'building' && (
            <motion.div
              key="building"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
            >
              <AgentProgress progress={agentProgress} />
            </motion.div>
          )}

          {stage === 'preview' && buildData && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <WebsitePreview data={buildData} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
