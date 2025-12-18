'use client';

import { motion } from 'framer-motion';
import { Bot, FileText, Palette, Plug, CheckCircle, Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const agents = [
  { id: 'architect', name: 'Architect Agent', icon: Bot, description: 'Analyzing requirements' },
  { id: 'copywriter', name: 'Copywriter Agent', icon: FileText, description: 'Generating content' },
  { id: 'visual', name: 'Visual Agent', icon: Palette, description: 'Creating design' },
  { id: 'integration', name: 'Integration Agent', icon: Plug, description: 'Setting up features' },
];

interface AgentProgressProps {
  progress: Record<string, number>;
}

export function AgentProgress({ progress }: AgentProgressProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glassmorphism rounded-3xl p-12"
      >
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Loader2 className="w-16 h-16 text-purple-400" />
          </motion.div>
          <h2 className="text-4xl font-bold text-white mb-3">
            AI Agents at Work
          </h2>
          <p className="text-gray-400 text-lg">
            Building your website with precision and care
          </p>
        </div>

        <div className="space-y-8">
          {agents.map((agent, index) => {
            const agentProgress = progress[agent.id] || 0;
            const isComplete = agentProgress === 100;
            const isActive = agentProgress > 0 && agentProgress < 100;

            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-6 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-purple-500/10 border-2 border-purple-500/50'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isComplete
                        ? 'bg-green-500/20'
                        : isActive
                        ? 'bg-purple-500/20'
                        : 'bg-white/5'
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : (
                      <agent.icon
                        className={`w-6 h-6 ${
                          isActive ? 'text-purple-400' : 'text-gray-500'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">
                      {agent.name}
                    </h3>
                    <p className="text-gray-400 text-sm">{agent.description}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-lg font-bold ${
                        isComplete
                          ? 'text-green-400'
                          : isActive
                          ? 'text-purple-400'
                          : 'text-gray-500'
                      }`}
                    >
                      {agentProgress}%
                    </span>
                  </div>
                </div>
                <Progress
                  value={agentProgress}
                  className={`h-2 ${isActive ? 'bg-purple-900/50' : 'bg-white/10'}`}
                />
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    animate={{
                      boxShadow: [
                        '0 0 0 0 rgba(168, 85, 247, 0.4)',
                        '0 0 0 10px rgba(168, 85, 247, 0)',
                      ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
