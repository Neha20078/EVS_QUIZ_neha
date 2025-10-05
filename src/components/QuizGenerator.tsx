import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Category } from '../types/quiz';

interface QuizGeneratorProps {
  onBack: () => void;
  onGenerate: (category: Category) => void;
}

const categories: { name: Category; icon: string; color: string; description: string }[] = [
  {
    name: 'Pollution',
    icon: '🏭',
    color: 'from-red-400 to-orange-500',
    description: 'Air, water, and land pollution challenges',
  },
  {
    name: 'Conservation',
    icon: '💧',
    color: 'from-blue-400 to-cyan-500',
    description: 'Water and energy conservation practices',
  },
  {
    name: 'Climate Change',
    icon: '🌡️',
    color: 'from-orange-400 to-red-500',
    description: 'Global warming and climate action',
  },
  {
    name: 'Recycling',
    icon: '♻️',
    color: 'from-green-400 to-emerald-500',
    description: 'Waste management and recycling tips',
  },
  {
    name: 'Sustainability',
    icon: '🌱',
    color: 'from-emerald-400 to-teal-500',
    description: 'Sustainable living and practices',
  },
  {
    name: 'Wildlife',
    icon: '🦁',
    color: 'from-amber-400 to-yellow-500',
    description: 'Biodiversity and habitat protection',
  },
];

export function QuizGenerator({ onBack, onGenerate }: QuizGeneratorProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-emerald-700 dark:text-emerald-400">Choose Your Challenge</h1>
            <p className="text-sm text-muted-foreground">Select a category to begin your quiz</p>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`p-6 cursor-pointer transition-all duration-300 border-2 ${
                  selectedCategory === category.name
                    ? 'border-emerald-500 shadow-lg scale-105'
                    : 'hover:border-emerald-300 hover:shadow-md'
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl`}>
                    {category.icon}
                  </div>
                  <h3 className="mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Generate Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: selectedCategory ? 1 : 0.5, y: 0 }}
          className="text-center"
        >
          <Button
            size="lg"
            disabled={!selectedCategory}
            onClick={() => selectedCategory && onGenerate(selectedCategory)}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-6 rounded-2xl shadow-lg disabled:opacity-50"
          >
            <Zap className="w-5 h-5 mr-2" />
            Generate 5-Question Quiz
          </Button>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900">
            <h3 className="text-blue-700 dark:text-blue-400 mb-2">Quiz Features</h3>
            <ul className="space-y-2 text-sm text-blue-600 dark:text-blue-300">
              <li className="flex items-center gap-2">
                <span className="text-lg">⏱️</span> 30 seconds per question
              </li>
              <li className="flex items-center gap-2">
                <span className="text-lg">🎯</span> 3 lifelines to help you succeed
              </li>
              <li className="flex items-center gap-2">
                <span className="text-lg">📚</span> Learn environmental facts with each question
              </li>
              <li className="flex items-center gap-2">
                <span className="text-lg">🏆</span> Earn achievements and climb the leaderboard
              </li>
            </ul>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
