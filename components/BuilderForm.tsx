'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { INDUSTRIES, THEMES } from '@/lib/constants';
import type { BuildRequest } from '@/lib/types';

interface BuilderFormProps {
  onSubmit: (data: BuildRequest) => void;
}

export function BuilderForm({ onSubmit }: BuilderFormProps) {
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [theme, setTheme] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !industry || !theme) {
      alert('Please fill in all fields');
      return;
    }

    onSubmit({ description, industry, theme });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glassmorphism rounded-3xl p-8 md:p-12"
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-3">
            Describe Your Vision
          </h2>
          <p className="text-gray-400">
            Our AI agents will bring it to life
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="description" className="text-white text-lg">
              Website Description
            </Label>
            <Textarea
              id="description"
              placeholder="E.g., A modern coffee shop with online ordering and a cozy atmosphere. Include sections for menu, about us, and contact..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-32 bg-white/5 border-white/10 text-white placeholder:text-gray-500 resize-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="industry" className="text-white text-lg">
                Industry
              </Label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10">
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind} value={ind} className="text-white">
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="theme" className="text-white text-lg">
                Theme Style
              </Label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select theme" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/10">
                  {THEMES.map((thm) => (
                    <SelectItem key={thm} value={thm} className="text-white">
                      {thm}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg rounded-xl shadow-xl shadow-purple-500/30 transition-all hover:scale-[1.02]"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate Website with AI
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
